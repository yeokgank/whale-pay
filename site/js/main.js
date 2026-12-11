/* =========================================================
   웨일페이 홈 롤링 요소
   1. 메인 배너 자동 롤링 + 점(인디케이터) 동기화
   2. 영상 Q&A 질문 이전/다음
   3. 혜택 카드 이전/다음 버튼
   4. 후기 무한 흐름 (CSS 애니메이션용 카드 복제)
   ========================================================= */
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // scroll-padding 이 auto 면 parseFloat 가 NaN 이므로 0 으로 본다
  const paddingLeft = (track) => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;

  // 캐러셀에서 현재 왼쪽 끝에 가장 가까운 슬라이드 번호
  const currentIndex = (track) => {
    const slides = [...track.children];
    const left = track.getBoundingClientRect().left + paddingLeft(track);
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, i) => {
      const dist = Math.abs(slide.getBoundingClientRect().left - left);
      if (dist < bestDist) { best = i; bestDist = dist; }
    });
    return best;
  };

  const scrollToIndex = (track, index) => {
    const slides = track.children;
    const target = slides[(index + slides.length) % slides.length];
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft - paddingLeft(track) });
  };

  /* ---------- 1. 메인 배너 ---------- */
  const AUTOPLAY_FALLBACK_MS = 4000;

  document.querySelectorAll('[data-autoplay]').forEach((track) => {
    const delay = Number(track.dataset.autoplay) || AUTOPLAY_FALLBACK_MS;
    const dots = document.querySelector(`[data-dots-for="${track.id}"]`);
    const dotEls = dots ? [...dots.children] : [];
    let timer = null;

    const markDot = (index) => dotEls.forEach((dot, i) => dot.classList.toggle('on', i === index));
    const syncDots = () => markDot(currentIndex(track));
    // 목표 점을 먼저 켜고 이동한다 (되감기 중 중간 점이 깜빡이지 않게)
    const goTo = (index) => {
      const target = (index + track.children.length) % track.children.length;
      markDot(target);
      scrollToIndex(track, target);
    };

    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      if (prefersReducedMotion || timer) return;
      timer = setInterval(() => goTo(currentIndex(track) + 1), delay);
    };

    dotEls.forEach((dot, i) => {
      dot.setAttribute('role', 'button');
      dot.setAttribute('aria-label', `${i + 1}번 배너 보기`);
      dot.addEventListener('click', () => { stop(); goTo(i); start(); });
    });

    // 손으로 넘긴 경우: 스크롤이 끝난 뒤 점을 맞춘다 (scrollend 미지원 브라우저는 디바운스)
    if ('onscrollend' in window) {
      track.addEventListener('scrollend', syncDots);
    } else {
      const SCROLL_SETTLE_MS = 120;
      let settle = 0;
      track.addEventListener('scroll', () => {
        clearTimeout(settle);
        settle = setTimeout(syncDots, SCROLL_SETTLE_MS);
      }, { passive: true });
    }

    // 사용자가 보고 있거나 만지는 동안에는 멈춘다
    ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => track.addEventListener(ev, stop, { passive: true }));
    ['mouseleave', 'focusout', 'touchend'].forEach((ev) => track.addEventListener(ev, start, { passive: true }));
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    start();
  });

  /* ---------- 2. 영상 Q&A ---------- */
  const QUESTIONS = [
    '웨일페이를 처음 알게 됐을 때 어떤 느낌이었나요?',
    '가장 자주 결제하는 비용은 무엇인가요?',
    '쓰기 전과 비교해 무엇이 달라졌나요?',
    '주변 사장님께 추천한다면 이유는요?',
    '앞으로 웨일페이에 바라는 점이 있다면?',
  ];
  const QUESTION_FADE_MS = 200;

  document.querySelectorAll('[data-qa]').forEach((bar) => {
    const badge = bar.querySelector('.q-badge');
    const text = bar.querySelector('.q-text');
    const count = bar.querySelector('.q-count');
    let index = 0;

    const render = () => {
      text.classList.add('fading');
      setTimeout(() => {
        badge.textContent = `Q${index + 1}`;
        text.textContent = QUESTIONS[index];
        count.textContent = `${index + 1} / ${QUESTIONS.length}`;
        text.classList.remove('fading');
      }, prefersReducedMotion ? 0 : QUESTION_FADE_MS);
    };

    const move = (step) => {
      index = (index + step + QUESTIONS.length) % QUESTIONS.length;
      render();
    };

    bar.querySelector('[data-qa-prev]')?.addEventListener('click', () => move(-1));
    bar.querySelector('[data-qa-next]')?.addEventListener('click', () => move(1));
  });

  /* ---------- 3. 혜택 카드 이전/다음 ---------- */
  document.querySelectorAll('[data-scroll]').forEach((button) => {
    const track = document.getElementById(button.dataset.scroll);
    if (!track) return;
    const step = Number(button.dataset.dir) || 1;
    button.addEventListener('click', () => {
      const last = track.children.length - 1;
      const next = Math.min(Math.max(currentIndex(track) + step, 0), last);
      scrollToIndex(track, next);
    });
  });

  // 처음/끝에서 해당 방향 버튼 비활성화
  const benefitTrack = document.getElementById('benefit-carousel');
  if (benefitTrack) {
    const buttons = document.querySelectorAll('[data-scroll="benefit-carousel"]');
    const syncButtons = () => {
      const maxScroll = benefitTrack.scrollWidth - benefitTrack.clientWidth - 1;
      buttons.forEach((b) => {
        b.disabled = Number(b.dataset.dir) < 0 ? benefitTrack.scrollLeft <= 0 : benefitTrack.scrollLeft >= maxScroll;
      });
    };
    benefitTrack.addEventListener('scroll', () => requestAnimationFrame(syncButtons), { passive: true });
    syncButtons();
  }

  /* ---------- 4. 후기 무한 흐름 ---------- */
  // 트랙을 한 번 복제해 두고 CSS 애니메이션이 절반(-50%)만큼 이동하면 이음새 없이 반복된다
  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-marquee] .marquee-track').forEach((track) => {
      [...track.children].forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });
    });
  }
})();
