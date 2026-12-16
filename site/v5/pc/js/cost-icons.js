/* 3D 아이콘 (PC · 모바일 공용): 공용 js 가 그리는 기존 아이콘(v2 이모지)을 images/icons/<비용 id>.png 로 바꾼다.
   계산기, 서류 창, 배너 휴대폰 화면에 적용한다. 나머지는 index.html 에 직접 적혀 있다 */
import { DOCS } from '../../../v2/js/data.js?v=3';

// 비용이 아닌 chat, fast 는 배너 휴대폰 화면에 나온다
const ID_BY_EMOJI = new Map([...DOCS.map(({ id, icon }) => [`${icon}.svg`, id]), ['chat.svg', 'chat'], ['fast.svg', 'fast']]);

export const costIconUrl = (id) => new URL(`../images/icons/${id}.png`, import.meta.url).href;

const swap = (img) => {
  const id = ID_BY_EMOJI.get(img.src.split('/').pop());
  if (id) img.src = costIconUrl(id);
};
const swapAll = (selector) => document.querySelectorAll(selector).forEach(swap);

/** 계산기, 서류 창, 배너 휴대폰이 준비된 뒤에 실행한다 */
export const initCostIcons = () => {
  swapAll('.calc-types .emo, .phone-stage .emo');
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-sheet]')) swapAll('#sheet-icon .emo');
  });
};
