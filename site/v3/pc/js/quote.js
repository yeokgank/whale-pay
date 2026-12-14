/* 결제 금액 계산. 화면과 상관없는 순수 함수만 둔다 */

// 실제 이용료율이 정해지면 이 값만 바꾼다. 화면의 '예시 3%' 글자도 여기서 나온다
export const EXAMPLE_FEE_RATE = 0.03;
export const MAX_AMOUNT = 100_000_000;
export const MAX_CARDS = 5;

/** 보낼 금액에 이용료를 더한 카드 결제 금액과, 나눠 낼 때의 금액 (원 미만은 올림) */
export const getQuote = ({ amount, months, cards }, feeRate = EXAMPLE_FEE_RATE) => {
  const fee = Math.round(amount * feeRate);
  const total = amount + fee;
  return { amount, fee, total, monthly: Math.ceil(total / months), perCard: Math.ceil(total / cards) };
};

/** 입력칸의 글자에서 숫자만 남겨 한도 안의 금액으로 바꾼다 */
export const parseAmount = (text) => Math.min(Number(text.replace(/\D/g, '')) || 0, MAX_AMOUNT);
