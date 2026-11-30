/* folio.exam — Kanagawa 2027 public high-school selection criteria
 * Extracted from the Kanagawa Prefectural Board of Education's 2027 full-time common-selection PDF.
 * Scope: ordinary-course rows only; special courses/departments require their own rows.
 * Official source: https://www.pref.kanagawa.jp/documents/63368/01_kyoutsu_zennichi.pdf
 * Published 2026-06-05; checked 2026-11-30.
 */
(function(){
 'use strict';
 const SOURCE='https://www.pref.kanagawa.jp/documents/63368/01_kyoutsu_zennichi.pdf';
 const ROWS=[["鶴見","普通科","英国数理社","なし","5:5","8:2",""],["新城","普通科","英国数理社","なし","5:5","8:2",""],["住吉","普通科","英国数理社","なし","4:6","8:2",""],["川崎北","普通科","英国数理社","なし","5:5","8:2",""],["多摩","普通科","英国数理社","自己表現","4:6:2","8:2:2",""],["生田","普通科","英国数理社","なし","5:5","8:2",""],["百合丘","普通科","英国数理社","なし","5:5","8:2",""],["生田東","普通科","英国数理社","なし","4:6","8:2",""],["菅","普通科","英国数理社","なし","5:5","8:2",""],["麻生","普通科","英国数理社","なし","5:5","8:2",""],["川崎市立橘","普通科","英国数理社","面接","4:6:2","8:2:3",""],["川崎市立高津","普通科","英国数理社","なし","5:5","6:4",""],["川崎市立幸","普通科","英国数理社","なし","5:5","5:5",""],["横須賀","普通科","英国数理社","自己表現","3:7:1","8:2:1","調査書の国・数・英を各2倍"],["横須賀大津","普通科","英国数理社","なし","4:6","6:4","学力検査の英語を1.2倍"],["追浜","普通科","英国数理社","なし","4:6","8:2",""],["津久井浜","普通科","英国数理社","なし","5:5","8:2",""],["逗子葉山","普通科","英国数理社","なし","5:5","8:2",""],["平塚江南","普通科","英国数理社","自己表現","3:7:1","8:2:1",""],["高浜","普通科","英国数理社","なし","5:5","7:3",""],["大磯","普通科","英国数理社","なし","4:6","8:2",""],["二宮","普通科","英国数理社","なし","6:4","6:4",""],["秦野","普通科","英国数理社","なし","4:6","8:2",""],["秦野曽屋","普通科","英国数理社","なし","6:4","8:2",""],["伊勢原","普通科","英国数理社","なし","5:5","8:2",""],["伊志田","普通科","英国数理社","なし","5:5","8:2",""],["小田原東","普通科","英国数理社","なし","5:5","7:3",""],["西湘","普通科","英国数理社","なし","5:5","8:2",""],["足柄","普通科","英国数理社","なし","5:5","8:2",""],["山北","普通科","英国数理社","なし","5:5","7:3","調査書の音・美・保体・技家のうち点数上位2教科を各2倍"],["厚木","普通科","英国数理社","自己表現","4:6:2","7:3:2",""],["厚木王子","普通科","英国数理社","なし","5:5","8:2",""],["厚木北","普通科","英国数理社","なし","6:4","8:2",""],["厚木西","普通科","英国数理社","なし","5:5","7:3",""],["海老名","普通科","英国数理社","なし","3:7","8:2",""],["有馬","普通科","英国数理社","なし","5:5","8:2","調査書の英語を1.2倍、学力検査の英語を2倍"],["愛川","普通科","英国数理社","面接","6:4:2","5:5:2",""],["大和","普通科","英国数理社","自己表現","4:6:1","8:2:2",""],["大和南","普通科","英国数理社","なし","5:5","8:2",""],["大和西","普通科","英国数理社","なし","4:6","8:2","調査書の英語を2倍"],["座間","普通科","英国数理社","なし","4:6","8:2",""],["綾瀬","普通科","英国数理社","なし","6:4","7:3",""],["綾瀬西","普通科","英国数理社","なし","6:4","7:3",""],["麻溝台","普通科","英国数理社","なし","5:5","8:2",""],["上鶴間","普通科","英国数理社","なし","5:5","8:2",""],["上溝","普通科","英国数理社","なし","5:5","8:2","学力検査の英語および国・数のうち得点上位1教科を2倍"],["相模原","普通科","英国数理社","自己表現","4:6:1","8:2:2",""],["上溝南","普通科","英国数理社","なし","5:5","8:2",""],["橋本","普通科","英国数理社","なし","5:5","8:2",""],["相模田名","普通科","英国数理社","なし","7:3","8:2",""],["津久井","普通科","英国数","自己表現","6:4:3","6:4:3",""]];
 const norm=s=>String(s||'').replace(/神奈川県立|神奈川県|川崎市立|横浜市立|横須賀市立|高等学校|高校|\s/g,'').replace(/[・　]/g,'').toLowerCase();
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function find(name){
  const n=norm(name);
  return ROWS.find(r=>n.endsWith(norm(r[0])) || n===norm(r[0]));
 }
 function add(root){
  if(!root||root.querySelector('[data-kanagawa-criteria]'))return;
  const h=root.querySelector('.school-detail-hero h1,.school-profile-page h1,h1');
  if(!h)return;
  const row=find(h.textContent);
  if(!row)return;
  const box=document.createElement('section');box.className='school-detail-card';box.dataset.kanagawaCriteria='true';
  box.innerHTML='<div class="eyebrow">2027 / OFFICIAL ADMISSIONS</div><h2>令和9年度 入試選考基準（普通科）</h2>'+
   '<p class="school-detail-value">神奈川県教育委員会が公表した全日制・共通選抜の公式資料から登録しています。対象は普通科の行です。</p>'+
   '<div class="school-fact-tiles">'+
   '<article class="school-fact-tile"><span class="school-fact-label">学力検査</span><strong>'+esc(row[2])+'</strong></article>'+
   '<article class="school-fact-tile"><span class="school-fact-label">特色検査</span><strong>'+esc(row[3])+'</strong></article>'+
   '<article class="school-fact-tile"><span class="school-fact-label">第1次選考 比率</span><strong>'+esc(row[4])+'</strong><small>評定：学力検査：特色検査</small></article>'+
   '<article class="school-fact-tile"><span class="school-fact-label">第2次選考 比率</span><strong>'+esc(row[5])+'</strong><small>学力検査：主体的態度：特色検査</small></article></div>'+
   (row[6]?'<p class="notice"><strong>重点化：</strong>'+esc(row[6])+'</p>':'')+
   '<p class="school-research-note">注意：比率の並びは第1次・第2次で異なります。特色検査がない場合は2項目の比率です。学科・コースにより別基準の場合があります。最新の公式原本で必ず確認してください。</p>'+
   '<a class="btn light" href="'+SOURCE+'" target="_blank" rel="noopener noreferrer">神奈川県公式PDFで原本を確認 ↗</a>';
  const hero=root.querySelector('.school-detail-hero');
  if(hero&&hero.parentNode)hero.insertAdjacentElement('afterend',box);else root.appendChild(box);
 }
 function scan(){const root=document.getElementById('schoolDetailContent');if(root)add(root)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
 const root=document.getElementById('schoolDetailContent');if(root)new MutationObserver(scan).observe(root,{childList:true,subtree:true});
})();
