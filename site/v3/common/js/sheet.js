/* 비용을 누르면 필요한 서류를 보여 주는 창 */
import { DOCS } from '../../../v2/js/data.js?v=3';

const $ = (sel) => document.querySelector(sel);
const TYPE_BY_ID = new Map(DOCS.map((type) => [type.id, type]));
const icon = (name) => `<img class="emo" src="../../v2/images/emoji/${name}.svg" alt="">`;

// 안쪽 여백을 눌러도 target 이 dialog 라서 좌표로 바깥 클릭만 고른다
export const closeOnBackdrop = (dialog) => dialog.addEventListener('click', (e) => {
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  const isInside = e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom;
  if (e.target === dialog && !isInside) dialog.close();
});

export const initSheet = () => {
  const sheet = $('#sheet');
  const open = ({ name, icon: iconName, docs, note }) => {
    $('#sheet-icon').innerHTML = icon(iconName);
    $('#sheet-title').textContent = `${name} 결제에 필요한 서류`;
    $('#sheet-list').innerHTML = docs.map((doc, i) => `<li><span class="num">${i + 1}</span>${doc}</li>`).join('');
    $('#sheet-note').textContent = note ?? '';
    $('#sheet-note').hidden = !note;
    sheet.showModal();
  };
  document.addEventListener('click', (e) => {
    const type = TYPE_BY_ID.get(e.target.closest('[data-sheet]')?.dataset.sheet);
    if (type) open(type);
  });
  closeOnBackdrop(sheet);
  $('#sheet-close').addEventListener('click', () => sheet.close());
};
