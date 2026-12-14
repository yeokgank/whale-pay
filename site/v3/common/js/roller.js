/* 자동으로 넘어가는 배너. 슬라이드마다 data-ms 로 머무는 시간을 정한다 */
const DEFAULT_MS = 5000;
const SWIPE_PX = 40;
const canHover = matchMedia('(hover: hover)').matches; // 터치 화면은 누른 뒤에도 :hover 가 남는다
const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const NAV_ICON = '<svg viewBox="0 0 14 14" aria-hidden="true"><path class="is-pause" d="M3 2h3v10H3zM8 2h3v10H8z"/><path class="is-play" d="M3 1.500 12 7l-9 5.500z"/></svg>';

export const initRoller = (root) => {
  const slides = [...root.querySelectorAll('.roller-slide')];
  const nav = root.querySelector('.roller-nav');
  nav.innerHTML = `${slides.map((_, i) => `<button class="roller-dot" type="button" aria-label="${i + 1}번 배너 보기"></button>`).join('')}<button class="roller-pause" type="button" aria-label="자동 넘김 멈춤">${NAV_ICON}</button>`;
  const dots = [...nav.querySelectorAll('.roller-dot')];
  const pause = nav.querySelector('.roller-pause');

  let index = 0;
  let timer = 0;
  let isPaused = isReduced;

  const schedule = () => {
    clearTimeout(timer);
    const isHeld = isPaused || document.hidden || (canHover && root.matches(':hover')) || root.querySelector(':focus-visible');
    if (!isHeld) timer = setTimeout(() => show(index + 1), Number(slides[index].dataset.ms) || DEFAULT_MS);
  };
  const show = (next) => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-on', i === index);
      slide.inert = i !== index;
    });
    dots.forEach((dot, i) => (i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current')));
    schedule();
  };
  const setPaused = (value) => {
    isPaused = value;
    pause.setAttribute('aria-pressed', String(value));
    schedule();
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  pause.addEventListener('click', () => setPaused(!isPaused));
  let startX = 0;
  root.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => {
    const moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > SWIPE_PX) show(index + (moved < 0 ? 1 : -1));
  }, { passive: true });
  // focusout 시점에는 아직 포커스가 남아 있어 다음 틱에 다시 잰다
  ['mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach((type) => root.addEventListener(type, () => setTimeout(schedule)));
  document.addEventListener('visibilitychange', schedule);

  setPaused(isPaused);
  show(0);
};
