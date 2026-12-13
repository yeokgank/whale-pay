import { CYCLES, DOCS, PAYMENTS, YEAR } from './data.js?v=3';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ALL = '전체';
const TABS = ['home', 'history', 'docs', 'intro'];
const TYPE_BY_ID = new Map(DOCS.map((d) => [d.id, d]));

const MAN = 10000;

const won = (n) => `${n.toLocaleString('ko-KR')}원`;
const sum = (items) => items.reduce((total, item) => total + item.amount, 0);
const icon = (name) => `<img class="emo" src="images/emoji/${name}.svg" alt="">`;
const CHEVRON = '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>';
const typeName = (item) => TYPE_BY_ID.get(item.type).name;
const isMonthly = (item) => TYPE_BY_ID.get(item.type).cycle === '매달';
const press = (buttons, isOn) => buttons.forEach((b) => b.setAttribute('aria-pressed', String(isOn(b))));

/* ---------- 상단 탭 ---------- */
const tabList = $('.tabs');
const tabs = $$('[role="tab"]', tabList);

const showTab = (id, { updateHash = true } = {}) => {
  const index = Math.max(TABS.indexOf(id), 0);
  tabList.style.setProperty('--i', index);
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    $(`#panel-${TABS[i]}`).hidden = i !== index;
  });
  window.scrollTo(0, 0);
  if (updateHash) history.replaceState(null, '', `#${TABS[index]}`);
};

const initTabs = () => {
  tabs.forEach((tab, i) => tab.addEventListener('click', () => showTab(TABS[i])));
  tabList.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const shown = tabs.filter((tab) => tab.offsetParent); // 넓은 화면에서는 소개 탭이 숨는다
    const next = shown[(shown.indexOf(document.activeElement) + step + shown.length) % shown.length];
    showTab(TABS[tabs.indexOf(next)]);
    next.focus();
  });
  window.addEventListener('hashchange', () => showTab(location.hash.slice(1), { updateHash: false }));
  showTab(location.hash.slice(1), { updateHash: false });
};

/* ---------- 홈: 월별 고정비 ---------- */
const renderMix = ({ items }) => {
  const total = sum(items);
  const totals = DOCS
    .map(({ id, name }) => ({ name, amount: sum(items.filter((item) => item.type === id)) }))
    .filter(({ amount }) => amount > 0)
    .sort((a, b) => b.amount - a.amount);
  $('#mix').innerHTML = totals.map(({ name, amount }) => `
    <div><dt>${name}<b>${won(amount)}</b></dt><dd><i style="--w:${amount / total}"></i></dd></div>`).join('');
};

const renderHome = (index) => {
  const data = PAYMENTS[index];
  const total = sum(data.items);
  const done = sum(data.items.filter((item) => item.isDone));
  $('#home-month').textContent = `${data.month}월 고정비`;
  $('#home-total').textContent = won(total);
  $('#home-done').textContent = won(done);
  $('#home-soon').textContent = won(total - done);
  press($$('.bar'), (b) => Number(b.dataset.index) === index);
  renderMix(data);
};

const barHtml = ({ month, items }, index, max) => {
  const total = sum(items);
  const monthly = sum(items.filter(isMonthly));
  const etc = total - monthly;
  return `<button class="bar" type="button" data-index="${index}" aria-label="${month}월 합계 ${won(total)}, 매달 ${won(monthly)}, 그 외 ${won(etc)}">
    <span class="bar-stack" style="--h:${total / max}">${etc ? `<i class="is-etc" style="--v:${etc}"></i>` : ''}<i style="--v:${monthly}"></i></span><small>${month}월</small>
    <span class="bar-tip"><b>${month}월</b><span>매달<em>${won(monthly)}</em></span><span>그 외<em>${won(etc)}</em></span><span class="is-total">합계<em>${won(total)}</em></span></span>
  </button>`;
};

const showHomeView = (view) => {
  press($$('[data-view]'), (b) => b.dataset.view === view);
  $('#chart').hidden = view !== 'trend';
  $('#legend').hidden = view !== 'trend';
  $('#mix').hidden = view !== 'mix';
};

const initChart = () => {
  const max = Math.max(...PAYMENTS.map(({ items }) => sum(items)));
  const chart = $('#chart');
  chart.innerHTML = PAYMENTS.map((data, i) => barHtml(data, i, max)).join('');
  chart.addEventListener('click', (e) => {
    const bar = e.target.closest('.bar');
    if (bar) setMonth(Number(bar.dataset.index));
  });
  $$('[data-view]').forEach((b) => b.addEventListener('click', () => showHomeView(b.dataset.view)));
};

const initBanner = () => {
  const { month, items } = PAYMENTS.at(-1);
  const next = items.find((item) => !item.isDone);
  const banner = $('#next-transfer');
  banner.hidden = !next;
  if (next) $('b', banner).textContent = `${month}월 ${next.day}일 ${typeName(next)} 송금이 예약돼 있어요`;
};

/* ---------- 필터 칩 ---------- */
const initChips = (root, labels, onSelect) => {
  root.innerHTML = labels.map((label) => `<button type="button">${label}</button>`).join('');
  const buttons = $$('button', root);
  const select = (button) => {
    press(buttons, (b) => b === button);
    onSelect(button.textContent);
  };
  buttons.forEach((button) => button.addEventListener('click', () => select(button)));
  select(buttons[0]);
};

/* ---------- 결제내역 ---------- */
const paymentRow = (item) => `<li class="list-row">
    <span class="list-ico is-round">${icon(TYPE_BY_ID.get(item.type).icon)}</span>
    <div class="list-body"><strong>${typeName(item)}</strong><span>${item.to}</span></div>
    <div class="list-end"><b>${won(item.amount)}</b><span class="${item.isDone ? '' : 'is-soon'}">${item.isDone ? '송금 완료' : '송금 예정'}</span></div>
  </li>`;

const listHtml = (month, items) => {
  const days = [...new Set(items.map((item) => item.day))].sort((a, b) => b - a);
  return days.map((day) => {
    const rows = items.filter((item) => item.day === day);
    return `<h3 class="day">${day}일<b>${won(sum(rows))}</b></h3><ul>${rows.map(paymentRow).join('')}</ul>`;
  }).join('');
};

const calendarHtml = (month, items) => {
  const blanks = new Date(YEAR, month - 1, 1).getDay();
  const lastDay = new Date(YEAR, month, 0).getDate();
  const cells = Array.from({ length: Math.ceil((blanks + lastDay) / 7) * 7 }, (_, i) => {
    const day = i - blanks + 1;
    if (day < 1 || day > lastDay) return '<td></td>';
    const paid = items.filter((item) => item.day === day);
    if (!paid.length) return `<td>${day}</td>`;
    const isSoon = paid.some((item) => !item.isDone);
    return `<td class="has-pay${isSoon ? ' is-soon' : ''}">${day}<b>${Math.round(sum(paid) / MAN)}만</b></td>`;
  });
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => `<tr>${cells.slice(i * 7, i * 7 + 7).join('')}</tr>`);
  const head = [...'일월화수목금토'].map((d) => `<th scope="col">${d}</th>`).join('');
  return `<table class="cal"><thead><tr>${head}</tr></thead><tbody>${weeks.join('')}</tbody></table>`;
};

const compareText = (index) => {
  if (index === 0) return '비교할 지난달 내역이 없어요';
  const diff = sum(PAYMENTS[index].items) - sum(PAYMENTS[index - 1].items);
  const man = Math.round(Math.abs(diff) / MAN);
  if (man === 0) return '지난달과 비슷하게 나가요';
  return `지난달보다 ${man}만원 ${diff > 0 ? '더' : '덜'} 나가요`;
};

const renderHistory = (index) => {
  const { month, items } = PAYMENTS[index];
  const filter = $('#history-filter').value;
  const shown = items.filter((item) => filter === ALL || item.type === filter);
  const total = sum(items);
  const done = sum(items.filter((item) => item.isDone));
  const [prev, next] = $$('.stepper button');
  $('#history-month').textContent = `${month}월`;
  $('#history-total').textContent = won(total);
  $('#history-done').textContent = won(done);
  $('#history-soon').textContent = won(total - done);
  $('#history-compare').textContent = compareText(index);
  prev.disabled = index === 0;
  next.disabled = index === PAYMENTS.length - 1;
  $('#history-list').innerHTML = shown.length
    ? listHtml(month, shown)
    : `<p class="empty">${month}월에는 ${TYPE_BY_ID.get(filter).name} 결제가 없어요</p>`;
  $('#history-calendar').innerHTML = calendarHtml(month, shown);
};

// 홈과 결제내역은 같은 달을 본다
let monthIndex = PAYMENTS.length - 1;
const setMonth = (index) => {
  monthIndex = Math.min(Math.max(index, 0), PAYMENTS.length - 1);
  renderHome(monthIndex);
  renderHistory(monthIndex);
};

const initHistory = () => {
  const usedTypes = new Set(PAYMENTS.flatMap(({ items }) => items.map((item) => item.type)));
  const select = $('#history-filter');
  select.innerHTML = `<option value="${ALL}">전체 비용</option>${DOCS.filter(({ id }) => usedTypes.has(id)).map(({ id, name }) => `<option value="${id}">${name}</option>`).join('')}`;
  select.addEventListener('change', () => renderHistory(monthIndex));

  const [prev, next] = $$('.stepper button');
  prev.addEventListener('click', () => setMonth(monthIndex - 1));
  next.addEventListener('click', () => setMonth(monthIndex + 1));

  const views = $$('[data-history-view]');
  views.forEach((button) => button.addEventListener('click', () => {
    press(views, (b) => b === button);
    $('#history-list').hidden = button.dataset.historyView !== 'list';
    $('#history-calendar').hidden = button.dataset.historyView !== 'calendar';
  }));
  $('#history-analyze').addEventListener('click', () => { showHomeView('mix'); showTab('home'); });
  $('#next-transfer').addEventListener('click', () => setMonth(PAYMENTS.length - 1));
};

/* ---------- 구비서류 + 바텀시트 ---------- */
const initDocs = () => {
  initChips($('#docs-chips'), [ALL, ...CYCLES], (label) => {
    $('#docs-list').innerHTML = DOCS
      .filter(({ cycle }) => label === ALL || cycle === label)
      .map(({ id, name, icon: iconName, cycle, docs }) => `<li><button class="list-row is-link" type="button" data-sheet="${id}">
        <span class="list-ico">${icon(iconName)}</span>
        <span class="list-body"><strong>${name}</strong><span>${cycle} · 서류 ${docs.length}건</span></span>${CHEVRON}
      </button></li>`).join('');
  });
};

const initSheet = () => {
  const sheet = $('#sheet');
  const open = (id) => {
    const type = TYPE_BY_ID.get(id);
    if (!type) return;
    $('#sheet-icon').innerHTML = icon(type.icon);
    $('#sheet-title').textContent = `${type.name} 결제에 필요한 서류`;
    $('#sheet-list').innerHTML = type.docs.map((doc, i) => `<li><span class="num">${i + 1}</span>${doc}</li>`).join('');
    $('#sheet-note').textContent = type.note ?? '';
    $('#sheet-note').hidden = !type.note;
    sheet.showModal();
  };
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-sheet]');
    if (opener) open(opener.dataset.sheet);
    const link = e.target.closest('[data-goto]');
    if (link) showTab(link.dataset.goto);
  });
  // 시트 안쪽 여백도 target 이 dialog 이므로, 좌표로 바깥(배경) 클릭만 골라 닫는다
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet && e.clientY < sheet.getBoundingClientRect().top) sheet.close();
  });
  $('#sheet-close').addEventListener('click', () => sheet.close());
};

initTabs();
initChart();
initBanner();
initHistory();
setMonth(monthIndex);
initDocs();
initSheet();
