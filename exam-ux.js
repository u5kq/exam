/* Exam UX layer — responsive workspace, touch controls and print support. */
(() => {
  'use strict';
  const pages=Array.from(document.querySelectorAll('.page'));
  if(!pages.length)return;

  const style=document.createElement('style');
  style.textContent=`
    :root{--ink:#17191f;--muted:#6d727c;--line:#e6e7ea;--paper:#f7f7f8;--white:#fff;--accent:#202228;--soft:#f0f1f2;--radius:15px}
    html{scroll-behavior:auto;scroll-padding-top:86px}
    body{background:var(--paper);color:var(--ink);-webkit-font-smoothing:antialiased}
    button,a,input,select,textarea{touch-action:manipulation}
    button{ -webkit-tap-highlight-color:transparent}
    button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #b9bdc5;outline-offset:3px}
    .topbar{height:66px;padding:0 clamp(16px,3vw,38px);background:rgba(255,255,255,.94);border-bottom:1px solid var(--line);backdrop-filter:blur(18px);box-shadow:0 2px 12px rgba(20,22,28,.025)}
    .brand{font-size:20px;letter-spacing:-.8px}
    .topnote{font-size:9px;letter-spacing:1.3px;font-weight:800;color:#858991}
    .topbar-actions{display:flex;align-items:center;gap:9px}
    .command-trigger{display:inline-flex;align-items:center;gap:9px;min-height:39px;padding:0 13px;border:1px solid #e1e2e5;border-radius:999px;background:#fff;color:#34373d;font-size:11px;font-weight:700;transition:background .16s,border-color .16s,transform .16s}
    .command-trigger:hover{background:#f4f4f5;border-color:#cfd1d6}
    .command-trigger>span:first-child{font-size:18px;line-height:1}
    .command-trigger kbd{font:inherit;font-size:9px;color:#858991;background:#f3f3f4;border:1px solid #e6e6e8;border-radius:5px;padding:3px 5px}
    .layout{max-width:1680px;grid-template-columns:252px minmax(0,1fr)}
    .sidebar{top:66px;height:calc(100dvh - 66px);padding:22px 14px 30px;border-right:1px solid var(--line);background:#fff}
    .navlabel{font-size:9px;letter-spacing:1.4px;color:#9a9da4;padding:10px 12px}
    .nav{gap:3px}
    .nav button{display:flex;align-items:center;gap:11px;width:100%;min-height:42px;padding:10px 12px;border:1px solid transparent;border-radius:10px;color:#555a64;font-size:12px;font-weight:650;transition:background .16s,border-color .16s,color .16s,transform .16s}
    .nav button b{width:19px;display:inline-grid;place-items:center;font-size:15px;color:#777c85;font-weight:600}
    .nav button:hover{background:#f7f7f8;border-color:#ececef;color:#17191f}
    .nav button.active{background:#f0f0f1;border-color:#e7e7e9;color:#17191f;font-weight:800}
    .nav button.active b{color:#17191f}
    .main{max-width:1440px;padding:32px clamp(20px,4vw,58px) 100px}
    .heading{margin:7px 0 22px;align-items:flex-end}
    .heading h1{font-size:clamp(25px,3vw,34px);letter-spacing:-1.1px}
    .eyebrow{font-size:10px;letter-spacing:1.4px;color:#777b84}
    .sub{font-size:12px;color:#777b84;line-height:1.75}
    .panel,.card,.home-panel,.home-stat,.home-quick-grid button{border:1px solid #e5e6e9;border-radius:15px;box-shadow:0 2px 9px rgba(20,22,28,.025)}
    .panel{padding:21px;background:#fff}
    .card{padding:18px;background:#fff}
    .btn{min-height:43px;padding:11px 17px;border:1px solid #17191f;border-radius:10px;background:#17191f;color:#fff;font-size:12px;font-weight:750;box-shadow:0 2px 4px rgba(0,0,0,.06);transition:transform .16s,box-shadow .16s,background .16s}
    .btn:hover{background:#303238;box-shadow:0 5px 14px rgba(0,0,0,.09)}
    .btn:active{transform:translateY(1px) scale(.985)}
    .btn.light{background:#fff;color:#24262c;border-color:#dfe0e3;box-shadow:none}
    .btn.light:hover{background:#f5f5f6;border-color:#cfd1d6}
    .field input,.field select,.field textarea{min-height:45px;border:1px solid #dfe0e3;border-radius:10px;background:#fff;color:#17191f;font-size:14px;transition:border-color .16s,box-shadow .16s}
    .field input:focus,.field select:focus,.field textarea:focus{outline:0;border-color:#858991;box-shadow:0 0 0 3px rgba(23,25,31,.07)}
    .field label{font-size:11px;color:#626771}
    .notice{background:#f5f5f6;border:1px solid #e6e7e9;color:#626771;border-radius:11px;font-size:11px;line-height:1.75}
    .tag{border-radius:7px;background:#f0f0f1;color:#555a63}
    .tablewrap{max-width:100%;overscroll-behavior-x:contain;border-radius:10px}
    .tablewrap table{font-variant-numeric:tabular-nums}
    th{background:#f5f5f6;color:#5e636d}
    .exam-page-tools{display:flex;justify-content:flex-end;align-items:center;gap:7px;margin:-8px 0 15px}
    .exam-page-tools button{appearance:none;display:inline-flex;align-items:center;gap:6px;border:1px solid #e1e2e5;background:#fff;color:#4b5059;border-radius:9px;min-height:36px;padding:7px 11px;font:inherit;font-size:10px;font-weight:700;line-height:1.2;cursor:pointer;transition:background .16s,border-color .16s,transform .16s}
    .exam-page-tools button:hover{background:#f2f2f3;border-color:#cfd1d6}
    .exam-page-tools button:active{transform:scale(.97)}
    .bottomnav{display:none}
    .mobile-more-panel{background:#fff;border:1px solid #e0e1e4;box-shadow:0 16px 48px rgba(0,0,0,.16)}
    .mobile-more-grid button{transition:background .15s,border-color .15s,transform .15s}
    .mobile-more-grid button:active{transform:scale(.97)}
    #examFolioIdButton{display:inline-flex;align-items:center;gap:7px;min-height:39px;border:1px solid #dedfe3;border-radius:999px;background:#fff;color:#34373d;padding:5px 12px;font-size:11px;font-weight:750}
    #examFolioIdButton:hover{background:#f4f4f5}
    #examFolioIdButton .id-avatar{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#17191f;color:#fff;font-size:10px}
    #examFolioIdMenu button:hover{background:#f5f5f6}
    .exam-toast{z-index:100000}
    @media(max-width:1024px){
      .layout{grid-template-columns:220px minmax(0,1fr)}
      .main{padding-left:25px;padding-right:25px}
    }
    @media(max-width:820px){
      .topbar{height:60px;padding:0 16px}
      .topnote{display:none}
      .layout{display:block}
      .sidebar{display:none}
      .main{padding:20px 16px calc(100px + env(safe-area-inset-bottom));max-width:none}
      .bottomnav{position:fixed;left:0;right:0;bottom:0;z-index:80;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;background:rgba(255,255,255,.96);border-top:1px solid #dedfe3;padding:6px 8px calc(6px + env(safe-area-inset-bottom));backdrop-filter:blur(18px);box-shadow:0 -5px 22px rgba(0,0,0,.045)}
      .bottomnav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0;min-height:51px;border:0;border-radius:10px;background:transparent;color:#686d76;font-size:10px;font-weight:650;padding:4px 2px}
      .bottomnav button b{font-size:18px;line-height:1.1;margin:0;font-weight:600}
      .bottomnav button span{white-space:nowrap}
      .bottomnav button.active{background:#ededee;color:#17191f;font-weight:850}
      .bottomnav button:active{transform:scale(.96)}
      .exam-page-tools{margin:-5px 0 12px}
      .exam-page-tools button{min-height:39px;padding:8px 11px}
      .exam-page-tools .exam-tool-label{display:none}
      .heading{gap:10px;margin:4px 0 17px}
      .heading h1{font-size:24px;letter-spacing:-.65px}
      .sub{font-size:12px}
      .panel{padding:15px;margin-bottom:11px;border-radius:13px}
      .card{padding:14px;border-radius:13px}
      .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      .two{grid-template-columns:1fr;gap:10px;margin-top:10px}
      .fieldrow{display:grid;grid-template-columns:1fr;gap:10px}
      .field{min-width:0;width:100%}
      .field input,.field select,.field textarea{width:100%;min-height:48px;font-size:16px}
      .btn{min-height:46px;font-size:13px}
      .heading .btn{width:100%}
      .tablewrap{overflow-x:auto;overscroll-behavior-x:contain;border:1px solid #ececef}
      table{min-width:600px;font-size:12px}
      .item{font-size:12px;gap:8px}
      .small{font-size:11px;line-height:1.7}
      .mobile-more-panel{left:10px;right:10px;bottom:calc(72px + env(safe-area-inset-bottom));border-radius:16px;padding:14px}
      .mobile-more-backdrop{z-index:79}
    }
    @media(max-width:390px){
      .topbar{padding:0 12px}
      .brand{font-size:18px}
      .command-trigger{min-height:37px;padding:0 10px;gap:6px}
      .command-trigger>span:nth-child(2){font-size:10px}
      .command-trigger kbd{display:none}
      #examFolioIdButton{padding:4px 8px;font-size:10px}
      .main{padding-left:12px;padding-right:12px}
      .bottomnav{padding-left:5px;padding-right:5px}
      .bottomnav button{font-size:9px}
      .grid{gap:7px}
    }
    .school-print-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;margin:12px 0;background:#f5f5f6;border:1px solid #e4e5e8;border-radius:12px;font-size:12px;font-weight:700;color:#454a53}
    .school-print-select{display:inline-flex;align-items:center;gap:5px;font-size:10px;color:#656b75;white-space:nowrap}
    .school-print-select input{width:17px;height:17px;accent-color:#202228}
    .unified-result-actions{flex-wrap:wrap}
    @media(max-width:820px){.school-print-toolbar{align-items:flex-start;flex-direction:column}.school-print-toolbar .btn{width:100%}.school-print-select{font-size:11px}}
    @media(hover:none){.btn:hover,.nav button:hover,.exam-page-tools button:hover{background:inherit}}
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}}
    @media print{
      body{background:#fff!important}
      .topbar,.sidebar,.bottomnav,.mobile-more-panel,.mobile-more-backdrop,.exam-page-tools,#commandBackdrop,#commandModal,#loginBackdrop,#loginDialog,#policyBackdrop,#policyDialog,#examFolioIdButton,#examFolioIdMenu{display:none!important}
      .layout{display:block!important;max-width:none!important}
      .main{padding:0!important;max-width:none!important}
      .page{display:none!important}
      .page.active{display:block!important}
      .panel,.card{box-shadow:none!important;break-inside:avoid;border-color:#ddd!important}
      button{display:none!important}
      a{color:#111!important;text-decoration:none!important}
    }
  `;
  style.textContent += "\n  /* Unified visual system — typography, icon rhythm and navigation clarity */\n  :root{\n    --ink:#191a1e;--muted:#707580;--line:#e6e7ea;--paper:#f7f7f8;\n    --surface:#fff;--accent:#25262b;--soft:#f0f1f2;\n    font-family:-apple-system,BlinkMacSystemFont,\"Hiragino Sans\",\"Noto Sans JP\",\"Yu Gothic UI\",Meiryo,sans-serif;\n    font-synthesis:none;text-rendering:optimizeLegibility;\n  }\n  html,body,button,input,select,textarea{font-family:-apple-system,BlinkMacSystemFont,\"Hiragino Sans\",\"Noto Sans JP\",\"Yu Gothic UI\",Meiryo,sans-serif}\n  body{color:var(--ink);background:var(--paper);letter-spacing:.01em}\n  h1,h2,h3,.brand,.metric{font-family:inherit}\n  h1{letter-spacing:-.035em;line-height:1.25}\n  h2,h3{letter-spacing:-.02em;line-height:1.45}\n  p,.sub,.small,.muted{line-height:1.75}\n  button{font-family:inherit}\n  .nav button b,.bottomnav button b,.mobile-more-grid button b{\n    display:inline-grid;place-items:center;flex:0 0 22px;\n    width:22px;height:22px;line-height:1;font-size:17px;\n    font-family:inherit;font-weight:650;font-style:normal;\n    font-variant-numeric:tabular-nums;\n  }\n  .bottomnav button{gap:4px;min-height:54px}\n  .bottomnav button span{font-size:10px;line-height:1.25;letter-spacing:.01em}\n  .bottomnav button.active{background:#ededee;color:#191a1e}\n  #mobileMoreButton .nav-icon-more{\n    font-size:19px;letter-spacing:1px;font-weight:800;\n    transform:translateY(-3px);\n  }\n  #mobileMoreButton[aria-expanded=\"true\"]{background:#ededee;color:#191a1e}\n  .mobile-more-panel{\n    background:rgba(255,255,255,.98);border:1px solid #e3e4e7;\n    box-shadow:0 18px 54px rgba(20,22,28,.16);\n    backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);\n  }\n  .mobile-more-head{display:flex;align-items:center;justify-content:space-between;gap:14px}\n  .mobile-more-head strong{font-size:15px;letter-spacing:-.02em}\n  .mobile-more-head small{display:block;margin-top:3px;color:#7b8089;font-size:10px;line-height:1.5}\n  .mobile-more-head>button{\n    display:grid;place-items:center;width:36px;height:36px;flex:0 0 36px;\n    border:1px solid #e5e6e9;border-radius:50%;background:#f7f7f8;\n    color:#42464e;font-size:20px;\n  }\n  .mobile-more-grid button{\n    display:flex;flex-direction:column;align-items:center;justify-content:center;\n    gap:8px;min-width:0;min-height:76px;padding:10px 5px;\n    border:1px solid #e8e9ec;border-radius:13px;background:#fafafb;\n    color:#30333a;font-size:11px;font-weight:650;line-height:1.4;\n    text-align:center;overflow-wrap:anywhere;\n  }\n  .mobile-more-grid button b{\n    width:30px;height:30px;flex-basis:30px;border-radius:10px;\n    background:#f0f1f2;color:#30333a;font-size:17px;\n  }\n  .mobile-more-grid button:active{background:#f0f0f2;border-color:#d8dade}\n  .mobile-more-legal{\n    display:flex;flex-wrap:wrap;align-items:center;gap:10px;\n    border-top:1px solid #ececef;margin-top:14px;padding-top:13px;\n  }\n  .mobile-more-legal a,.mobile-more-legal button{\n    color:#737883;font-size:10px;text-decoration:none;\n  }\n  .panel,.card,.home-panel,.home-stat{border-color:#e5e6e9}\n  .btn{letter-spacing:.01em}\n  .field input,.field select,.field textarea{font-family:inherit}\n  @media(max-width:760px){\n    .bottomnav{padding-left:8px;padding-right:8px}\n    .mobile-more-panel{max-height:min(72dvh,620px);overflow:auto}\n    .mobile-more-grid{gap:8px}\n    .mobile-more-grid button{min-height:72px}\n  }\n  @media(max-width:390px){\n    .bottomnav button span{font-size:9px}\n    .mobile-more-grid button{min-height:68px;font-size:10px}\n  }\n";
  style.textContent += "\n  /* folio.exam navigation icon alignment */\n  #mobileMoreButton.bottomnav-more{gap:4px;min-height:54px}\n  #mobileMoreButton .nav-more-icon{display:block;width:22px;height:22px;flex:0 0 22px;fill:currentColor;overflow:visible}\n  #mobileMoreButton[aria-expanded=\"true\"]{background:#ededee;color:#191a1e}\n  #mobileMoreButton:focus-visible{outline:3px solid #aeb1b8;outline-offset:2px}\n  .mobile-more-panel{overscroll-behavior:contain}\n";
  style.textContent += "\n  /* Strict monochrome identity: black, white and neutral grays only */\n  :root{--ink:#111111;--muted:#666666;--line:#E5E5E5;--paper:#FFFFFF;--white:#FFFFFF;--accent:#000000;--soft:#F2F2F2;color-scheme:light}\n  body{background:#FFFFFF;color:#111111}\n  .topbar,.sidebar,.panel,.card,.home-panel,.home-stat,.mobile-more-panel{background:#FFFFFF}\n  .nav button,.bottomnav button{color:#555555}\n  .nav button.active,.bottomnav button.active,#mobileMoreButton[aria-expanded=\"true\"]{background:#EEEEEE;color:#000000;border-color:#E5E5E5}\n  .btn{background:#000000;border-color:#000000;color:#FFFFFF}\n  .btn:hover{background:#222222;border-color:#222222}\n  .btn.light,.command-trigger,#examFolioIdButton,.exam-page-tools button{background:#FFFFFF;color:#111111;border-color:#DADADA}\n  .btn.light:hover,.command-trigger:hover,#examFolioIdButton:hover,.exam-page-tools button:hover{background:#F2F2F2;border-color:#BDBDBD}\n  .notice,.tag,th,.mobile-more-grid button,.mobile-more-grid button b{background:#F2F2F2;color:#333333;border-color:#E5E5E5}\n  .field input,.field select,.field textarea{background:#FFFFFF;color:#111111;border-color:#DADADA}\n  .field input:focus,.field select:focus,.field textarea:focus{border-color:#555555;box-shadow:0 0 0 3px rgba(0,0,0,.08)}\n  #examFolioIdButton .id-avatar{background:#000000;color:#FFFFFF}\n  .bottomnav{background:rgba(255,255,255,.97);border-top-color:#DDDDDD}\n  .mobile-more-panel{border-color:#DDDDDD}\n  a{color:#111111}\n";

  /* Compact controls and correctly centered More drawer */
  style.textContent += `
  .btn{min-height:37px;padding:8px 12px;font-size:11px;border-radius:9px}
  .btn.light{min-height:37px;padding:8px 12px}
  .heading .btn{width:auto!important;min-width:0;align-self:flex-start}
  .mobile-more-panel{
    left:50%!important;right:auto!important;
    width:min(560px,calc(100vw - 24px))!important;
    transform:translate(-50%,16px)!important;
    padding:12px 14px 14px;
    border-radius:19px;
  }
  .mobile-more-panel.open{transform:translate(-50%,0)!important}
  .mobile-more-grid{gap:7px}
  .mobile-more-grid button{min-height:54px;padding:7px 9px;gap:8px;font-size:10px;border-radius:11px}
  .mobile-more-grid button b{width:26px;height:26px;flex-basis:26px;font-size:15px}
  .mobile-more-head{margin-bottom:11px}
  .mobile-more-head strong{font-size:14px}
  .mobile-more-head>button{width:32px;height:32px;flex-basis:32px;font-size:18px}
  @media(max-width:820px){
    .btn{min-height:39px;padding:9px 12px;font-size:12px}
    .heading .btn{width:auto!important}
    .mobile-more-panel{
      left:50%!important;right:auto!important;
      width:calc(100vw - 24px)!important;
      max-width:560px;bottom:calc(70px + env(safe-area-inset-bottom));
      max-height:min(74dvh,620px);overflow:auto;
      transform:translate(-50%,16px)!important;
    }
    .mobile-more-panel.open{transform:translate(-50%,0)!important}
    .mobile-more-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .mobile-more-grid button{min-height:56px;padding:7px 9px}
  }
  @media(max-width:390px){
    .btn{min-height:37px;padding:8px 10px;font-size:11px}
    .mobile-more-panel{width:calc(100vw - 20px)!important;padding:11px 11px 12px}
    .mobile-more-grid{gap:6px}
    .mobile-more-grid button{min-height:52px;font-size:9px}
  }
  `;

  /* Dashboard usability pass: restore touch targets and unify the home hierarchy */
  style.textContent += `
    /* Shared controls: readable and comfortably tappable */
    .btn{min-height:44px;padding:10px 14px;font-size:13px;border-radius:11px}
    .btn.light{min-height:44px;padding:10px 14px}
    .heading .btn{width:auto!important;min-width:0;align-self:flex-start}
    .text-action{min-height:38px;padding:8px 10px;border-radius:9px}
    /* Home dashboard: calm monochrome surfaces */
    #page-home{max-width:1160px}
    #page-home .home-hero{
      background:#111111!important;color:#ffffff!important;
      border:1px solid #111111;box-shadow:none;border-radius:20px;
    }
    #page-home .home-hero:after{display:none!important}
    #page-home .hero-live,#page-home .hero-caption{color:#d1d1d1}
    #page-home .countdown-setting{background:#262626;border:1px solid #454545;border-radius:13px;padding:11px 13px}
    #page-home .countdown-setting label{color:#dedede}
    #page-home .countdown-setting input{color:#fff;background:#333;border:1px solid #666;min-height:42px}
    #page-home .hero-bottom{border-top:1px solid #444;padding-top:13px;margin-top:14px}
    #page-home .hero-bottom button{min-height:40px;background:#fff;color:#111;border:0;border-radius:10px;padding:8px 13px;font-weight:750}
    #page-home .home-quick-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    #page-home .home-quick-grid button{
      min-height:112px;padding:15px;border:1px solid #e3e3e3;
      background:#fff;color:#111;border-radius:15px;justify-content:flex-start;
    }
    #page-home .home-quick-grid button>span{
      display:grid;place-items:center;width:34px;height:34px;
      border-radius:10px;background:#111;color:#fff;font-size:17px;
    }
    #page-home .home-quick-grid b{font-size:12px;line-height:1.45;color:#111}
    #page-home .home-quick-grid small{font-size:10px;color:#707070;line-height:1.5}
    #page-home .home-stat-grid{gap:10px}
    #page-home .home-stat,#page-home .home-stat:nth-child(n){
      background:#fff!important;color:#111;border:1px solid #e3e3e3;
      box-shadow:none;border-radius:15px;min-height:112px;
    }
    #page-home .home-stat .stat-label,#page-home .home-stat .stat-link{color:#555}
    #page-home .home-stat strong{color:#111}
    #page-home .home-panel,#page-home .portfolio-card{
      background:#fff;border:1px solid #e3e3e3;box-shadow:none;border-radius:16px;
    }
    #page-home .portfolio-summary>*{border-color:#e3e3e3}
    #page-home .mission-room{background:#f4f4f4;border:1px solid #e4e4e4;color:#111;border-radius:20px}
    #page-home .mission-focus{background:#111;color:#fff;border-radius:16px}
    #page-home .mission-focus .focus-caption,#page-home .mission-focus .focus-today{color:#d0d0d0}
    #page-home .mission-focus .focus-preset{background:#333;color:#fff;border-color:#555}
    #page-home .mission-focus .focus-preset.active,#page-home .mission-focus .focus-start{background:#fff;color:#111;border-color:#fff}
    #page-home .mission-focus .focus-reset{background:transparent;color:#fff;border-color:#777}
    #page-home .mission-pick,#page-home .mission-quote{background:#fff;color:#111;border:1px solid #e2e2e2;border-radius:15px}
    #page-home .mission-pick p,#page-home .mission-quote small{color:#666}
    #page-home .mission-pick button{background:#111;color:#fff;border-radius:10px;min-height:42px}
    #page-home .mission-sticker{background:#111;color:#fff;border-radius:13px}
    #page-home .home-section-head h2{color:#111}
    /* Responsive dashboard: preserve a clear two-column mobile rhythm */
    @media(max-width:820px){
      .btn{min-height:44px;padding:10px 13px;font-size:13px}
      .heading .btn{width:100%!important}
      #page-home .home-hero{padding:17px;border-radius:17px}
      #page-home .home-countdown{gap:12px}
      #page-home .countdown-value{font-size:clamp(28px,8vw,42px)}
      #page-home .home-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      #page-home .home-quick-grid button{min-height:104px;padding:12px}
      #page-home .home-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      #page-home .home-stat{min-height:104px;padding:12px}
      #page-home .home-columns{grid-template-columns:1fr;gap:10px}
      #page-home .portfolio-grid{grid-template-columns:1fr;gap:10px}
      #page-home .mission-grid{grid-template-columns:1fr;gap:10px}
      #page-home .mission-room{padding:15px}
    }
    @media(max-width:430px){
      #page-home .home-hero-top{align-items:flex-start;flex-direction:column;gap:5px}
      #page-home .home-countdown{grid-template-columns:1fr}
      #page-home .countdown-setting{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #page-home .countdown-setting input{width:min(58%,190px)}
      #page-home .hero-bottom{align-items:flex-start;flex-direction:column}
      #page-home .hero-bottom button{width:100%}
      #page-home .home-quick-grid button{min-height:100px}
      #page-home .home-quick-grid small{font-size:9px}
      #page-home .home-section-head h2{font-size:16px}
      #page-home .portfolio-heading{align-items:flex-start;flex-direction:column;gap:10px}
      #page-home .portfolio-heading>.btn{width:100%!important}
    }
  `;

  /* Compact bottom navigation — prevent oversized inherited button sizing */
  style.textContent += `
    @media(max-width:820px){
      #bottomNav.bottomnav{
        box-sizing:border-box!important;
        height:calc(78px + env(safe-area-inset-bottom))!important;
        min-height:calc(78px + env(safe-area-inset-bottom))!important;
        max-height:calc(78px + env(safe-area-inset-bottom))!important;
        padding:5px 8px calc(5px + env(safe-area-inset-bottom))!important;
        gap:3px!important;
        align-items:center!important;
        grid-template-columns:repeat(5,minmax(0,1fr))!important;
        overflow:hidden!important;
      }
      #bottomNav.bottomnav>button,
      #bottomNav.bottomnav>button.active,
      #bottomNav.bottomnav>#mobileMoreButton{
        box-sizing:border-box!important;
        width:100%!important;
        height:58px!important;
        min-height:58px!important;
        max-height:58px!important;
        margin:0!important;
        padding:5px 2px!important;
        border-radius:12px!important;
        display:flex!important;
        flex-direction:column!important;
        align-items:center!important;
        justify-content:center!important;
        gap:3px!important;
        font-size:10px!important;
        line-height:1.15!important;
        transform:none;
      }
      #bottomNav.bottomnav>button>b{
        display:grid!important;
        place-items:center!important;
        width:21px!important;
        height:21px!important;
        flex:0 0 21px!important;
        margin:0!important;
        font-size:18px!important;
        line-height:1!important;
      }
      #bottomNav.bottomnav>button>span{
        display:block!important;
        margin:0!important;
        padding:0!important;
        font-size:10px!important;
        line-height:1.2!important;
        white-space:nowrap!important;
      }
      #bottomNav.bottomnav>button.active{
        background:#17181b!important;
        color:#ffffff!important;
        border:0!important;
        box-shadow:none!important;
      }
      #bottomNav.bottomnav>button:not(.active){
        background:transparent!important;
        color:#666666!important;
      }
      #bottomNav.bottomnav>#mobileMoreButton .nav-more-icon{
        width:21px!important;
        height:21px!important;
        flex:0 0 21px!important;
      }
      .main{padding-bottom:calc(94px + env(safe-area-inset-bottom))!important}
    }
    @media(max-width:390px){
      #bottomNav.bottomnav{padding-left:5px!important;padding-right:5px!important}
      #bottomNav.bottomnav>button,
      #bottomNav.bottomnav>button.active,
      #bottomNav.bottomnav>#mobileMoreButton{height:56px!important;min-height:56px!important;max-height:56px!important}
      #bottomNav.bottomnav>button>span{font-size:9px!important}
    }
  `;

  /* Final navigation polish: floating, compact, balanced and monochrome */
  style.textContent += `
    @media(max-width:820px){
      #bottomNav.bottomnav{
        position:fixed!important;
        left:12px!important;
        right:12px!important;
        bottom:calc(7px + env(safe-area-inset-bottom))!important;
        width:auto!important;
        height:66px!important;
        min-height:66px!important;
        max-height:66px!important;
        box-sizing:border-box!important;
        display:grid!important;
        grid-template-columns:repeat(5,minmax(0,1fr))!important;
        align-items:center!important;
        gap:4px!important;
        padding:5px!important;
        overflow:hidden!important;
        border:1px solid #e6e6e8!important;
        border-radius:19px!important;
        background:rgba(255,255,255,.96)!important;
        -webkit-backdrop-filter:blur(22px) saturate(1.25)!important;
        backdrop-filter:blur(22px) saturate(1.25)!important;
        box-shadow:0 7px 28px rgba(0,0,0,.10),0 1px 3px rgba(0,0,0,.04)!important;
      }
      #bottomNav.bottomnav>button,
      #bottomNav.bottomnav>button.active,
      #bottomNav.bottomnav>#mobileMoreButton{
        appearance:none!important;
        -webkit-appearance:none!important;
        box-sizing:border-box!important;
        width:100%!important;
        height:54px!important;
        min-height:54px!important;
        max-height:54px!important;
        min-width:0!important;
        margin:0!important;
        padding:4px 1px!important;
        display:flex!important;
        flex-direction:column!important;
        align-items:center!important;
        justify-content:center!important;
        gap:3px!important;
        border:0!important;
        border-radius:13px!important;
        background:transparent!important;
        color:#77797e!important;
        box-shadow:none!important;
        font-family:inherit!important;
        font-size:9px!important;
        font-weight:650!important;
        line-height:1.1!important;
        letter-spacing:0!important;
        white-space:nowrap!important;
        transform:none!important;
        transition:background .18s ease,color .18s ease!important;
      }
      #bottomNav.bottomnav>button>b{
        display:grid!important;
        place-items:center!important;
        width:21px!important;
        height:21px!important;
        flex:0 0 21px!important;
        margin:0!important;
        padding:0!important;
        color:currentColor!important;
        font-size:19px!important;
        font-weight:600!important;
        line-height:1!important;
      }
      #bottomNav.bottomnav>button>span{
        display:block!important;
        width:100%!important;
        margin:0!important;
        padding:0!important;
        color:currentColor!important;
        font-size:9px!important;
        font-weight:650!important;
        line-height:1.15!important;
        text-align:center!important;
        white-space:nowrap!important;
      }
      #bottomNav.bottomnav>button.active{
        background:#17181b!important;
        color:#fff!important;
        font-weight:750!important;
      }
      #bottomNav.bottomnav>button:not(.active):active,
      #bottomNav.bottomnav>button.active:active{
        transform:scale(.96)!important;
      }
      #bottomNav.bottomnav>#mobileMoreButton .nav-more-icon{
        display:block!important;
        width:21px!important;
        height:21px!important;
        flex:0 0 21px!important;
        fill:currentColor!important;
      }
      #bottomNav.bottomnav>#mobileMoreButton[aria-expanded="true"]{
        background:#ededee!important;
        color:#111!important;
      }
      .main{padding-bottom:calc(100px + env(safe-area-inset-bottom))!important}
      .mobile-more-panel{bottom:calc(82px + env(safe-area-inset-bottom))!important}
    }
    @media(max-width:390px){
      #bottomNav.bottomnav{left:9px!important;right:9px!important;height:64px!important;min-height:64px!important;max-height:64px!important;padding:4px!important;gap:2px!important}
      #bottomNav.bottomnav>button,#bottomNav.bottomnav>button.active,#bottomNav.bottomnav>#mobileMoreButton{height:54px!important;min-height:54px!important;max-height:54px!important}
      #bottomNav.bottomnav>button>span{font-size:8.5px!important}
    }
  `;
  /* Final compact navigation override: one predictable hit area and sane stacking. */
  style.textContent += `
    @media(max-width:820px){
      .app #bottomNav.bottomnav{
        position:fixed!important;
        left:9px!important;right:9px!important;
        bottom:calc(6px + env(safe-area-inset-bottom))!important;
        width:auto!important;height:56px!important;
        min-height:56px!important;max-height:56px!important;
        display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;
        gap:2px!important;padding:4px!important;
        box-sizing:border-box!important;overflow:hidden!important;
        z-index:10000!important;isolation:isolate!important;
        visibility:visible!important;opacity:1!important;pointer-events:auto!important;
        border:1px solid #e5e5e7!important;border-radius:15px!important;
        background:rgba(255,255,255,.98)!important;
        box-shadow:0 4px 18px rgba(0,0,0,.09)!important;
      }
      .app #bottomNav.bottomnav>button{
        position:relative!important;z-index:1!important;
        display:flex!important;align-items:center!important;justify-content:center!important;
        flex-direction:column!important;gap:2px!important;
        width:100%!important;height:46px!important;min-height:46px!important;max-height:46px!important;
        min-width:0!important;margin:0!important;padding:3px 1px!important;
        border:0!important;border-radius:10px!important;
        background:transparent!important;color:#666!important;
        font-size:9px!important;line-height:1.1!important;font-weight:650!important;
        pointer-events:auto!important;touch-action:manipulation!important;
        -webkit-tap-highlight-color:transparent!important;
      }
      .app #bottomNav.bottomnav>button>b,
      .app #bottomNav.bottomnav>#mobileMoreButton .nav-more-icon{
        display:grid!important;place-items:center!important;
        width:18px!important;height:18px!important;flex:0 0 18px!important;
        margin:0!important;font-size:17px!important;line-height:1!important;
      }
      .app #bottomNav.bottomnav>button>span{
        display:block!important;width:100%!important;margin:0!important;padding:0!important;
        font-size:8.5px!important;line-height:1.1!important;text-align:center!important;
        white-space:nowrap!important;
      }
      .app #bottomNav.bottomnav>button.active{
        background:#171717!important;color:#fff!important;font-weight:750!important;
      }
      .app #mobileMoreBackdrop{z-index:9998!important;pointer-events:none}
      .app #mobileMoreBackdrop.open{pointer-events:auto}
      .app #mobileMorePanel{z-index:9999!important;pointer-events:none}
      .app #mobileMorePanel.open{pointer-events:auto}
      .main{padding-bottom:calc(78px + env(safe-area-inset-bottom))!important}
      .mobile-more-panel{bottom:calc(68px + env(safe-area-inset-bottom))!important}
    }
  `;

  /* Visual polish pass — consistent hierarchy, calmer surfaces and reliable controls. */
  style.textContent += `
    :root{
      --exam-ink:#17191f;--exam-muted:#737781;--exam-line:#e7e8eb;
      --exam-paper:#f6f6f7;--exam-card:#fff;--exam-shadow:0 8px 28px rgba(20,22,28,.045);
      --exam-radius:18px;
    }
    body{background:var(--exam-paper)}
    .topbar{box-shadow:0 1px 0 rgba(20,22,28,.035),0 8px 24px rgba(20,22,28,.025)}
    .main{padding-top:clamp(24px,3.5vw,44px)}
    .page>.eyebrow:first-child{display:inline-flex;align-items:center;gap:8px;margin-bottom:8px}
    .page>.eyebrow:first-child:before{content:"";width:17px;height:1px;background:#9a9da4}
    .heading{padding-bottom:2px}
    .heading h1{line-height:1.24}
    .heading .sub{max-width:720px}
    .panel,.card,.home-panel,.home-stat,.home-quick-grid button{
      border-color:#e6e7ea;border-radius:17px;box-shadow:var(--exam-shadow);
      transition:border-color .18s ease,box-shadow .18s ease,transform .18s ease;
    }
    .panel{padding:clamp(16px,2vw,23px);margin-bottom:15px}
    .card{padding:clamp(15px,1.8vw,20px)}
    .section-title{font-size:15px;letter-spacing:-.02em;margin-bottom:14px}
    .notice{border-radius:13px;padding:14px 16px}
    .tag{font-weight:650}
    .btn,button.text-action,.exam-page-tools button,.command-trigger,#examFolioIdButton{
      -webkit-tap-highlight-color:transparent;touch-action:manipulation;
    }
    button:disabled,.btn:disabled{cursor:not-allowed!important;opacity:.48!important;filter:saturate(.35)}
    button:not(:disabled):focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{
      outline:3px solid rgba(75,82,96,.28);outline-offset:3px
    }
    .btn:not(:disabled):active,.home-quick-grid button:not(:disabled):active,
    .home-stat:not(:disabled):active{transform:translateY(1px) scale(.99)}
    .field input,.field select,.field textarea{
      box-shadow:0 1px 2px rgba(20,22,28,.025);transition:border-color .16s,box-shadow .16s,background .16s
    }
    .field input:hover,.field select:hover,.field textarea:hover{border-color:#bfc2c8}
    .field input:focus,.field select:focus,.field textarea:focus{
      border-color:#777c85;box-shadow:0 0 0 4px rgba(23,25,31,.065)
    }
    .tablewrap{border:1px solid #e8e9ec;background:#fff}
    table{border-collapse:separate;border-spacing:0}
    th{position:sticky;top:0;z-index:1}
    td,th{line-height:1.55}
    .item{align-items:center}
    .item>span{min-width:0;overflow-wrap:anywhere}
    .home-hero{border-radius:22px;box-shadow:0 14px 36px rgba(15,16,20,.09)}
    .home-quick-grid button{background:#fff;text-align:left;padding:16px}
    .home-quick-grid button>span{background:#f0f0f1;border:1px solid #e7e7e9}
    .home-stat{background:#fff;text-align:left;cursor:pointer}
    .home-stat:hover,.home-quick-grid button:hover{border-color:#c9cbd0;box-shadow:0 10px 26px rgba(20,22,28,.07);transform:translateY(-2px)}
    .home-panel{background:#fff;padding:18px}
    .portfolio-hub,.mission-room{border-radius:20px}
    .portfolio-card{border:1px solid #e7e8eb;border-radius:14px;background:#fff}
    .school-search-workspace,.school-search-main{border-radius:15px}
    .school-directory-panel{overflow:hidden}
    .exam-page-tools{margin:0 0 16px}
    .exam-page-tools button{min-height:38px;border-radius:10px;padding:8px 12px;background:#fff}
    .exam-page-tools button:hover{background:#f1f1f2}
    .exam-toast{border-radius:12px!important;box-shadow:0 10px 34px rgba(0,0,0,.16)!important}
    .dialog-backdrop,.command-backdrop{backdrop-filter:blur(5px)}
    .app-dialog,.command-modal{border-radius:20px;box-shadow:0 24px 80px rgba(0,0,0,.18)}
    .site-footer{gap:12px;flex-wrap:wrap}
    .site-footer a,.site-footer button{min-height:34px;display:inline-flex;align-items:center}
    @media(max-width:820px){
      .main{padding-top:21px}
      .heading{margin-bottom:15px}
      .panel{margin-bottom:11px}
      .exam-page-tools{justify-content:flex-start;overflow-x:auto;scrollbar-width:none}
      .exam-page-tools::-webkit-scrollbar{display:none}
      .exam-page-tools button{flex:0 0 auto;min-height:40px}
      .home-quick-grid button{min-height:94px}
      .home-stat{min-height:108px}
      .home-panel{padding:15px}
      .item{align-items:flex-start}
      .site-footer>div{display:flex;flex-wrap:wrap;gap:8px}
    }
    @media(max-width:390px){
      .main{padding-left:11px;padding-right:11px}
      .heading h1{font-size:22px}
      .panel{padding:13px}
      .exam-page-tools button{padding:8px 10px}
    }
    @media(hover:none){
      .home-stat:hover,.home-quick-grid button:hover{transform:none;box-shadow:var(--exam-shadow)}
    }
    @media(prefers-reduced-motion:reduce){
      *,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}
    }
  `;

  /* Cross-device design system v2: consistent surfaces and predictable responsive breakpoints */
  style.textContent += `
    :root{
      --exam-bg:#f7f7f8;--exam-surface:#fff;--exam-text:#111;
      --exam-muted:#686868;--exam-border:#e4e4e6;--exam-radius:16px;
      --exam-control-height:44px;--exam-content-max:1440px;
    }
    body{background:var(--exam-bg);color:var(--exam-text)}
    .app{min-height:100svh}
    .layout{width:100%;max-width:1680px;margin-inline:auto;grid-template-columns:252px minmax(0,1fr)}
    .main{width:100%;min-width:0;max-width:var(--exam-content-max);margin-inline:auto}
    .page{width:100%;min-width:0}
    .panel,.card,.home-panel,.home-stat,.portfolio-card{
      border:1px solid var(--exam-border);border-radius:var(--exam-radius);
      background:var(--exam-surface);box-shadow:0 3px 16px rgba(0,0,0,.035);
    }
    .btn,button.text-action,.exam-page-tools button,.command-trigger,#examFolioIdButton{
      min-height:var(--exam-control-height);border-radius:10px;
      font-family:inherit;font-weight:700;touch-action:manipulation;
    }
    input,select,textarea{max-width:100%;font-family:inherit}
    input,select{scroll-margin-top:100px}
    .grid,.two,.fieldrow{min-width:0}
    .grid>* ,.two>* ,.fieldrow>*{min-width:0}
    .tablewrap{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
    img,svg,canvas,video{max-width:100%}
    @media(min-width:821px) and (max-width:1100px){
      .layout{grid-template-columns:216px minmax(0,1fr)}
      .sidebar{padding-inline:10px}
      .main{padding-left:clamp(18px,2.5vw,28px);padding-right:clamp(18px,2.5vw,28px)}
      .panel{padding:18px}
      .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }
    @media(min-width:821px) and (max-width:900px){
      .layout{display:block}
      .sidebar{display:none}
      .main{max-width:none;padding:22px 18px calc(88px + env(safe-area-inset-bottom))}
      .bottomnav{position:fixed;left:10px;right:10px;bottom:calc(7px + env(safe-area-inset-bottom));z-index:10000;
        display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;padding:5px;
        border:1px solid #e2e2e4;border-radius:15px;background:rgba(255,255,255,.97);
        box-shadow:0 4px 18px rgba(0,0,0,.09);backdrop-filter:blur(16px)}
      .bottomnav button{display:flex;min-width:0;min-height:46px;align-items:center;justify-content:center;flex-direction:column;gap:2px;
        border:0;border-radius:10px;background:transparent;color:#555;font-size:9px}
      .bottomnav button.active{background:#171717;color:#fff}
    }
    @media(max-width:820px){
      .layout{width:100%;max-width:none}
      .main{width:100%;padding-left:clamp(12px,3.5vw,20px);padding-right:clamp(12px,3.5vw,20px)}
      .heading{min-width:0}
      .heading h1{overflow-wrap:anywhere}
      .panel,.card,.home-panel{border-radius:14px}
      .field input,.field select,.field textarea{min-height:48px;font-size:16px}
      .btn,.btn.light{min-height:44px}
      .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .two{grid-template-columns:minmax(0,1fr)}
      .site-footer{padding-bottom:8px}
    }
    @media(max-width:560px){
      .main{padding-left:12px;padding-right:12px}
      .grid{grid-template-columns:minmax(0,1fr)}
      .heading{align-items:flex-start}
      .heading h1{font-size:clamp(21px,6vw,25px)}
      .panel{padding:14px}
      .card{padding:13px}
      .btn,.btn.light{max-width:100%;white-space:normal}
      .tablewrap{border-radius:9px}
    }
    @media(prefers-reduced-motion:reduce){
      *,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}
    }
  `;

  /* Search controls: guarantee a real, selectable touch target above decorative layers. */
  style.textContent += `
    .school-search-workspace,.school-search-main,.school-search-field,.school-search-input-row{
      position:relative;pointer-events:auto;isolation:isolate;
    }
    .school-search-icon{pointer-events:none!important;user-select:none}
    #schoolSearch{
      position:relative!important;z-index:5!important;display:block!important;
      width:100%!important;min-width:0!important;min-height:50px!important;
      pointer-events:auto!important;touch-action:pan-y!important;
      user-select:text!important;-webkit-user-select:text!important;
      opacity:1!important;visibility:visible!important;
    }
    #schoolSearchSubmit{position:relative!important;z-index:36!important;pointer-events:auto!important;touch-action:manipulation!important}
    .school-search-field label{position:relative;z-index:34;pointer-events:auto}
    /* Keep every database control and result action above adjacent decorative layers. */
    #page-schools .school-search-workspace{position:relative!important;z-index:30!important;isolation:isolate}
    #page-schools .school-search-main{position:relative!important;z-index:31!important}
    #page-schools .school-filter-grid-enhanced{position:relative!important;z-index:32!important;pointer-events:auto!important}
    #page-schools .school-filter-grid-enhanced .field{position:relative!important;z-index:33!important;pointer-events:auto!important}
    #page-schools .school-filter-grid-enhanced select{position:relative!important;z-index:35!important;display:block!important;width:100%!important;min-height:48px!important;pointer-events:auto!important;touch-action:manipulation!important;opacity:1!important;visibility:visible!important}
    #page-schools #schoolRows{position:relative!important;z-index:1!important;pointer-events:auto!important}
    #page-schools .unified-result-card{position:relative;isolation:isolate}
    #page-schools .unified-result-actions{position:relative;z-index:2;pointer-events:auto}
    #page-schools .unified-result-actions button{position:relative;z-index:3;pointer-events:auto!important;touch-action:manipulation!important}
  `;

  /* Keep runtime-injected responsive UX styles on the same warm palette. */
  style.textContent += `
    :root{--ink:#292823;--muted:#716e65;--line:#e5e0d7;--paper:#f5f3ee;--white:#fffefa;--accent:#7a8065;--soft:#eeece4;--radius:14px}
    body{background:#f5f3ee;color:#292823}
    .topbar{background:rgba(255,254,250,.96);border-bottom-color:#e7e2d9}
    .sidebar{background:#f8f6f1;border-right-color:#e7e2d9}
    .nav button{color:#666359}
    .nav button.active,.nav button:hover{background:#eae9df;color:#35382c}
    .btn{background:#34372f;color:#fffefa;border-color:#34372f}
    .btn:hover{background:#4a4e40}
    .btn.light{background:#fffefa;color:#34372f;border-color:#dcd7cc}
    .field input,.field select,.field textarea{background:#fffefa;border-color:#d9d4c9;color:#292823}
    .notice{background:#f2f0e9;border-color:#e4dfd3;color:#59564d}
    .tag{background:#eeede6;color:#555747}
    .bottomnav{background:rgba(255,254,250,.97);border-top-color:#e6e1d8}
    .bottomnav button.active{background:#eeeee6;color:#4d543c}
    .command-trigger{background:#fffefa;border-color:#e5e0d7;color:#34372f}
    .exam-page-tools{color:#716e65}
  `;


  style.textContent += `
    .command-modal{
      background:#fffefa!important;border:1px solid #e5e0d7!important;
      border-radius:15px!important;box-shadow:0 24px 70px rgba(41,40,35,.16)!important;
      color:#292823!important;
    }
    .command-search{border-bottom:1px solid #e8e3da!important}
    .command-search input{color:#292823!important;background:transparent!important}
    .command-label{color:#898579!important;letter-spacing:1.35px!important}
    .command-results button{color:#454239!important;border-radius:8px!important}
    .command-results button:hover,.command-results button.active{background:#eeece4!important;color:#34372f!important}
    .command-foot{background:#f7f5ef!important;border-top:1px solid #e8e3da!important;color:#716e65!important}
    .command-backdrop{background:rgba(41,40,35,.28)!important;backdrop-filter:blur(4px)}
    .mobile-more-panel{
      background:#fffefa!important;color:#292823!important;
      border:1px solid #e5e0d7!important;box-shadow:0 -12px 40px rgba(41,40,35,.12)!important;
    }
    .mobile-more-head{border-bottom:1px solid #e8e3da!important}
    .mobile-more-head strong{color:#292823!important}
    .mobile-more-head small,.mobile-more-legal{color:#716e65!important}
    .mobile-more-grid button{
      background:#f8f6f0!important;border:1px solid #e7e2d9!important;
      color:#454239!important;border-radius:10px!important;
    }
    .mobile-more-grid button b{color:#7a8065!important}
    .mobile-more-grid button:active{background:#eeece4!important}
    .mobile-more-legal{border-top:1px solid #e8e3da!important}
    .mobile-more-legal a,.mobile-more-legal button{color:#666d52!important}
    .exam-page-tools button{
      color:#666359!important;background:#fffefa!important;
      border:1px solid #e5e0d7!important;border-radius:7px!important;
    }
    .exam-page-tools button:hover{background:#eeece4!important;color:#34372f!important}
    .exam-toast{
      background:#34372f!important;color:#fffefa!important;
      border:1px solid #4a4e40!important;border-radius:9px!important;
      box-shadow:0 8px 24px rgba(41,40,35,.16)!important;
    }
    .app-dialog{
      background:#fffefa!important;color:#292823!important;
      border:1px solid #e5e0d7!important;border-radius:15px!important;
    }
    .app-dialog .dialog-head{border-bottom:1px solid #e8e3da!important}
    .app-dialog input,.app-dialog select,.app-dialog textarea{
      background:#fffefa!important;color:#292823!important;border-color:#d9d4c9!important;
    }
    @media(max-width:820px){
      .mobile-more-panel{border-radius:17px 17px 0 0!important}
      .mobile-more-grid button{min-height:76px!important}
    }
  `;

  document.head.appendChild(style);

  pages.forEach((page)=>{
    if(page.querySelector('.exam-page-tools'))return;
    const tools=document.createElement('div');
    tools.className='exam-page-tools';tools.setAttribute('role','toolbar');tools.setAttribute('aria-label','ページ操作');
    tools.innerHTML='<button type="button" data-exam-action="search" aria-label="機能を検索">⌕ <span class="exam-tool-label">機能を検索</span></button><button type="button" data-exam-action="print" aria-label="このページを印刷">▤ <span class="exam-tool-label">印刷</span></button><button type="button" data-exam-action="top" aria-label="ページの先頭へ">↑ <span class="exam-tool-label">ページ先頭</span></button>';
    const heading=page.querySelector('.heading');
    if(heading)heading.insertAdjacentElement('afterend',tools);else page.insertAdjacentElement('afterbegin',tools);
  });

  // All standalone controls are explicitly non-submit buttons.
  document.querySelectorAll('button:not([type])').forEach((button)=>{
    if(!button.closest('form'))button.type='button';
  });

  document.addEventListener('click',(event)=>{
    const button=event.target.closest('[data-exam-action]');
    if(!button)return;
    const action=button.dataset.examAction;
    if(action==='search'){if(typeof window.openCommand==='function')window.openCommand()}
    else if(action==='print')window.print();
    else if(action==='top')window.scrollTo({top:0,behavior:'smooth'});
  });

  document.addEventListener('keydown',(event)=>{
    const target=event.target;
    const typing=target&&(target.matches('input,textarea,select,[contenteditable="true"]'));
    if(typing||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.key==='/'&&typeof window.openCommand==='function'){event.preventDefault();window.openCommand()}
  });

  document.querySelectorAll('button').forEach((button)=>{
    if(button.hasAttribute('aria-label')||button.textContent.trim())return;
    const title=button.getAttribute('title');if(title)button.setAttribute('aria-label',title);
  });
})();
  /* Database input recovery: keep the active directory above adjacent page layers
     and make native controls receive touch, pointer, and keyboard input. */
  const recoveryStyle=document.createElement('style');
   recoveryStyle.textContent = `
    #page-schools.active{
      position:relative!important;
      z-index:40!important;
      isolation:isolate!important;
      overflow:visible!important;
    }
    #page-schools.active .school-search-workspace,
    #page-schools.active .school-search-main,
    #page-schools.active .school-search-field,
    #page-schools.active .school-search-input-row,
    #page-schools.active .school-filter-grid-enhanced,
    #page-schools.active .school-filter-grid-enhanced .field{
      pointer-events:auto!important;
      transform:none;
    }
    #page-schools.active #schoolSearch,
    #page-schools.active #schoolSearchSubmit,
    #page-schools.active .school-filter-grid-enhanced select{
      position:relative!important;
      z-index:60!important;
      pointer-events:auto!important;
      opacity:1!important;
      visibility:visible!important;
      -webkit-user-select:text!important;
      user-select:text!important;
    }
    #page-schools.active .school-search-icon,
    #page-schools.active .school-search-step{
      pointer-events:none!important;
    }
  `;
   document.head.appendChild(recoveryStyle);

/* Modern interaction surfaces */
:root{--ink:#171d29;--muted:#737e90;--line:#e5e9f0;--paper:#f5f7fa;--white:#fff;--accent:#3459e6;--soft:#edf1ff;--radius:12px}
.topbar{background:rgba(255,255,255,.94)!important;border-bottom:1px solid #e5e9f0!important}.sidebar{background:#fff!important;border-right:1px solid #e7ebf2!important}
.nav button.active{background:#edf1ff!important;color:#3459e6!important}.btn{background:#3459e6!important;border-color:#3459e6!important;color:#fff!important;border-radius:8px!important}
.command-modal,.mobile-more-panel,.app-dialog{background:#fff!important;color:#171d29!important;border:1px solid #e5e9f0!important;border-radius:14px!important}
