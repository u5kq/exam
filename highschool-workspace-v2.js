/* folio.exam — High School Workspace v2
 * Rebuilds the high-school navigation shell while preserving existing page DOM,
 * local data, search logic, and feature handlers.
 */
(() => {
  'use strict';
  if (window.__folioHighschoolWorkspaceV2) return;
  window.__folioHighschoolWorkspaceV2 = true;

  const groups = [
    {label:'基本',items:[['home','⌂','ホーム']]},
    {label:'学校選び',items:[['schools','⌕','高校を探す'],['compare','⇄','志望校を比較'],['admission','∑','入試シミュレーター']]},
    {label:'学力・学習',items:[['grades','▧','内申・成績'],['mocks','◫','模試記録'],['analysis','⌁','学力分析'],['papers','▤','過去問分析'],['tasks','✓','学習タスク']]},
    {label:'出願・受験準備',items:[['exam-plan','▤','受験スケジュール'],['applications','▣','出願管理'],['simulator','▤','出願練習'],['documents','☑','書類チェック'],['schedule','▦','学校イベントカレンダー'],['interview','✎','面接・作文']]},
    {label:'情報・設定',items:[['sources','◎','公式情報・出典'],['data','≡','データ管理']]}
  ];
  const allItems = groups.flatMap(g => g.items);
  const mobileMain = ['home','schools','compare','grades'];
  const iconFor = key => allItems.find(x => x[0] === key)?.[1] || '•';
  const labelFor = key => key === 'grades' ? '成績' : (allItems.find(x => x[0] === key)?.[2] || key);

  function button(key, mobile = false) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = mobile ? 'fh-mobile-link' : 'fh-nav-link';
    b.dataset.fhPage = key;
    b.innerHTML = '<b class="' + (mobile ? '' : 'fh-nav-icon') + '" aria-hidden="true">' +
      iconFor(key) + '</b><span>' + labelFor(key) + '</span>';
    b.addEventListener('click', () => navigate(key));
    return b;
  }

  function navigate(key) {
    if (!document.getElementById('page-' + key)) return;
    if (typeof window.showPage === 'function') {
      try { window.showPage(key); } catch (error) { console.error('folio.exam navigation:', error); }
    }
    syncActive(key);
    closeMore();
    window.scrollTo({top:0,left:0,behavior:'auto'});
  }

  function syncActive(key) {
    const current = key || document.querySelector('.page.active')?.id.replace('page-','') || 'home';
    const active = current === 'school-detail' ? 'schools' : current;
    document.querySelectorAll('[data-fh-page]').forEach(el => {
      const on = el.dataset.fhPage === active;
      el.classList.toggle('active', on);
      if (on) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    const moreButton = document.getElementById('fhMoreButton');
    if (moreButton) {
      const inMore = !mobileMain.includes(active);
      moreButton.classList.toggle('active', inMore);
      if (inMore) moreButton.setAttribute('aria-current','page');
      else moreButton.removeAttribute('aria-current');
    }
  }

  function closeMore() {
    document.getElementById('fhMorePanel')?.classList.remove('open');
    document.getElementById('fhMoreBackdrop')?.classList.remove('open');
    document.getElementById('fhMoreButton')?.setAttribute('aria-expanded','false');
  }

  function init() {
    if (document.getElementById('fhHeader')) return;
    // The legacy mobile bar duplicates the rebuilt five-item navigation.
    // Remove only that obsolete navigation node; page content and handlers remain intact.
    document.getElementById('bottomNav')?.remove();
    const app = document.querySelector('body.exam-mode-highschool .app');
    const layout = app?.querySelector('.layout');
    const main = layout?.querySelector('.main');
    if (!app || !layout || !main) return;

    const header = document.createElement('header');
    header.id = 'fhHeader';
    header.className = 'fh-header';
    header.innerHTML =
      '<a class="fh-brand" href="#" aria-label="folio.exam ホーム">' +
      '<span class="fh-brand-mark">f.</span><span class="fh-brand-name">folio<span>.exam</span></span></a>' +
      '<div class="fh-header-center"><span class="fh-mode-badge" aria-label="現在の表示モード：高校モード"><span class="fh-mode-dot" aria-hidden="true"></span><span class="fh-mode-ja">高校モード</span><span class="fh-mode-en">HIGH SCHOOL MODE</span></span></div>' +
      '<div class="fh-header-actions">' +
      '<button class="fh-header-button" id="fhCommand" type="button" aria-label="機能検索">⌕ <span>機能検索</span></button>' +
      '<button class="fh-header-button primary" id="fhSchoolSearch" type="button">高校を探す ↗</button>' +
      '<button class="fh-header-button logout" id="fhLogout" type="button">ログアウト</button></div>';
    header.querySelector('.fh-brand').addEventListener('click', e => {e.preventDefault();navigate('home');});
    header.querySelector('#fhCommand').addEventListener('click', () => {
      if (typeof window.openCommand === 'function') window.openCommand();
      else navigate('schools');
    });
    header.querySelector('#fhSchoolSearch').addEventListener('click', () => navigate('schools'));
    header.querySelector('#fhLogout').addEventListener('click', () => {
      if (typeof window.logoutHighSchoolMode === 'function') window.logoutHighSchoolMode();
    });
    app.insertBefore(header, layout);

    const sidebar = document.createElement('aside');
    sidebar.className = 'fh-sidebar';
    sidebar.setAttribute('aria-label','高校モード ナビゲーション');
    const modeLabel = document.createElement('div');
    modeLabel.className = 'fh-sidebar-mode';
    modeLabel.innerHTML = '<span class="fh-sidebar-mode-mark">H</span><span><strong>高校モード</strong><small>HIGH SCHOOL</small></span>';
    sidebar.appendChild(modeLabel);
    groups.forEach(group => {
      const section = document.createElement('section');
      section.className = 'fh-nav-group';
      const title = document.createElement('div');
      title.className = 'fh-nav-label';
      title.textContent = group.label;
      section.appendChild(title);
      group.items.forEach(item => section.appendChild(button(item[0])));
      sidebar.appendChild(section);
    });
    const note = document.createElement('div');
    note.className = 'fh-sidebar-note';
    note.textContent = '記録はこのブラウザ内に保存されます。入試制度・募集要項は必ず学校や自治体の公式情報で確認してください。';
    sidebar.appendChild(note);
    layout.insertBefore(sidebar, main);

    const mobile = document.createElement('nav');
    mobile.className = 'fh-mobile-nav';
    mobile.setAttribute('aria-label','主要メニュー');
    mobileMain.forEach(key => mobile.appendChild(button(key,true)));
    const more = document.createElement('button');
    more.type = 'button';more.id = 'fhMoreButton';more.className = 'fh-mobile-link';
    more.innerHTML = '<b aria-hidden="true">···</b><span>その他</span>';
    more.setAttribute('aria-expanded','false');
    more.addEventListener('click', () => {
      const panel = document.getElementById('fhMorePanel');
      const open = !panel.classList.contains('open');
      panel.classList.toggle('open',open);
      document.getElementById('fhMoreBackdrop').classList.toggle('open',open);
      more.setAttribute('aria-expanded',String(open));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMore();
    });
    mobile.appendChild(more);
    document.body.appendChild(mobile);

    const backdrop = document.createElement('div');
    backdrop.id='fhMoreBackdrop';backdrop.className='fh-more-backdrop';
    backdrop.addEventListener('click',closeMore);
    document.body.appendChild(backdrop);
    const panel = document.createElement('section');
    panel.id='fhMorePanel';panel.className='fh-more-panel';panel.setAttribute('aria-label','その他の機能');
    const title=document.createElement('h2');title.className='fh-more-title';title.textContent='すべての機能';
    const hint=document.createElement('p');hint.className='fh-more-hint';hint.textContent='目的に合わせて機能を選べます';
    const grid=document.createElement('div');grid.className='fh-more-groups';
    groups.filter(group=>group.items.some(item=>!mobileMain.includes(item[0]))).forEach(group=>{
      const section=document.createElement('section');section.className='fh-more-group';
      const heading=document.createElement('h3');heading.className='fh-more-group-title';heading.textContent=group.label;
      const links=document.createElement('div');links.className='fh-more-grid';
      group.items.filter(item=>!mobileMain.includes(item[0])).forEach(item=>links.appendChild(button(item[0],true)));
      section.append(heading,links);grid.appendChild(section);
    });
    more.setAttribute('aria-controls','fhMorePanel');
    // ログアウト操作はヘッダーに集約し、モバイル「その他」との重複を防ぐ。
    panel.append(title,hint,grid);document.body.appendChild(panel);

    const observer = new MutationObserver(() => {
      const active = document.querySelector('.page.active')?.id.replace('page-','');
      syncActive(active);
    });
    document.querySelectorAll('.page').forEach(page => observer.observe(page,{attributes:true,attributeFilter:['class']}));
    syncActive('home');
    window.FolioHighschoolWorkspace = {navigate, sync:syncActive, closeMore};
  }


/* Remove the redundant page-level utility strip in high-school mode.
   The shared header owns feature search; page-specific print actions remain. */
(function removeDuplicatePageUtilities(){
 if(window.__folioPageUtilitiesPruned)return;
 window.__folioPageUtilitiesPruned=true;
 const labels=new Set(['機能を検索','機能検索','ページの先頭','ページ先頭','先頭へ','印刷','ページを印刷']);
 const prune=root=>{
  if(!root||!root.querySelectorAll)return;
  root.querySelectorAll('button,a,[role="button"]').forEach(control=>{
   const label=(control.innerText||control.textContent||'').replace(/[↑⌕⌄↗↻]/g,'').replace(/\s+/g,'').trim();
   if(!labels.has(label))return;
   const page=control.closest('.page');
   if(!page)return;
   const parent=control.parentElement;
   control.remove();
   if(parent&&parent.matches('.page-tools,.page-actions,.page-utility-actions,.page-toolbar,.utility-toolbar,.page-top-actions')&&!parent.querySelector('button,a,[role="button"]'))parent.remove();
  });
 };
 const start=()=>{if(!document.body.classList.contains('exam-mode-highschool'))return;const main=document.querySelector('body.exam-mode-highschool .layout>.main');if(!main)return;prune(main);if(!main.dataset.utilityPruner){main.dataset.utilityPruner='1';new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1){prune(node);if(node.querySelectorAll)prune(node)}}))).observe(main,{childList:true,subtree:true})}};
 start();
 new MutationObserver(start).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('DOMContentLoaded',start,{once:true});
})();

  function boot() {
    if (document.body.classList.contains('exam-mode-highschool')) init();
    const observer = new MutationObserver(() => {
      if (document.body.classList.contains('exam-mode-highschool')) init();
    });
    observer.observe(document.body,{attributes:true,attributeFilter:['class']});
    document.addEventListener('DOMContentLoaded',() => {
      if (document.body.classList.contains('exam-mode-highschool')) init();
    },{once:true});
  }
  boot();
})();