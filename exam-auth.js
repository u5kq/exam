/* Folio ID experience for folio.exam.
   Client-side demo gate only. It does not protect public GitHub Pages assets. */
(() => {
  'use strict';
  const DEMO_ID = 'EXAM-DEMO';
  const DEMO_PASSWORD = 'exam2026';
  const SESSION_KEY = 'folioExam_demoSession';
  const style = document.createElement('style');
  style.textContent = `
    body.exam-locked{overflow:hidden}
    body.exam-locked .app{visibility:hidden!important;pointer-events:none!important}
    body.exam-locked #bottomNav,body.exam-locked .bottomnav,body.exam-locked #mobileMorePanel,body.exam-locked #mobileMoreBackdrop{display:none!important;visibility:hidden!important;pointer-events:none!important}
    #examAuthGate{position:fixed;inset:0;z-index:99999;overflow:auto;background:#f7f7f8;color:#17191f;font-family:Inter,-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;-webkit-font-smoothing:antialiased}
    #examAuthGate *{box-sizing:border-box}
    #examAuthGate [hidden]{display:none!important}
    #examPublicPolicy{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:18px;background:rgba(15,16,20,.42);backdrop-filter:blur(5px)}
    #examPublicPolicy[hidden]{display:none!important}
    #examPublicPolicy .policy-card{width:min(100%,560px);max-height:min(78dvh,680px);overflow:auto;background:#fff;border:1px solid #e5e6e9;border-radius:18px;padding:22px;box-shadow:0 20px 70px #0002}
    #examPublicPolicy .policy-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
    #examPublicPolicy h2{font-size:19px;margin:0}
    #examPublicPolicy p{font-size:12px;line-height:1.9;color:#666b74}
    #examPublicPolicy button{border:1px solid #e1e2e5;background:#fff;border-radius:9px;min-height:36px;padding:0 12px;font-size:11px;font-weight:700}
    #examAuthGate button,#examAuthGate input{font:inherit}
    #examAuthGate button{cursor:pointer}
    #examAuthGate .landing{min-height:100%;display:flex;flex-direction:column}
    #examAuthGate .public-nav{height:72px;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:0 clamp(20px,6vw,88px);background:rgba(255,255,255,.9);border-bottom:1px solid #e8e8ea;position:sticky;top:0;z-index:2;backdrop-filter:blur(16px)}
    #examAuthGate .brand{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:850;letter-spacing:-.7px}
    #examAuthGate .brand-mark{width:36px;height:36px;border-radius:11px;background:#17191f;color:#fff;display:grid;place-items:center;font-size:17px;font-weight:800}
    #examAuthGate .brand small{display:block;font-size:9px;letter-spacing:1.1px;color:#858890;font-weight:700;margin-top:1px}
    #examAuthGate .nav-actions{display:flex;align-items:center;gap:10px}
    #examAuthGate .nav-link{border:0;background:transparent;color:#555963;font-size:12px;font-weight:700;padding:10px 12px}
    #examAuthGate .primary,#examAuthGate .secondary{border:1px solid #17191f;border-radius:999px;min-height:43px;padding:0 19px;font-size:12px;font-weight:750;transition:transform .18s,background .18s,box-shadow .18s}
    #examAuthGate .primary{background:#17191f;color:#fff}
    #examAuthGate .secondary{background:#fff;color:#17191f;border-color:#dfe0e3}
    #examAuthGate button:active{transform:scale(.98)}
    #examAuthGate button:focus-visible,#examAuthGate input:focus-visible{outline:3px solid #b8bbc2;outline-offset:3px}
    #examAuthGate .landing-main{width:min(1160px,calc(100% - 48px));margin:0 auto;flex:1}
    #examAuthGate .hero{display:grid;grid-template-columns:1.08fr .92fr;align-items:center;gap:clamp(28px,6vw,80px);padding:clamp(56px,8vw,105px) 0 72px}
    #examAuthGate .eyebrow{display:inline-flex;align-items:center;gap:8px;color:#6e727b;font-size:10px;font-weight:800;letter-spacing:1.7px}
    #examAuthGate .eyebrow:before{content:"";width:20px;height:1px;background:#777b83}
    #examAuthGate h1{font-size:clamp(39px,5.5vw,68px);line-height:1.16;letter-spacing:-2.7px;margin:18px 0 18px;font-weight:850}
    #examAuthGate h1 span{display:block;color:#777b83}
    #examAuthGate .hero-copy{max-width:510px;color:#686d76;font-size:14px;line-height:2;margin:0}
    #examAuthGate .hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
    #examAuthGate .hero-actions button{min-height:49px;padding:0 22px}
    #examAuthGate .micro-note{font-size:10px;color:#858991;margin-top:16px;line-height:1.7}
    #examAuthGate .preview{position:relative;padding:16px;border:1px solid #e3e4e7;border-radius:25px;background:#fff;box-shadow:0 24px 70px rgba(20,22,28,.08);transform:rotate(1deg)}
    #examAuthGate .preview-top{height:29px;display:flex;align-items:center;justify-content:space-between;padding:0 5px 12px;color:#8a8d95;font-size:9px;font-weight:800;letter-spacing:1px}
    #examAuthGate .preview-dots{display:flex;gap:4px}
    #examAuthGate .preview-dots i{width:6px;height:6px;border-radius:50%;background:#d7d8dc}
    #examAuthGate .preview-hero{background:#17191f;border-radius:16px;padding:20px;color:#fff}
    #examAuthGate .preview-kicker{font-size:8px;letter-spacing:1.5px;color:#c6c8ce;font-weight:800}
    #examAuthGate .preview-hero strong{display:block;font-size:22px;letter-spacing:-.7px;margin:12px 0 5px}
    #examAuthGate .preview-hero small{font-size:9px;color:#c9cbd0}
    #examAuthGate .preview-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
    #examAuthGate .preview-stat{border:1px solid #e8e8eb;border-radius:12px;padding:12px 10px}
    #examAuthGate .preview-stat span{display:block;font-size:8px;color:#898d95}
    #examAuthGate .preview-stat b{display:block;font-size:19px;margin-top:6px}
    #examAuthGate .preview-lower{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}
    #examAuthGate .preview-box{border:1px solid #e8e8eb;border-radius:12px;padding:13px;min-height:88px}
    #examAuthGate .preview-box b{font-size:10px}
    #examAuthGate .preview-line{height:5px;background:#eeeef0;border-radius:10px;margin-top:11px;overflow:hidden}
    #examAuthGate .preview-line i{display:block;height:100%;width:68%;background:#3b3d43;border-radius:10px}
    #examAuthGate .preview-chip{display:inline-block;border-radius:30px;padding:5px 8px;background:#f0f0f1;color:#555963;font-size:8px;margin-top:9px}
    #examAuthGate .section{padding:34px 0 72px}
    #examAuthGate .section-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:22px}
    #examAuthGate .section-head h2{font-size:clamp(23px,3vw,32px);letter-spacing:-1px;margin:9px 0 0}
    #examAuthGate .section-head p{font-size:11px;color:#777b84;line-height:1.8;max-width:390px;margin:0}
    #examAuthGate .feature-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
    #examAuthGate .feature{background:#fff;border:1px solid #e5e6e9;border-radius:17px;padding:21px;min-height:160px}
    #examAuthGate .feature-icon{width:35px;height:35px;border-radius:11px;background:#f0f0f1;display:grid;place-items:center;font-size:16px;margin-bottom:17px}
    #examAuthGate .feature h3{font-size:14px;margin:0 0 7px}
    #examAuthGate .feature p{font-size:11px;line-height:1.8;color:#777b84;margin:0}
    #examAuthGate .steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
    #examAuthGate .step{border-top:1px solid #dfe0e3;padding:16px 2px}
    #examAuthGate .step small{font-size:9px;letter-spacing:1px;color:#858991;font-weight:800}
    #examAuthGate .step b{display:block;font-size:13px;margin:9px 0 5px}
    #examAuthGate .step p{font-size:11px;line-height:1.8;color:#777b84;margin:0}
    #examAuthGate .trust{border:1px solid #e3e4e7;border-radius:17px;padding:19px 21px;background:#fff;display:flex;gap:15px;align-items:flex-start}
    #examAuthGate .trust b{display:block;font-size:12px;margin-bottom:5px}
    #examAuthGate .trust p{font-size:10px;color:#777b84;line-height:1.8;margin:0}
    #examAuthGate .public-footer{border-top:1px solid #e6e7e9;padding:22px clamp(20px,6vw,88px);display:flex;justify-content:space-between;gap:16px;align-items:center;color:#858991;font-size:10px}
    #examAuthGate .footer-brand{font-weight:800;color:#3e4148}
    #examAuthGate .footer-links{display:flex;gap:16px;flex-wrap:wrap}
    #examAuthGate .footer-links button{border:0;background:transparent;color:#6e727b;font-size:10px}
    #examAuthGate .login-view{min-height:100%;display:none;place-items:center;padding:30px 16px;background:radial-gradient(ellipse at 50% 0%,#ededee 0,transparent 50%),#f7f7f8}
    #examAuthGate .login-view.open{display:grid}
    #examAuthGate .login-card{width:min(100%,440px);background:#fff;border:1px solid #e4e5e8;border-radius:23px;padding:clamp(23px,5vw,34px);box-shadow:0 20px 65px rgba(20,22,28,.07)}
    #examAuthGate .login-back{border:0;background:transparent;color:#696d76;font-size:11px;font-weight:700;padding:5px 0;margin-bottom:24px}
    #examAuthGate .login-card h2{font-size:28px;letter-spacing:-1px;margin:10px 0 7px}
    #examAuthGate .login-card .login-copy{font-size:11px;color:#777b84;line-height:1.8;margin:0 0 24px}
    #examAuthGate .login-card label{display:block;font-size:11px;font-weight:750;color:#555963;margin:15px 0 7px}
    #examAuthGate .login-card input{width:100%;height:49px;border:1px solid #dedfe3;border-radius:11px;padding:0 13px;background:#fff;color:#17191f;font-size:16px}
    #examAuthGate .login-submit{width:100%;height:49px;margin-top:20px;border:0;border-radius:11px;background:#17191f;color:#fff;font-size:13px;font-weight:800}
    #examAuthGate .login-error{min-height:20px;margin-top:10px;color:#b42318;font-size:11px}
    #examAuthGate .demo-box{background:#f4f4f5;border-radius:12px;padding:12px;font-size:10px;line-height:1.8;color:#686d76;margin-top:13px}
    #examAuthGate .demo-box strong{color:#24262c}
    #examAuthGate .login-foot{font-size:9px;color:#898d95;line-height:1.7;margin:15px 0 0}

    /* Monochrome identity and richer product presentation */
    #examAuthGate .brand>span:not(.brand-mark){color:#111111!important}
    #examAuthGate .brand>span:not(.brand-mark) small{color:#777b83!important}
    #examAuthGate .hero h1 span{color:#777b83!important}
    #examAuthGate .eyebrow{color:#55585f}
    #examAuthGate .feature-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
    #examAuthGate .feature{min-height:178px;position:relative;overflow:hidden}
    #examAuthGate .feature-icon{background:#17191f;color:#fff;width:39px;height:39px;border-radius:12px;font-weight:800}
    #examAuthGate .feature p{font-size:11px}
    #examAuthGate .workflow{border:1px solid #e3e4e7;border-radius:22px;background:#fff;padding:clamp(18px,3vw,30px);overflow:hidden}
    #examAuthGate .workflow-track{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;align-items:stretch;position:relative}
    #examAuthGate .workflow-step{position:relative;min-width:0;text-align:center;padding:16px 9px 14px;border:1px solid #e7e7e9;border-radius:15px;background:#fafafa}
    #examAuthGate .workflow-step:not(:last-child):after{content:"→";position:absolute;right:-13px;top:30px;z-index:1;width:16px;height:20px;color:#777;font-size:15px;font-weight:800}
    #examAuthGate .workflow-symbol{width:44px;height:44px;margin:0 auto 11px;border-radius:14px;background:#17191f;color:#fff;display:grid;place-items:center;font-size:18px;font-weight:800}
    #examAuthGate .workflow-step b{display:block;font-size:12px;margin-bottom:5px}
    #examAuthGate .workflow-step small{font-size:9px;color:#777b84;line-height:1.6;display:block}
    #examAuthGate .workflow-caption{margin:15px 0 0;text-align:center;color:#777b84;font-size:10px;line-height:1.8}
    #examAuthGate .feature-detail{display:block;margin-top:10px;padding-top:9px;border-top:1px solid #ededee;color:#555963;font-size:9px;line-height:1.65}
    #examAuthGate .auth-mobile-cta{display:none!important}
    @media(max-width:900px){#examAuthGate .feature-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:620px){
      #examAuthGate .hero{padding-top:35px}
      #examAuthGate .feature-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      #examAuthGate .feature{min-height:175px;padding:14px}
      #examAuthGate .workflow{padding:15px;border-radius:16px}
      #examAuthGate .workflow-track{grid-template-columns:1fr;gap:8px}
      #examAuthGate .workflow-step{display:grid;grid-template-columns:42px minmax(0,1fr);column-gap:11px;align-items:center;text-align:left;padding:10px 12px}
      #examAuthGate .workflow-symbol{grid-row:span 2;width:38px;height:38px;margin:0;border-radius:12px}
      #examAuthGate .workflow-step b{margin:0 0 3px}
      #examAuthGate .workflow-step small{font-size:9px}
      #examAuthGate .workflow-step:not(:last-child):after{content:"↓";right:auto;left:25px;top:auto;bottom:-14px;width:15px;height:18px;font-size:13px}
      #examAuthGate .workflow-caption{text-align:left}
      #examAuthGate .public-footer{padding-bottom:22px}
    }

    #examAuthGate .auth-mobile-cta{display:none}
    #examAuthGate .id-chip{display:flex;align-items:center;gap:7px;border:1px solid #dedfe3;background:#fff;border-radius:999px;padding:8px 12px;color:#33363d;font-size:11px;font-weight:750}
    #examAuthGate .id-avatar{width:23px;height:23px;border-radius:50%;background:#17191f;color:#fff;display:grid;place-items:center;font-size:10px}
    #examAuthGate .id-menu{position:fixed;z-index:100001;right:20px;top:78px;width:min(300px,calc(100vw - 32px));padding:16px;background:#fff;border:1px solid #e4e5e8;border-radius:15px;box-shadow:0 18px 55px #17191f22;color:#17191f}
    #examAuthGate .id-menu[hidden]{display:none}
    #examAuthGate .id-menu strong{display:block;font-size:12px}
    #examAuthGate .id-menu small{display:block;color:#777b84;font-size:10px;margin-top:4px}
    #examAuthGate .id-menu button{width:100%;height:39px;border:1px solid #e2e3e6;background:#fff;border-radius:9px;margin-top:12px;font-size:11px;font-weight:750}
    @media(max-width:820px){#examAuthGate .hero{grid-template-columns:1fr .85fr;gap:25px}#examAuthGate h1{font-size:clamp(38px,6vw,54px)}#examAuthGate .feature-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:620px){
      #examAuthGate .public-nav{height:60px;padding:0 16px}
      #examAuthGate .brand{font-size:17px}
      #examAuthGate .brand-mark{width:32px;height:32px}
      #examAuthGate .nav-link{display:none}
      #examAuthGate .primary,#examAuthGate .secondary{min-height:42px;padding:0 15px;font-size:11px}
      #examAuthGate .landing-main{width:calc(100% - 32px)}
      #examAuthGate .hero{grid-template-columns:1fr;padding:43px 0 34px;gap:30px}
      #examAuthGate h1{font-size:clamp(39px,11vw,52px);letter-spacing:-2px;margin:15px 0}
      #examAuthGate .hero-copy{font-size:12px;line-height:1.9}
      #examAuthGate .hero-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:20px}
      #examAuthGate .hero-actions button{padding:0 9px;min-height:47px;font-size:11px}
      #examAuthGate .micro-note{font-size:9px}
      #examAuthGate .preview{padding:11px;border-radius:19px;transform:none;max-width:440px;margin:auto;width:100%}
      #examAuthGate .preview-hero{padding:16px}
      #examAuthGate .preview-hero strong{font-size:19px}
      #examAuthGate .preview-stat{padding:9px 8px}
      #examAuthGate .preview-stat b{font-size:17px}
      #examAuthGate .section{padding:25px 0 42px}
      #examAuthGate .section-head{display:block;margin-bottom:15px}
      #examAuthGate .section-head h2{font-size:23px}
      #examAuthGate .section-head p{margin-top:8px}
      #examAuthGate .feature-grid{grid-template-columns:1fr 1fr;gap:8px}
      #examAuthGate .feature{padding:14px;min-height:152px;border-radius:13px}
      #examAuthGate .feature-icon{width:30px;height:30px;margin-bottom:12px}
      #examAuthGate .feature h3{font-size:12px}
      #examAuthGate .feature p{font-size:10px}
      #examAuthGate .steps{grid-template-columns:1fr;gap:2px}
      #examAuthGate .step{padding:13px 2px}
      #examAuthGate .trust{padding:14px;border-radius:13px}
      #examAuthGate .public-footer{padding:17px 16px calc(75px + env(safe-area-inset-bottom));display:block}
      #examAuthGate .footer-links{margin-top:11px;gap:13px}
      #examAuthGate .auth-mobile-cta{display:flex;position:fixed;z-index:5;bottom:0;left:0;right:0;padding:9px 15px calc(9px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);border-top:1px solid #e4e5e8;backdrop-filter:blur(16px)}
      #examAuthGate .auth-mobile-cta button{width:100%}
    }
    @media(prefers-reduced-motion:reduce){#examAuthGate *{scroll-behavior:auto!important;transition:none!important}}
  `;

  /* Final overrides: keep the public landing page strictly monochrome */
  style.textContent += `
    #examAuthGate .brand > span:not(.brand-mark){color:#111111!important}
    #examAuthGate .brand > span:not(.brand-mark) small{color:#777777!important}
    #examAuthGate .hero h1 span{color:#777777!important}
    #examAuthGate .feature-icon,#examAuthGate .workflow-symbol{background:#111111!important;color:#ffffff!important}
    #examAuthGate .auth-mobile-cta{display:none!important}
    #examAuthGate .feature-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    #examAuthGate .feature{min-height:175px}
    #examAuthGate .workflow-track{grid-template-columns:1fr}
    @media(min-width:901px){
      #examAuthGate .feature-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
      #examAuthGate .workflow-track{grid-template-columns:repeat(5,minmax(0,1fr))}
    }
    @media(max-width:620px){
      #examAuthGate .feature-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      #examAuthGate .auth-mobile-cta{display:none!important}
    }
  `;
  style.textContent += `
    #examFolioIdButton{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:6px 13px;border:1px solid #dedfe3;border-radius:999px;background:#f7f7f8;color:#111;font-size:12px;font-weight:700;white-space:nowrap}
    #examFolioIdButton .folio-id-user-icon{width:18px;height:18px;flex:0 0 18px}
    #examFolioIdButton .folio-id-chevron{font-size:14px;line-height:1;color:#666}
    #examFolioIdButton[aria-expanded="true"]{background:#ededee;border-color:#c9c9c9}
    #examFolioIdMenu{position:fixed;z-index:99998;right:12px;top:76px;width:min(280px,calc(100vw - 24px));padding:16px;background:#fff;border:1px solid #e4e5e8;border-radius:15px;box-shadow:0 18px 55px #17191f22;color:#17191f}
    #examFolioIdMenu[hidden]{display:none!important}
    #examFolioIdMenu button{width:100%;height:40px;border:1px solid #dedfe3;background:#fff;color:#111;border-radius:9px;margin-top:12px;font-size:12px;font-weight:700}
    @media(max-width:620px){#examFolioIdButton{min-height:38px;padding:5px 10px;gap:6px;font-size:11px}#examFolioIdMenu{top:64px}}
  `;
  style.textContent += `
    #examAuthGate .mode-view{min-height:100%;display:grid;place-items:center;padding:42px 18px;background:#f7f7f8}
    #examAuthGate .mode-view[hidden],#examAuthGate .mode-view [hidden]{display:none!important}
    #examAuthGate .mode-shell{width:min(100%,940px);margin:auto}
    #examAuthGate .mode-back{border:0;background:transparent;color:#666b74;font-size:12px;font-weight:700;padding:8px 0;margin-bottom:22px}
    #examAuthGate .mode-heading{text-align:center;margin:0 auto 28px}
    #examAuthGate .mode-heading h2{font-size:clamp(27px,4vw,39px);letter-spacing:-1.3px;margin:12px 0 9px}
    #examAuthGate .mode-heading p{font-size:12px;line-height:1.9;color:#737780;margin:0}
    #examAuthGate .mode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
    #examAuthGate .mode-card{display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-height:245px;padding:22px;border:1px solid #e1e2e5;border-radius:18px;background:#fff;color:#17191f;box-shadow:0 8px 26px #17191f08;transition:transform .18s,border-color .18s}
    #examAuthGate .mode-card:hover{transform:translateY(-3px);border-color:#9b9da3}
    #examAuthGate .mode-card:focus-visible{outline:3px solid #aeb1b8;outline-offset:3px}
    #examAuthGate .mode-icon{width:44px;height:44px;display:grid;place-items:center;border-radius:13px;background:#17191f;color:#fff;font-size:19px;font-weight:800;margin-bottom:19px}
    #examAuthGate .mode-en{font-size:9px;letter-spacing:1.4px;color:#858991;font-weight:800}
    #examAuthGate .mode-name{font-size:21px;font-weight:850;letter-spacing:-.6px;margin:7px 0}
    #examAuthGate .mode-desc{font-size:11px;line-height:1.8;color:#777b84;min-height:40px}
    #examAuthGate .mode-status{display:inline-flex;align-items:center;gap:6px;margin-top:auto;padding-top:17px;font-size:10px;font-weight:800;color:#25272d}
    #examAuthGate .mode-status:before{content:'';width:7px;height:7px;border-radius:50%;background:#222}
    #examAuthGate .mode-status.renewal{color:#686d76}
    #examAuthGate .mode-status.renewal:before{background:#a5a7ad}
    #examAuthGate .renewal-card{width:min(100%,560px);margin:auto;background:#fff;border:1px solid #e3e4e7;border-radius:22px;padding:clamp(24px,5vw,42px);text-align:center}
    #examAuthGate .renewal-mark{width:52px;height:52px;margin:0 auto 20px;border-radius:16px;background:#17191f;color:#fff;display:grid;place-items:center;font-size:21px}
    #examAuthGate .renewal-card h2{font-size:clamp(25px,4vw,34px);letter-spacing:-1px;margin:12px 0}
    #examAuthGate .renewal-card p{font-size:12px;line-height:2;color:#737780;margin:0 0 22px}
    #examAuthGate .renewal-label{display:inline-block;padding:7px 11px;border-radius:99px;background:#f0f0f1;color:#555963;font-size:10px;font-weight:800;letter-spacing:.7px}
    /* Final mode-selection polish */
    #examAuthGate .mode-shell{width:min(100%,980px)}
    #examAuthGate .mode-heading{margin-bottom:30px}
    #examAuthGate .mode-heading .eyebrow{justify-content:center}
    #examAuthGate .mode-heading h2{margin-top:15px}
    #examAuthGate .mode-heading p{max-width:540px;margin:0 auto}
    #examAuthGate .mode-intro{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:17px}
    #examAuthGate .mode-intro span{border:1px solid #e5e5e7;background:#fff;border-radius:99px;padding:7px 11px;color:#555963;font-size:10px;font-weight:700}
    #examAuthGate .mode-card{position:relative;min-height:258px;padding:23px;box-shadow:0 5px 20px rgba(20,22,28,.035)}
    #examAuthGate .mode-card:focus-visible{outline:3px solid #858991;outline-offset:4px}
    #examAuthGate .mode-card[data-mode="highschool"]{border-color:#aeb0b5;box-shadow:0 8px 26px rgba(20,22,28,.07)}
    #examAuthGate .mode-card[data-mode="highschool"]:after{content:"先行対応";position:absolute;top:15px;right:15px;padding:5px 8px;border-radius:99px;background:#17191f;color:#fff;font-size:9px;font-weight:800}
    #examAuthGate .mode-card[data-mode="junior"],#examAuthGate .mode-card[data-mode="university"]{background:linear-gradient(145deg,#fff,#fafafa)}
    #examAuthGate .mode-status.renewal{background:#f1f1f2;border-radius:99px;padding:7px 10px;margin-top:15px}
    #examAuthGate .mode-status.renewal:before{width:6px;height:6px}
    #examAuthGate .renewal-card{box-shadow:0 18px 55px rgba(20,22,28,.055)}
    #examAuthGate .renewal-mark{font-size:17px;letter-spacing:-1px}
    #examAuthGate .renewal-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;text-align:left;margin:22px 0}
    #examAuthGate .renewal-detail{padding:12px;border:1px solid #e8e8ea;border-radius:12px;background:#fafafa}
    #examAuthGate .renewal-detail b{display:block;font-size:11px;color:#25272d;margin-bottom:4px}
    #examAuthGate .renewal-detail span{display:block;font-size:10px;line-height:1.7;color:#777b84}
    #examAuthGate .renewal-foot{font-size:10px;color:#858991;line-height:1.8;margin:0 0 20px}
    #examAuthGate .mode-back{min-height:40px;padding:8px 12px;border-radius:9px;transition:background .15s}
    #examAuthGate .mode-back:hover{background:#ededee}
    @media(max-width:680px){#examAuthGate .mode-view{padding:26px 16px}#examAuthGate .mode-heading{margin-bottom:20px}#examAuthGate .mode-grid{grid-template-columns:1fr;gap:9px}#examAuthGate .mode-card{min-height:0;display:grid;grid-template-columns:43px minmax(0,1fr);column-gap:13px;padding:15px;border-radius:14px}#examAuthGate .mode-icon{grid-row:1 / span 3;width:40px;height:40px;margin:0}#examAuthGate .mode-name{font-size:17px;margin:3px 0}#examAuthGate .mode-desc{min-height:0}#examAuthGate .mode-status{grid-column:2;padding-top:9px}#examAuthGate .mode-card{min-height:0;padding:15px;grid-template-columns:42px minmax(0,1fr);row-gap:1px}#examAuthGate .mode-card[data-mode="highschool"]:after{top:13px;right:12px;font-size:8px}#examAuthGate .mode-en{padding-right:56px}#examAuthGate .mode-heading h2{font-size:27px}#examAuthGate .mode-intro{margin-top:13px;gap:6px}#examAuthGate .mode-intro span{font-size:9px;padding:6px 9px}#examAuthGate .renewal-details{grid-template-columns:1fr;gap:7px;margin:18px 0}#examAuthGate .renewal-detail{padding:11px}#examAuthGate .renewal-card{padding:25px 19px}}
  `;
  style.textContent += `
    #examAuthGate .landing-status{display:inline-flex;align-items:center;gap:8px;margin-bottom:17px;padding:7px 11px;border:1px solid #e4e5e7;border-radius:99px;background:#fff;color:#555963;font-size:9px;font-weight:850;letter-spacing:1px}
    #examAuthGate .landing-status-dot{width:7px;height:7px;border-radius:50%;background:#17191f;box-shadow:0 0 0 3px #ededee}
    #examAuthGate .hero h1{max-width:660px}
    #examAuthGate .hero-copy{max-width:470px}
    @media(max-width:620px){#examAuthGate .landing-status{margin-bottom:13px;font-size:8px;padding:7px 9px}#examAuthGate .hero h1{font-size:clamp(36px,10vw,48px);letter-spacing:-1.8px}#examAuthGate .hero-copy{font-size:13px;line-height:1.9}}
  `;

  /* 2026-12-06: public landing visual refresh */
  style.textContent += `
    #examAuthGate{background:#faf9f7}
    #examAuthGate .public-nav{height:76px;border-bottom-color:#ece9e5;background:rgba(255,255,255,.88)}
    #examAuthGate .brand-mark{background:linear-gradient(145deg,#20242d,#454b59);box-shadow:0 5px 14px #1c22301c}
    #examAuthGate .landing-main{width:min(1240px,calc(100% - 56px))}
    #examAuthGate .hero{
      position:relative;isolation:isolate;overflow:hidden;
      grid-template-columns:1.02fr .98fr;gap:clamp(30px,5vw,72px);
      padding:clamp(48px,7vw,82px) clamp(22px,4vw,54px);
      margin:32px 0 18px;border:1px solid #e9e8e6;border-radius:30px;
      background:
        radial-gradient(ellipse at 83% 12%,rgba(154,136,207,.17),transparent 32%),
        radial-gradient(ellipse at 67% 85%,rgba(98,165,143,.13),transparent 31%),
        radial-gradient(ellipse at 10% 0%,rgba(197,140,97,.13),transparent 32%),
        linear-gradient(135deg,#fff 0%,#fbfaf8 55%,#f5f7fb 100%);
      box-shadow:0 18px 60px rgba(35,38,48,.055)
    }
    #examAuthGate .hero:before{content:"";position:absolute;z-index:-1;width:380px;height:380px;right:-135px;top:-185px;border:1px solid #d9d5e8;border-radius:50%;box-shadow:0 0 0 34px #ffffff38,0 0 0 70px #ffffff28}
    #examAuthGate .hero>div:first-child{position:relative;z-index:1}
    #examAuthGate .landing-status{display:inline-flex;align-items:center;gap:8px;border:1px solid #e6e4e1;background:#ffffffbd;border-radius:99px;padding:8px 12px;color:#686b73;font-size:9px;font-weight:800;letter-spacing:1px;margin-bottom:25px}
    #examAuthGate .landing-status-dot{width:7px;height:7px;border-radius:50%;background:#7cae9a;box-shadow:0 0 0 4px #7cae9a20}
    #examAuthGate .eyebrow{color:#777b84}
    #examAuthGate .hero h1{font-size:clamp(40px,5.1vw,65px);line-height:1.19;letter-spacing:-2.9px;margin:17px 0 20px}
    #examAuthGate .hero h1 span{color:#777f91!important}
    #examAuthGate .hero-copy{max-width:490px;color:#656a74;font-size:13px;line-height:2.05}
    #examAuthGate .hero-actions{gap:11px;margin-top:27px}
    #examAuthGate .hero-actions .primary{background:#20242d;border-color:#20242d;box-shadow:0 8px 20px #20242d22}
    #examAuthGate .hero-actions .secondary{background:#ffffffc9;border-color:#dedfe4}
    #examAuthGate .micro-note{color:#858892}
    #examAuthGate .preview.mode-preview{
      transform:none;position:relative;padding:17px;border-radius:23px;
      border-color:#e5e5e8;background:rgba(255,255,255,.9);
      box-shadow:0 25px 65px rgba(35,38,48,.11),0 3px 10px #20242d08
    }
    #examAuthGate .mode-preview-head{padding:14px 13px 17px;border-radius:15px;background:linear-gradient(120deg,#f8f3ee,#f2f5fb 55%,#f5f1fb)}
    #examAuthGate .mode-preview-head>span{font-size:8px;letter-spacing:1.5px;color:#85818b;font-weight:850}
    #examAuthGate .mode-preview-head strong{display:block;font-size:clamp(15px,1.6vw,19px);line-height:1.55;letter-spacing:-.45px;margin:9px 0 5px;color:#252832}
    #examAuthGate .mode-preview-head small{font-size:9px;color:#777b84}
    #examAuthGate .mode-preview-list{display:grid;gap:7px;margin-top:10px}
    #examAuthGate .mode-preview-item{min-height:57px;padding:8px 10px;border-radius:12px}
    #examAuthGate .mode-preview-item>span:nth-child(2) b{font-size:11px}
    #examAuthGate .mode-preview-item>span:nth-child(2) small{font-size:8px}
    #examAuthGate .mode-preview-item em{font-size:8px}
    #examAuthGate .mode-preview-foot{padding:13px 4px 1px;font-size:8px;letter-spacing:1px;color:#92949a}
    #examAuthGate .section{padding:48px 0 62px}
    #examAuthGate .section-head h2{font-size:clamp(24px,3vw,34px);letter-spacing:-1.1px}
    #examAuthGate .feature{border-radius:17px;background:linear-gradient(145deg,#fff,#fcfcfd);border-color:#e9e8e8;transition:transform .24s,box-shadow .24s,border-color .24s}
    #examAuthGate .feature:hover{transform:translateY(-4px);border-color:#d8d9de;box-shadow:0 14px 32px #2428320d}
    #examAuthGate .feature-icon{background:#f0f2f6!important;color:#596b8f!important}
    #examAuthGate .workflow{border-radius:20px;border-color:#e8e7e7;box-shadow:0 8px 30px #24283208}
    #examAuthGate .workflow-symbol{background:#eef1f7!important;color:#596b8f!important}
    #examAuthGate .trust{border-radius:16px;background:#fff}
    #examAuthGate .public-footer{border-color:#e9e7e5}
    @media(max-width:900px){
      #examAuthGate .landing-main{width:min(100% - 36px,760px)}
      #examAuthGate .hero{grid-template-columns:1fr .9fr;gap:22px;padding:40px 25px}
      #examAuthGate .hero h1{font-size:clamp(37px,5vw,50px)}
    }
    @media(max-width:620px){
      #examAuthGate .public-nav{height:62px}
      #examAuthGate .landing-main{width:calc(100% - 26px)}
      #examAuthGate .hero{margin:15px 0 5px;padding:29px 17px 19px;border-radius:22px;gap:21px}
      #examAuthGate .hero:before{width:240px;height:240px;right:-130px;top:-145px;box-shadow:0 0 0 23px #ffffff38,0 0 0 48px #ffffff28}
      #examAuthGate .landing-status{font-size:7px;letter-spacing:.55px;padding:7px 9px;margin-bottom:18px}
      #examAuthGate .hero h1{font-size:clamp(37px,10.2vw,48px);line-height:1.2;letter-spacing:-1.9px}
      #examAuthGate .hero-copy{font-size:11px;line-height:1.9}
      #examAuthGate .hero-actions{grid-template-columns:1fr 1fr;margin-top:17px}
      #examAuthGate .hero-actions button{font-size:10px;padding:0 7px}
      #examAuthGate .micro-note{font-size:9px;margin-top:11px}
      #examAuthGate .preview.mode-preview{padding:11px;border-radius:17px}
      #examAuthGate .preview-top{height:23px;padding-bottom:8px;font-size:7px}
      #examAuthGate .mode-preview-head{padding:11px 10px 12px}
      #examAuthGate .mode-preview-head strong{font-size:14px}
      #examAuthGate .mode-preview-item{min-height:52px;padding:7px 8px}
      #examAuthGate .mode-preview-item em{font-size:7px}
      #examAuthGate .section{padding:29px 0 40px}
      #examAuthGate .section-head h2{font-size:22px}
    }
    @media(prefers-reduced-motion:reduce){#examAuthGate .feature:hover{transform:none}}
  `;

  /* Warm editorial identity — public landing, mode chooser and sign-in */
  style.textContent += `
    #examAuthGate{
      background:#f5f3ee!important;color:#292823!important;
      font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif!important;
    }
    #examAuthGate .public-nav{
      background:rgba(255,254,250,.94)!important;
      border-bottom:1px solid #e5e0d7!important;
      box-shadow:0 2px 14px rgba(48,43,34,.025)!important;
    }
    #examAuthGate .brand,#examAuthGate .brand>span:last-child{color:#292823!important}
    #examAuthGate .brand-mark,#examAuthGate .hero-kicker-mark{
      background:#7a8065!important;color:#fffefa!important;border-radius:9px!important;
    }
    #examAuthGate .nav-link{color:#666359!important}
    #examAuthGate .nav-link:hover{background:#eeece4!important;color:#34372f!important}
    #examAuthGate .primary,#examAuthGate .hero-actions .primary,
    #examAuthGate .login-submit:not(:disabled){
      background:#34372f!important;color:#fffefa!important;border:1px solid #34372f!important;
      border-radius:8px!important;box-shadow:none!important;
    }
    #examAuthGate .secondary,#examAuthGate .hero-actions .secondary{
      background:#fffefa!important;color:#34372f!important;border:1px solid #dcd7cc!important;
      border-radius:8px!important;
    }
    #examAuthGate .hero{
      background:#34372f!important;color:#fffefa!important;
      border:1px solid #34372f!important;border-radius:16px!important;
      box-shadow:0 9px 26px rgba(38,39,32,.085)!important;
    }
    #examAuthGate .hero h1,#examAuthGate .hero-overline,
    #examAuthGate .hero-kicker,#examAuthGate .hero-copy{color:#fffefa!important}
    #examAuthGate .hero h1 span{color:#d8dbc9!important}
    #examAuthGate .hero-kicker-mark{background:#858b6e!important}
    #examAuthGate .hero-art{
      background:#eeece4!important;border:1px solid #e3dfd4!important;
      border-radius:13px!important;box-shadow:none!important;
    }
    #examAuthGate .hero-art-title,#examAuthGate .hero-mode-name{color:#292823!important}
    #examAuthGate .hero-mode-row{
      background:#fffefa!important;border:1px solid #e5e0d7!important;border-radius:9px!important;
    }
    #examAuthGate .hero-mode-symbol{background:#eeeee6!important;color:#596047!important}
    #examAuthGate .hero-mode-arrow{color:#7a8065!important}
    #examAuthGate .section{color:#292823!important}
    #examAuthGate .section-head h2,#examAuthGate .step h3,
    #examAuthGate .feature h3{color:#292823!important}
    #examAuthGate .section-head p,#examAuthGate .feature p,
    #examAuthGate .workflow-caption,#examAuthGate .trust{color:#716e65!important}
    #examAuthGate .feature,#examAuthGate .step{
      background:#fffefa!important;border:1px solid #e5e0d7!important;
      border-radius:12px!important;box-shadow:0 3px 14px rgba(55,48,36,.03)!important;
    }
    #examAuthGate .feature-icon,#examAuthGate .workflow-symbol{
      background:#eeeee6!important;color:#596047!important;border-radius:10px!important;
    }
    #examAuthGate .workflow-track{border-color:#dcd7cc!important}
    #examAuthGate .workflow-step{color:#716e65!important}
    #examAuthGate .public-footer{
      background:#eeece4!important;border-top:1px solid #e3dfd4!important;color:#716e65!important;
    }
    #examAuthGate .mode-view,#examAuthGate .login-view{background:#f5f3ee!important;color:#292823!important}
    #examAuthGate .mode-heading h2,#examAuthGate .login-card h2{color:#292823!important}
    #examAuthGate .mode-heading p,#examAuthGate .login-copy,
    #examAuthGate .login-foot{color:#716e65!important}
    #examAuthGate .mode-card{
      background:#fffefa!important;color:#292823!important;
      border:1px solid #e5e0d7!important;border-radius:13px!important;
      box-shadow:0 5px 18px rgba(55,48,36,.035)!important;
    }
    #examAuthGate .mode-card:hover{
      border-color:#c9c6b7!important;box-shadow:0 10px 24px rgba(49,44,34,.065)!important;
    }
    #examAuthGate .mode-icon{background:#34372f!important;color:#fffefa!important;border-radius:10px!important}
    #examAuthGate .mode-en{color:#898579!important}
    #examAuthGate .mode-name{color:#292823!important}
    #examAuthGate .mode-desc{color:#68645b!important}
    #examAuthGate .mode-status{color:#555b43!important}
    #examAuthGate .mode-status:before{background:#7a8065!important}
    #examAuthGate .renewal-card{background:#f7f5ef!important;border-color:#e5e0d7!important}
    #examAuthGate .login-card{
      background:#fffefa!important;border:1px solid #e5e0d7!important;
      border-radius:15px!important;box-shadow:0 12px 35px rgba(49,44,34,.07)!important;
    }
    #examAuthGate .login-card input{
      background:#fffefa!important;border:1px solid #d9d4c9!important;
      color:#292823!important;border-radius:8px!important;
    }
    #examAuthGate .login-card input:focus{border-color:#858a70!important;outline:3px solid #e9e8dc!important}
    #examAuthGate .login-back{color:#666359!important}
    #examAuthGate .demo-box{background:#f2f0e9!important;border-color:#e4dfd3!important;color:#59564d!important}
    #examAuthGate button:focus-visible,#examAuthGate input:focus-visible{
      outline:3px solid #b9bd9f!important;outline-offset:3px!important;
    }
    @media(max-width:620px){
      #examAuthGate .hero{border-radius:13px!important}
      #examAuthGate .mode-card{min-height:220px!important}
    }
  `;

  document.head.appendChild(style);
  document.body.classList.add('exam-locked');

  const gate=document.createElement('div');
  gate.id='examAuthGate';
  gate.innerHTML=`
    <div class="landing" id="examLanding">
      <header class="entry-nav">
        <a class="entry-brand" href="#" aria-label="folio.exam トップ"><span class="entry-brand-mark">f.</span><span>folio.exam</span></a>
        <button class="entry-nav-action" type="button" data-open-login>ログイン <span aria-hidden="true">→</span></button>
      </header>
      <main class="entry-main">
        <section class="entry-hero" aria-labelledby="landingTitle">
          <p class="entry-kicker">EXAMINATION SUPPORT</p>
          <h1 id="landingTitle">受験の準備を、<br><span>ひとつの場所に。</span></h1>
          <p class="entry-lead">学校を探す。候補を比べる。学びを記録する。<br>進路に向かう毎日を、わかりやすく整えます。</p>
          <button class="entry-start" type="button" data-open-login>はじめる <span aria-hidden="true">→</span></button>
          <div class="entry-mode-line" aria-label="4つの受験モード">
            <span class="entry-mode-label">受験モード</span>
            <i class="mode-dot elementary"></i><i class="mode-dot junior"></i><i class="mode-dot highschool"></i><i class="mode-dot university"></i>
            <span class="entry-mode-caption">小学校・中学校・高校・大学</span>
          </div>
        </section>
        <section class="entry-benefits" aria-label="folio.examでできること">
          <div class="entry-benefit"><span>01</span><div><b>学校を探す</b><small>地域・学校名・条件から候補を見つける</small></div></div>
          <div class="entry-benefit"><span>02</span><div><b>情報を整理する</b><small>志望校の特徴や入試情報を見比べる</small></div></div>
          <div class="entry-benefit"><span>03</span><div><b>学びを記録する</b><small>成績・模試・学習の記録を振り返る</small></div></div>
        </section>
        <section class="entry-about" aria-labelledby="entryAboutTitle">
          <div class="entry-section-heading"><p class="entry-kicker">A CLEARER WAY TO PREPARE</p><h2 id="entryAboutTitle">受験に必要な情報を、<br><span>見やすく、ひとつに。</span></h2><p>folio.examは、学校選びから日々の学習、入試に向けた確認までを整理する受験サポートサービスです。必要な情報を探しやすくし、自分の状況を振り返りながら、次に取り組むことを考えられる場所を目指しています。</p></div>
          <div class="entry-feature-grid">
            <article class="entry-feature"><span class="entry-feature-no">01 / FIND</span><b>学校情報を探す</b><p>学校名や地域から候補校を探し、学校ごとの情報を確認。進路を考えるための入口をつくります。</p></article>
            <article class="entry-feature"><span class="entry-feature-no">02 / COMPARE</span><b>候補を比べる</b><p>気になる学校を並べて比較。複数の候補を整理し、自分に合う進路を検討しやすくします。</p></article>
            <article class="entry-feature"><span class="entry-feature-no">03 / REVIEW</span><b>学びを振り返る</b><p>内申・成績、模試、過去問、学習タスクなどを記録し、これまでの取り組みを見直します。</p></article>
            <article class="entry-feature"><span class="entry-feature-no">04 / PLAN</span><b>入試に向けて考える</b><p>入試シミュレーターなどを活用し、条件や情報を整理。進路選択の検討をサポートします。</p></article>
          </div>
          <div class="entry-mode-intro"><div><p class="entry-kicker">FOUR EXAM MODES</p><h3>目指す進路に合わせた、4つのモード。</h3><p>現在利用できる機能と、開発・準備中のモードがあります。各モードの詳細から提供状況をご確認ください。</p></div><button type="button" class="entry-text-link" data-open-login>モードを選ぶ <span>→</span></button></div>
          <div class="entry-mode-summary">
            <article class="entry-summary-card summary-elementary"><span>01 · ELEMENTARY</span><b>小学校受験</b><p>学校検索に特化したシンプルな情報サービスを目指します。</p><small>準備中</small></article>
            <article class="entry-summary-card summary-junior"><span>02 · JUNIOR HIGH</span><b>中学受験</b><p>学校選びと受験準備をまとめて整理できる構想です。</p><small>リニューアル中</small></article>
            <article class="entry-summary-card summary-highschool"><span>03 · HIGH SCHOOL</span><b>高校受験</b><p>学校検索・比較・成績や学習の記録などを備えたモード。</p><small>利用可能</small></article>
            <article class="entry-summary-card summary-university"><span>04 · UNIVERSITY</span><b>大学受験</b><p>大学検索・志望校管理・模試・得点・出願予定・過去問記録をまとめて管理。</p><small>正式リリース 12.12</small></article>
          </div>
          <section class="entry-howto" aria-labelledby="entryHowTitle">
            <div class="entry-how-heading"><p class="entry-kicker">HOW TO USE</p><h3 id="entryHowTitle">自分のペースで、受験準備を整理。</h3><p>folio.examは、情報を集めるだけでなく、候補を整理し、今の状況を確認するための場所です。</p></div>
            <ol class="entry-how-steps">
              <li><span>STEP 01</span><div><b>受験モードを選ぶ</b><p>小学校・中学校・高校・大学から、自分の進路に合うモードを選択します。</p></div></li>
              <li><span>STEP 02</span><div><b>必要な情報を確認する</b><p>学校や入試に関する情報を探し、気になる点や比較したい条件を整理します。</p></div></li>
              <li><span>STEP 03</span><div><b>記録して振り返る</b><p>成績や模試、学習の状況を記録し、次に確認したいことを見つけます。</p></div></li>
            </ol>
          </section>
          <section class="entry-principles" aria-label="folio.examの基本方針">
            <div><p class="entry-kicker">OUR PRINCIPLES</p><h3>大切にしていること。</h3></div>
            <div class="entry-principle-grid">
              <article><b>見やすさ</b><p>情報を詰め込みすぎず、必要な内容を落ち着いて確認できる画面を目指します。</p></article>
              <article><b>整理しやすさ</b><p>学校・成績・学習の情報を分けて整理し、あとから振り返りやすくします。</p></article>
              <article><b>情報の確かさ</b><p>募集要項や日程など重要な情報は、必ず学校・自治体などの公式発表も確認してください。</p></article>
            </div>
          </section>
          <p class="entry-disclaimer">※利用できる機能はモードや開発状況によって異なります。掲載情報は進路選択の参考として活用し、出願条件・日程・費用などは必ず各学校の最新の公式情報で確認してください。</p>
        </section>
      </main>
      <footer class="public-footer entry-footer"><span class="footer-brand">folio.exam</span><div class="footer-links"><button type="button" data-policy="privacy">プライバシー</button><button type="button" data-policy="terms">利用ポリシー</button><button type="button" data-policy="safety">安全・免責事項</button></div></footer>
    </div>
<section class="mode-view entry-mode-view" id="examModeView" hidden aria-labelledby="examModeTitle">
      <div class="entry-screen-shell">
        <button class="entry-back" type="button" data-mode-back="landing"><span aria-hidden="true">←</span> トップへ戻る</button>
        <div id="examModeChooser">
          <div class="entry-screen-heading">
            <p class="entry-kicker">CHOOSE YOUR MODE</p>
            <h2 id="examModeTitle">受験モードを選択</h2>
            <p>利用する受験の種類を選んでください。</p>
          </div>
          <div class="entry-mode-grid">
            <button class="entry-mode-card" type="button" data-mode="elementary">
              <span class="entry-mode-top"><span class="entry-mode-symbol">小</span><span class="entry-mode-en">ELEMENTARY</span></span>
              <span class="entry-mode-name">小学校受験</span>
              <span class="entry-mode-desc">学校検索を中心に、学校選びをサポート。</span>
              <span class="entry-mode-status is-live">学校検索を公開中</span><span class="entry-mode-arrow">→</span>
            </button>
            <button class="entry-mode-card" type="button" data-mode="junior">
              <span class="entry-mode-top"><span class="entry-mode-symbol">中</span><span class="entry-mode-en">JUNIOR HIGH</span></span>
              <span class="entry-mode-name">中学受験</span>
              <span class="entry-mode-desc">志望校探しから受験準備までを支える構想です。</span>
              <span class="entry-mode-status is-planned">リニューアル中</span><span class="entry-mode-arrow">→</span>
            </button>
            <button class="entry-mode-card" type="button" data-mode="highschool">
              <span class="entry-mode-top"><span class="entry-mode-symbol">高</span><span class="entry-mode-en">HIGH SCHOOL</span></span>
              <span class="entry-mode-name">高校受験</span>
              <span class="entry-mode-desc">学校検索・成績分析・学習管理・志望校対策。</span>
              <span class="entry-mode-status is-live">現在利用できます</span><span class="entry-mode-arrow">→</span>
            </button>
            <button class="entry-mode-card" type="button" data-mode="university">
              <span class="entry-mode-top"><span class="entry-mode-symbol">大</span><span class="entry-mode-en">UNIVERSITY</span></span>
              <span class="entry-mode-name">大学受験</span>
              <span class="entry-mode-desc">大学検索、志望校・模試・得点・出願予定・過去問の記録に対応。</span>
              <span class="entry-mode-status is-live">2026年12月12日 正式リリース</span><span class="entry-mode-arrow">→</span>
            </button>
          </div>
        </div>
        <div class="renewal-card entry-renewal" id="examRenewalView" hidden>
          <div class="entry-renewal-mark">folio.exam</div><p class="entry-kicker">IN PREPARATION</p>
          <h2 id="examRenewalTitle">現在準備中です。</h2><p id="examRenewalCopy"></p>
          <div class="renewal-details" id="examRenewalDetails"></div>
          <p class="renewal-foot" id="examRenewalFoot">上記は開発に向けた構想・予定機能です。現在は利用できません。</p>
          <button class="entry-secondary" type="button" data-mode-back="chooser">モード選択へ戻る</button>
        </div>
      </div>
    </section>
<section class="login-view entry-login-view" id="examLoginView" aria-labelledby="examLoginTitle">
      <div class="entry-login-shell">
        <button class="entry-back" type="button" data-back><span aria-hidden="true">←</span> モード選択へ戻る</button>
        <div class="entry-login-card">
          <div class="entry-login-brand"><span class="entry-brand-mark">f.</span><span>folio.exam</span></div>
          <div class="entry-login-mode"><span class="entry-login-mode-dot"></span><span class="login-mode-name">高校受験</span><span class="entry-login-mode-en login-mode-en">HIGH SCHOOL</span></div>
          <h2 id="examLoginTitle">高校受験にログイン</h2>
          <p class="login-copy">選択したモードで、受験準備を続けましょう。</p>
          <form id="examAuthForm" class="entry-login-form">
            <label for="examAuthId">Folio ID</label>
            <input id="examAuthId" name="username" autocomplete="username" placeholder="Folio IDを入力" required>
            <label for="examAuthPassword">パスワード</label>
            <input id="examAuthPassword" name="password" type="password" autocomplete="current-password" placeholder="パスワードを入力" required>
            <button class="login-submit entry-login-submit" type="submit">ログイン <span aria-hidden="true">→</span></button>
            <div class="login-error" id="examAuthError" role="alert" aria-live="polite"></div>
          </form>
          <details class="entry-demo">
            <summary>デモアカウントについて</summary>
            <div><b>ID：</b> EXAM-DEMO<br><b>パスワード：</b> exam2026<br><button class="entry-demo-button" type="button" data-fill-demo>デモ情報を入力</button></div>
          </details>
          <p class="login-foot">現在は動作確認用の仮ログインです。正式なFolio ID認証・アカウント登録・クラウド同期は未実装です。</p>
        </div>
      </div>
    </section>

    <div id="examPublicPolicy" hidden><section class="policy-card" role="dialog" aria-modal="true" aria-labelledby="examPublicPolicyTitle"><div class="policy-head"><h2 id="examPublicPolicyTitle">ポリシー</h2><button type="button" data-close-policy aria-label="閉じる">閉じる</button></div><div id="examPublicPolicyBody"></div></section></div>
    <div class="id-menu" id="examIdMenu" hidden><strong>Folio ID · EXAM-DEMO</strong><small>デモセッションでログイン中</small><button type="button" data-logout>ログアウト</button></div>
  `;

  /* Mode flow, motion system and high-school login finish */
  style.textContent += `
    #examAuthGate .mode-view,#examAuthGate .login-view,#examAuthGate .landing{transition:opacity .34s ease,transform .42s cubic-bezier(.2,.75,.25,1),filter .35s ease}
    #examAuthGate .screen-active{animation:folioScreenEnter .48s cubic-bezier(.2,.75,.25,1) both}
    #examAuthGate.screen-transitioning .screen-active{opacity:0;transform:translateY(12px) scale(.992);filter:blur(3px)}
    @keyframes folioScreenEnter{from{opacity:0;transform:translateY(18px) scale(.99);filter:blur(4px)}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
    #examAuthGate .mode-card{transition:transform .32s cubic-bezier(.2,.8,.2,1),box-shadow .32s,border-color .32s,background .32s}
    #examAuthGate .mode-card:hover{transform:translateY(-6px) scale(1.012);box-shadow:0 18px 34px color-mix(in srgb,var(--mode-accent) 14%,transparent)}
    #examAuthGate .mode-card:active{transform:translateY(-1px) scale(.985)}
    #examAuthGate .mode-card .mode-icon{transition:transform .38s cubic-bezier(.2,.8,.2,1),border-radius .3s}
    #examAuthGate .mode-card:hover .mode-icon{transform:rotate(-7deg) scale(1.08);border-radius:15px}
    #examAuthGate .mode-view{background:radial-gradient(ellipse at 50% 0%,#e9efff 0,transparent 44%),#f8f9fc}
    #examAuthGate .mode-view[data-mode="elementary"]{background:radial-gradient(ellipse at 50% 0%,#fff0e4 0,transparent 48%),#fcfaf8}
    #examAuthGate .mode-view[data-mode="junior"]{background:radial-gradient(ellipse at 50% 0%,#e5f5ef 0,transparent 48%),#f8fbfa}
    #examAuthGate .mode-view[data-mode="university"]{background:radial-gradient(ellipse at 50% 0%,#eee9fa 0,transparent 48%),#faf9fc}
    #examAuthGate .login-view{--login-accent:#7798dc;--login-soft:#edf3ff;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 15% 10%,color-mix(in srgb,var(--login-accent) 19%,transparent),transparent 42%),radial-gradient(ellipse at 90% 90%,color-mix(in srgb,var(--login-accent) 13%,transparent),transparent 42%),#f8f9fc;transition:background .4s ease}
    #examAuthGate .login-view:before,#examAuthGate .login-view:after{content:"";position:absolute;z-index:-1;border:1px solid color-mix(in srgb,var(--login-accent) 18%,transparent);border-radius:50%;width:360px;height:360px;animation:folioOrbit 18s linear infinite}
    #examAuthGate .login-view:before{top:-230px;right:-130px;box-shadow:0 0 0 32px color-mix(in srgb,var(--login-accent) 4%,transparent),0 0 0 68px color-mix(in srgb,var(--login-accent) 3%,transparent)}
    #examAuthGate .login-view:after{bottom:-270px;left:-170px;width:430px;height:430px;animation-direction:reverse;animation-duration:26s}
    @keyframes folioOrbit{to{transform:rotate(360deg)}}
    #examAuthGate .login-card{position:relative;border-color:color-mix(in srgb,var(--login-accent) 20%,white);box-shadow:0 28px 85px color-mix(in srgb,var(--login-accent) 13%,transparent);animation:folioCardIn .55s cubic-bezier(.2,.75,.25,1) both}
    @keyframes folioCardIn{from{opacity:0;transform:translateY(22px) scale(.975)}to{opacity:1;transform:translateY(0) scale(1)}}
    #examAuthGate .login-mode-banner{display:flex;align-items:center;gap:10px;padding:11px 13px;margin:0 0 24px;border:1px solid color-mix(in srgb,var(--login-accent) 20%,white);border-radius:13px;background:var(--login-soft);color:var(--login-accent)}
    #examAuthGate .login-mode-dot{width:9px;height:9px;flex:0 0 9px;border-radius:50%;background:var(--login-accent);box-shadow:0 0 0 5px color-mix(in srgb,var(--login-accent) 13%,transparent)}
    #examAuthGate .login-mode-banner b{display:block;font-size:12px}
    #examAuthGate .login-mode-banner small{display:block;margin-top:2px;font-size:8px;letter-spacing:1.2px;opacity:.78}
    #examAuthGate .login-mode-tag{margin-left:auto;font-size:7px;font-weight:850;letter-spacing:1px;opacity:.7}
    #examAuthGate .login-card .brand-mark{background:var(--login-accent);box-shadow:0 6px 16px color-mix(in srgb,var(--login-accent) 25%,transparent);transition:background .35s}
    #examAuthGate .login-card h2{font-size:27px;margin-top:22px}
    #examAuthGate .login-card input{transition:border-color .2s,box-shadow .2s,background .2s}
    #examAuthGate .login-card input:focus{outline:0;border-color:var(--login-accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--login-accent) 14%,transparent);background:#fff}
    #examAuthGate .login-submit{background:var(--login-accent);box-shadow:0 8px 18px color-mix(in srgb,var(--login-accent) 24%,transparent);transition:transform .2s,box-shadow .2s,filter .2s}
    #examAuthGate .login-submit:hover{transform:translateY(-2px);box-shadow:0 12px 24px color-mix(in srgb,var(--login-accent) 28%,transparent);filter:saturate(1.08)}
    #examAuthGate .login-submit:active{transform:scale(.985)}
    #examAuthGate .login-back{transition:color .2s,transform .2s}
    #examAuthGate .login-back:hover{color:var(--login-accent);transform:translateX(-3px)}
    #examAuthGate .login-view[data-mode="elementary"]{--login-accent:#c58c61;--login-soft:#fff1e5}
    #examAuthGate .login-view[data-mode="junior"]{--login-accent:#62a58f;--login-soft:#e9f6f0}
    #examAuthGate .login-view[data-mode="highschool"]{--login-accent:#7798dc;--login-soft:#edf3ff}
    #examAuthGate .login-view[data-mode="university"]{--login-accent:#9a88cf;--login-soft:#f1edfb}
    @media(prefers-reduced-motion:reduce){
      #examAuthGate *,#examAuthGate *:before,#examAuthGate *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}
    }
  `;

  /* Landing hero: clearer message, stronger hierarchy, accessible contrast */
  style.textContent += `
    #examAuthGate .hero{align-items:center;gap:clamp(28px,4vw,60px);padding:clamp(34px,5vw,58px) clamp(24px,4vw,52px);margin:30px 0 16px;border:1px solid #e4e7ed;border-radius:28px;background:radial-gradient(ellipse at 87% 8%,#e6edfc 0,transparent 38%),radial-gradient(ellipse at 2% 100%,#f8eee5 0,transparent 34%),linear-gradient(135deg,#fff 0%,#fafbfe 62%,#f5f7fc 100%);box-shadow:0 18px 55px #24334c0b}
    #examAuthGate .hero h1{font-size:clamp(34px,4.2vw,55px);line-height:1.27;letter-spacing:-2px;margin:19px 0 18px;color:#202633}
    #examAuthGate .hero h1 span{color:#5776b1!important}
    #examAuthGate .eyebrow{font-size:9px;letter-spacing:1.45px;color:#5d6d88}
    #examAuthGate .landing-status{font-size:8px;letter-spacing:1.1px;background:#fff;border-color:#e4e8ef;color:#657187}
    #examAuthGate .hero-copy{max-width:540px;color:#4f5969;font-size:13px;line-height:2.05}
    #examAuthGate .hero-actions{margin-top:24px}
    #examAuthGate .hero-actions .primary{background:#273c61;border-color:#273c61;box-shadow:0 8px 20px #273c6128}
    #examAuthGate .hero-actions .primary:hover{background:#344f7d;transform:translateY(-2px)}
    #examAuthGate .hero-actions .secondary{border-color:#d8dfeb;background:#fff;color:#33435f}
    #examAuthGate .micro-note{max-width:520px;padding-left:11px;border-left:2px solid #9aafd5;color:#606b7d;font-size:10px;line-height:1.85}
    #examAuthGate .preview.mode-preview{transform:none;padding:15px;border-radius:21px;border-color:#e0e5ee;background:#fff;box-shadow:0 22px 55px #273c6118}
    #examAuthGate .mode-preview-head{padding:17px 16px 18px;background:linear-gradient(125deg,#edf3ff,#f5f7fb 65%,#f8f2ed);border:1px solid #e8edf6}
    #examAuthGate .mode-preview-head>span{color:#5b75a5;font-size:8px;letter-spacing:1.3px}
    #examAuthGate .mode-preview-head strong{font-size:clamp(16px,1.7vw,20px);line-height:1.5;color:#202b40;margin:10px 0 6px}
    #examAuthGate .mode-preview-head small{font-size:10px;line-height:1.7;color:#586579}
    #examAuthGate .mode-preview-list{gap:8px;margin-top:12px}
    #examAuthGate .mode-preview-item{min-height:60px;border:1px solid #edf0f4;background:#fff;padding:9px 11px;transition:transform .22s,border-color .22s,box-shadow .22s}
    #examAuthGate .mode-preview-item:hover{transform:translateX(3px);border-color:#d6dfed;box-shadow:0 5px 15px #253c6010}
    #examAuthGate .mode-preview-item em{font-style:normal;font-weight:750;color:#65738a;white-space:nowrap}
    #examAuthGate .mode-preview-item.highschool{border-color:#d7e2f7;background:#f7f9ff}
    #examAuthGate .mode-preview-item.highschool em{color:#4e70b2}
    #examAuthGate .mode-preview-foot{font-size:8px;color:#6d7890;letter-spacing:.8px}
    #examAuthGate .section-head p{max-width:510px;color:#606979;line-height:1.9}
    @media(max-width:900px){
      #examAuthGate .hero{grid-template-columns:1fr;gap:25px;padding:35px 28px}
      #examAuthGate .hero-copy{max-width:unset}
      #examAuthGate .preview.mode-preview{max-width:600px;width:100%;margin:0 auto}
    }
    @media(max-width:620px){
      #examAuthGate .hero{padding:26px 17px 18px;margin:14px 0 8px;gap:19px;border-radius:21px}
      #examAuthGate .hero h1{font-size:clamp(30px,8.2vw,39px);line-height:1.35;letter-spacing:-1.4px;margin:15px 0 13px}
      #examAuthGate .hero-copy{font-size:11px;line-height:1.95}
      #examAuthGate .hero-actions{display:grid;grid-template-columns:1fr;gap:8px;margin-top:18px}
      #examAuthGate .hero-actions button{min-height:45px;width:100%}
      #examAuthGate .micro-note{font-size:9px;margin-top:12px}
      #examAuthGate .preview.mode-preview{padding:10px;border-radius:16px}
      #examAuthGate .mode-preview-head{padding:13px 12px}
      #examAuthGate .mode-preview-head strong{font-size:15px}
      #examAuthGate .mode-preview-item{min-height:54px;padding:7px 8px}
      #examAuthGate .mode-preview-item em{font-size:7px}
    }
    @media(prefers-reduced-motion:reduce){#examAuthGate .mode-preview-item:hover{transform:none}}
  `;

  style.textContent += `
    /* One consistent journey: mode selection → login → workspace */
    #examAuthGate .flow-stepper{width:min(100%,540px);display:flex;align-items:center;justify-content:center;gap:9px;margin:0 auto 27px;padding:13px 17px;border:1px solid #e6e9ef;border-radius:15px;background:#ffffffc9;box-shadow:0 5px 18px #26354c08}
    #examAuthGate .flow-step{display:flex;align-items:center;gap:7px;color:#a0a5af;white-space:nowrap;transition:color .25s,transform .25s}
    #examAuthGate .flow-step i{width:25px;height:25px;border-radius:50%;display:grid;place-items:center;background:#f0f1f4;color:#7d8490;font-size:9px;font-style:normal;font-weight:800;transition:background .25s,color .25s,box-shadow .25s}
    #examAuthGate .flow-step b{font-size:10px;font-weight:750}
    #examAuthGate .flow-step.current{color:#283c60;transform:translateY(-1px)}
    #examAuthGate .flow-step.current i,#examAuthGate .flow-step.done i{background:var(--flow-accent,#7798dc);color:#fff;box-shadow:0 3px 9px color-mix(in srgb,var(--flow-accent,#7798dc) 25%,transparent)}
    #examAuthGate .flow-step.done{color:#66758d}
    #examAuthGate .flow-connector{height:1px;width:clamp(15px,5vw,42px);background:#e2e5eb;flex:0 1 42px}
    #examAuthGate .flow-connector.active{background:var(--flow-accent,#7798dc)}
    #examAuthGate .login-stepper{--flow-accent:var(--login-accent,#7798dc);margin:0 auto 20px;padding:11px 13px}
    #examAuthGate .mode-view[data-mode="elementary"]{--flow-accent:#c58c61}
    #examAuthGate .mode-view[data-mode="junior"]{--flow-accent:#62a58f}
    #examAuthGate .mode-view[data-mode="highschool"]{--flow-accent:#7798dc}
    #examAuthGate .mode-view[data-mode="university"]{--flow-accent:#9a88cf}
    #examAuthGate #examRenewalView{animation:folioSubviewEnter .38s cubic-bezier(.2,.75,.25,1) both}
    @keyframes folioSubviewEnter{from{opacity:0;transform:translateY(12px);filter:blur(2px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
    #examAuthGate .mode-back,#examAuthGate .login-back{transition:color .2s,transform .2s}
    #examAuthGate .mode-back:hover,#examAuthGate .login-back:hover{color:#263f68;transform:translateX(-3px)}
    @media(max-width:620px){
      #examAuthGate .flow-stepper{gap:5px;padding:10px 8px;margin-bottom:21px}
      #examAuthGate .flow-step{gap:4px}
      #examAuthGate .flow-step i{width:22px;height:22px;font-size:8px}
      #examAuthGate .flow-step b{font-size:8px}
      #examAuthGate .flow-connector{width:12px;flex-basis:12px}
      #examAuthGate .login-stepper{margin-bottom:17px}
    }
    @media(prefers-reduced-motion:reduce){#examAuthGate #examRenewalView{animation:none}#examAuthGate .flow-step,#examAuthGate .flow-step i{transition:none}}
  `;
  document.body.appendChild(gate);

  const landing=gate.querySelector('#examLanding');
  const modeView=gate.querySelector('#examModeView');
  const modeChooser=gate.querySelector('#examModeChooser');
  const renewalView=gate.querySelector('#examRenewalView');
  const loginView=gate.querySelector('#examLoginView');
  let demoPending=false;
  let selectedMode='highschool';
  const modeMeta={
    elementary:{name:'小学校受験',en:'ELEMENTARY SCHOOL',accent:'#ad742e',soft:'#fbf2e6'},
    junior:{name:'中学受験',en:'JUNIOR HIGH SCHOOL',accent:'#258477',soft:'#eaf5f2'},
    highschool:{name:'高校受験',en:'HIGH SCHOOL',accent:'#365fc7',soft:'#edf2fc'},
    university:{name:'大学受験',en:'UNIVERSITY',accent:'#7657ad',soft:'#f2eef8'}
  };
  const transitionTo=(target,setup)=>{
    const current=[landing,modeView,loginView].find(el=>el.classList.contains('screen-active')||(!el.hidden&&el.classList.contains('open')));
    if(setup)setup();
    gate.classList.add('screen-transitioning');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      gate.querySelectorAll('.screen-active').forEach(el=>el.classList.remove('screen-active'));
      if(target==='landing'){landing.hidden=false;modeView.hidden=true;loginView.classList.remove('open');landing.classList.add('screen-active')}
      if(target==='chooser'){landing.hidden=true;modeView.hidden=false;loginView.classList.remove('open');modeChooser.hidden=false;renewalView.hidden=true;modeView.classList.add('screen-active')}
      if(target==='login'){landing.hidden=true;modeView.hidden=true;loginView.classList.add('open','screen-active')}
      gate.classList.remove('screen-transitioning');
    }));
  };
  const showModeChooser=()=>{transitionTo('chooser',()=>{modeView.dataset.mode='';loginView.classList.remove('open');gate.querySelector('#examIdMenu').hidden=true})};
  const showLogin=(mode='highschool')=>{
    selectedMode=mode;
    const meta=modeMeta[mode]||modeMeta.highschool;
    loginView.dataset.mode=mode;
    loginView.style.setProperty('--login-accent',meta.accent);
    loginView.style.setProperty('--login-soft',meta.soft);
    gate.querySelector('#examLoginTitle').textContent=meta.name+'にログイン';
    gate.querySelector('.login-copy').textContent=meta.name+'モードで、あなたの受験準備を続けましょう。';
    gate.querySelector('.login-mode-name').textContent=meta.name;
    gate.querySelector('.login-mode-en').textContent=meta.en;
    transitionTo('login',()=>{landing.hidden=true;modeView.hidden=true;loginView.classList.add('open');gate.querySelector('#examIdMenu').hidden=true});
    setTimeout(()=>gate.querySelector('#examAuthId')?.focus({preventScroll:true}),380);
  };
  const showLanding=()=>{transitionTo('landing',()=>{loginView.classList.remove('open');modeView.hidden=true;gate.querySelector('#examAuthError').textContent=''})};
  // Return to the public top screen without reloading or touching saved exam data.
  window.returnToExamLanding=()=>{
    document.getElementById('examFolioIdMenu')?.remove();
    document.getElementById('examFolioIdButton')?.remove();
    document.body.classList.remove('exam-mode-highschool');
    document.body.classList.add('exam-locked');
    if(!gate.isConnected)document.body.appendChild(gate);
    showLanding();
    window.scrollTo({top:0,left:0,behavior:'auto'});
  };
  const showRenewal=(mode)=>{modeView.dataset.mode=mode;modeChooser.hidden=true;renewalView.hidden=false;const foot=gate.querySelector('#examRenewalFoot');if(foot)foot.textContent=mode==='university'?'2026年12月12日 正式リリース。大学データは初期20校から段階的に拡充します。':'上記は開発に向けた構想・予定機能です。現在は利用できず、掲載機能・データ範囲・提供開始時期は確定していません。';const elementary=mode==='elementary';const junior=mode==='junior';gate.querySelector('#examRenewalTitle').textContent=elementary?'小学校を、地域や特色から探す。':junior?'学校選びから、受験当日まで。':'大学選びから、合格後の進路まで。';gate.querySelector('#examRenewalCopy').textContent=elementary?'小学校受験モードは、まず学校検索に特化して準備します。国立・公立・私立の学校を地域や学校名から探し、教育方針や学校の特色、所在地などを確認できるサービスを目指します。学習管理や受験対策機能は初期段階では設けず、学校情報を探しやすくすることを優先します。':junior?'中学受験に向けた情報収集は、学校ごとの違いや入試方式、学習の進み具合など、考えることがたくさんあります。学校選びと日々の準備を一つの場所で整理し、ご本人とご家族が落ち着いて次の一歩を考えられるサービスを目指します。':'大学受験では、大学・学部・学科・入試方式の組み合わせが多く、情報の整理と長期的な計画が重要です。志望校の比較から模試の振り返り、科目別の学習、出願までをつなぎ、自分に合った進路を考え続けられるサービスを目指します。';const items=elementary?[['学校検索','国立・公立・私立の小学校を学校名や地域から探す構想'],['地域・設置区分で絞り込む','都道府県や市区町村、設置区分から候補を整理'],['学校プロフィール','所在地、教育方針、学校の特色などの基本情報を確認'],['公式情報へのアクセス','学校公式サイトや募集案内へのリンクをまとめる'],['お気に入り候補','気になる学校を保存し、あとから見返せるようにする']]:junior?[['学校データベース','国立・公立・私立の中学校を地域や学校名から探す構想'],['学校プロフィール','教育方針、校風、通学、募集要項や説明会情報を整理'],['志望校リスト・比較','入試日程や通学条件、学びの特色などを比較'],['入試カレンダー','説明会、出願、試験、発表などの予定を管理'],['学習・成績記録','教科ごとの学習やテスト結果、苦手分野を振り返る'],['受験準備チェック','提出書類や期限、当日の準備を段階ごとに整理']]:[['大学・学部検索','大学・学部・学科を地域や分野、設置区分から探す構想'],['入試方式の比較','一般選抜・学校推薦型・総合型などの方式や科目を整理'],['志望校ポートフォリオ','候補や優先度、検討理由、必要条件をまとめる'],['模試・成績の振り返り','模試結果や科目別の推移を記録して確認'],['科目別学習プラン','目標日から逆算して学習や過去問演習を計画'],['出願・受験カレンダー','出願期間、試験日、発表、手続期限をまとめて確認']];const box=gate.querySelector('#examRenewalDetails');box.replaceChildren(...items.map(([title,desc])=>{const item=document.createElement('div');item.className='renewal-detail';const strong=document.createElement('b');strong.textContent=title;const small=document.createElement('span');small.textContent=desc;item.append(strong,small);return item}))};
  gate.addEventListener('click',(event)=>{
    const target=event.target.closest('button');
    if(!target)return;
    if(target.hasAttribute('data-open-login'))showModeChooser();
    if(target.hasAttribute('data-back'))showModeChooser();
    if(target.dataset.modeBack==='landing')showLanding();
    if(target.dataset.modeBack==='chooser'){modeChooser.hidden=false;renewalView.hidden=true}
    if(target.dataset.mode==='highschool'){modeView.dataset.mode='highschool';showLogin('highschool');if(demoPending){demoPending=false;gate.querySelector('#examAuthId').value=DEMO_ID;gate.querySelector('#examAuthPassword').value=DEMO_PASSWORD;gate.querySelector('#examAuthError').textContent='デモ情報を入力しました。ログインボタンを押してください。'}}
    if(target.dataset.mode==='elementary'){if(typeof window.openElementaryDirectory==='function'){window.openElementaryDirectory()}else{showRenewal('elementary')}}
    if(target.dataset.mode==='university'){event.preventDefault();if(typeof window.openUniversityMode==='function'){window.openUniversityMode()}else{showRenewal('university')}return;}
    if(target.dataset.mode==='junior'){showRenewal('junior');return;}
    if(target.hasAttribute('data-demo')){demoPending=true;showModeChooser()}
    if(target.hasAttribute('data-fill-demo')){gate.querySelector('#examAuthId').value=DEMO_ID;gate.querySelector('#examAuthPassword').value=DEMO_PASSWORD;gate.querySelector('#examAuthError').textContent='デモ情報を入力しました。ログインボタンを押してください。'}
    if(target.dataset.scroll){gate.querySelector('#'+target.dataset.scroll)?.scrollIntoView({behavior:'smooth',block:'start'})}
    if(target.dataset.policy){
      const copy={
        privacy:['プライバシーポリシー','<p>現在、成績・模試・志望校・学習記録などは利用中のブラウザ内に保存されます。クラウド同期は未実装です。</p><p>氏名・住所・受験番号・パスワードなどの個人情報や秘密情報は入力しないでください。仮ログインはデータ保護を保証しません。</p>'],
        terms:['利用ポリシー','<p>Examは高校入試の情報整理・学習支援を目的とする非公式ツールです。実際の募集要項・選抜基準・日程・費用は学校や自治体の最新公式資料を確認してください。</p><p>シミュレーションは参考計算であり、合格を保証しません。オンライン出願練習は架空情報を使ってください。</p>'],
        safety:['安全・免責事項','<p>Examは学校・教育委員会・出願システムの公式サービスではありません。入力した情報は利用中のブラウザに保存され、端末変更やブラウザデータ削除で失われる場合があります。</p><p>仮ログインはクライアント側のデモであり、公開ファイルやデータを保護する認証ではありません。</p>']
      }[target.dataset.policy];
      if(copy){gate.querySelector('#examPublicPolicyTitle').textContent=copy[0];gate.querySelector('#examPublicPolicyBody').innerHTML=copy[1];gate.querySelector('#examPublicPolicy').hidden=false;}
    }
    if(target.hasAttribute('data-close-policy'))gate.querySelector('#examPublicPolicy').hidden=true;
  });

  const unlock=()=>{
    document.body.classList.remove('exam-locked');
    document.body.classList.add('exam-mode-highschool');
    gate.remove();
    const actions=document.querySelector('.topbar-actions');
    const oldLogin=document.querySelector('.login-button');
    if(oldLogin)oldLogin.remove();
    if(actions&&!document.getElementById('examFolioIdButton')){
      const profile=document.createElement('button');
      profile.id='examFolioIdButton';profile.type='button';profile.className='id-chip';
      profile.innerHTML='<svg class="folio-id-user-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 19c.7-3.2 3-4.8 6.5-4.8s5.8 1.6 6.5 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Folio ID</span><span class="folio-id-chevron" aria-hidden="true">⌄</span>';
      profile.setAttribute('aria-haspopup','true');profile.setAttribute('aria-expanded','false');
      const menu=document.createElement('div');menu.id='examFolioIdMenu';menu.hidden=true;
      menu.style.cssText='position:fixed;z-index:99998;right:16px;top:64px;width:min(290px,calc(100vw - 32px));padding:16px;background:#fff;border:1px solid #e4e5e8;border-radius:15px;box-shadow:0 18px 55px #17191f22;color:#17191f';
      menu.innerHTML='<strong style="display:block;font-size:12px">Folio ID · EXAM-DEMO</strong><small style="display:block;color:#777b84;font-size:10px;margin-top:4px">デモセッションでログイン中</small><button type="button" id="examFolioLogout" style="width:100%;height:40px;border:1px solid #e2e3e6;background:#fff;border-radius:9px;margin-top:12px;font-size:11px;font-weight:750">ログアウト</button>';
      document.body.appendChild(menu);actions.appendChild(profile);
      profile.addEventListener('click',()=>{menu.hidden=!menu.hidden;profile.setAttribute('aria-expanded',String(!menu.hidden))});
      menu.querySelector('#examFolioLogout').addEventListener('click',()=>{try{sessionStorage.removeItem(SESSION_KEY)}catch(error){}location.reload()});
      document.addEventListener('click',(event)=>{if(!menu.hidden&&!menu.contains(event.target)&&event.target!==profile){menu.hidden=true;profile.setAttribute('aria-expanded','false')}});
    }
  };

  let hasSession=false;
  try{hasSession=sessionStorage.getItem(SESSION_KEY)==='1'}catch(error){hasSession=false}
  if(hasSession){unlock()}else{showLanding()}

  gate.querySelector('#examAuthForm').addEventListener('submit',(event)=>{
    event.preventDefault();
    const id=gate.querySelector('#examAuthId').value.trim();
    const password=gate.querySelector('#examAuthPassword').value;
    const error=gate.querySelector('#examAuthError');
    if(id===DEMO_ID&&password===DEMO_PASSWORD){
      try{sessionStorage.setItem(SESSION_KEY,'1')}catch(storageError){error.textContent='このブラウザではログイン状態を保存できません。通常モードで開いてください。';return}
      error.textContent='';unlock();
    }else{
      error.textContent='Folio IDまたはパスワードが正しくありません。';
      gate.querySelector('#examAuthPassword').value='';
      gate.querySelector('#examAuthPassword').focus();
    }
  });

/* 2026-12-06 landing hero art direction refresh */
style.textContent += `
  #examAuthGate .hero.hero-reimagined{position:relative;isolation:isolate;grid-template-columns:minmax(0,1.02fr) minmax(340px,.98fr);gap:clamp(34px,6vw,88px);align-items:center;max-width:1320px;margin:0 auto;padding:clamp(56px,8vw,104px) clamp(20px,4vw,52px) 82px}
  #examAuthGate .hero.hero-reimagined:before{content:"";position:absolute;z-index:-2;inset:0 0 0 42%;background:radial-gradient(ellipse at 60% 45%,#e9eef9 0%,#f3f5f9 48%,transparent 75%);pointer-events:none}
  #examAuthGate .hero-story{position:relative;z-index:1}
  #examAuthGate .hero-kicker{display:flex;align-items:center;gap:10px;color:#747b89;font-size:9px;font-weight:850;letter-spacing:1.45px;margin-bottom:34px}
  #examAuthGate .hero-kicker-mark{display:grid;place-items:center;width:27px;height:27px;border-radius:8px;background:#19243a;color:#fff;font-size:13px;letter-spacing:-1px}
  #examAuthGate .hero-kicker i{height:1px;width:22px;background:#c9ced8}
  #examAuthGate .hero-overline{font-size:10px;letter-spacing:2.2px;font-weight:850;color:#5572ad;margin-bottom:15px}
  #examAuthGate .hero.hero-reimagined h1{font-size:clamp(45px,6.2vw,76px);line-height:1.19;letter-spacing:-.065em;font-weight:820;color:#171d2a;margin:0}
  #examAuthGate .hero.hero-reimagined h1 span{color:#4266aa!important}
  #examAuthGate .hero.hero-reimagined .hero-copy{font-size:13px;line-height:2.05;color:#656d7b;margin:22px 0 0;letter-spacing:.015em}
  #examAuthGate .hero.hero-reimagined .hero-actions{display:flex;gap:10px;margin-top:27px}
  #examAuthGate .hero.hero-reimagined .hero-actions button{min-height:49px;border-radius:10px;padding:0 19px;font-size:11px;font-weight:800;transition:transform .2s,box-shadow .2s,background .2s}
  #examAuthGate .hero.hero-reimagined .hero-actions .primary{background:#1b263b;box-shadow:0 8px 20px #1b263b22}
  #examAuthGate .hero.hero-reimagined .hero-actions .primary:hover{transform:translateY(-2px);box-shadow:0 12px 25px #1b263b30}
  #examAuthGate .hero.hero-reimagined .hero-actions .secondary{background:#fff;border:1px solid #dfe3ea;color:#303949}
  #examAuthGate .hero-proof{display:flex;align-items:center;gap:11px;margin-top:30px;color:#7a8290;font-size:10px;font-weight:650}
  #examAuthGate .hero-proof-line{width:30px;height:1px;background:#a9b6cc}
  #examAuthGate .hero.hero-reimagined .micro-note{font-size:10px;line-height:1.8;color:#9298a3;margin-top:13px;max-width:480px}
  #examAuthGate .hero-art{position:relative;isolation:isolate;overflow:hidden;border:1px solid #e2e6ed;border-radius:25px;padding:23px;background:linear-gradient(145deg,#fff 0%,#f9fafc 52%,#edf1f8 100%);box-shadow:0 28px 70px #1c2b4518,0 3px 10px #1c2b4508;min-height:455px}
  #examAuthGate .hero-art-glow{position:absolute;z-index:-1;width:340px;height:340px;right:-100px;top:-130px;border-radius:50%;background:radial-gradient(circle,#dce6f8 0%,#edf2fa 45%,transparent 72%)}
  #examAuthGate .hero-art-top,.hero-art-foot{display:flex;justify-content:space-between;align-items:center;color:#9299a5;font-size:8px;font-weight:850;letter-spacing:1.5px}
  #examAuthGate .hero-art-title{padding:35px 8px 25px}
  #examAuthGate .hero-art-title small{display:block;color:#7385a6;font-size:8px;font-weight:850;letter-spacing:1.8px;margin-bottom:12px}
  #examAuthGate .hero-art-title strong{font-size:clamp(25px,3vw,36px);line-height:1.38;letter-spacing:-1.2px;color:#1c2638}
  #examAuthGate .hero-mode-stack{display:grid;gap:8px}
  #examAuthGate .hero-mode-row{display:grid;grid-template-columns:38px minmax(0,1fr) auto 16px;gap:11px;align-items:center;padding:12px 13px;border:1px solid #e8eaf0;border-radius:13px;background:#ffffffd9;transition:transform .2s,border-color .2s,box-shadow .2s}
  #examAuthGate .hero-mode-row:hover{transform:translateX(3px);border-color:#cbd5e6;box-shadow:0 6px 18px #1d2d4810}
  #examAuthGate .hero-mode-symbol{width:36px;height:36px;display:grid;place-items:center;border-radius:11px;font-size:14px;font-weight:850}
  #examAuthGate .hero-mode-name b{display:block;font-size:11px;color:#293143}
  #examAuthGate .hero-mode-name small{display:block;font-size:7px;letter-spacing:1.1px;color:#9298a4;margin-top:3px}
  #examAuthGate .hero-mode-row em{font-style:normal;font-size:8px;font-weight:800;color:#858b97;background:#f0f1f4;padding:6px 8px;border-radius:99px;white-space:nowrap}
  #examAuthGate .hero-mode-arrow{color:#9ba2ad;font-size:13px}
  #examAuthGate .hero-mode-row.elementary{border-left:3px solid #c58c61}.hero-mode-row.elementary .hero-mode-symbol{background:#fff1e5;color:#b8753b}
  #examAuthGate .hero-mode-row.junior{border-left:3px solid #62a58f}.hero-mode-row.junior .hero-mode-symbol{background:#e9f6f0;color:#398b73}
  #examAuthGate .hero-mode-row.highschool{border-color:#d7e2f8;border-left:3px solid #7798dc;background:#f7f9ff}.hero-mode-row.highschool .hero-mode-symbol{background:#edf3ff;color:#5278c4}.hero-mode-row.highschool em{background:#e6edfb;color:#4266aa}
  #examAuthGate .hero-mode-row.university{border-left:3px solid #9a88cf}.hero-mode-row.university .hero-mode-symbol{background:#f1edfb;color:#816cb9}
  #examAuthGate .hero-art-foot{border-top:1px solid #e8eaf0;margin-top:17px;padding:14px 3px 0;font-size:7px}
  @media(max-width:760px){
    #examAuthGate .hero.hero-reimagined{grid-template-columns:1fr;gap:34px;padding:42px 18px 54px}
    #examAuthGate .hero.hero-reimagined:before{inset:0;background:radial-gradient(ellipse at 90% 10%,#e9eef9 0%,transparent 60%)}
    #examAuthGate .hero-kicker{margin-bottom:25px}
    #examAuthGate .hero.hero-reimagined h1{font-size:clamp(43px,11vw,58px)}
    #examAuthGate .hero.hero-reimagined .hero-copy{font-size:12px}
    #examAuthGate .hero-art{min-height:0;padding:18px;border-radius:20px}
    #examAuthGate .hero-art-title{padding:26px 6px 20px}
    #examAuthGate .hero-art-title strong{font-size:29px}
  }
  @media(max-width:420px){
    #examAuthGate .hero.hero-reimagined{padding-left:15px;padding-right:15px}
    #examAuthGate .hero.hero-reimagined .hero-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    #examAuthGate .hero.hero-reimagined .hero-actions button{padding:0 8px;font-size:10px}
    #examAuthGate .hero-mode-row{grid-template-columns:34px minmax(0,1fr) auto 12px;gap:8px;padding:10px}
    #examAuthGate .hero-mode-symbol{width:32px;height:32px}
    #examAuthGate .hero-mode-row em{font-size:7px;padding:5px 6px}
    #examAuthGate .hero-art-title strong{font-size:26px}
  }
  @media(prefers-reduced-motion:reduce){#examAuthGate .hero-mode-row,#examAuthGate .hero-actions button{transition:none!important}}
`;

})();
/* Complete entry redesign: top page, mode chooser and login */
const folioExamEntryStyle = document.createElement('style');
folioExamEntryStyle.id = 'folioExamEntryStyle';
folioExamEntryStyle.textContent = `\n/* folio.exam entry experience — shared foundation + four restrained mode palettes */\n#examAuthGate{--entry-ink:#202124;--entry-muted:#74777d;--entry-line:#e7e8ea;--entry-paper:#fff;background:#fff;color:var(--entry-ink);font-family:-apple-system,BlinkMacSystemFont,\"Hiragino Sans\",\"Noto Sans JP\",Meiryo,sans-serif}\n#examAuthGate .landing{min-height:100vh;background:#fff;color:var(--entry-ink);display:flex;flex-direction:column}
#examAuthGate .landing[hidden],#examAuthGate [hidden]{display:none!important}\n#examAuthGate .entry-nav{height:68px;flex:0 0 68px;padding:0 max(22px,calc((100vw - 1080px)/2));display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--entry-line);background:#fff}\n#examAuthGate .entry-brand,#examAuthGate .entry-login-brand{display:inline-flex;align-items:center;gap:10px;color:#202124;text-decoration:none;font-size:18px;font-weight:760;letter-spacing:-.7px}\n#examAuthGate .entry-brand-mark{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#202124;color:#fff;font-size:17px;font-weight:800;letter-spacing:-1.5px}\n#examAuthGate .entry-nav-action{height:38px;padding:0 2px 0 12px;border:0;background:transparent;color:#303236;font-size:12px;font-weight:700}\n#examAuthGate .entry-nav-action span{margin-left:12px}\n#examAuthGate .entry-main{width:min(1040px,calc(100% - 48px));margin:auto;flex:1}\n#examAuthGate .entry-hero{min-height:500px;padding:90px 15px 75px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}\n#examAuthGate .entry-kicker{margin:0 0 19px;color:#8a8d93;font-size:10px;font-weight:750;letter-spacing:1.8px}\n#examAuthGate .entry-hero h1{margin:0;color:#1e2023;font-size:clamp(42px,6vw,64px);font-weight:780;line-height:1.4;letter-spacing:-.07em}\n#examAuthGate .entry-hero h1 span{color:#55595f}\n#examAuthGate .entry-lead{margin:20px 0 0;color:#6e7278;font-size:13px;line-height:2.05}\n#examAuthGate .entry-start{display:inline-flex;align-items:center;justify-content:space-between;gap:34px;min-width:190px;height:49px;margin-top:29px;padding:0 18px;border:1px solid #202124;border-radius:7px;background:#202124;color:#fff;font-size:12px;font-weight:700;transition:background .16s}\n#examAuthGate .entry-start:hover{background:#3a3c40}\n#examAuthGate .entry-start span{font-size:16px}\n#examAuthGate .entry-mode-line{display:flex;align-items:center;gap:10px;margin-top:30px;color:#92959a;font-size:10px}\n#examAuthGate .entry-mode-label{margin-right:4px;color:#777b81}\n#examAuthGate .mode-dot{width:7px;height:7px;border-radius:50%;display:block}\n#examAuthGate .mode-dot.elementary{background:#ad742e}.mode-dot.junior{background:#258477}.mode-dot.highschool{background:#365fc7}.mode-dot.university{background:#7657ad}\n#examAuthGate .entry-mode-caption{margin-left:3px}\n#examAuthGate .entry-benefits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;padding:27px 0 40px;border-top:1px solid var(--entry-line)}\n#examAuthGate .entry-benefit{display:flex;align-items:flex-start;gap:13px}\n#examAuthGate .entry-benefit>span{padding-top:2px;color:#a0a2a6;font-size:10px;font-variant-numeric:tabular-nums}\n#examAuthGate .entry-benefit b{display:block;color:#292b2f;font-size:13px;font-weight:720}\n#examAuthGate .entry-benefit small{display:block;margin-top:6px;color:#85888e;font-size:10px;line-height:1.6}\n#examAuthGate .entry-footer{min-height:58px;padding:15px max(22px,calc((100vw - 1080px)/2));display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid var(--entry-line);background:#fff}\n#examAuthGate .entry-footer .footer-brand{color:#777b81;font-size:10px;font-weight:700}\n#examAuthGate .entry-footer .footer-links{display:flex;gap:17px}\n#examAuthGate .entry-footer .footer-links button{padding:3px 0;border:0;background:transparent;color:#85888e;font-size:10px}\n#examAuthGate .entry-mode-view{min-height:100vh;padding:34px 24px 60px;background:#fff;color:#202124;display:block}\n#examAuthGate .entry-mode-view[hidden]{display:none!important}\n#examAuthGate .entry-screen-shell{width:min(920px,100%);margin:0 auto}\n#examAuthGate .entry-back{display:inline-flex;align-items:center;gap:9px;min-height:38px;padding:0 2px;border:0;background:transparent;color:#6e7278;font-size:11px;font-weight:650}\n#examAuthGate .entry-back:hover{color:#202124}\n#examAuthGate .entry-screen-heading{margin:43px 0 31px;text-align:center}\n#examAuthGate .entry-screen-heading .entry-kicker{margin-bottom:12px}\n#examAuthGate .entry-screen-heading h2{margin:0;color:#202124;font-size:clamp(27px,4vw,36px);font-weight:760;letter-spacing:-1.4px}\n#examAuthGate .entry-screen-heading p{margin:12px 0 0;color:#777b82;font-size:12px;line-height:1.8}\n#examAuthGate .entry-mode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}\n#examAuthGate .entry-mode-card{--mode-accent:#365fc7;--mode-soft:#edf2fc;position:relative;display:flex;flex-direction:column;align-items:flex-start;min-height:205px;padding:21px 22px;text-align:left;border:1px solid #e6e7e9;border-radius:12px;background:#fff;color:#202124;transition:border-color .16s,background .16s,transform .16s;overflow:hidden}\n#examAuthGate .entry-mode-card:before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--mode-accent);opacity:.9}\n#examAuthGate .entry-mode-card:hover{border-color:var(--mode-accent);background:var(--mode-soft);transform:translateY(-2px)}\n#examAuthGate .entry-mode-card:focus-visible{outline:2px solid var(--mode-accent);outline-offset:3px}\n#examAuthGate .entry-mode-card[data-mode=\"elementary\"]{--mode-accent:#ad742e;--mode-soft:#fbf2e6}\n#examAuthGate .entry-mode-card[data-mode=\"junior\"]{--mode-accent:#258477;--mode-soft:#eaf5f2}\n#examAuthGate .entry-mode-card[data-mode=\"highschool\"]{--mode-accent:#365fc7;--mode-soft:#edf2fc}\n#examAuthGate .entry-mode-card[data-mode=\"university\"]{--mode-accent:#7657ad;--mode-soft:#f2eef8}\n#examAuthGate .entry-mode-top{display:flex;align-items:center;gap:11px;margin-bottom:17px}\n#examAuthGate .entry-mode-symbol{display:grid;place-items:center;width:35px;height:35px;border-radius:9px;background:var(--mode-soft);color:var(--mode-accent);font-size:15px;font-weight:800}\n#examAuthGate .entry-mode-en{color:#96999f;font-size:8px;font-weight:800;letter-spacing:1.1px}\n#examAuthGate .entry-mode-name{color:#202124;font-size:17px;font-weight:760;letter-spacing:-.4px}\n#examAuthGate .entry-mode-desc{max-width:360px;margin-top:8px;color:#777b82;font-size:10px;line-height:1.8}\n#examAuthGate .entry-mode-status{margin-top:auto;padding-top:16px;color:var(--mode-accent);font-size:10px;font-weight:700}\n#examAuthGate .entry-mode-status:before{content:\"\";display:inline-block;width:6px;height:6px;margin:0 7px 1px 0;border-radius:50%;background:currentColor}\n#examAuthGate .entry-mode-status.is-planned{color:#8b8e94}\n#examAuthGate .entry-mode-arrow{position:absolute;right:20px;bottom:17px;color:var(--mode-accent);font-size:14px;opacity:0;transition:opacity .16s,transform .16s}\n#examAuthGate .entry-mode-card:hover .entry-mode-arrow{opacity:1;transform:translateX(2px)}\n#examAuthGate .entry-renewal{width:min(620px,100%);margin:55px auto 0;padding:30px;border:1px solid #e6e7e9;border-radius:12px;background:#fff;box-shadow:none}\n#examAuthGate .entry-renewal .entry-renewal-mark{margin-bottom:23px;color:#555;font-size:15px;font-weight:800}\n#examAuthGate .entry-renewal h2{margin:9px 0;color:#202124;font-size:25px;letter-spacing:-.8px}\n#examAuthGate .entry-renewal>p{color:#777b82;font-size:11px;line-height:1.9}\n#examAuthGate .entry-renewal .renewal-detail{border:1px solid #e8e9eb;border-radius:8px;background:#fff}\n#examAuthGate .entry-secondary{min-height:42px;margin-top:12px;padding:0 15px;border:1px solid #dedfe2;border-radius:7px;background:#fff;color:#35373b;font-size:11px;font-weight:700}\n#examAuthGate .entry-login-view{--login-accent:#365fc7;--login-soft:#edf2fc;min-height:100vh;padding:34px 24px 60px;background:#fff;color:#202124;display:none;place-items:center}\n#examAuthGate .entry-login-view.open{display:grid}\n#examAuthGate .entry-login-view[data-mode=\"elementary\"]{--login-accent:#ad742e;--login-soft:#fbf2e6}\n#examAuthGate .entry-login-view[data-mode=\"junior\"]{--login-accent:#258477;--login-soft:#eaf5f2}\n#examAuthGate .entry-login-view[data-mode=\"highschool\"]{--login-accent:#365fc7;--login-soft:#edf2fc}\n#examAuthGate .entry-login-view[data-mode=\"university\"]{--login-accent:#7657ad;--login-soft:#f2eef8}\n#examAuthGate .entry-login-shell{width:min(430px,100%);margin:auto}\n#examAuthGate .entry-login-shell>.entry-back{margin-bottom:17px}\n#examAuthGate .entry-login-card{padding:29px 30px 25px;border:1px solid #e6e7e9;border-radius:13px;background:#fff}\n#examAuthGate .entry-login-brand{font-size:16px;margin-bottom:24px}\n#examAuthGate .entry-login-brand .entry-brand-mark{width:27px;height:27px;background:#202124;font-size:15px}\n#examAuthGate .entry-login-mode{display:flex;align-items:center;gap:8px;min-height:32px;margin-bottom:19px;padding:7px 10px;border-radius:6px;background:var(--login-soft);color:var(--login-accent)}\n#examAuthGate .entry-login-mode-dot{width:7px;height:7px;border-radius:50%;background:var(--login-accent)}\n#examAuthGate .entry-login-mode .login-mode-name{font-size:10px;font-weight:750}\n#examAuthGate .entry-login-mode .login-mode-en{margin-left:auto;color:var(--login-accent);font-size:8px;font-weight:750;letter-spacing:.7px}\n#examAuthGate .entry-login-card h2{margin:0;color:#202124;font-size:25px;font-weight:760;letter-spacing:-.9px}\n#examAuthGate .entry-login-card .login-copy{margin:9px 0 25px;color:#777b82;font-size:11px;line-height:1.8}\n#examAuthGate .entry-login-form label{display:block;margin:17px 0 7px;color:#4c4f54;font-size:10px;font-weight:700}\n#examAuthGate .entry-login-form input{display:block;width:100%;height:45px;padding:0 12px;border:1px solid #dedfe2!important;border-radius:7px!important;background:#fff!important;color:#202124;font-size:12px}\n#examAuthGate .entry-login-form input:focus{border-color:var(--login-accent)!important;box-shadow:0 0 0 3px var(--login-soft)!important}\n#examAuthGate .entry-login-submit{display:flex;align-items:center;justify-content:space-between;width:100%;height:47px;margin-top:23px;padding:0 14px;border:1px solid var(--login-accent);border-radius:7px;background:var(--login-accent);color:#fff;font-size:12px;font-weight:750}\n#examAuthGate .entry-login-submit span{font-size:16px}\n#examAuthGate .entry-login-card .login-error{min-height:0;margin-top:9px;color:#bd4545;font-size:10px;line-height:1.6}\n#examAuthGate .entry-demo{margin-top:15px;border-top:1px solid #ededee;padding-top:13px;color:#74777d;font-size:10px}\n#examAuthGate .entry-demo summary{cursor:pointer;font-weight:700}\n#examAuthGate .entry-demo>div{padding-top:10px;line-height:1.9}\n#examAuthGate .entry-demo-button{margin-top:8px;padding:7px 10px;border:1px solid #e1e2e5;border-radius:6px;background:#fff;color:#555;font-size:10px}\n#examAuthGate .entry-login-card .login-foot{margin:19px 0 0;padding-top:14px;border-top:1px solid #ededee;color:#96999e;font-size:9px;line-height:1.8}\n#examAuthGate .entry-back:focus-visible,#examAuthGate .entry-nav-action:focus-visible,#examAuthGate .entry-start:focus-visible,#examAuthGate .entry-mode-card:focus-visible,#examAuthGate .entry-login-submit:focus-visible{outline:2px solid #333;outline-offset:3px}\n@media(max-width:680px){\n #examAuthGate .entry-nav{height:60px;flex-basis:60px;padding:0 18px}\n #examAuthGate .entry-main{width:calc(100% - 38px)}\n #examAuthGate .entry-hero{min-height:0;padding:94px 0 78px}\n #examAuthGate .entry-kicker{margin-bottom:17px;font-size:9px}\n #examAuthGate .entry-hero h1{font-size:clamp(38px,10vw,48px);line-height:1.48}\n #examAuthGate .entry-lead{margin-top:17px;font-size:11px;line-height:2}\n #examAuthGate .entry-start{width:min(100%,290px);height:48px;margin-top:25px}\n #examAuthGate .entry-mode-line{gap:8px;margin-top:24px;font-size:9px;flex-wrap:wrap;justify-content:center}\n #examAuthGate .entry-benefits{grid-template-columns:1fr;gap:0;padding:5px 0 24px}\n #examAuthGate .entry-benefit{padding:16px 0;border-bottom:1px solid var(--entry-line)}\n #examAuthGate .entry-benefit:last-child{border-bottom:0}\n #examAuthGate .entry-footer{align-items:flex-start;flex-direction:column;padding:16px 19px}\n #examAuthGate .entry-footer .footer-links{gap:13px;flex-wrap:wrap}\n #examAuthGate .entry-mode-view,#examAuthGate .entry-login-view{padding:23px 18px 38px}\n #examAuthGate .entry-screen-heading{margin:35px 0 23px}\n #examAuthGate .entry-screen-heading h2{font-size:27px}\n #examAuthGate .entry-mode-grid{grid-template-columns:1fr;gap:9px}\n #examAuthGate .entry-mode-card{min-height:160px;padding:16px 17px}\n #examAuthGate .entry-mode-top{margin-bottom:12px}\n #examAuthGate .entry-mode-symbol{width:32px;height:32px}\n #examAuthGate .entry-mode-name{font-size:15px}\n #examAuthGate .entry-mode-desc{font-size:10px}\n #examAuthGate .entry-mode-status{padding-top:12px}\n #examAuthGate .entry-renewal{margin-top:33px;padding:21px 17px}\n #examAuthGate .entry-login-shell{width:100%}\n #examAuthGate .entry-login-card{padding:24px 20px 20px}\n #examAuthGate .entry-login-card h2{font-size:23px}\n}\n@media(prefers-reduced-motion:reduce){#examAuthGate .entry-start,#examAuthGate .entry-mode-card,#examAuthGate .entry-mode-arrow{transition:none}}\n`;
document.head.appendChild(folioExamEntryStyle);
