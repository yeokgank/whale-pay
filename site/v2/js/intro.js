/* 서비스 소개 패널: 위치 이동(왼쪽 열 ↔ 소개 탭), 장면 순환, 이용 단계 하이라이트 */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const SCENE_MS = 3000;
const STEP_MS = 3200;
const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 순서는 화면의 .stage-photo, .groups 항목과 같다
const SCENES = [
  { word: '임대료', state: '결제 완료', push: 'OO상가 101호 임대료 OOO원이 카드로 결제됐어요', contract: 'OO상가 101호 임대료' },
  { word: '인테리어 잔금', state: '송금 접수', push: '매장 인테리어 잔금 송금이 접수됐어요', contract: '매장 인테리어 잔금' },
  { word: '직원 급여', state: '송금 완료', push: '12월 직원 급여가 받는 분 계좌로 송금됐어요', contract: '12월 직원 급여' },
  { word: '매입대금', state: '결제 승인', push: 'OO상사 매입대금 결제가 승인됐어요', contract: 'OO상사 매입대금' },
  { word: '학원비', state: '결제 완료', push: 'OO학원 수강료 OOO원이 카드로 결제됐어요', contract: 'OO학원 수강료' },
];

const intro = $('#intro-body');

// 마우스를 올렸거나 화면에 보이지 않으면 쉰다
const autoplay = (el, delay, next) => {
  if (isReduced) return () => {};
  const timer = setInterval(() => {
    if (!document.hidden && el.offsetParent && !el.matches(':hover')) next();
  }, delay);
  return () => clearInterval(timer);
};

const initPlacement = () => {
  const wide = matchMedia('(min-width: 1160px)');
  const place = () => {
    (wide.matches ? $('#aside') : $('#panel-intro')).append(intro);
    // 넓은 화면에는 소개 탭이 없으므로 홈으로 돌린다
    if (wide.matches && !$('#panel-intro').hidden) $('#tab-home').click();
  };
  wide.addEventListener('change', place);
  place();
};

const initScenes = () => {
  const lead = $('.lead', intro);
  const photos = $$('.stage-photo', lead);
  const groups = $$('.groups .list-row', lead);
  const slots = { word: $('[data-scene="word"]', lead), state: $('[data-scene="state"]', lead), push: $('[data-scene="push"]', lead), contract: $('[data-scene="contract"]', lead) };
  const movers = [slots.word, $('.push', lead), slots.contract];
  let index = 0;

  const show = (i) => {
    index = i % SCENES.length;
    Object.entries(slots).forEach(([key, el]) => { el.textContent = SCENES[index][key]; });
    photos.forEach((el, n) => el.classList.toggle('is-active', n === index));
    groups.forEach((el) => el.classList.toggle('is-active', Number(el.dataset.scene) === index));
    movers.forEach((el) => {
      el.classList.remove('is-swapping');
      void el.offsetWidth; // 애니메이션 다시 시작
      el.classList.add('is-swapping');
    });
  };
  autoplay(lead, SCENE_MS, () => show(index + 1));
};

const initSteps = () => {
  const steps = $$('.walk button', intro);
  let index = 0;
  const show = (i) => {
    index = i % steps.length;
    steps.forEach((el, n) => (n === index ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current')));
  };
  const stop = autoplay($('.walk', intro), STEP_MS, () => show(index + 1));
  steps.forEach((el, i) => el.addEventListener('click', () => { stop(); show(i); }));
};

initPlacement();
initScenes();
initSteps();
