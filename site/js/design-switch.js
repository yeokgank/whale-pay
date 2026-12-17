/* 시안 선택 메뉴 (v1 ~ v6 공용)
   버튼을 누르면 시안 목록이 열린다. 바깥을 누르거나 Esc 로 닫히는 것은 popover 기본 동작이다.
   모양은 css/theme.css 의 .design-link, .design-menu */
(() => {
  'use strict';

  const DESIGNS = [
    { id: 'v1', path: 'index.html', desc: '기존 홈' },
    { id: 'v2', path: 'v2/', desc: '앱 화면형' },
    {
      id: 'v3',
      views: [
        // view=pc: 휴대폰에서도 직접 고른 PC 화면은 모바일로 돌려보내지 않는다 (v3/pc/index.html)
        { folder: 'pc', path: 'v3/pc/?view=pc', desc: 'PC' },
        { folder: 'mobile', path: 'v3/mobile/', desc: '모바일' },
      ],
    },
    { id: 'v4', path: 'v4/pc/', desc: 'PC · 사진과 동영상' },
    {
      id: 'v5',
      views: [
        { folder: 'pc', path: 'v5/pc/?view=pc', desc: 'PC' },
        { folder: 'mobile', path: 'v5/mobile/', desc: '모바일' },
      ],
    },
    {
      id: 'v6',
      views: [
        { folder: 'pc', path: 'v6/pc/?view=pc', desc: 'PC' },
        { folder: 'mobile', path: 'v6/mobile/', desc: '모바일' },
      ],
    },
  ];
  const MENU_ID = 'design-menu';

  const root = new URL('../', document.currentScript.src);
  const [folder, subFolder] = location.pathname.slice(root.pathname.length).split('/');
  const current = DESIGNS.find(({ id }) => id === folder) ?? DESIGNS[0];
  const currentView = current.views?.find((view) => view.folder === subFolder);

  const linkHtml = (path, isCurrent, label) => `<a href="${new URL(path, root).href}"${isCurrent ? ' aria-current="page"' : ''}>${label}</a>`;
  const itemHtml = ({ id, path, desc, views }) => (views
    ? `<li class="design-views" role="group" aria-label="${id}"><b>${id}</b>${views.map((view) => linkHtml(view.path, view === currentView, view.desc)).join('')}</li>`
    : `<li>${linkHtml(path, id === current.id, `<b>${id}</b>${desc}`)}</li>`);

  const build = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'design-link';
    button.setAttribute('popovertarget', MENU_ID);
    button.setAttribute('aria-label', `시안 보기, 현재 ${[current.id, currentView?.desc].filter(Boolean).join(' ')}`);
    button.innerHTML = `<span class="is-long">시안 보기</span><b>${current.id}${currentView ? `<span class="is-long"> ${currentView.desc}</span>` : ''}</b>`;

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
