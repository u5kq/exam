/* folio.exam — saved school shortlist
 * Favorites are stored locally in this browser. No account sync or server upload.
 */
(() => {
  'use strict';
  const STORAGE_KEY='folioExam_favoriteSchools_v1';
  const read=()=>{try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(v)?v:[]}catch(_){return[]}};
  let favorites=read();
  let onlyFavorites=false;
  const keyFor=(code,name)=>String(code||name||'').trim();
  const escapeHtml=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const save=()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(favorites))}catch(_){if(typeof showExamToast==='function')showExamToast('保存できませんでした。ブラウザの保存容量をご確認ください。')}};
  const style=document.createElement('style');
  style.textContent=`
    .exam-shortlist-tools{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:12px 0 10px;padding:11px 13px;border:1px solid #e5e5e7;border-radius:12px;background:#fff}
    .exam-shortlist-tools strong{font-size:12px}
    .exam-shortlist-tools small{display:block;margin-top:3px;color:#777;font-size:10px}
    .exam-shortlist-toggle{border:1px solid #d8d8db;border-radius:9px;background:#fff;color:#171717;padding:8px 11px;font-size:11px;font-weight:750}
    .exam-shortlist-toggle[aria-pressed="true"]{background:#171717;color:#fff;border-color:#171717}
    .exam-favorite-button{border:1px solid #dedee1!important;background:#fff!important;color:#222!important;border-radius:9px!important;padding:7px 10px!important;min-height:34px!important;font-size:10px!important;font-weight:750!important}
    .exam-favorite-button[aria-pressed="true"]{background:#f0f0f1!important;border-color:#c8c8cc!important}
    .exam-favorite-button .exam-star{font-size:13px;margin-right:4px}
    @media(max-width:620px){.exam-shortlist-tools{align-items:flex-start}.exam-shortlist-toggle{min-height:38px}}
  `;
  document.head.appendChild(style);
  function ensureTools(){
    const rows=document.getElementById('schoolRows');
    if(!rows||document.getElementById('examShortlistTools'))return;
    const tools=document.createElement('div');
    tools.className='exam-shortlist-tools';
    tools.id='examShortlistTools';
    tools.innerHTML='<div><strong>保存した志望校候補</strong><small id="examFavoriteCount">0校を保存中</small></div><button type="button" class="exam-shortlist-toggle" id="examFavoriteFilter" aria-pressed="false">☆ 保存した高校だけ表示</button>';
    rows.parentNode.insertBefore(tools,rows);
    tools.querySelector('button').addEventListener('click',()=>{
      onlyFavorites=!onlyFavorites;
      tools.querySelector('button').setAttribute('aria-pressed',String(onlyFavorites));
      tools.querySelector('button').textContent=onlyFavorites?'一覧表示に戻す':'☆ 保存した高校だけ表示';
      applyToCards();
    });
  }
  function applyToCards(){
    const rows=document.getElementById('schoolRows');
    if(!rows)return;
    rows.querySelectorAll('.unified-result-card').forEach(card=>{
      const detail=card.querySelector('button[data-school-code],button[data-school-name]');
      if(!detail)return;
      const key=keyFor(detail.dataset.schoolCode,detail.dataset.schoolName);
      let button=card.querySelector('.exam-favorite-button');
      if(!button){
        const actions=card.querySelector('.unified-result-actions');
        if(!actions)return;
        button=document.createElement('button');
        button.type='button';
        button.className='exam-favorite-button';
        const star=document.createElement('span');star.className='exam-star';star.setAttribute('aria-hidden','true');
        const label=document.createElement('span');label.className='exam-favorite-label';
        button.append(star,label);
        button.addEventListener('click',()=>{
          const current=button.dataset.favoriteKey;
          if(favorites.includes(current))favorites=favorites.filter(x=>x!==current);
          else favorites.push(current);
          save();
          syncButtons();
          if(onlyFavorites)applyToCards();
          if(typeof showExamToast==='function')showExamToast(favorites.includes(current)?'志望校候補に保存しました':'保存した候補から解除しました');
        });
        actions.insertBefore(button,detail);
      }
      button.dataset.favoriteKey=key;
      button.dataset.favoriteName=detail.dataset.schoolName||'';
    });
    syncButtons();
    if(onlyFavorites){
      rows.querySelectorAll('.unified-result-card').forEach(card=>{
        const b=card.querySelector('.exam-favorite-button');
        card.hidden=!!b&&!favorites.includes(b.dataset.favoriteKey);
      });
      const visible=[...rows.querySelectorAll('.unified-result-card')].some(x=>!x.hidden);
      let empty=rows.querySelector('.exam-favorite-empty');
      if(!visible&&!empty){empty=document.createElement('div');empty.className='empty exam-favorite-empty';empty.textContent=favorites.length?'保存した高校がこの検索条件にありません。検索条件を変えてください。':'保存した高校はまだありません。高校一覧の☆ボタンから追加できます。';rows.appendChild(empty)}
      if(visible&&empty)empty.remove();
    }else{
      rows.querySelectorAll('.unified-result-card').forEach(card=>card.hidden=false);
      rows.querySelector('.exam-favorite-empty')?.remove();
    }
  }
  function syncButtons(){
    document.querySelectorAll('.exam-favorite-button').forEach(button=>{
      const active=favorites.includes(button.dataset.favoriteKey);
      button.setAttribute('aria-pressed',String(active));
      const star=button.querySelector('.exam-star'),label=button.querySelector('.exam-favorite-label');
      if(star)star.textContent=active?'★':'☆';
      if(label)label.textContent=active?'保存済み':'候補に保存';
    });
    const count=document.getElementById('examFavoriteCount');
    if(count)count.textContent=favorites.length+'校を保存中';
  }
  function init(){
    ensureTools();
    const rows=document.getElementById('schoolRows');
    if(!rows)return;
    applyToCards();
    new MutationObserver(()=>{ensureTools();applyToCards()}).observe(rows,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  window.FolioExamShortlist={
    getAll:()=>favorites.slice(),
    replaceAll:values=>{favorites=Array.isArray(values)?[...new Set(values.map(value=>String(value||'').trim()).filter(Boolean))]:[];save();syncButtons();applyToCards()},
    clear:()=>{favorites=[];save();syncButtons();applyToCards()},
    showSaved:()=>{onlyFavorites=true;const b=document.getElementById('examFavoriteFilter');if(b){b.setAttribute('aria-pressed','true');b.textContent='一覧表示に戻す'}applyToCards()}
  };
})();