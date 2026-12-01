/**
 * quiz-runner.js — Safe DOM quiz renderer with instant grading & explanation.
 * Strictly avoids innerHTML.
 */
(function (global) {
  'use strict';

  const CIRCLED = ['①', '②', '③', '④', '⑤'];

  function renderQuizBand(container, card, onQuizSolved) {
    const label = document.createElement('h3');
    label.className = 'band-label';

    if (card.public_mode || !card.quizzes || card.quizzes.length === 0) {
      label.textContent = '⑦ 연결 기출 문제은행 (수강생 전용)';
      container.appendChild(label);

      const box = document.createElement('div');
      box.className = 'quiz-card';

      const msg = document.createElement('p');
      msg.className = 'quiz-stem';
      const countTxt =
        card.stats && card.stats.total_appearances
          ? '이 공식은 기출에서 총 ' + card.stats.total_appearances + '회(최근 ' + card.stats.last_year + '년) 출제되었습니다.'
          : '이 공식과 연결된 기출 문항을 문제은행에서 풀 수 있습니다.';
      msg.textContent = countTxt;

      const sub = document.createElement('p');
      sub.className = 'card-usage';
      sub.style.marginBottom = '12px';
      sub.textContent = '공개 배포본에는 문제은행 저작권·비공개 정책에 따라 기출 원문을 싣지 않습니다. 수강생 전용 문제은행에서 바로 풀어 보세요.';

      const link = document.createElement('a');
      link.className = 'btn active';
      link.href = card.quizbank_url || '/quizbank/ih/';
      link.target = '_blank';
      link.rel = 'noopener';
      link.style.textDecoration = 'none';
      link.textContent = '수강생 문제은행(/quizbank/ih/)에서 기출 풀기 ↗';

      box.appendChild(msg);
      box.appendChild(sub);
      box.appendChild(link);
      container.appendChild(box);
      return;
    }

    label.textContent = '⑦ 연결 기출 바로 풀기 (qbank 정선 문항)';
    container.appendChild(label);

    const list = document.createElement('div');
    list.className = 'quiz-list';

    (card.quizzes || []).forEach(function (q, idx) {
      const qBox = document.createElement('div');
      qBox.className = 'quiz-card';

      const meta = document.createElement('div');
      meta.className = 'quiz-meta';
      meta.textContent = 'Q' + (idx + 1) + ' · ' + (q.source || q.uid);

      const stem = document.createElement('p');
      stem.className = 'quiz-stem';
      stem.textContent = q.stem;

      const optsWrap = document.createElement('div');
      optsWrap.className = 'quiz-options';

      const expl = document.createElement('div');
      expl.className = 'quiz-expl';
      expl.hidden = true;

      const buttons = [];
      (q.options || []).forEach(function (optText, oi) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-opt';
        btn.textContent = (CIRCLED[oi] || (oi + 1) + '.') + ' ' + optText;

        btn.addEventListener('click', function () {
          buttons.forEach(function (b, bi) {
            b.classList.remove('is-correct', 'is-wrong');
            if (bi === q.answer) {
              b.classList.add('is-correct');
            }
          });
          if (oi !== q.answer) {
            btn.classList.add('is-wrong');
          } else if (onQuizSolved) {
            onQuizSolved(card.id, q.uid);
          }

          expl.hidden = false;
          const prefix = oi === q.answer ? '정답입니다! ' : '오답입니다. 정답은 ' + (CIRCLED[q.answer] || (q.answer + 1)) + '입니다. ';
          expl.textContent = prefix + (q.explanation || '');
        });

        buttons.push(btn);
        optsWrap.appendChild(btn);
      });

      qBox.appendChild(meta);
      qBox.appendChild(stem);
      qBox.appendChild(optsWrap);
      qBox.appendChild(expl);
      list.appendChild(qBox);
    });

    container.appendChild(list);
  }

  global.IHQuizRunner = Object.freeze({
    renderQuizBand
  });
})(window);
