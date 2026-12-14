import { initCalculator } from '../../common/js/calculator.js?v=20261214-2';
import { initPhone } from '../../common/js/phone.js?v=20261214-2';
import { initRoller } from '../../common/js/roller.js?v=20261214-2';
import { closeOnBackdrop, initSheet } from '../../common/js/sheet.js?v=20261214-2';

const POPUP_KEY = 'whalepay-v3-popup-hidden';
const POPUP_DELAY_MS = 600;

const today = () => new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD
const readHiddenDay = () => {
  try { return localStorage.getItem(POPUP_KEY); } catch { return null; }
};
const saveHiddenDay = () => {
  try { localStorage.setItem(POPUP_KEY, today()); } catch { /* 저장이 막힌 브라우저에서는 이번에만 닫는다 */ }
};

const initPopup = () => {
  const popup = document.querySelector('#popup');
  if (readHiddenDay() === today()) return;
  popup.querySelector('[data-popup-close]').addEventListener('click', () => popup.close());
  document.querySelector('#popup-today').addEventListener('click', () => {
    saveHiddenDay();
    popup.close();
  });
  closeOnBackdrop(popup);
  setTimeout(() => {
    // 그 사이 서류 창을 열었으면 겹쳐 띄우지 않는다
    if (document.querySelector('dialog[open]')) return;
    popup.showModal();
    popup.focus(); // 닫기 버튼에 포커스 테두리가 먼저 보이지 않게 창 자체에 둔다
  }, POPUP_DELAY_MS);
};

initSheet();
initCalculator();
document.querySelectorAll('.roller').forEach(initRoller);
initPhone(document.querySelector('.phone-stage')); // 멈춤 버튼을 roller 가 만든 뒤에 실행한다
initPopup();
