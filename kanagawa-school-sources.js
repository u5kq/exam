/* folio.exam — Kanagawa admissions source panel
 * Official general references only. School-specific values are never inferred here.
 * Last checked: 2026-11-30
 */
(function(){
 'use strict';
 const PREF='https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/';
 const CURRENT=PREF+'kanagawa.html';
 const SCHEDULE=PREF+'r9/r9nyusen-nittei.html';
 const SOURCES={
  public:[
   {title:'令和9年度 選考基準・特色検査の概要',url:PREF+'senko_kijun.html',desc:'県立高校ごとの学力検査教科、特色検査、調査書・学力検査の比率、重点化を確認'},
   {title:'令和9年度 募集・選抜実施要領',url:PREF+'jishiyoryo.html',desc:'募集区分、志願手続、提出書類、選抜の具体的な手順'},
   {title:'令和9年度 募集案内',url:PREF+'bosyuannai.html',desc:'受検生・保護者向け制度説明、日程、県内私立高校入試の概要'},
   {title:'令和9年度 入試日程（県公式）',url:SCHEDULE,desc:'志願申請・志願変更・学力検査・特色検査・合格発表の日程'} ,
   {title:'令和9年度 選抜情報の最新更新一覧',url:CURRENT,desc:'募集定員・志願のてびき・出願マニュアルなど、年度途中の追加情報を確認'}
  ],
  private:[
   {title:'神奈川県 令和9年度公立高校募集案内（私立高校入試概要を含む）',url:PREF+'bosyuannai.html',desc:'県内私立高校入試の概要を確認。個別校の推薦・併願基準は各校の募集要項を優先'},
   {title:'神奈川県私立中学高等学校協会',url:'https://phsk.or.jp/school/division/high/',desc:'県内私立高校の学校紹介・高校募集の有無・公式サイトへのリンク'},
   {title:'令和9年度 神奈川県公立高校募集案内（私立入試概要を含む）',url:PREF+'bosyuannai.html',desc:'県内私立高校入試の共通概要。個別校の推薦・併願基準は各校の最新募集要項で確認'},
   {title:'神奈川県公立高校入試の最新情報',url:CURRENT,desc:'令和9年度の募集定員・日程・制度変更など県公式の更新情報'}
  ]
 };
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
 function isKanagawaDetail(root){
  const heading=root.querySelector('.school-profile-page h1, .school-detail-hero h1, h1');
  const meta=root.querySelector('.school-detail-meta');
  const text=((heading&&heading.textContent)||'')+' '+((meta&&meta.textContent)||'');
  return /神奈川県|川崎市|横浜市|横須賀市/.test(text);
 }
 function addPanel(root){
  if(!root||root.querySelector('[data-kanagawa-source-panel]')||!isKanagawaDetail(root))return;
  const heading=root.querySelector('.school-profile-page h1, .school-detail-hero h1, h1');
  const schoolName=(heading&&heading.textContent||'').trim();
  const isPublic=/神奈川県立|川崎市立|横浜市立|横須賀市立/.test(schoolName);
  const list=isPublic?SOURCES.public:SOURCES.private;
  const section=el('section','panel');section.dataset.kanagawaSourcePanel='true';
  section.appendChild(el('div','eyebrow','KANAGAWA / OFFICIAL REFERENCES'));
  section.appendChild(el('h2','section-title','神奈川県の入試・公式資料'));
  section.appendChild(el('p','small',isPublic
   ?'令和9年度（2027年度）入試の県公式資料です。学校別の選考比率・特色検査は「選考基準」で学校名を照合してください。'
   :'私立高校の入試基準・推薦条件・併願条件は学校・コース・年度ごとに異なります。下記は県の概要資料です。個別条件は当該校の最新募集要項で確認が必要です。'));
  if(isPublic){
   const dates=el('div','notice','令和9年度共通選抜：志願情報申請 2027年1月25日〜29日／志願変更情報申請 2月4日〜8日／学力検査 2月16日／特色検査・面接 2月16日〜18日（学校指定日）／追検査 2月22日／合格発表 2月26日。最新変更は県公式日程ページを確認してください。');
   section.appendChild(dates);
  }
  const ul=el('div','list');
  list.forEach(item=>{
   const row=el('div','item');const left=el('div');left.appendChild(el('strong','',item.title));left.appendChild(el('div','small',item.desc));row.appendChild(left);
   const a=el('a','btn light','公式資料 ↗');a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';a.style.textDecoration='none';a.style.whiteSpace='nowrap';row.appendChild(a);ul.appendChild(row);
  });
  section.appendChild(ul);
  section.appendChild(el('p','small','データ確認日：2026-11-30。県の制度資料と学校個別の募集要項は区別して扱います。偏差値は県公式の合格基準ではないため、模試会社・調査年度・コースの出典を別欄で管理します。私立高校の推薦・併願優遇基準は学校・コース・年度ごとに異なり、県の概要資料から個別校の数値を推定しません。'));
  root.appendChild(section);
 }
 function scan(){const root=document.getElementById('schoolDetailContent');if(root)addPanel(root)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);
 else scan();
 const root=document.getElementById('schoolDetailContent');
 if(root)new MutationObserver(scan).observe(root,{childList:true,subtree:true});
 document.addEventListener('click',function(e){const b=e.target&&e.target.closest&&e.target.closest('[onclick*="openSchoolDetail"],button[data-school-code]');if(b)setTimeout(scan,80)});
})();
