/**
 * appendix-views.js — Safe DOM renderers for Appendix A (Confusing Pairs),
 * Appendix B ([quiz] Exam-Only Formulas), and Appendix C (Full A4 Print Cheatsheet).
 * Strictly avoids innerHTML.
 */
(function (global) {
  'use strict';

  const CONFUSING_PAIRS = [
    {
      left: '소음 Dose = ∑(Cᵢ/Tᵢ) × 100 (%)',
      right: '혼합물 EI = ∑(Cᵢ/Tᵢ) (무차원)',
      diff: '기호 Cᵢ·Tᵢ가 같아 가장 많이 혼동! 소음은 "시간의 비(%)", 혼합물은 "농도의 비(≤1)"',
      links: ['w06_noise_dose', 'w03_mixture_ei_tlvmix']
    },
    {
      left: '24.45 L/mol (25℃ 농도환산)',
      right: '24.1 L/mol (21℃ 환기) · 22.4 (0℃)',
      diff: '문제의 온도(25℃ vs 21℃ vs 20℃ 24.04 vs 0℃ 22.4)를 먼저 확인하고 몰부피 선택',
      links: ['w02_ppm_mgm3', 'w09_dilution_derivation']
    },
    {
      left: '20 log₁₀(P/P₀) · 20 log(a/a₀)',
      right: '10 log₁₀(W/W₀) · 10 log(I/I₀)',
      diff: '진폭량(음압·가속도)은 제곱이 에너지 → 20 log (2배=+6 dB). 에너지량(파워·세기)은 10 log (2배=+3 dB)',
      links: ['w06_spl_pwl_wavelength', 'w06_db_addition']
    },
    {
      left: '희석환기 Q [m³/min] (G가 L/min)',
      right: '열·CO₂·수분 환기 Q [m³/hr]',
      diff: '단위 함정 1위! 희석환기에서 G가 L/hr이면 ÷60, 외부식 후드 m³/s→m³/min이면 ×60',
      links: ['w09_dilution_derivation', 'w09_five_ventilation_decay']
    },
    {
      left: '희석 안전계수 K (3~10, 분자에 곱함)',
      right: '폭발 안전계수 B (0.25, 분모 LEL에 곱함)',
      diff: '둘 다 안전 여유지만 위치가 반대 — K는 곱해서 키우고, B=0.25는 LEL의 25% 이하로 분모를 줄여 Q를 4배 키움',
      links: ['w09_dilution_derivation', 'w09_five_ventilation_decay']
    },
    {
      left: '공시료(Blank) = 빼기 (−)',
      right: '탈착효율(DE) · 회수율 = 나누기 (÷)',
      diff: '바탕 오염(공시료)은 걷어내고(−), 용매로 못 떼어낸 몫(DE<1)은 원래 양을 복원하려고 나눈다(÷)',
      links: ['w02_sorbent_breakthrough']
    },
    {
      left: '점음원 구면 4πr² (−6 dB/2배)',
      right: '반구면 2πr² (+3 dB) · 선음원 2πrL (−3 dB)',
      diff: '바닥 위 반자유공간(반구면)은 2πr²로 나눠 구면파의 2배! 선음원은 원통면이라 거리 2배에 −3 dB',
      links: ['w06_db_addition']
    },
    {
      left: '등유속 상당직경 2ab / (a+b)',
      right: '등유량 상당직경 1.30(ab)^0.625/(a+b)^0.25',
      diff: '수력직경 기준은 2ab/(a+b), 동일 풍량·마찰손실(Huebscher) 기준은 지수식 사용',
      links: ['w10_duct_friction_32x']
    },
    {
      left: 'Brief & Scala RF = (8/h)×((24−h)/16)',
      right: 'OSHA 보정법 RF = 8/h',
      diff: 'Brief & Scala는 회복시간 감소((24−h)/16)까지 이중 보정 → OSHA보다 항상 더 엄격(낮은 기준)',
      links: ['w03_brief_scala_osha']
    },
    {
      left: '도수율 = 건수/근로시간 × 10⁶',
      right: '강도율 = 손실일수/근로시간 × 10³ · 연천인율 = 사람수/근로자 × 10³',
      diff: '한 사고에서 2명이 다치면 도수율은 +1건, 연천인율은 +2명! 휴업일수만 ×(300/365) 환산',
      links: ['w01_accident_rates']
    }
  ];

  function renderAppA(container, cardsById, onSelectCard) {
    const art = document.createElement('article');
    art.className = 'formula-card';

    const head = document.createElement('section');
    head.className = 'card-band band-header';
    const b = document.createElement('span');
    b.className = 'badge badge-accent';
    b.textContent = '부록 A · 시험 직전 필수 대비표';
    const h1 = document.createElement('h1');
    h1.className = 'card-title';
    h1.textContent = '헷갈리는 공식 짝 10선 비교기';
    const sub = document.createElement('p');
    sub.className = 'card-usage';
    sub.textContent = '기출에서 선지를 서로 바꿔치기해 출제하는 단골 혼동 쌍만 모았습니다. 카드를 클릭하면 해당 인터랙티브 실험실로 바로 이동합니다.';
    head.appendChild(b);
    head.appendChild(h1);
    head.appendChild(sub);
    art.appendChild(head);

    const body = document.createElement('section');
    body.className = 'card-band';
    const grid = document.createElement('div');
    grid.className = 'pair-grid';

    CONFUSING_PAIRS.forEach(function (pair, idx) {
      const item = document.createElement('div');
      item.className = 'pair-card';

      const row = document.createElement('div');
      row.className = 'pair-vs-row';
      const lBox = document.createElement('div');
      lBox.className = 'pair-side pair-left';
      lBox.textContent = (idx + 1) + '. ' + pair.left;
      const vs = document.createElement('span');
      vs.className = 'pair-vs-badge';
      vs.textContent = 'VS';
      const rBox = document.createElement('div');
      rBox.className = 'pair-side pair-right';
      rBox.textContent = pair.right;
      row.appendChild(lBox);
      row.appendChild(vs);
      row.appendChild(rBox);

      const diff = document.createElement('p');
      diff.className = 'pair-diff';
      diff.textContent = pair.diff;

      const linksRow = document.createElement('div');
      linksRow.className = 'pair-links';
      pair.links.forEach(function (cid) {
        const target = cardsById.get(cid);
        if (!target) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn';
        btn.textContent = 'w' + String(target.week).padStart(2, '0') + ' ' + target.title + ' →';
        btn.addEventListener('click', function () { onSelectCard(cid); });
        linksRow.appendChild(btn);
      });

      item.appendChild(row);
      item.appendChild(diff);
      item.appendChild(linksRow);
      grid.appendChild(item);
    });

    body.appendChild(grid);
    art.appendChild(body);
    container.appendChild(art);
  }

  function renderAppB(container, allCards, onSelectCard) {
    const quizCards = allCards.filter(function (c) {
      const tags = c.source_tags || [];
      return tags.indexOf('quiz') !== -1 && tags.indexOf('슬라이드') === -1;
    });
    const highFreq = allCards
      .slice()
      .sort(function (a, b) {
        return ((b.stats && b.stats.total_appearances) || 0) - ((a.stats && a.stats.total_appearances) || 0);
      });

    const art = document.createElement('article');
    art.className = 'formula-card';

    const head = document.createElement('section');
    head.className = 'card-band band-header';
    const b = document.createElement('span');
    b.className = 'badge badge-accent';
    b.textContent = '부록 B · 기출 출제 빈도 & 슬라이드 미수록 [quiz] 공식';
    const h1 = document.createElement('h1');
    h1.className = 'card-title';
    h1.textContent = '기출 빈출 TOP 공식 & [quiz] 전용 모아보기';
    const sub = document.createElement('p');
    sub.className = 'card-usage';
    sub.textContent = '기사·산업기사·산업보건지도사 기출 출제 횟수 순위와, 슬라이드에 빠져 놓치기 쉬운 기출 전용 공식을 한눈에 점검합니다.';
    head.appendChild(b);
    head.appendChild(h1);
    head.appendChild(sub);
    art.appendChild(head);

    if (quizCards.length > 0) {
      const s1 = document.createElement('section');
      s1.className = 'card-band';
      const lbl1 = document.createElement('h3');
      lbl1.className = 'band-label';
      lbl1.textContent = '슬라이드 미수록 · 기출 전용 [quiz] 공식 (' + quizCards.length + '종)';
      s1.appendChild(lbl1);
      s1.appendChild(buildSummaryTable(quizCards, onSelectCard));
      art.appendChild(s1);
    }

    const s2 = document.createElement('section');
    s2.className = 'card-band';
    const lbl2 = document.createElement('h3');
    lbl2.className = 'band-label';
    lbl2.textContent = '전체 공식 기출 출제 빈도 순위 (' + highFreq.length + '종)';
    s2.appendChild(lbl2);
    s2.appendChild(buildSummaryTable(highFreq, onSelectCard));
    art.appendChild(s2);

    container.appendChild(art);
  }

  function buildSummaryTable(cards, onSelectCard) {
    const table = document.createElement('table');
    table.className = 'var-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    ['주차', '공식 카드', '빈도 (최근)', '핵심 질문', '바로가기'].forEach(function (h) {
      const th = document.createElement('th');
      th.textContent = h;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    cards.forEach(function (c) {
      const tr = document.createElement('tr');
      const tdW = document.createElement('td');
      tdW.className = 'var-sym';
      tdW.textContent = 'w' + String(c.week).padStart(2, '0');

      const tdT = document.createElement('td');
      tdT.textContent = c.title;

      const tdS = document.createElement('td');
      tdS.className = 'var-unit num';
      tdS.textContent = c.stats
        ? c.stats.total_appearances + '회 (' + c.stats.last_year + ')'
        : '—';

      const tdQ = document.createElement('td');
      tdQ.textContent = c.question;

      const tdBtn = document.createElement('td');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn';
      btn.textContent = '열기';
      btn.addEventListener('click', function () { onSelectCard(c.id); });
      tdBtn.appendChild(btn);

      tr.appendChild(tdW);
      tr.appendChild(tdT);
      tr.appendChild(tdS);
      tr.appendChild(tdQ);
      tr.appendChild(tdBtn);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    return table;
  }

  function formulaPartsToText(parts) {
    return (parts || []).map(function (p) {
      if (p.kind === 'frac') {
        return '(' + formulaPartsToText(p.num) + ') / (' + formulaPartsToText(p.den) + ')';
      }
      if (p.kind === 'sup') return '^(' + (p.text || '') + ')';
      return p.text || '';
    }).join('');
  }

  function renderAppC(container, allCards, onSelectCard) {
    const art = document.createElement('article');
    art.className = 'formula-card';

    const head = document.createElement('section');
    head.className = 'card-band band-header';
    const b = document.createElement('span');
    b.className = 'badge badge-ok';
    b.textContent = '부록 C · A4 시험 직전 전체 공식 요약집 (' + allCards.length + '종)';
    const h1 = document.createElement('h1');
    h1.className = 'card-title';
    h1.textContent = '전 주차(w01~w14) 공식 · 단위검산 · 1순위 함정 치트시트';
    const sub = document.createElement('p');
    sub.className = 'card-usage';
    sub.textContent = '상단 [A4 인쇄] 버튼을 누르면 시험 직전 들고 다닐 수 있는 깔끔한 인쇄본으로 출력됩니다.';
    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'btn active';
    printBtn.style.marginTop = '10px';
    printBtn.textContent = '🖨️ 이 요약집 바로 A4 인쇄하기';
    printBtn.addEventListener('click', function () { window.print(); });
    head.appendChild(b);
    head.appendChild(h1);
    head.appendChild(sub);
    head.appendChild(printBtn);
    art.appendChild(head);

    const body = document.createElement('section');
    body.className = 'card-band';
    const table = document.createElement('table');
    table.className = 'var-table cheatsheet-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    ['주차', '공식명', '핵심 식', '단위 검산 & 대표 함정'].forEach(function (h) {
      const th = document.createElement('th');
      th.textContent = h;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    allCards.forEach(function (c) {
      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      tr.addEventListener('click', function () { onSelectCard(c.id); });

      const tdW = document.createElement('td');
      tdW.className = 'var-sym';
      tdW.textContent = 'w' + String(c.week).padStart(2, '0');

      const tdT = document.createElement('td');
      tdT.style.fontWeight = '700';
      tdT.textContent = c.title;

      const tdF = document.createElement('td');
      tdF.className = 'var-unit';
      tdF.style.whiteSpace = 'normal';
      tdF.textContent = formulaPartsToText(c.formula_parts);

      const tdN = document.createElement('td');
      const trap = (c.traps && c.traps[0]) ? '⚠ ' + c.traps[0] : '';
      const uc = c.unit_check ? '✓ ' + c.unit_check : '';
      tdN.textContent = [uc, trap].filter(Boolean).join('  |  ');

      tr.appendChild(tdW);
      tr.appendChild(tdT);
      tr.appendChild(tdF);
      tr.appendChild(tdN);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    body.appendChild(table);
    art.appendChild(body);
    container.appendChild(art);
  }

  global.IHAppendix = Object.freeze({
    renderAppA,
    renderAppB,
    renderAppC
  });
})(window);
