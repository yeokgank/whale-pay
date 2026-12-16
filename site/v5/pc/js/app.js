import { initBannerVideo } from './banner-video.js?v=1';
import { initBigPhone } from './big-phone.js?v=20261216-2';
import { initCostIcons } from './cost-icons.js?v=20261216-5';
import { initCalculator } from '../../../v3/common/js/calculator.js?v=20261215-1';
import { initPhone } from '../../../v4/pc/js/phone.js?v=20261216-1';
import { initRoller } from '../../../v3/common/js/roller.js?v=20261215-1';
import { initVideo } from '../../../v4/pc/js/video.js?v=20261216-1';
import { initSheet } from '../../../v3/common/js/sheet.js?v=20261215-1';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const initHeader = () => {
  const header = $('.header');
  const sync = () => header.classList.toggle('is-stuck', window.scrollY > 0);
  window.addEventListener('scroll', sync, { passive: true });
  sync();
};

initHeader();
initCalculator();
initSheet();
initVideo();
$$('.roller').forEach(initRoller);
initPhone($('.phone-stage')); // 멈춤 버튼을 roller 가 만든 뒤에 실행한다
initBigPhone($('.big-phone'));
initBannerVideo($('.wave-video'));
initCostIcons();
