/* 결제 금액 계산기: 입력(왼쪽)이 바뀔 때마다 영수증(오른쪽)을 다시 그린다 */
import { DOCS } from '../../../v2/js/data.js?v=3';
import { EXAMPLE_FEE_RATE, MAX_AMOUNT, MAX_CARDS, getQuote, parseAmount } from './quote.js?v=1';

const COUNT_MS = 400;
const ANNOUNCE_MS = 700;
const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const number = (n) => n.toLocaleString('ko-KR');
const won = (n) => `${number(n)}원`;

const typeHtml = ({ id, name, icon }) => `<label class="pick-chip"><input type="radio" name="type" value="${id}"><span><img class="emo" src="../../v2/images/emoji/${icon}.svg" alt="">${name}</span></label>`;

// 이전 숫자에서 새 숫자로 세어 올라간다
const createCounter = (el) => {
  let shown = 0;
  let frame = 0;
  return (target) => {
    cancelAnimationFrame(frame);
    const from = shown;
    const start = performance.now();
    const step = (now) => {
      const t = isReduced ? 1 : Math.min(Math.max(now - start, 0) / COUNT_MS, 1);
      shown = Math.round(from + (target - from) * (1 - (1 - t) ** 3));
      el.textContent = number(shown);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    step(start);
  };
};

// 쉼표를 다시 찍어도 커서가 같은 숫자 뒤에 남게 한다
const formatInput = (input, amount) => {
  const digitsAfter = input.value.slice(input.selectionStart).replace(/\D/g, '').length;
  input.value = amount ? number(amount) : '';
  let caret = input.value.length;
  for (let left = digitsAfter; left > 0 && caret > 0; caret -= 1) {
    if (/\d/.test(input.value[caret - 1])) left -= 1;
  }
  input.setSelectionRange(caret, caret);
};

export const initCalculator = () => {
  const form = document.querySelector('#calc');
  const $ = (sel) => form.querySelector(sel);
  const out = (name) => $(`[data-out="${name}"]`);
  const { amount: amountInput, cards: cardsInput } = form.elements;
  const countTotal = createCounter(out('total'));
  let announceTimer = 0;

  $('.calc-types').insertAdjacentHTML('beforeend', DOCS.map(typeHtml).join(''));
  form.elements.type.value = DOCS[0].id;
  form.querySelectorAll('[data-out="rate"]').forEach((el) => { el.textContent = `예시 ${EXAMPLE_FEE_RATE * 100}%`; });

  const render = () => {
    const type = DOCS.find(({ id }) => id === form.elements.type.value);
    const months = Number(form.elements.months.value);
    const cards = Number(cardsInput.value);
    const quote = getQuote({ amount: parseAmount(amountInput.value), months, cards });

    out('type').textContent = type.name;
    $('.calc-docs').dataset.sheet = type.id;
    out('amount').textContent = won(quote.amount);
    out('fee').textContent = won(quote.fee);
    out('plan').textContent = months === 1 ? '일시불' : `${months}개월 할부`;
    out('monthly').textContent = won(quote.monthly);
    out('monthly').closest('div').hidden = months === 1;
    out('perCardLabel').textContent = `카드 ${cards}장, 한 장에`;
    out('perCard').textContent = won(quote.perCard);
    out('perCard').closest('div').hidden = cards === 1;
    out('cards').textContent = `${cards}장`;
    $('[data-card="-1"]').disabled = cards === 1;
    $('[data-card="1"]').disabled = cards === MAX_CARDS;
    countTotal(quote.total);

    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => { out('live').textContent = `카드 결제 금액 ${won(quote.total)}`; }, ANNOUNCE_MS);
  };
  const setAmount = (amount) => {
    amountInput.value = amount ? number(Math.min(amount, MAX_AMOUNT)) : '';
    render();
  };

  amountInput.addEventListener('input', () => formatInput(amountInput, parseAmount(amountInput.value)));
  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('click', (e) => {
    const { add, card } = e.target.closest('button')?.dataset ?? {};
    if (add) setAmount(Number(add) && parseAmount(amountInput.value) + Number(add));
    if (card) {
      cardsInput.value = Number(cardsInput.value) + Number(card);
      render();
    }
  });

  // 위쪽 '비용 11가지'에서 고른 비용을 계산기에도 맞춰 두고, 서류 창의 버튼으로 내려온다
  document.addEventListener('click', (e) => {
    const id = e.target.closest('.pick [data-sheet]')?.dataset.sheet;
    if (!id) return;
    form.elements.type.value = id;
    render();
  });
  document.querySelector('#sheet-calc').addEventListener('click', () => {
    document.querySelector('#sheet').close();
    form.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth', block: 'start' });
    amountInput.focus({ preventScroll: true });
  });

  render();
};
