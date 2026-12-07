/* folio.exam elementary school directory — region-sharded public search */
(() => {
'use strict';
const API='./data/elementary-kanagawa.json';
const PREFS=[['北海道','hokkaido'],['青森県','aomori'],['岩手県','iwate'],['宮城県','miyagi'],['秋田県','akita'],['山形県','yamagata'],['福島県','fukushima'],['茨城県','ibaraki'],['栃木県','tochigi'],['群馬県','gunma'],['埼玉県','saitama'],['千葉県','chiba'],['東京都','tokyo'],['神奈川県','kanagawa'],['新潟県','niigata'],['富山県','toyama'],['石川県','ishikawa'],['福井県','fukui'],['山梨県','yamanashi'],['長野県','nagano'],['岐阜県','gifu'],['静岡県','shizuoka'],['愛知県','aichi'],['三重県','mie'],['滋賀県','shiga'],['京都府','kyoto'],['大阪府','osaka'],['兵庫県','hyogo'],['奈良県','nara'],['和歌山県','wakayama'],['鳥取県','tottori'],['島根県','shimane'],['岡山県','okayama'],['広島県','hiroshima'],['山口県','yamaguchi'],['徳島県','tokushima'],['香川県','kagawa'],['愛媛県','ehime'],['高知県','kochi'],['福岡県','fukuoka'],['佐賀県','saga'],['長崎県','nagasaki'],['熊本県','kumamoto'],['大分県','oita'],['宮崎県','miyazaki'],['鹿児島県','kagoshima'],['沖縄県','okinawa']];
const FAV_KEY='folio.exam.elementary.favorites.v1';
let root=null,meta=null,schools=[],currentPref='',query='',ownership='all',gender='all',admissionsYear='2027',city='all',sortMode='name',favoritesOnly=false,page=0,activeSchool=null;
const pageSize=24;
const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
const favs=()=>{try{return new Set(JSON.parse(localStorage.getItem(FAV_KEY)||'[]'));}catch(e){return new Set();}};
const norm=v=>String(v||'').normalize('NFKC').toLocaleLowerCase('ja');
const prefName=slug=>(PREFS.find(x=>x[1]===slug)||[slug])[0];
function makeCrest(s){const wrap=node('div','elementary-school-crest');const url=s.crest_url&&s.crest_source_url?s.crest_url:'';if(url){const img=node('img','',s.name+' 校章');img.src=url;img.alt=s.name+' 校章';img.loading='lazy';img.decoding='async';img.onerror=()=>{img.remove();wrap.append(node('span','elementary-crest-fallback',(s.name||'小').slice(0,1)));};wrap.append(img);}else{wrap.append(node('span','elementary-crest-fallback',(s.name||'小').slice(0,1)));}return wrap;}
function makeSchoolPhoto(s,detail=false){const frame=node('div',detail?'elementary-school-photo elementary-school-photo-detail':'elementary-school-photo');const url=s.image_url&&s.image_source_url?s.image_url:'';if(url){const img=node('img','',s.name+' 校舎・学校風景');img.src=url;img.alt=s.name+'の校舎・学校風景';img.loading='lazy';img.decoding='async';img.onerror=()=>{img.remove();frame.append(node('span','elementary-photo-placeholder','学校写真は準備中'));};frame.append(img);if(s.image_source_url){const source=node('span','elementary-photo-credit','学校公式サイト掲載画像');frame.append(source);}}else{frame.append(node('span','elementary-photo-placeholder','学校写真は準備中'));}return frame;}
const ownerName=s=>s.ownership||'設置者区分未確認';
function ensureEntryButton(){
 const mv=document.getElementById('examModeView'),rv=document.getElementById('examRenewalView');
 if(!mv||!rv||mv.dataset.mode!=='elementary'||rv.hidden)return;
 const card=rv.querySelector('.entry-renewal');
 if(!card||card.querySelector('[data-open-elementary-directory]'))return;
 const note=node('p','elementary-cta-note','学校検索はログイン不要で利用できます。');
 const btn=node('button','entry-secondary entry-elementary-cta','小学校を探す');
 btn.type='button';btn.dataset.openElementaryDirectory='true';
 const foot=card.querySelector('.renewal-foot');
 if(foot)foot.insertAdjacentElement('afterend',note);else card.append(note);
 note.insertAdjacentElement('afterend',btn);
}
window.openElementaryDirectory=()=>{if(!root)openPortal();};
function openPortal(){
 const gate=document.getElementById('examAuthGate'),mv=document.getElementById('examModeView');
 if(!gate||!mv)return;
 mv.hidden=true;
 root=node('section','elementary-portal');root.id='elementaryDirectoryPortal';root.setAttribute('aria-label','小学校検索');
 root.innerHTML=[
 '<header class="elementary-topbar"><button type="button" class="elementary-back" data-elementary-back>← モード選択へ</button><span class="elementary-brand">folio<span>.</span>exam <i>ELEMENTARY</i></span></header>',
 '<main class="elementary-main"><section class="elementary-hero"><p class="elementary-kicker">ELEMENTARY SCHOOL ENTRANCE EXAM</p><h1>小学校受験ができる、<br>学校を探す。</h1><p>小学校受験の募集・選考対象校に絞った学校検索です。神奈川県を先行掲載し、全国へ順次拡張します。</p><div class="elementary-hero-meta"><span>神奈川県から公開</span><span>国立・私立</span><span>受験対象校のみ</span></div></section>',
 '<section class="elementary-search-panel"><div class="elementary-section-head"><div><span class="elementary-overline">SCHOOL SEARCH</span><h2>学校を検索</h2></div><span class="elementary-step">01 / FIND</span></div>',
 '<div class="elementary-controls"><label class="elementary-field"><span>都道府県</span><select id="elementaryPrefecture"><option value="">都道府県を選択</option></select></label><label class="elementary-field"><span>学校名・市区町村</span><input id="elementaryQuery" type="search" placeholder="例：横浜市、○○小学校" autocomplete="off"></label><label class="elementary-field"><span>設置者</span><select id="elementaryOwnership"><option value="all">すべて</option><option value="私立">私立</option><option value="国立">国立</option></select></label><label class="elementary-field"><span>共学区分</span><select id="elementaryGender"><option value="all">すべて</option><option value="共学">共学</option><option value="男子">男子校</option><option value="女子">女子校</option><option value="非公表">非公表</option></select></label><label class="elementary-field"><span>入試年度</span><select id="elementaryYear"><option value="2027">2027年度</option></select></label></div>',
 '<div class="elementary-extra-controls"><label class="elementary-field"><span>市区町村</span><select id="elementaryCity"><option value="all">すべての市区町村</option></select></label><label class="elementary-field"><span>並び順</span><select id="elementarySort"><option value="name">学校名順</option><option value="city">市区町村順</option><option value="verified">公式確認済みを先に</option></select></label><button type="button" class="elementary-reset" id="elementaryReset">条件をリセット</button></div>',
 '<div class="elementary-filter-row"><label class="elementary-fav-filter"><input id="elementaryFavoritesOnly" type="checkbox"><span>お気に入りのみ</span></label><span id="elementaryResultCount" class="elementary-result-count">都道府県を選択すると学校一覧を表示します。</span></div>',
 '<div id="elementaryStatus" class="elementary-status" role="status">都道府県を選択してください。選択した地域のデータだけを読み込みます。</div><div id="elementaryResults" class="elementary-results" aria-live="polite"></div><div class="elementary-pagination" id="elementaryPagination"></div></section>',
 '<section class="elementary-data-note"><div class="elementary-note-mark">DATA / SCOPE</div><h2>掲載対象と確認状況</h2><p>小学校受験の対象校として掲載されている学校を収録しています。一般の公立小学校は検索結果に含めません。</p><p>初期リストは受験情報サイトの2027年度掲載情報を基に整理しています。学校ごとの公式募集要項との照合が完了するまでは「公式確認済み」とは表示しません。出願前には必ず学校公式サイトの最新募集要項をご確認ください。</p><p class="elementary-attribution">神奈川県は32校を掲載しています。全国の私立・国立小学校一覧では321校が掲載されていますが、folio.examへの登録は地域ごとに確認しながら進めます。募集方式・募集有無は年度により変更される場合があります。</p><a href="https://sakupass.ojyuken-helper.com/schools/kanagawa/" target="_blank" rel="noopener noreferrer">神奈川県の小学校受験日程一覧 ↗</a><a href="https://ojuken-susume.com/area/kanagawa/" target="_blank" rel="noopener noreferrer">神奈川県の受験校・出願情報 ↗</a><a href="https://www.inter-edu.com/special/ps-list/" target="_blank" rel="noopener noreferrer">私立小学校一覧 ↗</a></section></main>',
 '<div class="elementary-detail-backdrop" id="elementaryDetailBackdrop" hidden><section class="elementary-detail-sheet" role="dialog" aria-modal="true" aria-labelledby="elementaryDetailTitle"><button type="button" class="elementary-detail-close" data-close-detail aria-label="閉じる">×</button><span class="elementary-overline">SCHOOL PROFILE / BASIC DATA</span><h2 id="elementaryDetailTitle"></h2><div id="elementaryDetailBody"></div></section></div>'
 ].join('');
 gate.append(root);
 const pref=root.querySelector('#elementaryPrefecture');
 PREFS.forEach(x=>{const op=node('option','',x[0]);op.value=x[1];pref.append(op);});
 pref.addEventListener('change',()=>loadPref(pref.value));
 root.querySelector('#elementaryQuery').addEventListener('input',e=>{query=e.target.value;page=0;render();});
 root.querySelector('#elementaryOwnership').addEventListener('change',e=>{ownership=e.target.value;page=0;render();});
 root.querySelector('#elementaryGender').addEventListener('change',e=>{gender=e.target.value;page=0;render();});
 root.querySelector('#elementaryYear').addEventListener('change',e=>{admissionsYear=e.target.value;page=0;render();});
 root.querySelector('#elementaryFavoritesOnly').addEventListener('change',e=>{favoritesOnly=e.target.checked;page=0;render();});
 root.querySelector('#elementaryCity').addEventListener('change',e=>{city=e.target.value;page=0;render();});
 root.querySelector('#elementarySort').addEventListener('change',e=>{sortMode=e.target.value;page=0;render();});
 root.querySelector('#elementaryReset').addEventListener('click',resetFilters);
 root.addEventListener('click',handleClick);
 pref.value='kanagawa';
 loadMeta();
 loadPref('kanagawa');
}
function resetFilters(){query='';ownership='all';gender='all';admissionsYear='2027';city='all';sortMode='name';favoritesOnly=false;page=0;root.querySelector('#elementaryQuery').value='';root.querySelector('#elementaryOwnership').value='all';root.querySelector('#elementaryGender').value='all';root.querySelector('#elementaryYear').value='2027';root.querySelector('#elementaryCity').value='all';root.querySelector('#elementarySort').value='name';root.querySelector('#elementaryFavoritesOnly').checked=false;render();}
function populateCities(){const sel=root.querySelector('#elementaryCity'),old=city;sel.replaceChildren();const all=node('option','','すべての市区町村');all.value='all';sel.append(all);[...new Set(schools.map(s=>s.city).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ja')).forEach(c=>{const o=node('option','',c);o.value=c;sel.append(o);});sel.value=[...sel.options].some(o=>o.value===old)?old:'all';city=sel.value;}
function status(message,state){const n=root&&root.querySelector('#elementaryStatus');if(n){n.textContent=message;n.dataset.state=state||'ready';}}
async function loadMeta(){
 meta={school_count:32,prefecture:'神奈川県',generated_at:'2026-12-07'};
 root.querySelector('.elementary-hero-meta').innerHTML='<span>神奈川県 '+(meta?.school_count||32)+'校</span><span>全国の受験対象校へ拡張中</span><span>2027年度</span>';
 status('神奈川県の小学校受験対象校を掲載しています。','ready');
}
async function loadPref(slug){
 currentPref=slug;schools=[];page=0;
 root.querySelector('#elementaryResults').replaceChildren();root.querySelector('#elementaryPagination').replaceChildren();
 root.querySelector('#elementaryResultCount').textContent=slug?'読み込み中':'検索対象の地域を選択してください';
 if(!slug){status('神奈川県を選択してください。現在は神奈川県の受験対象校を掲載しています。','ready');return;}
 if(slug!=='kanagawa'){status('この都道府県の学校データは準備中です。全国の私立・国立小学校一覧（外部資料）も参考にできます。','ready');root.querySelector('#elementaryResultCount').textContent='掲載準備中';const a=node('a','elementary-national-source','全国の私立・国立小学校一覧を見る ↗');a.href='https://ojyuken.jp/schools';a.target='_blank';a.rel='noopener noreferrer';root.querySelector('#elementaryResults').append(a);return;}
 status('神奈川県の受験対象校を読み込んでいます…','loading');
 try{
  const r=await fetch(API,{cache:'no-cache'});if(!r.ok)throw Error('schools');
  const payload=await r.json();if(!Array.isArray(payload.schools))throw Error('invalid data');
  meta=payload;schools=payload.schools;populateCities();status('神奈川県の受験対象校 '+schools.length+' 校を表示しています。全国の掲載対象校は順次拡張します。','ready');render();
 }catch(e){
  status('学校データを読み込めませんでした。通信状況を確認して、もう一度お試しください。','error');
  root.querySelector('#elementaryResultCount').textContent='読み込みに失敗しました';
  const retry=node('button','elementary-retry','再読み込み');retry.type='button';retry.dataset.retryElementary='true';root.querySelector('#elementaryResults').append(retry);
 }
}
function filtered(){
 const favorites=favs(),needle=norm(query.trim());
 const result=schools.filter(s=>{
  if(ownership!=='all'&&s.ownership!==ownership)return false;
  if(gender!=='all'&&s.gender!==gender)return false;
  if(city!=='all'&&s.city!==city)return false;
  if(admissionsYear&&String(s.admissions_year||'')!==admissionsYear)return false;
  if(favoritesOnly&&!favorites.has(s.record_key))return false;
  return !needle||[s.name,s.prefecture,s.city,s.address,s.school_code].some(v=>norm(v).includes(needle));
 });
 return result.sort((a,b)=>sortMode==='city'?String(a.city||'').localeCompare(String(b.city||''),'ja')||String(a.name||'').localeCompare(String(b.name||''),'ja'):sortMode==='verified'?(Number(b.verification==='official')-Number(a.verification==='official'))||String(a.name||'').localeCompare(String(b.name||''),'ja'):String(a.name||'').localeCompare(String(b.name||''),'ja'));
}
function render(){
 if(!root)return;
 const list=root.querySelector('#elementaryResults'),pager=root.querySelector('#elementaryPagination');list.replaceChildren();pager.replaceChildren();
 if(!currentPref){root.querySelector('#elementaryResultCount').textContent='検索対象の地域を選択してください';return;}
 if(!schools.length)return;
 const items=filtered(),count=items.length;root.querySelector('#elementaryResultCount').textContent=count.toLocaleString('ja-JP')+' 校';
 if(!count){const empty=node('div','elementary-empty','条件に一致する学校が見つかりませんでした。検索語や絞り込み条件を変えてみてください。');const reset=node('button','elementary-reset','すべての条件を解除');reset.type='button';reset.addEventListener('click',resetFilters);empty.append(reset);list.append(empty);return;}
 const max=Math.max(0,Math.ceil(count/pageSize)-1);page=Math.min(page,max);
 items.slice(page*pageSize,(page+1)*pageSize).forEach(s=>{
  const card=node('article','elementary-school-card'),head=node('div','elementary-school-card-head');
  head.append(makeCrest(s),node('h3','',s.name||'名称未登録'),node('span','elementary-owner',s.ownership||'設置者区分未確認'));
  const loc=node('p','elementary-school-location',[s.prefecture,s.city,s.gender].filter(Boolean).join(' · ')||'所在地情報なし');
  const addr=node('p','elementary-school-address',s.admissions_status||'募集情報は公式確認中');
  const verification=node('span','elementary-verification',s.verification==='official'?'公式確認済み':'公式確認中');verification.dataset.state=s.verification==='official'?'official':'pending';
  const actions=node('div','elementary-card-actions'),detail=node('button','elementary-card-detail','基本情報を見る'),favorite=node('button','elementary-card-favorite',favs().has(s.record_key)?'★ 保存済み':'☆ お気に入り');
  detail.type='button';detail.dataset.schoolKey=s.record_key;favorite.type='button';favorite.dataset.favoriteKey=s.record_key;
  actions.append(detail,favorite);card.append(head,makeSchoolPhoto(s),loc,verification,addr,actions);list.append(card);
 });
 if(max>0){
  const prev=node('button','elementary-page-button','前へ'),label=node('span','elementary-page-label',(page+1)+' / '+(max+1)),next=node('button','elementary-page-button','次へ');
  prev.type='button';prev.disabled=page===0;prev.dataset.pageDelta='-1';next.type='button';next.disabled=page===max;next.dataset.pageDelta='1';pager.append(prev,label,next);
 }
}
function showDetail(s){
 activeSchool=s;const back=root.querySelector('#elementaryDetailBackdrop'),title=root.querySelector('#elementaryDetailTitle'),body=root.querySelector('#elementaryDetailBody');
 title.textContent=s.name||'名称未登録';body.replaceChildren();
 body.append(makeSchoolPhoto(s,true));
 if(s.image_source_url){const src=node('a','elementary-image-source','画像の出典を確認 ↗');src.href=s.image_source_url;src.target='_blank';src.rel='noopener noreferrer';body.append(src);}
 const rows=[['入試年度',s.admissions_year?s.admissions_year+'年度':'未確認'],['都道府県',s.prefecture||'未確認'],['所在地',s.city||'未確認'],['設置者',s.ownership||'未確認'],['共学区分',s.gender||'未確認'],['募集人数',s.recruitment||'未確認'],['出願期間',s.application_period||'未確認'],['考査日',s.exam_date||'未確認'],['選考方法',s.selection_method||'未確認'],['検定料',s.exam_fee||'未確認'],['学費',s.tuition||'公式情報を確認中'],['募集情報',s.admissions_status||'公式確認中'],['確認状態',s.verification==='official'?'学校公式情報で確認済み':'公式募集要項との照合が必要'],['最終確認日',s.verified_at||'未確認']];
 rows.forEach(pair=>{const row=node('div','elementary-detail-row');row.append(node('span','',pair[0]),node('strong','',pair[1]));body.append(row);});
 body.append(node('p','elementary-detail-note','この学校は受験情報の掲載対象校として収録しています。募集学年・募集有無・出願資格・試験日程は年度ごとに変わるため、必ず学校公式サイトの最新募集要項で確認してください。'));
 if(s.official_url){const official=node('a','elementary-map-link','学校公式サイト・募集要項を確認 ↗');official.href=s.official_url;official.target='_blank';official.rel='noopener noreferrer';body.append(official);}
 if(s.city){const map=node('a','elementary-map-link','所在地を地図で確認 ↗');map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.name+' '+s.city+' '+(s.prefecture||''));map.target='_blank';map.rel='noopener noreferrer';body.append(map);}
 const f=node('button','elementary-detail-favorite',favs().has(s.record_key)?'★ お気に入りから削除':'☆ お気に入りに追加');f.type='button';f.dataset.favoriteKey=s.record_key;body.append(f);back.hidden=false;
}
function toggleFav(key){
 const set=favs();if(set.has(key))set.delete(key);else set.add(key);
 try{localStorage.setItem(FAV_KEY,JSON.stringify(Array.from(set)));}catch(e){}
 render();if(activeSchool&&activeSchool.record_key===key)showDetail(activeSchool);
}
function handleClick(e){
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-elementary-back')){root.remove();root=null;const mv=document.getElementById('examModeView');if(mv)mv.hidden=false;return;}
 if(b.hasAttribute('data-close-detail')||e.target.id==='elementaryDetailBackdrop'){root.querySelector('#elementaryDetailBackdrop').hidden=true;activeSchool=null;return;}
 if(b.dataset.retryElementary){loadPref(currentPref);return;}
 if(b.dataset.pageDelta){page+=Number(b.dataset.pageDelta);render();return;}
 if(b.dataset.favoriteKey){toggleFav(b.dataset.favoriteKey);return;}
 if(b.dataset.schoolKey){const s=schools.find(x=>x.record_key===b.dataset.schoolKey);if(s)showDetail(s);}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.mode==='elementary'){setTimeout(ensureEntryButton,0);setTimeout(ensureEntryButton,80);}
 if(b.hasAttribute('data-open-elementary-directory'))openPortal();
});
const observer=new MutationObserver(ensureEntryButton);
const start=()=>{const gate=document.getElementById('examAuthGate');if(gate)observer.observe(gate,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','data-mode']});};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();