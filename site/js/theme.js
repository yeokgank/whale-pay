/* 색 테마 전환 (그린 ↔ 웨일 나이트)
   head 에서 바로 실행해 저장된 테마를 첫 화면부터 적용하고(깜빡임 방지),
   문서가 준비되면 왼쪽 아래에 전환 버튼을 붙인다. 선택은 localStorage 에 기억한다. */
(() => {
  'use strict';

  const KEY = 'whalepay-theme';
  const THEMES = [
    { id: 'green', label: '그린' },
    { id: 'night', label: '웨일 나이트' },
  ];
  const root = document.documentElement;

  const read = () => {
    try { return localStorage.getItem(KEY); } catch { return null; }
  };
  const save = (id) => {
    try { localStorage.setItem(KEY, id); } catch { /* 저장 불가(사생활 보호 모드 등)면 이번 페이지에만 적용 */ }
  };
  const isKnown = (id) => THEMES.some((t) => t.id === id);

  const apply = (id) => {
    if (id === 'green') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', id);
  };

  const saved = read();
  // 시안마다 기본 색이 다르면 <html data-default-theme> 으로 정한다. 직접 고른 색이 먼저다
  apply(isKnown(saved) ? saved : root.dataset.defaultTheme ?? 'green');

  const current = () => root.getAttribute('data-theme') || 'green';

  const buildSwitch = () => {
    const box = document.createElement('div');
    box.className = 'theme-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', '색 테마');

    const label = document.createElement('span');
    label.className = 'theme-switch-label';
    label.textContent = '테마';
    box.append(label);

    const buttons = THEMES.map((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.theme = t.id;
      const dot = document.createElement('span');
      dot.className = `swatch is-${t.id}`;
      dot.setAttribute('aria-hidden', 'true');
      btn.append(dot, t.label);
      box.append(btn);
      return btn;
    });

    const sync = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === current())));

    box.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-theme]');
      if (!btn || btn.dataset.theme === current()) return;
      const change = () => { apply(btn.dataset.theme); sync(); };
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // 지원 브라우저에서는 화면 전체를 부드럽게 교차 전환
      if (document.startViewTransition && !reduce) document.startViewTransition(change);
      else change();
      save(btn.dataset.theme);
    });

    sync();
    document.body.append(box);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildSwitch);
  else buildSwitch();
})();
