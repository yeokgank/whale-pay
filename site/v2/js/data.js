/* 화면에 쓰는 데이터.
   DOCS 는 v1 구비서류 페이지(../required-documents.html)와 같은 내용이고,
   PAYMENTS 는 화면 확인용 예시다. 실제 이용 내역이 아니다. */

export const YEAR = 2026;
export const CYCLES = ['매달', '한 번', '필요할 때'];

const BUILDING_DOC = '중개사무소 계약서 또는 건축물대장 / 등기사항전부증명서';
const TRADE_DOCS = ['사업자등록증', '거래명세서'];
const TRADE_NOTE = '견적서·영수증·세금계산서 중 하나로 대체할 수 있습니다.';

export const DOCS = [
  { id: 'rent', name: '임대료', icon: 'home', cycle: '매달', docs: ['임대차계약서'], note: '계약서에 관리비가 함께 적혀 있으면 관리비 서류는 생략할 수 있습니다.' },
  { id: 'wage', name: '인건비', icon: 'worker', cycle: '매달', docs: ['사업자등록증', '근로계약서', '급여대장 또는 4대보험 가입확인서'], note: '받는 분 휴대폰 번호가 필요합니다.' },
  { id: 'fee', name: '관리비', icon: 'building', cycle: '매달', docs: ['관리비 고지서 또는 관리비가 적힌 임대차계약서'], note: '문자로 받은 고지서는 금액과 발신 번호가 보이게 캡처해 주세요.' },
  { id: 'goods', name: '매입대금', icon: 'box', cycle: '필요할 때', docs: ['받는 분 사업자등록증', '거래명세서'], note: '거래 당사자 정보를 확인합니다.' },
  { id: 'academy', name: '학원비', icon: 'edu', cycle: '매달', docs: ['학원비 청구서'] },
  { id: 'school', name: '학교공과금', icon: 'school', cycle: '매달', docs: ['학교 고지서 (급식비·방과후 등)'] },
  { id: 'deposit', name: '보증금', icon: 'deposit', cycle: '한 번', docs: [BUILDING_DOC], note: '한도는 OOO원입니다.' },
  { id: 'interior', name: '인테리어', icon: 'interior', cycle: '한 번', docs: TRADE_DOCS, note: TRADE_NOTE },
  { id: 'moving', name: '이사', icon: 'moving', cycle: '한 번', docs: TRADE_DOCS, note: TRADE_NOTE },
  { id: 'cleaning', name: '청소비', icon: 'cleaning', cycle: '한 번', docs: TRADE_DOCS, note: TRADE_NOTE },
  { id: 'broker', name: '중개수수료', icon: 'broker', cycle: '한 번', docs: [BUILDING_DOC], note: '거래 사실을 확인할 수 있는 서류여야 합니다.' },
];

const pay = (type, day, amount, to, isDone = true) => ({ type, day, amount, to, isDone });

// 월별 예시 결제. 합계와 차트는 모두 여기서 계산한다.
export const PAYMENTS = [
  { month: 7, items: [pay('rent', 5, 1650000, 'OO상가 임대인'), pay('fee', 10, 214000, 'OO상가 관리단'), pay('wage', 25, 1800000, '직원 1명')] },
  { month: 8, items: [pay('rent', 5, 1650000, 'OO상가 임대인'), pay('fee', 10, 238000, 'OO상가 관리단'), pay('goods', 18, 620000, 'OO유통'), pay('wage', 25, 1800000, '직원 1명')] },
  { month: 9, items: [pay('rent', 5, 1650000, 'OO상가 임대인'), pay('fee', 10, 196000, 'OO상가 관리단'), pay('wage', 25, 1800000, '직원 1명')] },
  { month: 10, items: [pay('rent', 5, 1650000, 'OO상가 임대인'), pay('fee', 10, 182000, 'OO상가 관리단'), pay('goods', 14, 940000, 'OO유통'), pay('wage', 25, 2100000, '직원 2명')] },
  { month: 11, items: [pay('rent', 5, 1650000, 'OO상가 임대인'), pay('fee', 10, 205000, 'OO상가 관리단'), pay('wage', 25, 2100000, '직원 2명')] },
  { month: 12, items: [pay('rent', 5, 1650000, 'OO상가 임대인'), pay('fee', 10, 247000, 'OO상가 관리단'), pay('goods', 11, 480000, 'OO유통'), pay('wage', 25, 2100000, '직원 2명', false)] },
];
