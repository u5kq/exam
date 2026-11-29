/* folio.exam temporary demo sign-in gate.
   This is a client-side prototype only, not production authentication. */
(() => {
  'use strict';
  const DEMO_ID = 'EXAM-DEMO';
  const DEMO_PASSWORD = 'exam2026';
  const SESSION_KEY = 'folioExam_demoSession';

  const css = document.createElement('style');
  css.textContent = `
    body.exam-locked .app{visibility:hidden!important;pointer-events:none!important}
    #examAuthGate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:auto;padding:24px 16px;background:#f6f6f7;color:#17191f;font-family:Inter,-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif}
    #examAuthGate *{box-sizing:border-box}
    #examAuthGate .auth-shell{width:min(100%,430px);background:#fff;border:1px solid #e6e6e9;border-radius:24px;padding:30px;box-shadow:0 18px 60px #17191f12}
    #examAuthGate .auth-brand{display:flex;align-items:center;gap:11px;margin-bottom:28px}
    #examAuthGate .auth-mark{width:42px;height:42px;border-radius:14px;background:#17191f;color:white;display:grid;place-items:center;font-size:20px;font-weight:800}
    #examAuthGate .auth-brand strong{font-size:20px;letter-spacing:-.6px}
    #examAuthGate .auth-brand small{display:block;color:#777b84;font-size:10px;margin-top:2px}
    #examAuthGate .auth-kicker{font-size:10px;letter-spacing:1.5px;font-weight:800;color:#777b84}
    #examAuthGate h1{font-size:27px;letter-spacing:-.8px;margin:8px 0}
    #examAuthGate .auth-desc{font-size:12px;line-height:1.8;color:#737780;margin:0 0 24px}
    #examAuthGate label{display:block;font-size:11px;font-weight:700;color:#555963;margin:15px 0 7px}
    #examAuthGate input{width:100%;height:48px;border:1px solid #dedfe3;border-radius:11px;padding:0 13px;font:inherit;font-size:14px;background:#fff;color:#17191f}
    #examAuthGate input:focus{outline:3px solid #e9e9ec;border-color:#666}
    #examAuthGate .auth-submit{width:100%;height:48px;margin-top:20px;border:0;border-radius:11px;background:#17191f;color:white;font:inherit;font-size:13px;font-weight:750;cursor:pointer}
    #examAuthGate .auth-error{min-height:20px;margin-top:10px;color:#b42318;font-size:11px}
    #examAuthGate .auth-demo{margin-top:18px;padding:13px;border-radius:12px;background:#f4f4f5;font-size:11px;line-height:1.8;color:#555963}
    #examAuthGate .auth-demo strong{color:#17191f}
    #examAuthGate .auth-foot{font-size:10px;line-height:1.7;color:#8a8d94;text-align:center;margin:20px 0 0}
    #examLogout{border:1px solid #dedfe3;background:#fff;color:#34373d;border-radius:999px;padding:9px 13px;font:inherit;font-size:11px;font-weight:700;cursor:pointer}
    @media(max-width:480px){#examAuthGate{padding:16px}#examAuthGate .auth-shell{padding:24px 20px;border-radius:20px}#examAuthGate h1{font-size:24px}}
  `;
  document.head.appendChild(css);
  document.body.classList.add('exam-locked');

  const gate = document.createElement('main');
  gate.id = 'examAuthGate';
  gate.innerHTML = `
    <section class="auth-shell" aria-labelledby="examAuthTitle">
      <div class="auth-brand"><div class="auth-mark">E</div><div><strong>folio.exam</strong><small>HIGH SCHOOL EXAM SUPPORT</small></div></div>
      <div class="auth-kicker">WELCOME BACK</div>
      <h1 id="examAuthTitle">ログイン</h1>
      <p class="auth-desc">Examを利用するには、仮ログインIDとパスワードを入力してください。</p>
      <form id="examAuthForm">
        <label for="examAuthId">仮ログインID</label>
        <input id="examAuthId" name="username" autocomplete="username" placeholder="ログインID" required>
        <label for="examAuthPassword">パスワード</label>
        <input id="examAuthPassword" name="password" type="password" autocomplete="current-password" placeholder="パスワード" required>
        <button class="auth-submit" type="submit">ログイン</button>
        <div class="auth-error" id="examAuthError" role="alert" aria-live="polite"></div>
      </form>
      <div class="auth-demo"><strong>仮ログイン情報</strong><br>ID：EXAM-DEMO<br>パスワード：exam2026</div>
      <p class="auth-foot">現在は動作確認用の仮ログインです。正式なアカウント認証・データ同期は未実装です。</p>
    </section>`;
  document.body.appendChild(gate);

  const unlock = () => {
    document.body.classList.remove('exam-locked');
    gate.remove();
    const loginButton = document.querySelector('.login-button');
    if (loginButton) {
      loginButton.textContent = 'ログイン済み';
      loginButton.disabled = true;
      loginButton.removeAttribute('onclick');
      loginButton.setAttribute('aria-label', '仮ログイン中');
    }
    const actions = document.querySelector('.topbar-actions');
    if (actions && !document.getElementById('examLogout')) {
      const button = document.createElement('button');
      button.id = 'examLogout';
      button.type = 'button';
      button.textContent = 'ログアウト';
      button.addEventListener('click', () => {
        try { sessionStorage.removeItem(SESSION_KEY); } catch (error) {}
        location.reload();
      });
      actions.appendChild(button);
    }
  };

  let hasSession = false;
  try { hasSession = sessionStorage.getItem(SESSION_KEY) === '1'; } catch (error) { hasSession = false; }
  if (hasSession) {
    unlock();
  } else {
    document.getElementById('examAuthId').focus({preventScroll:true});
  }

  document.getElementById('examAuthForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = document.getElementById('examAuthId').value.trim();
    const password = document.getElementById('examAuthPassword').value;
    const error = document.getElementById('examAuthError');
    if (id === DEMO_ID && password === DEMO_PASSWORD) {
      try { sessionStorage.setItem(SESSION_KEY, '1'); }
      catch (storageError) { error.textContent = 'このブラウザではログイン状態を保存できません。通常モードで開いてください。'; return; }
      error.textContent = '';
      unlock();
    } else {
      error.textContent = 'IDまたはパスワードが正しくありません。';
      document.getElementById('examAuthPassword').value = '';
      document.getElementById('examAuthPassword').focus();
    }
  });
})();