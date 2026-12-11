/* 메인 배너 로고 인트로 반복 재생
   마지막 애니메이션(문구 등장)이 끝나면 data-intro-loop(ms) 동안 보여 주고,
   살짝 사라진 뒤 모든 애니메이션을 처음부터 다시 재생한다. */
(() => {
  'use strict';

  const FADE_MS = 450;
  const HOLD_FALLBACK_MS = 2500;
  const LAST_ANIMATION = 'intro-rise';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-intro-loop]').forEach((banner) => {
    const hold = Number(banner.dataset.introLoop) || HOLD_FALLBACK_MS;
    let timer = 0;

    const restart = () => {
      banner.getAnimations({ subtree: true }).forEach((animation) => {
        animation.cancel();
        animation.play();
      });
      banner.classList.remove('is-out');
    };

    const scheduleNext = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        banner.classList.add('is-out');
        timer = setTimeout(restart, FADE_MS);
      }, hold);
    };

    banner.addEventListener('animationend', (event) => {
      if (event.animationName === LAST_ANIMATION) scheduleNext();
    });
  });
})();
