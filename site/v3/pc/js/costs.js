/* 비용 유형 카드: 주기 필터, 좌우 넘김, 카드 디자인 자동 전환 */
import { CYCLES, DOCS } from '../../../v2/js/data.js?v=3';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ALL = '전체';
const canHover = matchMedia('(hover: hover)').matches;
const PER_PAGE = 5;
const TICK_MS = 640; // 한 칸씩 차례로 바뀌므로 카드 한 장은 TICK_MS × PER_PAGE 마다 바뀐다
const TURN_MS = 850; // css/costs.css 의 가장 긴 전환(flip .8s)보다 조금 길게
const MOTIONS = ['wipe', 'circle', 'flip', 'slide', 'blinds']; // 한 화면의 다섯 장이 서로 다르게 움직인다
const CYCLE_CLASS = { '한 번': 'is-once', '필요할 때': 'is-need' };

// desc: 카드 아래 설명, slogan: 카드 두 번째 면의 큰 글자
const COPY = {
  rent: { desc: '매달 내는 월세를<br>카드로', slogan: '월세도<br>카드로' },
  wage: { desc: '직원 급여와<br>아르바이트 인건비', slogan: '급여도<br>카드로' },
  fee: { desc: '상가와 사무실<br>관리비 고지서', slogan: '관리비<br>간편히' },
  goods: { desc: '원자재와<br>물품 대금', slogan: '대금도<br>카드로' },
  academy: { desc: '학원 수강료<br>청구서', slogan: '수강료<br>할부로' },
  school: { desc: '급식비와<br>방과후 활동비', slogan: '급식비<br>카드로' },
  deposit: { desc: '임대차 계약<br>보증금', slogan: '보증금<br>나눠서' },
  interior: { desc: '매장 공사<br>계약금과 잔금', slogan: '잔금은<br>할부로' },
  moving: { desc: '사무실과 매장<br>이사 비용', slogan: '이사도<br>카드로' },
  cleaning: { desc: '입주 청소와<br>정기 청소', slogan: '청소비<br>간편히' },
  broker: { desc: '부동산<br>중개수수료', slogan: '복비도<br>카드로' },
};

const icon = (name) => `<img class="emo" src="../../v2/images/emoji/${name}.svg" alt="">`;
const LOGO = '<svg class="logo-mark" viewBox="0 0 120 120"><path class="is-card" d="M2.5 55.5a46 46 0 0 1 92 0z"/><path class="is-cash" d="M25.5 64.5a46 46 0 0 0 92 0z"/></svg>';
const DOC_ICON = '<svg viewBox="0 0 32 32"><path d="M18 4H8a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V12zM18 4v8h8M11 17h10M11 22h7"/></svg>';

const costHtml = ({ id, name, icon: iconName, cycle }, index) => `<li style="--n:${index % PER_PAGE}"><button class="cost" type="button" data-sheet="${id}">
    <span class="cost-card ${CYCLE_CLASS[cycle] ?? ''}" data-motion="${MOTIONS[index % MOTIONS.length]}">
      <span class="cost-faces" aria-hidden="true">
        <span class="cost-face is-front is-on">${LOGO}${icon(iconName)}</span>
        <span class="cost-face is-type">${LOGO}<b>${COPY[id].slogan}</b>${icon(iconName)}</span>
        <span class="cost-face is-cash">${LOGO}${icon('coin')}<small>받는 분은</small><b>현금 입금</b></span>
      </span>
      <span class="cost-cover" aria-hidden="true">${DOC_ICON}서류 보기</span>
      <span class="pill">${cycle}</span>
    </span>
    <strong>${name}</strong><span>${COPY[id].desc}</span>
  </button></li>`;

const turnCard = (card) => {
  const faces = $$('.cost-face', card);
  const from = faces.findIndex((face) => face.classList.contains('is-on'));
  const to = (from + 1) % faces.length;
  card.classList.remove('is-moving');
  void card.offsetWidth; // 애니메이션 다시 시작
  faces.forEach((face, i) => {
    face.classList.toggle('is-prev', i === from);
    face.classList.toggle('is-on', i === to);
  });
  card.classList.add('is-moving');
  // 다 넘어간 뒤 이전 면을 숨겨 모서리에 색이 비치지 않게 한다
  setTimeout(() => faces[from].classList.remove('is-prev'), TURN_MS);
};

const initMotion = (section, track) => {
  const pause = $('.costs-pause', section);
  let isPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isVisible = false;
  let tick = 0;

  const setPaused = (value) => {
    isPaused = value;
    pause.setAttribute('aria-pressed', String(value));
  };
  pause.addEventListener('click', () => setPaused(!isPaused));
  setPaused(isPaused);

  new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting; }).observe(track);
  setInterval(() => {
    if (isPaused || !isVisible || document.hidden) return;
    const column = tick % PER_PAGE;
    tick += 1;
    $$('.cost', track)
      .filter((cost, i) => i % PER_PAGE === column && !cost.matches(canHover ? ':hover, :focus-visible' : ':focus-visible'))
      .forEach((cost) => turnCard($('.cost-card', cost)));
  }, TICK_MS);
};

// 좌우 화살표는 PC 에만 있다
const initArrows = (track, [prev, next]) => {
  const sync = () => {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth }));
  next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth }));
  track.addEventListener('scroll', sync, { passive: true });
  return sync;
};

export const initCosts = () => {
  const section = $('.costs');
  const track = $('#costs-track');
  const tabs = $('.costs-tabs');
  const arrows = $$('.costs-arrow');
  const syncArrows = arrows.length ? initArrows(track, arrows) : () => {};

  const select = (label) => {
    $$('button', tabs).forEach((button) => button.setAttribute('aria-pressed', String(button.textContent === label)));
    track.innerHTML = DOCS.filter(({ cycle }) => label === ALL || cycle === label).map(costHtml).join('');
    track.scrollTo({ left: 0, behavior: 'instant' });
    syncArrows();
  };

  tabs.innerHTML = [ALL, ...CYCLES].map((label) => `<button type="button">${label}</button>`).join('');
  tabs.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button) select(button.textContent);
  });
  select(ALL);
  initMotion(section, track);
};
