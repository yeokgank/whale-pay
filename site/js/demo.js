/* 홈 메인 · 결제 시연 히어로
   장면: 비용 선택 → 금액 타이핑 + 결제 방법 선택 → 결제 완료 + 송금 푸시 → 다음 비용으로 반복
   카메라(확대/줌 아웃)와 터치 표시를 함께 움직인다. 모션 줄이기 설정이면 금액 입력 장면만 멈춰 보여 준다. */
(() => {
  'use strict';

  const SCENARIOS = [
    { chip: 'rent', label: '임대료 · OO상가 101호', amount: '1,500,000', option: 1, done: 'OO상가 101호 임대료', push: '임대인 계좌로 1,500,000원 송금 완료' },
    { chip: 'wage', label: '인건비 · 12월 직원 급여', amount: '3,200,000', option: 2, done: '12월 직원 급여', push: '직원 계좌로 3,200,000원 송금 완료' },
    { chip: 'goods', label: '매입대금 · OO상사', amount: '860,000', option: 0, done: 'OO상사 매입대금', push: '거래처 계좌로 860,000원 송금 완료' },
  ];
  // 장면별 카메라: [배율, x, y] (화면 좌표 기준 확대 위치)
  const CAMERA = { pick: [1.16, 0, 0], amount: [1.1, -14, 0], done: [1, 0, 0] };
  const TYPE_MS = 90;

  const root = document.querySelector('[data-demo]');
  if (!root) return;

  const $ = (sel) => root.querySelector(sel);
  const camera = $('.demo-camera');
  const tap = $('.demo-tap');
  const push = $('.demo-push');
  const scenes = {
    pick: $('.s-pick'),
    amount: $('.s-amount'),
    done: $('.s-done'),
  };
  const chips = [...root.querySelectorAll('.ds-chip')];
  const options = $('.ds-options');
  const optionItems = [...options.children];
  const bind = (name) => root.querySelector(`[data-bind="${name}"]`);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let scale = 1;

  const setCamera = ([s, x, y]) => {
    scale = s;
    camera.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  };
  const show = (name) => {
    Object.entries(scenes).forEach(([key, el]) => el.classList.toggle('is-on', key === name));
    setCamera(CAMERA[name]);
  };

  // 카메라 안 좌표계로 요소 가운데를 구해 터치 표시를 옮긴다
  const moveTapTo = (el) => {
    const cam = camera.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const x = (box.left + box.width / 2 - cam.left) / scale;
    const y = (box.top + box.height / 2 - cam.top) / scale;
    tap.classList.add('is-on');
    tap.style.transform = `translate(${x}px, ${y}px)`;
  };
  const press = async (el) => {
    moveTapTo(el);
    await sleep(750);
    tap.classList.remove('is-press');
    void tap.offsetWidth; // 리플 애니메이션 다시 시작
    tap.classList.add('is-press');
    await sleep(250);
  };

  const typeAmount = async (text) => {
    const out = bind('typed');
    out.textContent = '';
    for (const ch of text) {
      out.textContent += ch;
      await sleep(TYPE_MS);
    }
  };

  const reset = () => {
    chips.forEach((c) => c.classList.remove('is-picked'));
    optionItems.forEach((li) => li.classList.remove('is-picked'));
    options.classList.remove('is-shown');
    push.classList.remove('is-on');
    tap.classList.remove('is-on', 'is-press');
  };

  const play = async (sc) => {
    reset();
    bind('label').textContent = sc.label;
    bind('done').textContent = sc.done;
    bind('push').textContent = sc.push;
    bind('typed').textContent = '';

    // 1. 비용 선택
    show('pick');
    await sleep(900);
    const chip = chips.find((c) => c.dataset.chip === sc.chip) || chips[0];
    await press(chip);
    chip.classList.add('is-picked');
    await sleep(500);
    tap.classList.remove('is-on');

    // 2. 금액 입력 + 결제 방법
    show('amount');
    await sleep(700);
    await typeAmount(sc.amount);
    await sleep(300);
    options.classList.add('is-shown');
    await sleep(700);
    const option = optionItems[sc.option] || optionItems[0];
    await press(option);
    option.classList.add('is-picked');
    await sleep(700);
    tap.classList.remove('is-on');

    // 3. 결제 완료 + 송금 푸시 (줌 아웃)
    show('done');
    await sleep(900);
    push.classList.add('is-on');
    await sleep(2600);
    push.classList.remove('is-on');
    await sleep(500);
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const sc = SCENARIOS[0];
    bind('label').textContent = sc.label;
    bind('typed').textContent = sc.amount;
    options.classList.add('is-shown');
    optionItems[sc.option].classList.add('is-picked');
    show('amount');
    return;
  }

  (async () => {
    for (let i = 0; ; i = (i + 1) % SCENARIOS.length) {
      // 탭이 숨겨져 있으면 돌아올 때까지 기다린다
      while (document.hidden) await sleep(500);
      await play(SCENARIOS[i]);
    }
  })();
})();
