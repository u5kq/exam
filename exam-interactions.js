/* folio.exam — interaction polish layer
   Keeps existing actions intact; adds immediate press feedback and accessible nav state. */
(() => {
  'use strict';
  if (window.__examInteractionLayer) return;
  window.__examInteractionLayer = true;

  const style = document.createElement('style');
  style.id = 'examInteractionLayerStyles';
  style.textContent = `
    button, [role="button"], a.btn, .home-quick-grid button, .home-stat {
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }
    button:not(:disabled), [role="button"]:not([aria-disabled="true"]), a.btn {
      transition:
        transform .14s cubic-bezier(.2,.75,.25,1),
        background-color .16s ease,
        border-color .16s ease,
        color .16s ease,
        box-shadow .16s ease,
        opacity .16s ease;
    }
    .exam-pressed:not(:disabled) {
      transform: scale(.975) !important;
      filter: brightness(.96);
    }
    button:disabled, [aria-disabled="true"] {
      cursor: not-allowed !important;
    }
    button:focus-visible, [role="button"]:focus-visible, a:focus-visible {
      outline: 3px solid rgba(70,74,82,.32);
      outline-offset: 3px;
    }
    .bottomnav button.active, .bottomnav button[aria-current="page"] {
      color:#17191f !important;
      background:#f0f0f1 !important;
      border-radius:10px;
      font-weight:850;
      box-shadow:inset 0 0 0 1px #dedfe2;
    }
    #sideNav > button.active,
    #sideNav > button[aria-current="page"] {
      background-color:#e7e8eb !important;
      background-image:linear-gradient(90deg,rgba(23,25,31,.055),rgba(23,25,31,.015)) !important;
      border:1px solid #d5d7dc !important;
      color:#17191f !important;
      font-weight:850 !important;
      box-shadow:inset 4px 0 0 #303238,0 1px 2px rgba(20,22,28,.04) !important;
    }
    #sideNav > button.active b,
    #sideNav > button[aria-current="page"] b {
      color:#17191f !important;
    }
    .page.active {
      animation: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .page.active { animation: none !important; }
      button, [role="button"], a.btn { transition: none !important; }
      .exam-pressed:not(:disabled) { transform: none !important; }
    }
  `;
  document.head.appendChild(style);

  const pressables = 'button, [role="button"], a.btn';
  const clearPressed = (node) => {
    if (node && node.classList) node.classList.remove('exam-pressed');
  };

  document.addEventListener('pointerdown', (event) => {
    const target = event.target.closest(pressables);
    if (!target || target.matches(':disabled,[aria-disabled="true"]')) return;
    target.classList.add('exam-pressed');
  }, { passive: true });

  ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => {
    document.addEventListener(type, (event) => {
      const target = event.target.closest?.(pressables);
      clearPressed(target);
    }, { passive: true });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target.closest?.(pressables);
    if (!target || target.matches(':disabled,[aria-disabled="true"]')) return;
    target.classList.add('exam-pressed');
  });

  document.addEventListener('keyup', (event) => {
    const target = event.target.closest?.(pressables);
    clearPressed(target);
  });
  document.addEventListener('focusout', (event) => clearPressed(event.target));

  const syncNavigation = () => {
    const active = document.querySelector('.page.active');
    if (!active) return;
    const name = active.id.replace(/^page-/, '');
    if (!name) return;
    document.querySelectorAll('[data-page]').forEach((button) => {
      const selected = button.dataset.page === name;
      button.classList.toggle('active', selected);
      if (selected) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  };

  syncNavigation();
  const observer = new MutationObserver(syncNavigation);
  document.querySelectorAll('.page').forEach((page) => {
    observer.observe(page, { attributes: true, attributeFilter: ['class'] });
  });
})();
