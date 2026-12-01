/**
 * book-app.js — Interactive HTML Visual Book controller.
 * Dual TOC (by week / by category), search, blank recall mode, presentation mode,
 * step-by-step collapsible worked examples, and localStorage study progress.
 * Strictly avoids innerHTML (safe DOM creation only).
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'ih_visual_book_progress_v1';
  const data = window.IH_BOOK_DATA;
  if (!data || !Array.isArray(data.cards)) {
    return;
  }

  const state = {
    navMode: 'week', // 'week' | 'category'
    query: '',
    activeId: null,
    done: {},
    bookmarks: {}
  };

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.done === 'object') state.done = parsed.done;
      if (parsed && typeof parsed.bookmarks === 'object') state.bookmarks = parsed.bookmarks;
    } catch (_e) {
      // Ignore storage errors in private browsing
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ done: state.done, bookmarks: state.bookmarks })
      );
    } catch (_e) {
      // Ignore storage errors
    }
  }

  function filterCards() {
    const q = state.query.trim().toLowerCase();
    if (!q) return data.cards;
    return data.cards.filter(function (c) {
      const hay = [
        c.title,
        c.question,
        c.usage,
        c.category,
        c.chapter_title,
        'w' + String(c.week).padStart(2, '0'),
        (c.traps || []).join(' ')
      ]
        .join(' ')
        .toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function updateProgressUI() {
    const total = data.cards.length;
    const doneCount = data.cards.filter(function (c) {
      return Boolean(state.done[c.id]);
    }).length;
    const textEl = document.getElementById('progress-text');
    const fillEl = document.getElementById('progress-fill');
    if (textEl) {
      textEl.textContent = '학습 진도: ' + doneCount + ' / ' + total + ' 카드 완료';
    }
    if (fillEl) {
      fillEl.style.width = total > 0 ? Math.round((doneCount / total) * 100) + '%' : '0%';
    }
  }

  function renderSidebar() {
    const navEl = document.getElementById('toc-list');
    navEl.replaceChildren();

    // Quick Appendix tools at top of TOC
    const appWrap = document.createElement('div');
    appWrap.className = 'appendix-nav';
    [
      { id: 'app_a', label: '부록 A · 헷갈리는 공식 짝 10선' },
      { id: 'app_b', label: '부록 B · 기출 빈출 & [quiz] 전용' },
      { id: 'app_c', label: '부록 C · 전 주차 A4 치트시트' }
    ].forEach(function (ap) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toc-item' + (state.activeId === ap.id ? ' active' : '');
      btn.textContent = ap.label;
      btn.addEventListener('click', function () {
        selectCard(ap.id);
        const sb = document.getElementById('sidebar');
        if (sb) sb.classList.remove('is-open');
      });
      appWrap.appendChild(btn);
    });
    navEl.appendChild(appWrap);

    const cards = filterCards();
    if (cards.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'card-usage';
      empty.textContent = '검색 결과가 없습니다.';
      navEl.appendChild(empty);
      return;
    }

    const groups = new Map();
    cards.forEach(function (card) {
      const key =
        state.navMode === 'week'
          ? 'w' + String(card.week).padStart(2, '0') + ' · ' + card.chapter_title
          : card.category || '기타';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(card);
    });

    groups.forEach(function (items, groupName) {
      const label = document.createElement('div');
      label.className = 'toc-group-label';
      label.textContent = groupName;
      navEl.appendChild(label);

      items.forEach(function (card) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toc-item' + (card.id === state.activeId ? ' active' : '');

        const left = document.createElement('div');
        const titleSpan = document.createElement('div');
        titleSpan.textContent = card.title;
        left.appendChild(titleSpan);

        const right = document.createElement('div');
        right.style.display = 'flex';
        right.style.alignItems = 'center';
        right.style.gap = '4px';

        if (state.navMode === 'category') {
          const wtag = document.createElement('span');
          wtag.className = 'toc-week-tag';
          wtag.textContent = 'w' + String(card.week).padStart(2, '0');
          right.appendChild(wtag);
        }

        if (state.done[card.id]) {
          const ck = document.createElement('span');
          ck.className = 'toc-status';
          ck.textContent = '✓';
          right.appendChild(ck);
        }

        if (state.bookmarks[card.id]) {
          const st = document.createElement('span');
          st.style.color = '#C05621';
          st.textContent = '★';
          right.appendChild(st);
        }

        btn.appendChild(left);
        btn.appendChild(right);

        btn.addEventListener('click', function () {
          selectCard(card.id);
          const sb = document.getElementById('sidebar');
          if (sb) sb.classList.remove('is-open');
        });

        navEl.appendChild(btn);
      });
    });
  }

  function renderCard(card) {
    const main = document.getElementById('card-stage');
    main.replaceChildren();

    const article = document.createElement('article');
    article.className = 'formula-card';

    // === Band 1: Header ===
    const band1 = document.createElement('section');
    band1.className = 'card-band band-header';

    const badges = document.createElement('div');
    badges.className = 'badge-row';

    const bWeek = document.createElement('span');
    bWeek.className = 'badge badge-navy';
    bWeek.textContent = 'w' + String(card.week).padStart(2, '0') + ' · ' + card.category;
    badges.appendChild(bWeek);

    if (card.stats) {
      const bStats = document.createElement('span');
      bStats.className = 'badge badge-accent num';
      bStats.textContent =
        '기출 ' + card.stats.total_appearances + '회 · 최근 ' + card.stats.last_year;
      badges.appendChild(bStats);
    }

    (card.mode || []).forEach(function (m) {
      const bm = document.createElement('span');
      bm.className = 'badge';
      bm.textContent = m;
      badges.appendChild(bm);
    });

    if (card.verified) {
      const bv = document.createElement('span');
      bv.className = 'badge badge-ok';
      bv.textContent = '✓ 수치 자동검산 통과';
      badges.appendChild(bv);
    }

    const h1 = document.createElement('h1');
    h1.className = 'card-title';
    h1.textContent = card.title;

    const qHook = document.createElement('p');
    qHook.className = 'card-question';
    qHook.textContent = '① 질문: ' + card.question;

    const usage = document.createElement('p');
    usage.className = 'card-usage';
    usage.textContent = '사용처: ' + (card.usage || '');

    const actions = document.createElement('div');
    actions.className = 'card-actions-bar';

    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'btn' + (state.done[card.id] ? ' active' : '');
    doneBtn.textContent = state.done[card.id] ? '✓ 이해 완료됨' : '이해 완료 표시';
    doneBtn.addEventListener('click', function () {
      state.done[card.id] = !state.done[card.id];
      saveProgress();
      updateProgressUI();
      renderSidebar();
      renderCard(card);
    });

    const bmBtn = document.createElement('button');
    bmBtn.type = 'button';
    bmBtn.className = 'btn' + (state.bookmarks[card.id] ? ' active' : '');
    bmBtn.textContent = state.bookmarks[card.id] ? '★ 북마크됨' : '☆ 북마크';
    bmBtn.addEventListener('click', function () {
      state.bookmarks[card.id] = !state.bookmarks[card.id];
      saveProgress();
      renderSidebar();
      renderCard(card);
    });

    const openWidgetBtn = document.createElement('button');
    openWidgetBtn.type = 'button';
    openWidgetBtn.className = 'btn';
    openWidgetBtn.textContent = '슬라이드 임베드용 단독 열기 ↗';
    openWidgetBtn.addEventListener('click', function () {
      if (card.visual && card.visual.widget) {
        window.open(card.visual.widget + '?embed=1', '_blank', 'noopener');
      }
    });

    actions.appendChild(doneBtn);
    actions.appendChild(bmBtn);
    actions.appendChild(openWidgetBtn);

    band1.appendChild(badges);
    band1.appendChild(h1);
    band1.appendChild(qHook);
    band1.appendChild(usage);
    band1.appendChild(actions);
    article.appendChild(band1);

    // === Band 2: Interactive Physics Lab ===
    const band2 = document.createElement('section');
    band2.className = 'card-band band-lab';

    const frameWrap = document.createElement('div');
    frameWrap.className = 'lab-frame-wrap';

    const iframe = document.createElement('iframe');
    iframe.className = 'lab-iframe';
    iframe.title = card.title + ' 인터랙티브 실험실';
    iframe.src = (card.visual && card.visual.widget ? card.visual.widget : '') + '?embed=1';
    frameWrap.appendChild(iframe);

    let videoEl = null;
    if (card.visual && card.visual.media_available) {
      videoEl = document.createElement('video');
      videoEl.src = card.visual.media_available;
      videoEl.controls = true;
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.hidden = true;
      videoEl.style.width = '100%';
      videoEl.style.maxHeight = '520px';
      videoEl.style.display = 'none';
      videoEl.style.background = '#FDFCF8';
      frameWrap.appendChild(videoEl);
    }

    const capBar = document.createElement('div');
    capBar.className = 'lab-caption-bar';

    const capLeft = document.createElement('span');
    capLeft.textContent = '② Canvas 물리 실험실 · 슬라이더·프리셋을 직접 조작해 보세요 (RevealJS 슬라이드 삽입 공용 위젯)';

    const capRight = document.createElement('span');
    capRight.className = 'lab-media-note';
    if (videoEl) {
      const tabCanvas = document.createElement('button');
      tabCanvas.type = 'button';
      tabCanvas.className = 'btn active';
      tabCanvas.textContent = 'Canvas 실험실';

      const tabVideo = document.createElement('button');
      tabVideo.type = 'button';
      tabVideo.className = 'btn';
      tabVideo.textContent = '🎬 애니메이션 영상 (6s 루프)';

      tabCanvas.addEventListener('click', function () {
        iframe.style.display = 'block';
        videoEl.style.display = 'none';
        videoEl.pause();
        tabCanvas.classList.add('active');
        tabVideo.classList.remove('active');
      });
      tabVideo.addEventListener('click', function () {
        iframe.style.display = 'none';
        videoEl.hidden = false;
        videoEl.style.display = 'block';
        videoEl.play().catch(function () {});
        tabVideo.classList.add('active');
        tabCanvas.classList.remove('active');
      });

      capRight.style.display = 'flex';
      capRight.style.gap = '6px';
      capRight.appendChild(tabCanvas);
      capRight.appendChild(tabVideo);
    } else {
      capRight.textContent = '애니메이션 슬롯: media/inbox/' + ((card.visual && card.visual.media_slot) || '');
    }

    capBar.appendChild(capLeft);
    capBar.appendChild(capRight);
    band2.appendChild(frameWrap);
    band2.appendChild(capBar);
    article.appendChild(band2);

    // === Band 3: Formula Anatomy & Linked Hover ===
    const band3 = document.createElement('section');
    band3.className = 'card-band band-formula';
    window.IHFormulaLink.renderFormulaBand(band3, card, iframe);
    article.appendChild(band3);

    // === Band 4: Variables & Unit Check ===
    const band4 = document.createElement('section');
    band4.className = 'card-band band-vars';

    const lbl4 = document.createElement('h3');
    lbl4.className = 'band-label';
    lbl4.textContent = '④ 인자·단위 표 & 단위 검산';
    band4.appendChild(lbl4);

    const table = document.createElement('table');
    table.className = 'var-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    ['기호', '의미', '단위', '기출 주의 · 오답 함정'].forEach(function (hText) {
      const th = document.createElement('th');
      th.textContent = hText;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    (card.variables || []).forEach(function (v) {
      const tr = document.createElement('tr');

      const tdSym = document.createElement('td');
      tdSym.className = 'var-sym';
      tdSym.textContent = v.sym;

      const tdName = document.createElement('td');
      tdName.textContent = v.name;

      const tdUnit = document.createElement('td');
      tdUnit.className = 'var-unit';
      tdUnit.textContent = v.unit;

      const tdWarn = document.createElement('td');
      tdWarn.className = 'var-warn';
      tdWarn.textContent = v.warn || '—';

      tr.appendChild(tdSym);
      tr.appendChild(tdName);
      tr.appendChild(tdUnit);
      tr.appendChild(tdWarn);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    band4.appendChild(table);

    if (card.unit_check) {
      const uc = document.createElement('div');
      uc.className = 'unit-check-bar';
      uc.textContent = '✓ 단위 검산: ' + card.unit_check;
      band4.appendChild(uc);
    }
    article.appendChild(band4);

    // === Band 5: Collapsible Step-by-Step Worked Example ===
    if (card.worked_example) {
      const band5 = document.createElement('section');
      band5.className = 'card-band band-steps';

      const lbl5 = document.createElement('h3');
      lbl5.className = 'band-label';
      lbl5.textContent = '⑤ 단계별 대표 예제 풀이 (한 단계씩 펼쳐 확인)';
      band5.appendChild(lbl5);

      const prompt = document.createElement('p');
      prompt.className = 'example-prompt';
      prompt.textContent = card.worked_example.prompt;
      band5.appendChild(prompt);

      const stepBtns = document.createElement('div');
      stepBtns.style.display = 'flex';
      stepBtns.style.gap = '8px';

      let revealed = 0;
      const steps = card.worked_example.steps || [];
      const stepNodes = [];

      const nextStepBtn = document.createElement('button');
      nextStepBtn.type = 'button';
      nextStepBtn.className = 'btn';
      nextStepBtn.textContent = '다음 단계 펼치기 (0/' + steps.length + ')';

      const allStepBtn = document.createElement('button');
      allStepBtn.type = 'button';
      allStepBtn.className = 'btn';
      allStepBtn.textContent = '전체 펼치기';

      function syncSteps() {
        stepNodes.forEach(function (li, i) {
          if (i < revealed) li.classList.remove('is-hidden');
          else li.classList.add('is-hidden');
        });
        nextStepBtn.textContent =
          revealed >= steps.length
            ? '풀이 접기'
            : '다음 단계 펼치기 (' + revealed + '/' + steps.length + ')';
      }

      nextStepBtn.addEventListener('click', function () {
        if (revealed >= steps.length) revealed = 0;
        else revealed += 1;
        syncSteps();
      });

      allStepBtn.addEventListener('click', function () {
        revealed = steps.length;
        syncSteps();
      });

      stepBtns.appendChild(nextStepBtn);
      stepBtns.appendChild(allStepBtn);
      band5.appendChild(stepBtns);

      const ol = document.createElement('ol');
      ol.className = 'step-list';
      steps.forEach(function (st, i) {
        const li = document.createElement('li');
        li.className = 'step-item is-hidden';

        const num = document.createElement('span');
        num.className = 'step-num';
        num.textContent = 'STEP ' + (i + 1);

        const txt = document.createElement('span');
        txt.textContent = st;

        li.appendChild(num);
        li.appendChild(txt);
        stepNodes.push(li);
        ol.appendChild(li);
      });
      band5.appendChild(ol);
      article.appendChild(band5);
    }

    // === Band 6: Exam Traps ===
    if (card.traps && card.traps.length > 0) {
      const band6 = document.createElement('section');
      band6.className = 'card-band band-traps';

      const lbl6 = document.createElement('h3');
      lbl6.className = 'band-label';
      lbl6.textContent = '⑥ 기출 변형 · 단골 함정 체크';
      band6.appendChild(lbl6);

      const ul = document.createElement('ul');
      ul.className = 'trap-list';
      card.traps.forEach(function (t) {
        const li = document.createElement('li');
        li.className = 'trap-item';
        li.textContent = '⚠ ' + t;
        ul.appendChild(li);
      });
      band6.appendChild(ul);
      article.appendChild(band6);
    }

    // === Band 7: Linked Quizzes ===
    const band7 = document.createElement('section');
    band7.className = 'card-band band-quiz';
    window.IHQuizRunner.renderQuizBand(band7, card, function () {
      // Optional hook when user answers correctly
    });
    article.appendChild(band7);

    main.appendChild(article);
  }

  function selectCard(cardId) {
    if (cardId === 'app_a' || cardId === 'app_b' || cardId === 'app_c') {
      state.activeId = cardId;
      window.history.replaceState(null, '', '#' + cardId);
      renderSidebar();
      const main = document.getElementById('card-stage');
      main.replaceChildren();
      const cardsById = new Map();
      data.cards.forEach(function (c) { cardsById.set(c.id, c); });
      if (window.IHAppendix) {
        if (cardId === 'app_a') window.IHAppendix.renderAppA(main, cardsById, selectCard);
        else if (cardId === 'app_b') window.IHAppendix.renderAppB(main, data.cards, selectCard);
        else window.IHAppendix.renderAppC(main, data.cards, selectCard);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const found =
      data.cards.find(function (c) {
        return c.id === cardId;
      }) || data.cards[0];
    if (!found) return;
    state.activeId = found.id;
    window.history.replaceState(null, '', '#' + encodeURIComponent(found.id));
    renderSidebar();
    renderCard(found);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function bindGlobalUI() {
    const searchEl = document.getElementById('search-input');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.query = searchEl.value;
        renderSidebar();
      });
    }

    const weekTab = document.getElementById('nav-week-btn');
    const catTab = document.getElementById('nav-cat-btn');
    if (weekTab && catTab) {
      weekTab.addEventListener('click', function () {
        state.navMode = 'week';
        weekTab.classList.add('active');
        catTab.classList.remove('active');
        renderSidebar();
      });
      catTab.addEventListener('click', function () {
        state.navMode = 'category';
        catTab.classList.add('active');
        weekTab.classList.remove('active');
        renderSidebar();
      });
    }

    const blankBtn = document.getElementById('btn-blank-mode');
    if (blankBtn) {
      blankBtn.addEventListener('click', function () {
        const on = document.body.classList.toggle('blank-mode');
        blankBtn.classList.toggle('active', on);
        blankBtn.textContent = on ? '암기 빈칸 모드 ON' : '암기 빈칸 모드';
        if (!on) {
          document.querySelectorAll('.is-revealed').forEach(function (el) {
            el.classList.remove('is-revealed');
          });
        }
      });
    }

    const presentBtn = document.getElementById('btn-present-mode');
    if (presentBtn) {
      presentBtn.addEventListener('click', function () {
        const on = document.body.classList.toggle('present-mode');
        presentBtn.classList.toggle('active', on);
        presentBtn.textContent = on ? '발표 모드 종료' : '발표 모드 ⛶';
      });
    }

    const printBtn = document.getElementById('btn-print');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    const menuBtn = document.getElementById('btn-mobile-menu');
    const sidebar = document.getElementById('sidebar');
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', function () {
        sidebar.classList.toggle('is-open');
      });
    }
  }

  loadProgress();
  bindGlobalUI();
  updateProgressUI();

  window.addEventListener('hashchange', function () {
    const h = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
    if (h && h !== state.activeId) {
      selectCard(h);
    }
  });

  const initialHash = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
  selectCard(initialHash || 'w10_dalla_valle');
})();
