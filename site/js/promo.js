/* =========================================================
   좌측 서비스 소개 패널 롤링
   1. 대표 문구 키워드 순환 (임대료 → 직원 급여 → ...)
      + 히어로 비주얼 (휴대폰 사진, 계약 카드, 비용 유형 세로 롤링)
   2. 이용 단계 자동 하이라이트 (클릭하면 해당 단계로 이동)
   ========================================================= */
(() => {
  'use strict';

  const aside = document.querySelector('.promo-aside');
  // 1280px 미만에서는 패널이 숨겨지므로 아무것도 하지 않는다
  if (!aside || getComputedStyle(aside).display === 'none') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LEAVE_MS = 450;

  /**
   * 일정 간격으로 next() 를 부르는 타이머. 마우스를 올리거나 탭이 안 보이면 멈춘다.
   * @param {HTMLElement} el
   * @param {number} delay
   * @param {() => void} next
   */
  const autoplay = (el, delay, next) => {
    let timer = null;
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      if (prefersReducedMotion || timer) return;
      timer = setInterval(next, delay);
    };
    el.addEventListener('mouseenter', stop);
    el.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
    return { stop, start };
  };

  /* ---------- 1. 대표 문구 키워드 순환 ---------- */
  document.querySelectorAll('[data-rotate]').forEach((stack) => {
    const words = [...stack.children];
    if (words.length < 2) return;
    let index = words.findIndex((w) => w.classList.contains('is-active'));
    if (index < 0) index = 0;

    const next = () => {
      const current = words[index];
      index = (index + 1) % words.length;
      current.classList.remove('is-active');
      current.classList.add('is-leaving');
      setTimeout(() => current.classList.remove('is-leaving'), LEAVE_MS);
      words[index].classList.add('is-active');
    };

    autoplay(stack.closest('.pa-hero') || stack, Number(stack.dataset.rotate) || 2200, next);
  });

  /* ---------- 1-2. 히어로 비주얼 (사진 · 계약 카드 · 비용 유형을 같은 순서로) ---------- */
  document.querySelectorAll('[data-visual]').forEach((visual) => {
    const photoTrack = visual.querySelector('.pa-photo-track');
    const contracts = [...visual.querySelectorAll('.pa-contract')];
    const pushes = [...visual.querySelectorAll('.pa-push')];
    const typesTrack = visual.querySelector('.pa-types-track');
    const count = contracts.length;
    if (!photoTrack || !typesTrack || count < 2) return;
    let index = 0;

    // 보이던 항목은 빠지고(is-leaving) 다음 항목이 들어온다(is-active)
    const swap = (items, from, to) => {
      if (!items[from] || !items[to]) return;
      items[from].classList.remove('is-active');
      items[from].classList.add('is-leaving');
      setTimeout(() => items[from].classList.remove('is-leaving'), LEAVE_MS);
      items[to].classList.add('is-active');
    };

    const next = () => {
      const prev = index;
      index = (index + 1) % count;
      photoTrack.style.transform = `translateX(-${index * 100}%)`;
      typesTrack.style.transform = `translateY(-${index * typesTrack.children[0].offsetHeight}px)`;
      swap(contracts, prev, index);
      swap(pushes, prev, index);
    };

    autoplay(visual.closest('.pa-hero') || visual, Number(visual.dataset.visual) || 3000, next);
  });

  /* ---------- 2. 이용 단계 하이라이트 ---------- */
  document.querySelectorAll('[data-steps]').forEach((list) => {
    const items = [...list.children];
    const wrap = list.closest('.pa-steps-wrap');
    const visualNum = wrap?.querySelector('[data-step-visual]');
    const visualLabel = wrap?.querySelector('[data-step-label]');
    let index = Math.max(items.findIndex((li) => li.classList.contains('is-active')), 0);

    const show = (i) => {
      index = (i + items.length) % items.length;
      items.forEach((li, n) => li.classList.toggle('is-active', n === index));
      if (visualNum) visualNum.textContent = String(index + 1);
      if (visualLabel) visualLabel.textContent = items[index].querySelector('strong')?.textContent ?? '';
    };

    const player = autoplay(wrap || list, Number(list.dataset.steps) || 3200, () => show(index + 1));

    items.forEach((li, i) => {
      li.tabIndex = 0;
      li.setAttribute('role', 'button');
      const pick = () => { player.stop(); show(i); };
      li.addEventListener('click', pick);
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    show(index);
  });
})();
