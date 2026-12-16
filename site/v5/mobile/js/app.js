import { initBannerVideo } from '../../pc/js/banner-video.js?v=1';
import { initBigPhone } from '../../pc/js/big-phone.js?v=20261216-2';
import { costIconUrl, initCostIcons } from '../../pc/js/cost-icons.js?v=20261216-5';
import { initCalculator } from '../../../v3/common/js/calculator.js?v=20261215-1';
import { initRoller } from '../../../v3/common/js/roller.js?v=20261215-1';
import { initSheet } from '../../../v3/common/js/sheet.js?v=20261215-1';
import { initPhone } from '../../../v4/pc/js/phone.js?v=20261216-1';
import { initVideo } from '../../../v4/pc/js/video.js?v=20261216-1';

// 계산기에서 고른 비용의 아이콘을 선택창 옆에 보여 준다. 비용 목록에서 골라도 함께 바뀐다
const initCalcIcon = () => {
  const { type } = document.querySelector('#calc').elements;
  const icon = document.querySelector('.calc-type .emo');
  const sync = () => { icon.src = costIconUrl(type.value); };
  type.addEventListener('change', sync);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-sheet]')) sync(); });
  sync();
};

initSheet();
initCalculator();
initCalcIcon(); // 계산기가 값을 먼저 맞춘 뒤에 읽는다
initVideo();
document.querySelectorAll('.roller').forEach(initRoller);
initPhone(document.querySelector('.phone-stage')); // 멈춤 버튼을 roller 가 만든 뒤에 실행한다
initBigPhone(document.querySelector('.big-phone'));
initBannerVideo(document.querySelector('.wave-video'));
initCostIcons();
