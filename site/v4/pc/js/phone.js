/* 메인 배너 첫 장: 가운데 휴대폰의 사진이 바뀔 때마다 푸시가 온다 */
import { drawPhones } from './phone-screens.js?v=20261216-1';

const SCENE_MS = 3000;
const PUSH_OUT_MS = 300;
const PUSH_IN_MS = 450;
const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 순서는 화면의 .phone-photo 와 같다
const SCENES = [
  { state: '결제 완료', push: 'OO상가 101호 임대료가 카드로 결제됐어요', contract: 'OO상가 101호 임대료' },
  { state: '송금 접수', push: '매장 인테리어 잔금 송금이 접수됐어요', contract: '매장 인테리어 잔금' },
  { state: '송금 완료', push: '12월 직원 급여가 받는 분 계좌로 송금됐어요', contract: '12월 직원 급여' },
  { state: '결제 승인', push: 'OO상사 매입대금 결제가 승인됐어요', contract: 'OO상사 매입대금' },
  { state: '결제 완료', push: 'OO학원 수강료가 카드로 결제됐어요', contract: 'OO학원 수강료' },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const initPhone = (stage) => {
  drawPhones(stage);
  const $ = (sel) => stage.querySelector(sel);
  const photos = [...stage.querySelectorAll('.phone-photo')];
  const push = $('.iso-push');
  const contract = $('.phone-contract');
  const slide = stage.closest('.roller-slide');
  const pause = stage.closest('.roller').querySelector('.roller-pause');

  const isPlaying = () => !document.hidden && slide.classList.contains('is-on') && pause.getAttribute('aria-pressed') !== 'true';

  const play = async (index) => {
    const scene = SCENES[index];
    push.classList.remove('is-on');
    contract.classList.add('is-swapping');
    await sleep(PUSH_OUT_MS);
    photos.forEach((photo, i) => photo.classList.toggle('is-on', i === index));
    $('[data-phone="state"]').textContent = scene.state;
    $('[data-phone="push"]').textContent = scene.push;
    $('[data-phone="contract"]').textContent = scene.contract;
    contract.classList.remove('is-swapping');
    await sleep(PUSH_IN_MS);
    push.classList.add('is-on');
  };

  play(0);
  if (isReduced) return;
  let index = 0;
  setInterval(() => {
    if (!isPlaying()) return;
    index = (index + 1) % SCENES.length;
    play(index);
  }, SCENE_MS);
};
