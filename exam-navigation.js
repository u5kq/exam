/* folio.exam — reliable navigation and touch interaction layer */
(() => {
  'use strict';

  const moveFreshToBody = (id) => {
    const current = document.getElementById(id);
    if (!current) return null;
    const fresh = current.cloneNode(true);
    current.replaceWith(fresh);
    document.body.appendChild(fresh);
    return fresh;
  };

  const backdrop = moveFreshToBody('mobileMoreBackdrop');
  const panel = moveFreshToBody('mobileMorePanel');
  const nav = moveFreshToBody('bottomNav');

  const style = document.createElement('style');
  style.id = 'examNavigationLayerStyles';
  style.textContent = `
    body>#bottomNav.bottomnav{
      position:fixed!important;left:10px!important;right:10px!important;
      bottom:calc(7px + env(safe-area-inset-bottom))!important;
      width:auto!important;height:62px!important;min-height:62px!important;
      display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;
      gap:3px!important;padding:5px!important;box-sizing:border-box!important;
      z-index:2147483000!important;isolation:isolate!important;
      visibility:visible!important;opacity:1!important;pointer-events:auto!important;
      overflow:hidden!important;border:1px solid #e5e5e7!important;border-radius:17px!important;
      background:rgba(255,255,255,.98)!important;
      -webkit-backdrop-filter:blur(18px)!important;backdrop-filter:blur(18px)!important;
      box-shadow:0 5px 22px rgba(0,0,0,.10)!important;
    }
    body>#bottomNav.bottomnav>button{
      display:flex!important;position:relative!important;z-index:1!important;
      min-width:0!important;width:100%!important;height:50px!important;min-height:50px!important;
      margin:0!important;padding:3px 1px!important;border:0!important;border-radius:11px!important;
      align-items:center!important;justify-content:center!important;flex-direction:column!important;
      gap:2px!important;background:transparent!important;color:#666!important;
      pointer-events:auto!important;touch-action:manipulation!important;
      -webkit-tap-highlight-color:transparent!important;font-size:9px!important;
      cursor:pointer!important;
    }
    body>#bottomNav.bottomnav>button>b{display:grid!important;place-items:center!important;
      width:20px!important;height:20px!important;flex:0 0 20px!important;margin:0!important;
      font-size:18px!important;line-height:1!important}
    body>#bottomNav.bottomnav>button>span{display:block!important;width:100%!important;
      margin:0!important;padding:0!important;text-align:center!important;white-space:nowrap!important;
      font-size:9px!important;line-height:1.15!important}
    body>#bottomNav.bottomnav>button.active{background:#171717!important;color:#fff!important}
    body>#mobileMoreBackdrop{
      position:fixed!important;inset:0!important;z-index:2147482000!important;
      display:none!important;background:rgba(0,0,0,.24)!important;pointer-events:none!important
    }
    body>#mobileMoreBackdrop.open{display:block!important;pointer-events:auto!important}
    body>#mobileMorePanel{
      position:fixed!important;left:50%!important;right:auto!important;
      bottom:calc(78px + env(safe-area-inset-bottom))!important;
      width:min(560px,calc(100vw - 20px))!important;max-height:min(72dvh,620px)!important;
      overflow:auto!important;z-index:2147482500!important;
      transform:translate(-50%,12px)!important;visibility:hidden!important;
      opacity:0!important;pointer-events:none!important;
      background:rgba(255,255,255,.99)!important;border:1px solid #dedfe3!important;
      border-radius:17px!important;box-shadow:0 16px 48px rgba(0,0,0,.17)!important;
      -webkit-backdrop-filter:blur(20px)!important;backdrop-filter:blur(20px)!important;
      overscroll-behavior:contain!important;
    }
    body>#mobileMorePanel.open{
      transform:translate(-50%,0)!important;visibility:visible!important;
      opacity:1!important;pointer-events:auto!important
    }
    body.exam-locked>#bottomNav,body.exam-locked>#mobileMoreBackdrop,
    body.exam-locked>#mobileMorePanel{visibility:hidden!important;pointer-events:none!important}
    @media(min-width:821px){body>#bottomNav.bottomnav{display:none!important}}
    @media(max-width:390px){body>#bottomNav.bottomnav{left:7px!important;right:7px!important}}
    @media(prefers-reduced-motion:reduce){body>#mobileMorePanel{transition:none!important}}
  `;
  document.head.appendChild(style);

  const closeMore = () => {
    if (typeof window.closeMobileMore === 'function') {
      window.closeMobileMore();
    } else {
      panel?.classList.remove('open');
      backdrop?.classList.remove('open');
      nav?.querySelector('#mobileMoreButton')?.setAttribute('aria-expanded', 'false');
    }
  };

  const activatePage = (name) => {
    if (!name) return;
    const target = document.getElementById('page-' + name);
    if (!target) return;

    // Prefer the app's full renderer; retain a safe navigation fallback.
    if (typeof window.showPage === 'function') {
      try {
        if (window.showPage(name) === false) return;
      } catch (error) {
        console.error('folio.exam: navigation handler failed', error);
      }
    }
    if (!target.classList.contains('active')) {
      document.querySelectorAll('.page').forEach((page) => {
        page.classList.toggle('active', page === target);
      });
      try { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); } catch (_) {}
    }
    closeMore();
    document.querySelectorAll('[data-page]').forEach((item) => {
      const active = item.dataset.page === name;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
  };

  if (nav) {
    nav.querySelectorAll('button').forEach((button) => {
      button.type = 'button';
      button.removeAttribute('onclick');
      button.setAttribute('tabindex', '0');
    });
    /* One capture-phase handler prevents stale or duplicate button actions. */
    nav.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button || !nav.contains(button)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (button.id === 'mobileMoreButton') {
        if (typeof window.toggleMobileMore === 'function') {
          window.toggleMobileMore();
        } else {
          const open = !panel?.classList.contains('open');
          panel?.classList.toggle('open', open);
          backdrop?.classList.toggle('open', open);
          button.setAttribute('aria-expanded', String(open));
        }
        return;
      }
      activatePage(button.dataset.page);
    }, true);
  }

  if (panel) {
    panel.querySelectorAll('button[data-page]').forEach((button) => {
      button.type = 'button';
      button.removeAttribute('onclick');
      button.setAttribute('aria-label', button.textContent.trim());
    });
    panel.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-page]');
      if (!button || !panel.contains(button)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      activatePage(button.dataset.page);
    }, true);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMore);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeMore();
  });
})();
