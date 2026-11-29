/* Exam UX layer: compact page tools, keyboard access, and print-safe output. */
(() => {
  'use strict';
  const pages = Array.from(document.querySelectorAll('.page'));
  if (!pages.length) return;

  const style = document.createElement('style');
  style.textContent = `
    .exam-page-tools{display:flex;justify-content:flex-end;align-items:center;gap:7px;margin:-8px 0 14px}
    .exam-page-tools button{appearance:none;border:1px solid #e1e2e5;background:#fff;color:#34373d;border-radius:8px;min-height:36px;padding:7px 11px;font:inherit;font-size:11px;font-weight:600;line-height:1.2;cursor:pointer}
    .exam-page-tools button:hover{background:#f2f2f3}
    .exam-page-tools button:focus-visible{outline:3px solid #aeb1b8;outline-offset:2px}
    button,a,input,select,textarea{touch-action:manipulation}
    button:focus-visible,a:focus-visible{outline:3px solid #aeb1b8;outline-offset:2px}
    .tablewrap{max-width:100%;overscroll-behavior-x:contain}
    @media(max-width:620px){.exam-page-tools{margin:-5px 0 11px}.exam-page-tools button{min-height:40px;padding:8px 12px}.exam-page-tools .exam-tool-label{display:none}}
    @media print{
      body{background:#fff!important}
      .topbar,.sidebar,.bottomnav,.mobile-more-panel,.mobile-more-backdrop,.exam-page-tools,#commandBackdrop,#commandModal,#loginBackdrop,#loginDialog,#policyBackdrop,#policyDialog{display:none!important}
      .layout{display:block!important;max-width:none!important}
      .main{padding:0!important;max-width:none!important}
      .page{display:none!important}
      .page.active{display:block!important}
      .panel,.card{box-shadow:none!important;break-inside:avoid;border-color:#ddd!important}
      button{display:none!important}
      a{color:#111!important;text-decoration:none!important}
    }`;
  document.head.appendChild(style);

  pages.forEach((page) => {
    if (page.querySelector('.exam-page-tools')) return;
    const tools = document.createElement('div');
    tools.className = 'exam-page-tools';
    tools.setAttribute('role', 'toolbar');
    tools.setAttribute('aria-label', 'ページ操作');
    tools.innerHTML = `
      <button type="button" data-exam-action="search" aria-label="機能を検索">⌕ <span class="exam-tool-label">機能を検索</span></button>
      <button type="button" data-exam-action="print" aria-label="このページを印刷">▤ <span class="exam-tool-label">印刷</span></button>
      <button type="button" data-exam-action="top" aria-label="ページの先頭へ">↑ <span class="exam-tool-label">ページ先頭</span></button>`;
    const heading = page.querySelector('.heading');
    if (heading) heading.insertAdjacentElement('afterend', tools);
    else page.insertAdjacentElement('afterbegin', tools);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-exam-action]');
    if (!button) return;
    const action = button.dataset.examAction;
    if (action === 'search') {
      if (typeof window.openCommand === 'function') window.openCommand();
      else document.querySelector('#commandInput')?.focus();
    } else if (action === 'print') {
      window.print();
    } else if (action === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  });

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing = target && (target.matches('input,textarea,select,[contenteditable="true"]'));
    if (typing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === '/' && typeof window.openCommand === 'function') {
      event.preventDefault();
      window.openCommand();
    }
  });

  // Make icon-only controls understandable to assistive technology.
  document.querySelectorAll('button').forEach((button) => {
    if (button.hasAttribute('aria-label') || button.textContent.trim()) return;
    const title = button.getAttribute('title');
    if (title) button.setAttribute('aria-label', title);
  });
})();