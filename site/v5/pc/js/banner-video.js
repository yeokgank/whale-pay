/* 배너 3: 휴대폰 속 파도 영상 (PC · 모바일 공용). 배너가 보일 때만 처음부터 재생한다
   기다리거나 재생할 수 없을 때는 문구가 보이는 사진(poster)이 대신 나온다 */
const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** roller 가 멈춤 버튼을 만든 뒤에 실행한다 */
export const initBannerVideo = (video) => {
  if (isReduced) return;
  const slide = video.closest('.roller-slide');
  const pause = video.closest('.roller').querySelector('.roller-pause');
  const still = video.poster;

  let wasOn = false;
  const sync = () => {
    const isOn = slide.classList.contains('is-on');
    const isPaused = pause.getAttribute('aria-pressed') === 'true';
    if (isOn && !wasOn) video.currentTime = 0;
    wasOn = isOn;
    if (!isOn || isPaused) {
      video.pause();
      return;
    }
    video.poster = video.dataset.first; // 첫 장면과 같은 사진이라 재생이 시작될 때 튀지 않는다
    video.play().catch((error) => {
      if (error.name !== 'AbortError') video.poster = still; // 절전 모드 등으로 자동 재생이 막힌 경우
    });
  };

  new MutationObserver(sync).observe(slide, { attributeFilter: ['class'] });
  new MutationObserver(sync).observe(pause, { attributeFilter: ['aria-pressed'] });
  sync();
};
