/* 동영상 카드: 누르면 큰 창에서 재생한다. 파일 주소는 카드의 data-video */
import { closeOnBackdrop } from '../../../v3/common/js/sheet.js?v=20261215-1';

export const initVideo = () => {
  const player = document.querySelector('#player');
  const video = player.querySelector('video');
  const error = player.querySelector('.player-error');

  const open = (src) => {
    error.hidden = true;
    video.src = src;
    player.showModal();
    // 자동 재생이 막혀도 재생 버튼이 보이므로 그대로 둔다. 파일 오류는 아래 error 이벤트가 알린다
    video.play().catch(() => {});
  };

  document.querySelectorAll('[data-video]').forEach((card) => card.addEventListener('click', () => open(card.dataset.video)));
  video.addEventListener('error', () => { error.hidden = !player.open; });
  player.querySelector('.player-close').addEventListener('click', () => player.close());
  player.addEventListener('close', () => video.pause());
  closeOnBackdrop(player);
};
