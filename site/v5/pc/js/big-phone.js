/* 메인 배너 두 번째: v1 홈의 큰 휴대폰과 카드. 사진, 푸시, 계약 카드가 함께 넘어간다
   모양과 움직임은 css/promo.css 의 .pa-* (is-active: 보임, is-leaving: 빠지는 중) */
const SYMBOL = new URL('../images/symbol.svg', import.meta.url).href;
const SCENE_MS = 3000;
const LEAVE_MS = 450;
const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SCENES = [
  { photo: '../../images/hero/visual01.jpg', state: '결제 완료', push: 'OO상가 101호 임대료가 카드로 결제됐어요', contract: 'OO상가 101호 임대료' },
  { photo: '../../images/hero/visual02.jpg', state: '송금 접수', push: '매장 인테리어 잔금 송금이 접수됐어요', contract: '매장 인테리어 잔금' },
  { photo: '../../images/hero/visual03.jpg', state: '송금 완료', push: '12월 직원 급여가 받는 분 계좌로 송금됐어요', contract: '12월 직원 급여' },
  { photo: '../../images/hero/visual04.jpg', state: '결제 승인', push: 'OO상사 매입대금 결제가 승인됐어요', contract: 'OO상사 매입대금' },
  { photo: '../../images/hero/visual05.jpg', state: '결제 완료', push: 'OO학원 수강료가 카드로 결제됐어요', contract: 'OO학원 수강료' },
];

const active = (i) => (i === 0 ? ' is-active' : '');
const photoHtml = ({ photo }) => `<div class="pa-photo" style="background-image: url(${photo})"></div>`;
const pushHtml = ({ state, push }, i) => `<div class="pa-push${active(i)}"><span class="pa-push-icon"><img src="${SYMBOL}" alt=""></span><span class="pa-push-body"><span class="pa-push-head"><b>웨일페이</b><span>지금</span></span><strong>${state}</strong><span>${push}</span></span></div>`;
const contractHtml = ({ contract }, i) => `<div class="pa-contract${active(i)}"><span class="pa-contract-state">결제 가능</span><strong>${contract}</strong><span class="pa-contract-ctrl"><span>결제하기</span><span>송금·결제관리</span><span>계약관리</span></span></div>`;

const draw = (stage) => {
  stage.innerHTML = `
    <div class="pa-card-back"><span class="pa-card-chip"></span><span class="pa-card-brand">WHALE PAY</span><span class="pa-card-label">CREDIT CARD</span></div>
    <div class="pa-phone"><div class="pa-phone-screen">
      <div class="pa-status"><span>9:41</span></div><span class="pa-island"></span>
      <div class="pa-photo-track">${SCENES.map(photoHtml).join('')}</div>
      ${SCENES.map(pushHtml).join('')}
      <span class="pa-home"></span>
    </div></div>
    <div class="pa-contracts">${SCENES.map(contractHtml).join('')}</div>`;
};

const swap = (items, from, to) => {
  items[from].classList.replace('is-active', 'is-leaving');
  setTimeout(() => items[from].classList.remove('is-leaving'), LEAVE_MS);
  items[to].classList.add('is-active');
};

/** roller 가 멈춤 버튼을 만든 뒤에 실행한다 */
export const initBigPhone = (stage) => {
  draw(stage);
  if (isReduced) return;
  const track = stage.querySelector('.pa-photo-track');
  const pushes = [...stage.querySelectorAll('.pa-push')];
  const contracts = [...stage.querySelectorAll('.pa-contract')];
  const slide = stage.closest('.roller-slide');
  const pause = stage.closest('.roller').querySelector('.roller-pause');
  const isPlaying = () => !document.hidden && slide.classList.contains('is-on') && pause.getAttribute('aria-pressed') !== 'true';

  let index = 0;
  setInterval(() => {
    if (!isPlaying()) return;
    const prev = index;
    index = (index + 1) % SCENES.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    swap(pushes, prev, index);
    swap(contracts, prev, index);
  }, SCENE_MS);
};
