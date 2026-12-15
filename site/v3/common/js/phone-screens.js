/* 메인 배너의 비스듬한 휴대폰들 안에 들어가는 화면.
   v3 모바일(../../mobile)의 실제 구역을 360 폭 그대로 그린다. 줄이는 것은 css/phone.css 의 .iso-site 가 한다 */
const emo = (name) => `<img class="emo" src="../../v2/images/emoji/${name}.svg" alt="">`;
const LOGO = '<svg class="logo-mark" viewBox="0 0 120 120"><path class="is-card" d="M2.5 55.5a46 46 0 0 1 92 0z"/><path class="is-cash" d="M25.5 64.5a46 46 0 0 0 92 0z"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 16 16"><path d="m6 3 5 5-5 5"/></svg>';
const HEAD = `<div class="iso-head">${LOGO}<b>웨일페이</b>${emo('chat')}<span>로그인</span><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></div>`;

const TYPES = [
  ['worker', '인건비', '매달'], ['building', '관리비', '매달'], ['edu', '학원비', '매달'], ['school', '학교공과금', '매달'],
  ['deposit', '보증금', '한 번'], ['interior', '인테리어', '한 번'], ['moving', '이사', '한 번'], ['cleaning', '청소비', '한 번'],
  ['broker', '중개수수료', '한 번'], ['box', '매입대금', '필요할 때'],
];
const types = (list) => `<ul class="types">${list.map(([icon, name, when]) => `<li><button type="button">${emo(icon)}<strong>${name}</strong><small>${when}</small></button></li>`).join('')}</ul>`;
const COSTS_HEAD = '<p class="eyebrow">카드로 낼 수 있는 비용 11가지</p><p class="iso-title">어떤 비용을 카드로 낼까요?</p><p class="eyebrow">받는 분은 <b>현금</b>으로 받아요</p>';
const FEATURE = `<div class="feature">${emo('home')}<span><small>가장 많이 결제해요</small><strong>임대료</strong><em>매달 내는 월세를 카드로</em></span><b>결제하기${CHEV}</b></div>`;

// 순서는 phone.js 의 SCENES 와 같다. 경로는 v3/pc, v3/mobile 페이지 기준
const PHOTOS = [
  '../../images/hero/visual01.jpg',
  '../../images/hero/visual02.jpg',
  '../common/images/staff.jpg', // v3 전용. Pexels 4473492 (Ketut Subiyanto), 무료 라이선스
  '../../images/hero/visual04.jpg',
  '../../images/hero/visual05.jpg',
];
const photos = PHOTOS.map((src, i) => `<div class="phone-photo${i === 0 ? ' is-on' : ''}" style="background-image: url(${src})"></div>`).join('');
const main = `${HEAD}
  <div class="iso-hero">${photos}<div class="phone-contract"><small>결제 가능</small><strong data-phone="contract"></strong></div></div>
  ${COSTS_HEAD}${FEATURE}${types(TYPES.slice(0, 8))}
  <div class="iso-push">${LOGO}<div><b data-phone="state"></b><span data-phone="push"></span></div></div>`;

const costs = `${COSTS_HEAD}${FEATURE}${types(TYPES)}<p class="iso-more">비용별 구비서류 전체 보기${CHEV}</p>`;
const calc = `<p class="iso-title">카드로 내면 얼마일까요?</p>
  <div class="iso-calc">
    <p class="iso-line"><b>비용</b><span class="iso-select">임대료${CHEV}</span></p>
    <b>받는 분께 보낼 금액</b><p class="iso-field">1,500,000<small>원</small></p>
    <p class="iso-adds"><span>+10만</span><span>+50만</span><span>+100만</span><span>지우기</span></p>
    <p class="iso-line is-total">카드 결제 금액<strong>1,545,000<small>원</small></strong></p>
    <p class="iso-line">이용료 (예시 3%)<b>45,000원</b></p>
    <p class="iso-btn">이 금액으로 시작하기</p><p class="iso-more">필요한 서류 보기${CHEV}</p>
  </div>`;
const transfer = `${HEAD}<div class="iso-cream"><p class="iso-title">주말에도 공휴일에도<br>당일 송금</p><p>정해진 회차에 맞춰 보내요</p>${emo('fast')}</div>${COSTS_HEAD}${FEATURE}`;

// x, y 는 바닥에 눕힌 평면에서 가운데 휴대폰으로부터의 거리(px). isEnd: 아래쪽만 보이는 자리라 화면을 아래에 맞춘다
const PHONES = [
  { name: 'costs', x: 0, y: -450, html: costs, isEnd: true },
  { name: 'calc-end', x: -236, y: -262, html: calc, isEnd: true },
  { name: 'side', x: 236, y: -190, html: costs, isEnd: true },
  { name: 'transfer', x: 0, y: 450, html: transfer },
  { name: 'calc', x: 236, y: 260, html: HEAD + calc },
  { name: 'main', x: 0, y: 0, html: main },
];

export const drawPhones = (stage) => {
  stage.inert = true; // 그림일 뿐이라 안의 버튼 모양은 눌리지 않는다
  stage.innerHTML = PHONES.map(({ name, x, y, html, isEnd }) => `<div class="iso-phone is-${name}" style="--x: ${x}px; --y: ${y}px"><div class="iso-screen"><div class="iso-site${isEnd ? ' is-end' : ''}">${html}</div></div></div>`).join('');
};
