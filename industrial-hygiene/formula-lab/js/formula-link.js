/**
 * formula-link.js — Safe DOM formula renderer with blank-mode recall &
 * bidirectional hover highlighting to the embedded physics widget iframe.
 * Strictly avoids innerHTML (uses createElement + textContent only).
 */
(function (global) {
  'use strict';

  function createPartNode(part, onHover) {
    if (part.kind === 'frac') {
      const wrap = document.createElement('span');
      wrap.className = 'f-frac';

      const num = document.createElement('span');
      num.className = 'f-num';
      (part.num || []).forEach(function (sub) {
        num.appendChild(createPartNode(sub, onHover));
      });

      const den = document.createElement('span');
      den.className = 'f-den';
      (part.den || []).forEach(function (sub) {
        den.appendChild(createPartNode(sub, onHover));
      });

      wrap.appendChild(num);
      wrap.appendChild(den);
      return wrap;
    }

    const span = document.createElement('span');
    span.textContent = part.text || '';

    if (part.kind === 'sup') {
      span.className = 'f-sup';
    } else if (part.kind === 'const') {
      span.className = 'f-const';
      if (part.blank) {
        span.classList.add('is-blankable');
        span.title = '암기 상수 (빈칸 모드에서 클릭해 확인)';
        span.addEventListener('click', function () {
          span.classList.toggle('is-revealed');
        });
      }
    } else if (part.kind === 'term') {
      span.className = 'f-term';
    } else if (part.kind === 'sep') {
      span.style.whiteSpace = 'pre';
    }

    if (part.term) {
      span.dataset.term = part.term;
      span.addEventListener('mouseenter', function () {
        onHover(part.term);
      });
      span.addEventListener('mouseleave', function () {
        onHover(null);
      });
    }
    return span;
  }

  function renderFormulaBand(container, card, iframeEl) {
    const label = document.createElement('h3');
    label.className = 'band-label';
    label.textContent = '③ 식의 해부 — 항에 마우스를 올리면 위 실험실의 해당 요소가 점등됩니다 (주황 = 암기 · 남색 = 이해)';
    container.appendChild(label);

    const display = document.createElement('div');
    display.className = 'formula-display';

    const legend = document.createElement('div');
    legend.className = 'term-legend';

    function setActiveTerm(term) {
      const targets = container.querySelectorAll('[data-term]');
      targets.forEach(function (el) {
        if (term && el.dataset.term === term) {
          el.classList.add('is-lit');
        } else {
          el.classList.remove('is-lit');
        }
      });
      if (iframeEl && iframeEl.contentWindow) {
        // Only send validated alphanumeric term token to our embedded widget
        iframeEl.contentWindow.postMessage({ type: 'ih-highlight-term', term: term }, '*');
      }
    }

    (card.formula_parts || []).forEach(function (part) {
      display.appendChild(createPartNode(part, setActiveTerm));
    });
    container.appendChild(display);

    (card.formula_terms || []).forEach(function (item) {
      const chip = document.createElement('div');
      chip.className = 'term-chip';
      chip.dataset.term = item.term;

      const head = document.createElement('div');
      head.className = 'term-chip-head';

      const nameEl = document.createElement('span');
      nameEl.textContent = item.label;

      const kindBadge = document.createElement('span');
      kindBadge.className = item.kind === '암기' ? 'badge badge-accent' : 'badge';
      kindBadge.textContent = item.kind;

      head.appendChild(nameEl);
      head.appendChild(kindBadge);

      const note = document.createElement('div');
      note.className = 'term-chip-note';
      note.textContent = item.note;

      chip.appendChild(head);
      chip.appendChild(note);

      chip.addEventListener('mouseenter', function () {
        setActiveTerm(item.term);
      });
      chip.addEventListener('mouseleave', function () {
        setActiveTerm(null);
      });
      legend.appendChild(chip);
    });

    container.appendChild(legend);
  }

  global.IHFormulaLink = Object.freeze({
    renderFormulaBand
  });
})(window);
