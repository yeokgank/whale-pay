/* 시안 선택 메뉴 (v1 · v2 · v3 공용)
   버튼을 누르면 시안 목록이 열린다. 바깥을 누르거나 Esc 로 닫히는 것은 popover 기본 동작이다.
   모양은 css/theme.css 의 .design-link, .design-menu */
(() => {
  'use strict';

  const DESIGNS = [
    { id: 'v1', path: 'index.html', desc: '기존 홈' },
    { id: 'v2', path: 'v2/', desc: '앱 화면형' },
    { id: 'v3', path: 'v3/', desc: 'PC · 모바일 분리' }, // 화면 폭에 맞는 쪽으로 v3/index.html 이 보낸다
  ];
  const MENU_ID = 'design-menu';

  const root = new URL('../', document.currentScript.src);
  const folder = location.pathname.slice(root.pathname.length).split('/')[0];
  const current = DESIGNS.find(({ id }) => id === folder) ?? DESIGNS[0];

  const itemHtml = ({ id, path, desc }) => `<li><a href="${new URL(path, root).href}"${id === current.id ? ' aria-current="page"' : ''}><b>${id}</b>${desc}</a></li>`;

  const build = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'design-link';
    button.setAttribute('popovertarget', MENU_ID);
    button.setAttribute('aria-label', `시안 보기, 현재 ${current.id}`);
    button.innerHTML = `<span class="is-long">시안 보기</span><b>${current.id}</b>`;

    const menu = document.createElement('nav');
    menu.id = MENU_ID;
    menu.className = 'design-menu';
    menu.popover = 'auto';
    menu.setAttribute('aria-label', '시안 선택');
    menu.innerHTML = `<ul>${DESIGNS.map(itemHtml).join('')}</ul>`;

    document.body.append(button, menu);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
