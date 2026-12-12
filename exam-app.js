
const subjects=['国語','数学','英語','理科','社会'],allSubjects=[...subjects,'音楽','美術','保健体育','技術・家庭'];
// Initialize comparison state before any page renderer can run.
let compareDirectoryCache=null,compareResultLimit=60,compareLastFilter='';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('folioExam_'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('folioExam_'+k,JSON.stringify(v));return true}catch(error){console.error('folio.exam: 保存に失敗しました',error);try{if(typeof showExamToast==='function')showExamToast('このブラウザでは記録を保存できませんでした。空き容量とプライベートブラウズ設定を確認してください。')}catch(toastError){}return false}};
const localDateISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// School catalog rows are fetched from prefecture shards on demand.
;
const loadedSchoolData=load('schools',[]);
const schoolDataNeedsRepair=!Array.isArray(loadedSchoolData)||loadedSchoolData.some(record=>!record||typeof record!=='object'||Array.isArray(record));
let schools=Array.isArray(loadedSchoolData)?loadedSchoolData.filter(record=>record&&typeof record==='object'&&!Array.isArray(record)):[];
if(schoolDataNeedsRepair){
 try{
  const raw=localStorage.getItem('folioExam_schools');
  if(raw!==null)localStorage.setItem('folioExam_schools_recovery_'+Date.now(),raw);
 }catch(error){console.warn('folio.exam: school data recovery copy unavailable',error)}
}
let mocks=load('mocks',[]),grades=load('grades',{}),events=load('events',[]),tasks=load('tasks',[]),applications=load('applications',[]),compareIds=load('compareIds',[]),preps=load('preps',[]),papers=load('papers',[]),documents=load('documents',[]),sources=load('sources',[]);
if(compareIds.length>4){compareIds=compareIds.slice(0,4);save('compareIds',compareIds)}
let gradeTerm=(()=>{try{return localStorage.getItem('folioExam_gradeTerm')||''}catch(error){return ''}})();
const schoolKey=s=>String(s||'').replace(/神奈川県立|川崎市立|高等学校|高校|\s/g,'').toLowerCase();const schoolAuditFlags={"麻生総合":{label:"2026年4月に再編統合",note:"2026年4月、田奈高校と再編統合し、新校（青葉総合高校）として開校。麻生総合高校名での現行募集校ではありません。",url:"https://www.pen-kanagawa.ed.jp/tana-h/shinkou.html",checkedAt:"2026-11-28"},"京北学園白山":{label:"休校・現行募集なし",note:"東洋大学の公式案内では、京北学園白山高等学校は2016年4月より休校。現行の募集校として扱わないよう注意が必要です。",url:"https://www.toyo.ac.jp/about/introducing/yellowpage/index.html",checkedAt:"2026-11-28"},"横浜翠嵐":{label:"定時制は2026年度から募集停止",note:"横浜翠嵐高校は全日制と定時制を区別してください。2026年度入学者選抜から定時制課程の募集を停止しています。全日制まで募集停止という意味ではありません。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"向の岡工業":{label:"定時制は2025年度から募集停止",note:"向の岡工業高校は課程別の確認が必要です。定時制課程は2025年度入学者選抜から募集停止。学校全体・全日制の募集停止を示すものではありません。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"磯子工業":{label:"定時制は2026年度から募集停止",note:"磯子工業高校は課程別の確認が必要です。定時制課程は2026年度入学者選抜から募集停止。全日制課程とは区別してください。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"秦野総合":{label:"定時制は2026年度から募集停止",note:"秦野総合高校は課程別の確認が必要です。定時制課程は2026年度入学者選抜から募集停止。全日制課程とは区別してください。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"茅ケ崎":{label:"定時制は2026年度から募集停止",note:"茅ケ崎高校は課程別の確認が必要です。定時制課程は2026年度入学者選抜から募集停止。全日制課程とは区別してください。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"伊勢原":{label:"定時制は2026年度から募集停止",note:"伊勢原高校は課程別の確認が必要です。定時制課程は2026年度入学者選抜から募集停止。全日制課程とは区別してください。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"永谷":{label:"2025年度から募集停止・再編予定",note:"永谷高校は2025年度入学者選抜から募集停止。2027年度に横浜桜陽高校と再編・統合予定です。現行募集校として扱わないでください。",url:"https://www.pref.kanagawa.jp/documents/120464/r8bosyuannna1.pdf",checkedAt:"2026-11-28"},"横浜旭陵":{label:"2025年度から募集停止・2027年再編",note:"横浜旭陵高校は2025年度以降の入学生募集を停止。旭高校と再編統合し、2027年4月から新校となる予定です。",url:"https://www.pen-kanagawa.ed.jp/y-kyokuryo-h/nyugaku/index.html",checkedAt:"2026-11-28"},"東邦音楽大学附属東邦":{label:"2027年度入試は募集停止",note:"東京都の令和9年度（2027年度）私立高校入学者選抜実施要項で募集停止校として掲載されています。過年度の募集実績と混同しないでください。",url:"https://www.my.metro.tokyo.lg.jp/w/116-20261007-270259347",checkedAt:"2026-11-28"}};let catalogChanged=schoolDataNeedsRepair;
const existingSchoolsByCode=new Map(),legacySchoolsByNamePlace=new Map();
const catalogNormalize=v=>String(v||'').trim().replaceAll(' ','').replaceAll('　','').toLowerCase();
schools.forEach(x=>{
 if(x.schoolCode)existingSchoolsByCode.set(String(x.schoolCode),x);
 else if(x.name){const k=catalogNormalize(x.name)+'|'+catalogNormalize(x.place);if(!legacySchoolsByNamePlace.has(k))legacySchoolsByNamePlace.set(k,x)}
});
function mergeSchoolCatalogRows(rows){
(Array.isArray(rows)?rows:[]).forEach((raw,i)=>{
 // Current prefecture shards use the compact 7-column format; the national source uses 9 columns.
 const s=Array.isArray(raw)&&raw.length===7?[...raw,'本校','高校']:raw;
 if(!Array.isArray(s)||s.length!==9){console.warn('folio.exam: invalid school catalog row',i);return;}
 const code=String(s[3]||''),nameKey=catalogNormalize(s[0])+'|'+catalogNormalize(s[1]);
 const meta=code?{schoolCode:code,address:s[4]||'',schoolKind:s[5]||'D1',schoolSubKind:s[8]||'',postal:s[6]||'',branchType:s[7]||'本校',dataSource:'文部科学省 学校コード一覧（令和8年5月1日時点・暫定版）',sourceUrl:'https://www.mext.go.jp/b_menu/toukei/mext_01087.html',verification:'文部科学省学校コード掲載'}:null;
 const existing=(code?existingSchoolsByCode.get(code):null)||legacySchoolsByNamePlace.get(nameKey);
 if(existing){
  const wasSeeded=existing.seeded===true;
  if(wasSeeded){
   if(existing.name!==s[0]||existing.place!==s[1]||existing.type!==s[2]){
    existing.name=s[0];existing.place=s[1];existing.type=s[2];catalogChanged=true;
   }
  }
  if(meta){
   Object.entries(meta).forEach(([k,v])=>{
    if((wasSeeded||existing[k]===undefined||existing[k]===null||existing[k]==='')&&existing[k]!==v){
     existing[k]=v;catalogChanged=true;
    }
   });
   if(code)existingSchoolsByCode.set(code,existing);
  }
 }else{
  const added={id:'mext-'+(code||i),name:s[0],place:s[1],type:s[2],url:'',seeded:true,...(meta||{verification:'公式情報未確認'})};
  schools.push(added);if(code)existingSchoolsByCode.set(code,added);catalogChanged=true;
 }
});const codeSeen=new Set();schools=schools.filter(x=>{if(!x.schoolCode)return true;if(!codeSeen.has(x.schoolCode)){codeSeen.add(x.schoolCode);return true}catalogChanged=true;return false});/* School-code presence confirms an identifier, not current recruitment or admissions details. */
schools.forEach(x=>{if(x.seeded&&x.verification==='文部科学省学校コード掲載')x.verification='学校コード掲載（校名・所在地の基礎照合用／現行募集・入試は未確認）'});

 applyOfficialSchoolCorrections();
 syncShortlistSchoolEvents();
}
/* Keep only real, unique school IDs in the saved comparison shortlist. */
const validCompareIds=[];
compareIds.forEach(id=>{const key=String(id);if(validCompareIds.length<4&&!validCompareIds.some(x=>String(x)===key)&&schools.some(s=>String(s.id)===key))validCompareIds.push(schools.find(s=>String(s.id)===key).id)});
if(validCompareIds.length!==compareIds.length||validCompareIds.some((id,index)=>String(id)!==String(compareIds[index]))){compareIds=validCompareIds;save('compareIds',compareIds)}

/* Official-site corrections confirmed on 2026-11-28. */
const officialSchoolCorrections=[
 {code:'D114315000043',name:'光明学園相模原高等学校',place:'神奈川県相模原市南区',address:'神奈川県相模原市南区当麻856',postal:'〒252-0336',url:'https://www.komyo.ed.jp/',verification:'学校公式サイトで校名・所在地を確認（2026/11/28）',sourceUrl:'https://www.komyo.ed.jp/'},
 {code:'D115310000105',name:'開志創造高等学校',place:'新潟県新潟市中央区',address:'新潟県新潟市中央区米山3丁目1番53号',postal:'〒950-0916',url:'https://kaishi-souzou.ed.jp/',verification:'学校公式サイトで移転後所在地を確認（2026/11/28）',sourceUrl:'https://kaishi-souzou.ed.jp/itenkanryo/'},
 {code:'D134310000415',name:'シンギュラリティ高等学校',place:'広島県呉市・安芸郡府中町',address:'安浦キャンパス：広島県呉市安浦町大字中切330／向洋駅前キャンパス：広島県安芸郡府中町青崎南5-11',postal:'〒737-2504／〒735-0017',url:'https://singularity.ed.jp/',verification:'学校公式サイトで校名・2キャンパス所在地を確認（2026/11/28）',sourceUrl:'https://singularity.ed.jp/information/'}
];
function applyOfficialSchoolCorrections(){officialSchoolCorrections.forEach(c=>{const x=schools.find(y=>y.schoolCode===c.code);if(x)Object.assign(x,c)});}
applyOfficialSchoolCorrections();
if(catalogChanged)save('schools',schools);

const schoolCatalogPrefectures=['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const schoolCatalogFilename=prefecture=>({'北海道':'北海','東京都':'tokyo','神奈川県':'kanagawa','京都府':'京'}[prefecture]||prefecture.replace(/[都道府県]$/,''))+'.json';
const schoolCatalogShardFiles=Object.fromEntries(schoolCatalogPrefectures.map(prefecture=>[prefecture,'./school-data/'+schoolCatalogFilename(prefecture)]));
const schoolCatalogPrefectureCodes={"10":"群馬県","11":"埼玉県","12":"千葉県","13":"東京都","14":"神奈川県","15":"新潟県","16":"富山県","17":"石川県","18":"福井県","19":"山梨県","20":"長野県","21":"岐阜県","22":"静岡県","23":"愛知県","24":"三重県","25":"滋賀県","26":"京都府","27":"大阪府","28":"兵庫県","29":"奈良県","30":"和歌山県","31":"鳥取県","32":"島根県","33":"岡山県","34":"広島県","35":"山口県","36":"徳島県","37":"香川県","38":"愛媛県","39":"高知県","40":"福岡県","41":"佐賀県","42":"長崎県","43":"熊本県","44":"大分県","45":"宮崎県","46":"鹿児島県","47":"沖縄県","01":"北海道","02":"青森県","03":"岩手県","04":"宮城県","05":"秋田県","06":"山形県","07":"福島県","08":"茨城県","09":"栃木県"};
const schoolCatalogLoadedPrefectures=new Set();
const schoolCatalogLoadPromises=new Map();
let schoolCatalogSaveScheduled=false;
async function ensureSchoolCatalogForSchools(list){
 const prefectures=[...new Set((Array.isArray(list)?list:[]).map(s=>schoolCatalogPrefectures.find(prefecture=>String(s.place||s.address||'').startsWith(prefecture))).filter(Boolean))];
 await Promise.all(prefectures.map(prefecture=>ensureSchoolCatalog(prefecture)));
}
async function ensureSchoolCatalog(prefecture=''){
 const requested=prefecture?[prefecture]:Object.keys(schoolCatalogShardFiles);
 const unsupported=requested.filter(name=>!schoolCatalogShardFiles[name]);
 if(unsupported.length)throw new Error('この都道府県の高校データはまだ準備中です: '+unsupported.join('、'));
 const failed=[];
 const loadOne=async name=>{
  if(schoolCatalogLoadedPrefectures.has(name))return {name,ok:true,cached:true};
  if(!schoolCatalogLoadPromises.has(name)){
   const promise=(async()=>{
    let lastError=null;
    for(let attempt=0;attempt<3;attempt++){
     let controller=null,timer=null;
     try{
      if(typeof AbortController!=='undefined')controller=new AbortController();
      if(controller)timer=setTimeout(()=>controller.abort(),15000);
      const response=await fetch(schoolCatalogShardFiles[name],{
       cache:'no-cache',
       ...(controller?{signal:controller.signal}:{})
      });
      if(!response.ok)throw new Error('HTTP '+response.status);
      const rows=await response.json();
      if(!Array.isArray(rows)||!rows.length)throw new Error('データ形式が正しくありません');
      const validRows=rows.filter(row=>Array.isArray(row)&&(row.length===7||row.length===9));
      if(!validRows.length)throw new Error('有効な学校データがありません');
      mergeSchoolCatalogRows(validRows);
      schoolCatalogLoadedPrefectures.add(name);
      return {name,ok:true,count:validRows.length};
     }catch(error){
      lastError=error;
      if(attempt<2)await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)));
     }finally{
      if(timer)clearTimeout(timer);
     }
    }
    throw new Error(name+'の高校データを取得できませんでした（'+(lastError?.message||'通信エラー')+'）');
   })().catch(error=>{schoolCatalogLoadPromises.delete(name);throw error;});
   schoolCatalogLoadPromises.set(name,promise);
  }
  return await schoolCatalogLoadPromises.get(name);
 };
 // A failed prefecture must not cancel the remaining nationwide shards.
 // Load in moderate parallel batches to reduce total wait without flooding mobile networks.
 const batchSize=prefecture?1:10;
 for(let offset=0;offset<requested.length;offset+=batchSize){
  const batch=requested.slice(offset,offset+batchSize);
  const outcomes=await Promise.allSettled(batch.map(loadOne));
  outcomes.forEach((outcome,index)=>{
   if(outcome.status==='rejected'){
    failed.push(batch[index]);
    console.warn('folio.exam: school catalog shard unavailable',batch[index],outcome.reason);
   }
  });
  const progress=document.getElementById('schoolCount');
  if(progress&&!prefecture){
   progress.textContent='全国の高校データを読み込み中… '+Math.min(offset+batch.length,requested.length)+' / '+requested.length+' 都道府県'+(failed.length?'（未取得 '+failed.length+'）':'');
  }
  // Yield between batches so the browser can paint and respond to touch input.
  if(offset+batchSize<requested.length)await new Promise(resolve=>setTimeout(resolve,0));
 }
 if(catalogChanged&&!schoolCatalogSaveScheduled){
  schoolCatalogSaveScheduled=true;
  setTimeout(()=>{schoolCatalogSaveScheduled=false;if(catalogChanged){save('schools',schools);catalogChanged=false}},0);
 }
 if(prefecture&&failed.length)throw new Error(failed.join('、')+'の高校データを取得できませんでした');
 if(!prefecture&&failed.length){
  const progress=document.getElementById('schoolCount');
  if(progress)progress.textContent='一部地域を除き読み込み完了（未取得 '+failed.length+' 都道府県）';
 }
 return schools;
}
/* Verified 2027-admissions events for the six named target/candidate schools.
   Only future dates confirmed from official school pages are seeded. */
const shortlistSchoolEventCatalog=[
 {schoolName:'川崎市立高津高等学校',events:[
  {id:2026121201,sourceId:'takatsu-20261212-mini-tour',date:'2026-12-12',time:'11:00',name:'ミニ学校見学会',type:'授業公開・見学会',venue:'川崎市立高津高等学校',url:'https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/9,85,39,html',note:'11:00〜12:00。20家族限定・WEB申込制。校内見学が中心で、入試等の全体説明会はありません。学校説明は公式動画で確認できます。',source:'川崎市立高津高校 公式案内'}
 ]},
 {schoolName:'駒場学園高等学校',events:[
  {id:2026120501,sourceId:'komaba-20261205-ordinary',date:'2026-12-05',time:'15:00',name:'普通科 生徒・保護者対象説明会',type:'学校説明会',venue:'駒場学園高等学校',url:'https://www.komabagakuen.ac.jp/exam/information/',note:'事前WEB予約制。申込は開催日の2週間前から。説明会後に個別相談・校舎見学ができます。',source:'駒場学園 公式イベント日程'}
 ]},
 {schoolName:'大森学園高等学校',events:[
  {id:2026120502,sourceId:'omori-20261205-general',date:'2026-12-05',time:'10:00',name:'普通科説明会・校舎見学',type:'学校説明会',venue:'大森学園高等学校',url:'https://www.omori-gakuen.ed.jp/ad-information',note:'9:30受付、10:00普通科説明会、終了後に校舎見学。入試問題解説は9:50国語・10:50数学・11:50英語。予約制。',source:'大森学園 公式イベント日程・12月5日タイムテーブル'},
  {id:2026120503,sourceId:'omori-20261205-industrial',date:'2026-12-05',time:'11:30',name:'工業科説明会・校舎見学',type:'学校説明会',venue:'大森学園高等学校',url:'https://www.omori-gakuen.ed.jp/ad-information',note:'11:00受付、11:30工業科説明会、終了後に校舎見学。予約制。',source:'大森学園 公式イベント日程・12月5日タイムテーブル'}
 ]},
 {schoolName:'橘学苑高等学校',events:[]},
 {schoolName:'自由ヶ丘学園高等学校',events:[
  {id:2026120504,sourceId:'jiyugaoka-20261205-consultation',date:'2026-12-05',time:'10:00',name:'個別相談会（ミニ説明会あり）',type:'個別相談会',venue:'自由ヶ丘学園高等学校',url:'https://www.jiyugaoka.ed.jp/exam/briefing/',note:'10:00〜12:00。生徒・保護者対象、完全予約制。11:00からミニ説明会を開催予定。',source:'自由ヶ丘学園 公式イベント日程'}
 ]},
 {schoolName:'大西学園高等学校',events:[
  {id:2026120505,sourceId:'ohnishi-20261205-morning',date:'2026-12-05',time:'10:00',name:'第6回 学校説明会（午前の部）',type:'学校説明会',venue:'大西学園高等学校',url:'https://www.ohnishigakuen.ac.jp/admission/opencampus/',note:'2027年度入試向け。予約制。公式案内では開始時刻のみ掲載。',source:'大西学園 公式学校説明会日程'},
  {id:2026120506,sourceId:'ohnishi-20261205-afternoon',date:'2026-12-05',time:'14:00',name:'第6回 学校説明会（午後の部）',type:'学校説明会',venue:'大西学園高等学校',url:'https://www.ohnishigakuen.ac.jp/admission/opencampus/',note:'2027年度入試向け。予約制。公式案内では開始時刻のみ掲載。',source:'大西学園 公式学校説明会日程'}
 ]}
];
function syncShortlistSchoolEvents(){
 const today=localDateISO(),activeSourceIds=new Set();let changed=false;
 shortlistSchoolEventCatalog.forEach(entry=>{
  const school=schools.find(s=>schoolKey(s.name)===schoolKey(entry.schoolName));if(!school)return;
  const role=school.firstChoice?'第一志望':String(school.role||'');
  const active=school.firstChoice||['第一志望','候補校','併願校','安全校','検討中'].includes(role);if(!active)return;
  entry.events.forEach(def=>{
   if(!def.date||def.date<today)return;activeSourceIds.add(def.sourceId);
   const existing=events.find(e=>e.autoSourceId===def.sourceId)||events.find(e=>String(e.schoolId)===String(school.id)&&e.date===def.date&&String(e.time||'')===String(def.time||'')&&String(e.name||'')===def.name);
   const next={...(existing||{}),...def,schoolId:school.id,schoolName:school.name,autoGenerated:true,autoSourceId:def.sourceId,schoolRole:role,admissionYear:'2027年度入試',sourceCheckedAt:'2026-12-03'};
   if(existing){next.id=existing.id||def.id;if(JSON.stringify(existing)!==JSON.stringify(next)){Object.assign(existing,next);changed=true;}}
   else{events.push(next);changed=true;}
  });
 });
 const kept=events.filter(e=>{if(!e.autoGenerated&&!e.autoSourceId)return true;const keep=activeSourceIds.has(e.autoSourceId);if(!keep)changed=true;return keep;});
 if(kept.length!==events.length)events=kept;
 if(changed)save('events',events);return events;
}
syncShortlistSchoolEvents();

function showPage(name){
 const target=document.getElementById('page-'+name);
 if(!target){console.warn('folio.exam: unknown page',name);return false}
 document.querySelectorAll('.page').forEach(page=>page.classList.toggle('active',page===target));
 const navPageName=(name==='school-detail'||name==='correspondence-detail')?'schools':name;
 document.querySelectorAll('[data-page]').forEach(button=>{
  const selected=button.dataset.page===navPageName;
  button.classList.toggle('active',selected);
  if(selected)button.setAttribute('aria-current','page');
  else button.removeAttribute('aria-current');
 });
 closeMobileMore();
 try{window.scrollTo({top:0,left:0,behavior:'auto'})}catch(error){}
 const token=(window.__folioExamRenderToken||0)+1;
 window.__folioExamRenderToken=token;
 if(name==='correspondence-detail'){
  /* dedicated profile content is rendered before navigation */
 }
 if(name==='schools'){
  const rows=document.getElementById('schoolRows');
  if(rows)rows.innerHTML='<div class="notice" role="status" aria-live="polite">高校データベースを準備しています…</div>';
 }
 /* Let the browser paint the destination page before any expensive work.
    A newer navigation cancels this pending render. */
 setTimeout(async()=>{
  if(window.__folioExamRenderToken!==token||!target.classList.contains('active'))return;
  try{
   if(name==='compare'){
    const compareStatus=document.getElementById('compareResultMeta');
    if(compareStatus)compareStatus.textContent='保存済みの学校情報を表示しています。全国データを追加読み込み中…';
    // Render the comparison controls immediately from the records already available.
    // Never block the page's first usable paint on dozens of nationwide data shards.
    renderCompare();
    await ensureSchoolCatalog();
    if(window.__folioExamRenderToken!==token||!target.classList.contains('active'))return;
    compareDirectoryCache=null;
    renderCompare();
    if(compareStatus)compareStatus.textContent='全国の学校データを読み込みました。学校名・地域・区分で検索できます。';
   }
   if(name==='schedule'){
    const selected=schools.filter(s=>s.firstChoice||s.role);
    await ensureSchoolCatalogForSchools(selected);
    if(window.__folioExamRenderToken!==token||!target.classList.contains('active'))return;
   }
   if(name==='compare'){
    const compareStatus=document.getElementById('compareResultMeta');
    if(compareStatus)compareStatus.textContent='全国データの一部を取得できませんでした。現在利用できる学校情報で比較できます。';
    try{compareDirectoryCache=null;renderCompare()}catch(renderError){console.error('folio.exam: comparison fallback render failed',renderError)}
   }
   if(name==='schools'){
    const rows=document.getElementById('schoolRows');
    const count=document.getElementById('schoolCount');
    if(rows)rows.innerHTML='<div class="notice" role="status" aria-live="polite">全国の高校データベースを読み込んでいます…</div>';
    const selectedPrefecture=document.getElementById('prefectureFilter')?.value||'';
    if(count)count.textContent=selectedPrefecture?selectedPrefecture+'の高校データを読み込んでいます…':'都道府県を選択すると、その地域の高校データだけを読み込みます';
    if(selectedPrefecture)await ensureSchoolCatalog(selectedPrefecture);
    if(window.__folioExamRenderToken===token&&target.classList.contains('active'))await renderSchoolsAsync(true);
   }
   else if(name==='analysis')renderAnalysis();
   else if(name==='admission')renderAdmissionInputs();
   else if(name==='schedule'){renderEventSchoolOptions();renderEvents()}
   else if(name==='compare')renderCompare();
   else if(name==='simulator')renderSimulatorSchools();
   else if(name==='home')updateHome();
   else if(name==='grades')renderGrades();
   else if(name==='mocks')renderMocks();
   else if(name==='tasks')renderTasks();
   else if(name==='applications')renderApplications();
   else if(name==='interview')renderPrep();
   else if(name==='papers')renderPapers();
   else if(name==='documents')renderDocuments();
   else if(name==='sources')renderSources();
  }catch(error){
   if(window.__folioExamRenderToken!==token||!target.classList.contains('active'))return;
   console.error('folio.exam: page render failed',name,error);
   const message=target.querySelector('.page-error');
   if(message){message.hidden=false;message.textContent='この画面の表示中にエラーが発生しました。ほかの機能は引き続き利用できます。'}
   if(name==='schools'){
    const rows=document.getElementById('schoolRows');
    const count=document.getElementById('schoolCount');
    let fallbackError=null;
    // Even if the selected prefecture shard fails, render any already-saved
    // school records instead of replacing the whole directory with an error.
    try{
     await renderSchoolsAsync(true);
     if(rows&&Array.isArray(schools)&&schools.length){
      rows.insertAdjacentHTML('afterbegin','<div class="notice" role="status"><strong>一部の最新データを取得できませんでした。</strong><p>保存済みの学校情報を表示しています。通信が回復したら再読み込みしてください。詳細：'+esc(error?.message||'読み込みエラー')+'</p></div>');
     }else if(rows){
      rows.innerHTML='<div class="notice" role="alert"><strong>高校データを読み込めませんでした。</strong><p>'+esc(error?.message||'読み込みエラー')+'。保存済みデータも見つかりませんでした。再読み込みしてください。</p><button type="button" class="btn light" onclick="showPage(\'schools\')">もう一度読み込む</button></div>';
     }
    }catch(renderError){fallbackError=renderError;}
    if(fallbackError&&rows)rows.innerHTML='<div class="notice" role="alert"><strong>高校データの表示に失敗しました。</strong><p>読み込みエラー：'+esc(error?.message||'不明')+'<br>表示エラー：'+esc(fallbackError?.message||'不明')+'</p><button type="button" class="btn light" onclick="showPage(\'schools\')">もう一度読み込む</button></div>';
    if(count&&fallbackError)count.textContent='高校一覧の表示に失敗しました';
   }
   if(name==='compare'){
    const status=document.getElementById('compareResultMeta');
    const box=document.getElementById('compareChecks');
    if(status)status.textContent='高校データを読み込めませんでした：'+(error?.message||'不明なエラー');
    if(box)box.innerHTML='<div class="notice" role="alert"><strong>高校データを取得できませんでした。</strong><p>'+esc(error?.message||'読み込みエラー')+'。保存済みの学校情報を確認して再試行してください。</p><button type="button" class="btn light" onclick="showPage(\'compare\')">再読み込み</button></div>';
   }
  }
 },20);
 return true;
}
function toggleMobileMore(){const panel=document.getElementById('mobileMorePanel'),backdrop=document.getElementById('mobileMoreBackdrop'),button=document.getElementById('mobileMoreButton');if(!panel)return;const open=!panel.classList.contains('open');panel.classList.toggle('open',open);if(backdrop)backdrop.classList.toggle('open',open);if(button){button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'その他の機能を閉じる':'その他の機能を開く')}}
function closeMobileMore(){const panel=document.getElementById('mobileMorePanel'),backdrop=document.getElementById('mobileMoreBackdrop'),button=document.getElementById('mobileMoreButton');if(panel)panel.classList.remove('open');if(backdrop)backdrop.classList.remove('open');if(button){button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','その他の機能を開く')}}
/* Direct navigation binding: attach the action to each real button.
   This avoids relying on document-level event delegation on touch browsers. */
(function bindDirectNavigation(){
 const navSelector='#sideNav, #bottomNav, #mobileMorePanel';
 document.querySelectorAll(navSelector+' button[data-page]').forEach(button=>{
  const page=button.getAttribute('data-page');
  button.type='button';
  button.onclick=function(event){
   event.preventDefault();
   showPage(page);
  };
 });
 const moreButton=document.getElementById('mobileMoreButton');
 if(moreButton){
  moreButton.type='button';
  moreButton.onclick=function(event){
   event.preventDefault();
   toggleMobileMore();
  };
 }
 const date=document.getElementById('examTargetDate');
 if(date){
  date.onchange=function(){setExamTargetDate(date.value)};
  date.oninput=function(){setExamTargetDate(date.value)};
 }
})();
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){renderPortfolio();renderMocks();renderGrades();renderEventSchoolOptions();renderEvents();renderTasks();renderApplications();renderCompare();renderPrep();renderPapers();renderDocuments();renderSimulatorSchools();renderSources();renderAdmissionInputs();updateHome();renderAnalysis()}
function renderAdmissionInputs(){if(document.getElementById('admGrade2').dataset.ready)return;const grade=s=>'<div class="field"><label>'+s+'</label><input type="number" min="1" max="5" id="adm_g2_'+s+'" placeholder="1〜5"></div>';document.getElementById('admGrade2').innerHTML=allSubjects.map(grade).join('');document.getElementById('admGrade3').innerHTML=allSubjects.map(s=>'<div class="field"><label>'+s+'</label><input type="number" min="1" max="5" id="adm_g3_'+s+'" placeholder="1〜5"></div>').join('');document.getElementById('admExamScores').innerHTML=subjects.map(s=>'<div class="field"><label>'+s+'（100点）</label><input type="number" min="0" max="100" id="adm_exam_'+s+'" placeholder="点数"></div>').join('');document.getElementById('admAttitudes').innerHTML=allSubjects.map(s=>'<div class="field"><label>'+s+'</label><select id="adm_att_'+s+'"><option value="">未入力</option><option value="A">A</option><option value="B">B</option><option value="C">C</option></select></div>').join('');const weight=(id,arr)=>document.getElementById(id).innerHTML=arr.map(s=>'<div class="field"><label>'+s+'</label><select id="'+id+'_'+s+'"><option value="1">通常</option><option value="2">2倍</option></select></div>').join('');weight('admGradeWeights1',allSubjects);weight('admExamWeights1',subjects);weight('admExamWeights2',subjects);weight('admAttWeights2',allSubjects);document.getElementById('admGrade2').dataset.ready='1';restoreAdmissionDraft();document.querySelectorAll('#page-admission input,#page-admission select').forEach(el=>{el.addEventListener('input',()=>{if(el.id==='admI'||el.id==='admI2')syncAdmissionSpecial();saveAdmissionDraft()});el.addEventListener('change',()=>{if(el.id==='admI'||el.id==='admI2')syncAdmissionSpecial();saveAdmissionDraft()})})}
function saveAdmissionDraft(){const data={};document.querySelectorAll('#page-admission input,#page-admission select').forEach(el=>{if(el.id)data[el.id]=el.value});try{localStorage.setItem('folioExam_admissionDraft',JSON.stringify(data))}catch(e){}}
function syncAdmissionSpecial(){const special=document.getElementById('admSpecial'),enabled=Number(document.getElementById('admI').value)>0||Number(document.getElementById('admI2').value)>0;special.disabled=!enabled;special.placeholder=enabled?'未入力なら暫定値として計算':'この学校は特色検査なし';if(!enabled)special.value=''}
function restoreAdmissionDraft(){try{const data=JSON.parse(localStorage.getItem('folioExam_admissionDraft')||'{}');Object.entries(data).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.value=value})}catch(e){}syncAdmissionSpecial()}
function admissionWeight(id,s){return Number(document.getElementById(id+'_'+s)?.value||1)}
function admissionWeightedAverage(values,weights,maxPerSubject){const numerator=values.reduce((sum,v,i)=>sum+v*weights[i],0),denominator=maxPerSubject*weights.reduce((sum,v)=>sum+v,0);return denominator?numerator/denominator*100:0}
function applyAdmissionPreset(){const p=document.getElementById('admPreset').value;const presets={takatsu:{f:5,g:5,i:0,g2:6,h2:4,i2:0,note:'高津高校：第1次5:5、第2次6:4。特色検査なし。',special:false},tama:{f:4,g:6,i:2,g2:8,h2:2,i2:2,note:'多摩高校：第1次4:6:2、第2次8:2:2。自己表現検査あり。',special:true},ikuta:{f:5,g:5,i:0,g2:8,h2:2,i2:0,note:'生田高校：第1次5:5、第2次8:2。特色検査なし。',special:false},shinjo:{f:5,g:5,i:0,g2:8,h2:2,i2:0,note:'新城高校：第1次5:5、第2次8:2。',special:false},sumiyoshi:{f:4,g:6,i:0,g2:8,h2:2,i2:0,note:'住吉高校：第1次4:6、第2次8:2。',special:false},kawasakikita:{f:5,g:5,i:0,g2:8,h2:2,i2:0,note:'川崎北高校：第1次5:5、第2次8:2。',special:false},yurigaoka:{f:5,g:5,i:0,g2:8,h2:2,i2:0,note:'百合丘高校：第1次5:5、第2次8:2。',special:false},ikutaeast:{f:4,g:6,i:0,g2:8,h2:2,i2:0,note:'生田東高校：第1次4:6、第2次8:2。',special:false},suge:{f:5,g:5,i:0,g2:8,h2:2,i2:0,note:'菅高校：第1次5:5、第2次8:2。',special:false},asao:{f:5,g:5,i:0,g2:8,h2:2,i2:0,note:'麻生高校：第1次5:5、第2次8:2。',special:false},tachibana:{f:4,g:6,i:2,g2:8,h2:2,i2:3,note:'川崎市立橘高校：第1次4:6:2、第2次8:2:3。面接あり。',special:true},saiwai:{f:5,g:5,i:0,g2:5,h2:5,i2:0,note:'川崎市立幸高校：第1次5:5、第2次5:5。',special:false}};const x=presets[p];if(!x){document.getElementById('admPresetNote').textContent='公式選考基準を確認し、比率・重点化を手入力してください。';document.getElementById('admSpecial').disabled=false;document.getElementById('admSpecial').placeholder='特色検査を実施する場合のみ入力';saveAdmissionDraft();return}[['admF',x.f],['admG',x.g],['admI',x.i],['admG2',x.g2],['admH2',x.h2],['admI2',x.i2]].forEach(([id,v])=>document.getElementById(id).value=v);document.getElementById('admPresetNote').textContent=x.note+' 出典：令和9年度 神奈川県教育委員会 選考基準（2026年6月5日公表）。'+(x.special?'特色検査得点が未入力の場合、結果は暫定値です。':'');syncAdmissionSpecial();saveAdmissionDraft()}
function calculateAdmission(){const get=id=>document.getElementById(id).value;const g2=allSubjects.map(s=>get('adm_g2_'+s)),g3=allSubjects.map(s=>get('adm_g3_'+s));if(g2.some(v=>v==='')||g3.some(v=>v===''))return alert('第2学年・第3学年の9教科評定をすべて入力してください。');const nums=[...g2,...g3].map(Number);if(nums.some(v=>!Number.isInteger(v)||v<1||v>5))return alert('評定は1〜5の整数で入力してください。');const scores=subjects.map(s=>get('adm_exam_'+s));if(scores.some(v=>v===''))return alert('学力検査5教科の得点を入力してください。');const marks=scores.map(Number);if(marks.some(v=>!Number.isFinite(v)||v<0||v>100))return alert('学力検査は各教科0〜100点で入力してください。');const f=Number(get('admF')),g=Number(get('admG')),i=Number(get('admI')),g2r=Number(get('admG2')),h=Number(get('admH2')),i2=Number(get('admI2'));if(!Number.isInteger(f)||!Number.isInteger(g)||f<2||g<2||f+g!==10||!Number.isInteger(g2r)||!Number.isInteger(h)||g2r<2||h<2||g2r+h!==10||!Number.isInteger(i)||!Number.isInteger(i2)||i<0||i>5||i2<0||i2>5||(i>0&&i<1)||(i2>0&&i2<1))return alert('比率を確認してください。評定・学力の比率は各合計10、各2以上。特色比率は実施校のみ1〜5です。');const wG=allSubjects.map(s=>admissionWeight('admGradeWeights1',s)),wE1=subjects.map(s=>admissionWeight('admExamWeights1',s)),wE2=subjects.map(s=>admissionWeight('admExamWeights2',s)),wA=allSubjects.map(s=>admissionWeight('admAttWeights2',s));if(wG.filter(v=>v===2).length>3||wE1.filter(v=>v===2).length>2||wE2.filter(v=>v===2).length>2||wA.filter(v=>v===2).length>3)return alert('重点化できる教科数の上限を超えています。評定・態度は3教科まで、学力検査は2教科までです。');const gv=allSubjects.map((s,j)=>Number(g2[j])+2*Number(g3[j]));const a=admissionWeightedAverage(gv,wG,15);const b1=admissionWeightedAverage(marks,wE1,100);const b2=admissionWeightedAverage(marks,wE2,100);const att=allSubjects.map(s=>get('adm_att_'+s));const c=att.every(Boolean)?admissionWeightedAverage(att.map(v=>({A:3,B:2,C:1}[v])),wA,3):null;const sp=get('admSpecial'),d=sp===''?null:Number(sp);if(d!==null&&(!Number.isFinite(d)||d<0||d>100))return alert('特色検査は0〜100で入力してください。');const use1=i>0,use2=i2>0;if(!(use1||use2)&&d!==null)return alert('この学校は特色検査を実施しない設定です。学校設定を確認してください。');const s1=a*f+b1*g+(use1&&d!==null?d*i:0);const s2=c===null?null:b2*g2r+c*h+(use2&&d!==null?d*i2:0);const target=Number(get('admTargetTotal')||400);if(!Number.isFinite(target)||target<0||target>500)return alert('目標合計は0〜500点で入力してください。');const total=marks.reduce((n,v)=>n+v,0),gap=target-total,weak=subjects.map((s,j)=>({s,v:marks[j]})).sort((x,y)=>x.v-y.v).slice(0,2);const partial=(use1||use2)&&d===null;const result=document.getElementById('admResult');result.innerHTML='<h3 style="margin:0 0 10px">選考資料の試算結果</h3><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="card"><div class="metric-label">第1次選考 S1</div><div class="metric">'+(partial?'暫定 ':'')+s1.toFixed(2)+'</div><div class="small">評定 '+(a*f).toFixed(2)+' ＋ 学力 '+(b1*g).toFixed(2)+(use1?' ＋ 特色 '+(d===null?'未入力':(d*i).toFixed(2)):'')+'</div></div><div class="card"><div class="metric-label">第2次選考 S2</div><div class="metric">'+(s2===null?'態度評価を入力':(use2&&d===null?'暫定 ':'')+s2.toFixed(2))+'</div><div class="small">学力 '+(b2*g2r).toFixed(2)+' ＋ 主体的態度 '+(c===null?'未入力':(c*h).toFixed(2))+(use2?' ＋ 特色 '+(d===null?'未入力':(d*i2).toFixed(2)):'')+'</div></div></div><div class="card"><div class="metric-label">5教科合計</div><div class="metric">'+total+' / 500</div><div class="small">'+(gap>0?'目標まであと '+gap+' 点':gap===0?'目標達成': '目標を '+Math.abs(gap)+' 点上回っています')+' ・ 1教科平均 '+(total/5).toFixed(1)+' 点</div><div class="small">優先して見直したい教科：'+weak.map(x=>x.s+' '+x.v+'点').join('、')+'</div></div><p class="small">評定換算 a '+a.toFixed(2)+' / 100　学力換算 b（第1次） '+b1.toFixed(2)+' / 100'+(c===null?'':'　態度換算 c '+c.toFixed(2)+' / 100')+'</p><div class="notice">この数値は選考資料の比率に基づく計算で、合格可能性・合否・合格最低点ではありません。重点化は入力した設定を適用しています。特色検査がある学校で得点未入力の場合は暫定値です。第1次・第2次の選考資料は別々に算出され、単純に合算して合否を判断するものではありません。</div>';saveAdmissionDraft()}

function addSchool(){return alert('高校の新規登録は運営側で行っています。高校データベースをご利用ください。')}
function resetSchoolFilters(){
 clearTimeout(schoolSearchTimer);
 window.__folioSchoolSearchToken=(window.__folioSchoolSearchToken||0)+1;
 schoolResultLimit=24;
 // Keep the current prefecture so resetting filters never unexpectedly starts a 47-prefecture download.
 const currentPrefecture=document.getElementById('prefectureFilter')?.value||'神奈川県';
 ['schoolSearch','prefectureFilter','schoolFilter','schoolCategoryFilter','schoolModeFilter','clubFinderType','schoolSort'].forEach(id=>{
  const el=document.getElementById(id);
  if(el)el.value=id==='clubFinderType'?'all':id==='schoolSort'?'name':id==='prefectureFilter'?currentPrefecture:'';
 });
 const input=document.getElementById('schoolSearch');
 if(input)input.value='';
 scheduleSchoolSearch();
}
let schoolResultLimit=24;
let schoolSearchTimer=null;
const schoolRenderCache=new Map();
function scheduleSchoolSearch(){
 clearTimeout(schoolSearchTimer);
 window.__folioSchoolSearchToken=(window.__folioSchoolSearchToken||0)+1;
 schoolResultLimit=24;
 const count=document.getElementById('schoolCount');
 if(count)count.textContent='検索条件を更新しています…';
 schoolSearchTimer=setTimeout(()=>{
  schoolSearchTimer=null;
  renderSchools();
 },180);
}
function showMoreSchools(){
 schoolResultLimit+=40;
 renderSchools();
}

function printSchoolSheets(mode,code,name){
 const selected=mode==='selected'
  ?[...document.querySelectorAll('[data-school-select]:checked')].map(el=>({code:el.dataset.schoolCode||'',name:el.dataset.schoolName||''}))
  :[{code:String(code||''),name:String(name||'')}];
 const schoolList=Array.isArray(schools)?schools:[];
 const targets=selected.map(x=>schoolList.find(s=>x.code&&String(s.schoolCode||'')===x.code)||schoolList.find(s=>String(s.name||'')===x.name)).filter(Boolean);
 if(!targets.length){alert(mode==='selected'?'印刷する高校を選択してください。':'高校データが見つかりません。');return}
 const popup=window.open('','_blank');
 if(!popup){alert('印刷画面を開けませんでした。ブラウザのポップアップ設定を確認してください。');return}
 const researchMap=(typeof schoolResearch!=='undefined'&&schoolResearch&&typeof schoolResearch==='object')?schoolResearch:{};
 const researchCodeMap=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode&&typeof schoolResearchByCode==='object')?schoolResearchByCode:{};
 const sourceLinks=(typeof researchLinks!=='undefined'&&Array.isArray(researchLinks))?researchLinks:[];
 const sheets=targets.map((school,index)=>{
  const research=researchCodeMap[school.schoolCode]||researchMap[schoolKey(school.name)]||{};
  const profile=research.profile||{};
  const club=getSchoolClubLists(school)||{};
  const clubs=[['運動部',club.sports],['文化部',club.culture]].filter(x=>x[1]);
  const items=(Array.isArray(research.items)?research.items:[]).filter(x=>Array.isArray(x)&&x.length>1);
  const links=(Array.isArray(research.links)?research.links:sourceLinks).filter(x=>Array.isArray(x)&&x.length>1);
  const facts=[['所在地',profile.address||school.address||school.place],['郵便番号',profile.postal],['学校種別',profile.kind||school.type],['課程・学科',profile.course||''],['アクセス',profile.access],['電話番号',profile.phone],['学校コード',school.schoolCode],['公式サイト',profile.official||school.url]];
  return '<article class="sheet"><header><div class="brand">folio.exam</div><div class="number">'+(index+1)+' / '+targets.length+'</div></header><h1>'+esc(school.name)+'</h1><p class="sub">'+esc(school.place||'')+'　'+esc(school.type||'')+'</p><section><h2>基本情報</h2><div class="facts">'+facts.filter(x=>x[1]).map(x=>'<div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>').join('')+'</div></section>'+(items.length?'<section><h2>学校情報</h2><div class="items">'+items.map(x=>'<div><b>'+esc(x[0])+'</b><p>'+esc(x[1])+'</p></div>').join('')+'</div></section>':'')+(clubs.length?'<section><h2>部活動</h2>'+clubs.map(x=>'<p><b>'+esc(x[0])+'：</b>'+esc(x[1])+'</p>').join('')+'</section>':'')+(links.length?'<section><h2>参考リンク</h2><ul>'+links.map(x=>'<li>'+esc(x[0])+'：'+esc(x[1])+'</li>').join('')+'</ul></section>':'')+'<footer>掲載情報は調査時点のものです。最新の募集・入試情報は学校・自治体の公式資料で確認してください。'+(research.checkedAt?'　確認日：'+esc(research.checkedAt):'')+'</footer></article>';
 }).join('');
 const printHtml='<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>高校資料｜folio.exam</title><style>*{box-sizing:border-box}body{margin:0;color:#17191f;font-family:-apple-system,BlinkMacSystemFont,"Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif}.print-toolbar{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid #ddd;padding:12px 16px;display:flex;gap:10px;align-items:center}.print-toolbar button{border:1px solid #bbb;border-radius:7px;background:#17191f;color:#fff;padding:10px 16px;font:inherit;cursor:pointer}.print-note{font-size:12px;color:#68707b}.sheet{padding:14mm 15mm;min-height:277mm;page-break-after:always;break-after:page}.sheet:last-child{page-break-after:auto;break-after:auto}header{display:flex;justify-content:space-between;border-bottom:1px solid #bbb;padding-bottom:5mm}.brand,.number,.sub,footer{color:#68707b;font-size:9pt}h1{font-size:23pt;margin:8mm 0 2mm}h2{font-size:12pt;border-left:3px solid #333;padding-left:8px;margin:6mm 0 3mm}.facts{display:grid;grid-template-columns:1fr 1fr;gap:2mm}.facts div{border:1px solid #ddd;border-radius:5px;padding:2.5mm;display:flex;flex-direction:column;gap:1mm}.facts b,.items b{font-size:9pt}.facts span,.items p,section p,li{font-size:9pt;line-height:1.5;margin:0;overflow-wrap:anywhere}.items{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.items>div{break-inside:avoid}.items p{margin-top:1mm}ul{padding-left:5mm}footer{border-top:1px solid #ddd;margin-top:7mm;padding-top:3mm;line-height:1.5}@page{size:A4;margin:0}@media print{.print-toolbar{display:none}.sheet{height:297mm;overflow:hidden}}@media screen{body{background:#eee}.sheet{background:white;width:210mm;min-height:297mm;margin:12px auto;box-shadow:0 2px 14px #0002}}</style></head><body><div class="print-toolbar"><button type="button" onclick="window.print()">印刷・PDFとして保存</button><span class="print-note">印刷画面で保存先を「PDFに保存」に設定できます。</span></div>'+sheets+'</body></html>';
 try{
  popup.document.open();
  popup.document.write(printHtml);
  popup.document.close();
  popup.focus();
  setTimeout(()=>{try{popup.print()}catch(error){console.error('folio.exam: print failed',error)}},700);
 }catch(error){
  console.error('folio.exam print generation error',error);
  try{popup.document.body.innerHTML='<p>印刷資料を作成できませんでした。元の画面に戻って再度お試しください。</p><button onclick="window.print()">印刷</button>'}catch(_){}
 }
}
function printSchoolSheet(code,name){printSchoolSheets('single',code,name)}
function printSelectedSchools(){printSchoolSheets('selected')}
const normalizeSchoolSearchText=value=>String(value??'').normalize('NFKC').toLowerCase().replace(/高等学校/g,'高校').replace(/自由ヶ丘/g,'自由が丘').replace(/[\s　・、，,。．.／/（）()「」『』【】\-_‐]/g,'');
// 「高津高校」のような入力でも、登録名「高津」に一致させる。
const normalizeSchoolQueryToken=value=>normalizeSchoolSearchText(value).replace(/高校$/,'').replace(/高等部$/,'');
let schoolDirectoryOrderCache={source:null,length:0,name:null,deviation:null};
function getSchoolDirectoryOrder(sort){
 const source=Array.isArray(schools)?schools:[];
 if(schoolDirectoryOrderCache.source!==source||schoolDirectoryOrderCache.length!==source.length){
  const collator=new Intl.Collator('ja');
  const valid=source.filter(s=>s&&typeof s==='object'&&typeof s.name==='string');
  const deviationOf=s=>{const research=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[s.schoolCode]:null)||schoolResearch[schoolKey(s.name)]||{};return Number((research.profile?.deviation||'').split('-').pop())||0};
  schoolDirectoryOrderCache={source,length:source.length,name:valid.slice().sort((a,b)=>collator.compare(a.name,b.name)),deviation:valid.slice().sort((a,b)=>deviationOf(b)-deviationOf(a))};
 }
 return sort==='deviation'?schoolDirectoryOrderCache.deviation:schoolDirectoryOrderCache.name;
}
const correspondenceSchoolProfiles=[{"id":"n","name":"N高等学校","subtitle":"学校法人角川ドワンゴ学園｜沖縄県うるま市","overview":"ネット学習を中心に、オンラインでの学習・交流と、通学型の学びを組み合わせられる広域通信制高校です。","features":["ネット学習を軸にした学習設計","映像教材・オンラインレポートなどのICT活用","メンター等への相談・学習サポート","オンライン・リアル双方の交流機会"],"styles":"ネットコース、通学系コースなど。募集年度・在籍校・キャンパスによって選択できるコースを確認してください。","support":"学習計画、レポート提出、進路相談のサポート内容や面談頻度を個別相談で確認しましょう。","check":"自宅学習の自己管理方法、スクーリング会場・日程、通学コースのキャンパス、コース別費用。","links":[["学校法人・学校概要","https://www.nnn.ed.jp/corporate/"],["ネットコース","https://www.nnn.ed.jp/course/net/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},{"id":"s","name":"S高等学校","subtitle":"学校法人角川ドワンゴ学園｜茨城県つくば市","overview":"N高グループの学習システム・教育プログラムを活用する広域通信制高校です。ネット中心の学びに加え、通学・交流の機会を組み合わせる選択肢があります。","features":["N高グループの共通学習システム","オンライン学習と探究活動","通学・交流の機会を組み合わせられる","本校所在地は茨城県つくば市"],"styles":"ネット中心の学習や通学型など。コース名称・開講状況は年度ごとの募集要項で確認してください。","support":"N高グループ共通のサポート内容と、S高に在籍した場合の担当窓口・スクーリング実施方法を確認しましょう。","check":"S高の在籍校としての手続、通学先キャンパス、スクーリング会場・日程、コース別費用。","links":[["学校法人・学校概要","https://www.nnn.ed.jp/corporate/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},{"id":"r","name":"R高等学校","subtitle":"学校法人角川ドワンゴ学園｜群馬県桐生市","overview":"2025年4月に開校したN高グループの通信制高校です。グループの学習プログラムを活用しながら、R高の本校は群馬県桐生市に置かれています。","features":["2025年4月開校","N高グループの学習プログラムを活用","ネット学習・通学等の選択肢","本校所在地は群馬県桐生市"],"styles":"グループ共通のコース体系を案内しています。R高で選択可能なコース・実施拠点は最新募集要項で確認してください。","support":"在籍校がR高となる場合の学習相談・進路支援の担当体制を確認しましょう。","check":"R高のスクーリング日程・会場、在籍校ごとのコース条件、キャンパスの利用条件。","links":[["学校法人・学校概要","https://www.nnn.ed.jp/corporate/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},{"id":"asuka-kawasaki","name":"飛鳥未来きぼう高等学校 川崎キャンパス","subtitle":"神奈川県川崎市幸区｜単位制・広域通信制","overview":"週1〜5日までの通学スタイルを案内し、自分のペースに合わせた高校生活を考えられる川崎キャンパスです。服装は自由と案内されています。","features":["週1〜5日の通学スタイル","ベーシック・スタンダード・ネット等のスタイル案内","進学・補習・メイク・ネイル等のプラス学習","図書室・PCルーム等の施設案内"],"styles":"ベーシック・スタンダード・ネットなど。進学・補習・美容系コースの開講状況はキャンパスごとに異なります。","support":"学習面・生活面の相談方法、担任との面談、レポートのフォロー体制を説明会で確認しましょう。","check":"希望コースが川崎キャンパスで開講しているか、登校曜日・時間、年間総費用、スクーリング会場。","links":[["川崎キャンパス紹介","https://www.sanko.ac.jp/asuka/kibou/kawasaki/"],["キャンパス情報・アクセス","https://www.sanko.ac.jp/asuka/kibou/kawasaki/information/"],["学校全体の紹介","https://www.sanko.ac.jp/asuka/kibou/"]]},{"id":"human-kawasaki","name":"ヒューマンキャンパスのぞみ高等学校 川崎学習センター","subtitle":"神奈川県川崎市川崎区｜専門分野の学びに特色","overview":"高校卒業に必要な学習と並行して、専門分野を学ぶ選択肢を案内する通信制高校です。川崎学習センターではIT・AI・プログラミングなど幅広い専攻が紹介されています。","features":["専門分野を組み合わせた学び","AI大学進学・プログラミング・パソコンIT等の専攻案内","週1〜5日など複数の学習スタイル","川崎駅から徒歩約5分と公式案内"],"styles":"専門コース・専門チャレンジコース・オンライン通学等。コースごとに通学日数や学習時間が異なります。","support":"専門授業と高校科目の時間配分、レポート支援、進路相談の担当体制を確認しましょう。","check":"川崎センターで実際に開講する専攻、授業曜日、追加費用、専門授業と卒業単位の関係。","links":[["川崎学習センター","https://www.hchs.ed.jp/campus/kawasaki/"],["学習スタイル","https://www.hchs.ed.jp/style/"],["学校の特長","https://www.hchs.ed.jp/feature/"]]},{"id":"kashima-kawasaki","name":"鹿島学園高等学校 通信制 川崎キャンパス","subtitle":"神奈川県川崎市川崎区｜学習センター","overview":"鹿島学園高等学校の通信制課程に学び、川崎キャンパスを学習拠点として利用する形です。複数の通学スタイルやオプション学習が案内されています。","features":["週1日・週2〜5日などの学習スタイル案内","大学進学・美容・音楽等のオプション紹介","文化祭・音楽祭などの学校行事案内","川崎市川崎区の学習拠点"],"styles":"週1日制・週2〜5日制など。キャンパスで選べる授業・オプションは拠点ごとに異なります。","support":"キャンパスで受けられる学習相談、レポート提出支援、進路指導の具体的な頻度を確認しましょう。","check":"川崎キャンパスでの開講講座、年間登校日数、宿泊スクーリングの有無、授業料以外の費用。","links":[["川崎キャンパス","https://kg-school.net/gakuen/campus/kawasaki/"],["学習スタイル","https://kg-school.net/gakuen/schoollife/styles"]]},{"id":"kashima-mizonokuchi","name":"鹿島学園高等学校 通信制 溝の口キャンパス","subtitle":"神奈川県川崎市高津区｜学習センター","overview":"鹿島学園高等学校の通信制課程の学習拠点です。自宅学習制や週1日・週2〜5日など、通学頻度を含む学習スタイルが案内されています。","features":["自宅学習制の案内","週1日・週2〜5日などのスタイル","大学進学・アニメ・マンガ・ゲーム・美容・音楽等のオプション紹介","溝の口・武蔵溝ノ口エリアの学習拠点"],"styles":"自宅学習制・週1日制・週2〜5日制など。利用できる講座や時間割はキャンパスへ確認してください。","support":"自宅学習を続けるための進捗確認・質問対応・面談の頻度を具体的に確認しましょう。","check":"登校曜日・時間、スクーリング会場、オプション授業の追加費用、川崎キャンパスとの違い。","links":[["溝の口キャンパス","https://kg-school.net/gakuen/campus/mizonokuchi/"],["学習スタイル","https://kg-school.net/gakuen/schoollife/styles"]]}];
const correspondenceProfileDetails={
 n:{learning:"必修学習はネット学習・スクーリング・テストが中心。映像教材とオンライン形式のレポートを組み合わせます。",schooling:"公式案内では、1・3年次は全国拠点の会場、原則2年次は在籍本校と全国拠点の両方でスクーリングを実施。特別活動は卒業までに30単位時間以上が必要です。",courses:"ネットコース、週1＋、週3・週5などのコース案内があります。年度・募集区分・キャンパスごとの開講状況を確認してください。",campus:"N高の本校は沖縄県うるま市。通学型を希望する場合は、選択予定コースの対象キャンパスと通学条件を確認してください。",check:"本校スクーリングの時期・会場、希望コースの募集有無、学費総額、進路サポートの利用方法。",links:[["必修授業・スクーリングの仕組み","https://www.nnn.ed.jp/attractiveness/curriculum/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},
 s:{learning:"N高グループ共通のネット学習・スクーリング・テストを基本とする学習システムを案内しています。映像学習とオンラインレポートを活用します。",schooling:"公式案内では、1・3年次は全国拠点の会場、原則2年次は在籍本校と全国拠点の両方でスクーリングを実施。特別活動は卒業までに30単位時間以上が必要です。",courses:"ネット中心のコースや通学型コースなど。S高で選択可能なコース・キャンパスは募集年度の案内で確認してください。",campus:"S高の本校は茨城県つくば市。通学型コースのキャンパスと、本校スクーリングの会場は分けて確認してください。",check:"S高の在籍校としての手続、2年次の本校スクーリング、希望キャンパス、コース別費用。",links:[["必修授業・スクーリングの仕組み","https://www.nnn.ed.jp/attractiveness/curriculum/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},
 r:{learning:"N高グループ共通のネット学習・スクーリング・テストを基本とする学習システムを案内しています。映像学習とオンラインレポートを活用します。",schooling:"公式案内では、1・3年次は全国拠点の会場、原則2年次は在籍本校と全国拠点の両方でスクーリングを実施。特別活動は卒業までに30単位時間以上が必要です。",courses:"N高グループのコース体系を活用。R高での募集コース・キャンパスは年度ごとの募集要項で確認してください。",campus:"R高の本校は群馬県桐生市。2025年4月開校。通学型コースの利用拠点とスクーリング会場を確認してください。",check:"R高の在籍校としての手続、スクーリング会場・日程、希望コースの実施拠点、学費。",links:[["必修授業・スクーリングの仕組み","https://www.nnn.ed.jp/attractiveness/curriculum/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},
 "asuka-kawasaki":{learning:"週1〜5日の通学スタイルを選べる案内です。ベーシック・スタンダード・ネットの各スタイルが掲載されています。",schooling:"通信制の必修スクーリングとは別に、キャンパスへの通学スタイルを確認してください。実際の登校曜日・授業時間は個別相談で確認が必要です。",courses:"進学・補習・メイク・ネイル・ダンスのほか、オンライン個別学習指導・英会話・韓国語・イラスト・キャリア探究などのコース案内があります。開講はキャンパスにより異なります。",campus:"〒212-0013 神奈川県川崎市幸区堀川町66番地2 興和川崎西口ビル2階。JR川崎駅から徒歩約8分、京急川崎駅から徒歩約7分。電話 050-5536-1814。",check:"希望する通学スタイルとコースが川崎で開講されるか、登校曜日、年間学費、必修スクーリング会場、入試・出願日程。",links:[["川崎キャンパス公式案内","https://www.sanko.ac.jp/asuka/kibou/kawasaki/"],["通学スタイル","https://www.sanko.ac.jp/asuka/kibou/kawasaki/"],["募集要項・学費","https://www.sanko.ac.jp/asuka/kibou/kawasaki/"]]},
 "human-kawasaki":{learning:"川崎学習センターは週0〜5日の登校スタイルを案内。一般通信・通学・大学進学専攻など、学校でも自宅でも学べる案内があります。",schooling:"学習センターへの通学日数と、在籍高校の必修スクーリングは別に確認してください。必修スクーリングの会場・日程・交通費は入学前に確認が必要です。",courses:"川崎で案内されている専攻にはAI大学進学、プログラミング、パソコンIT、AI・ロボット、ドローン、心理・コミュニケーション、ペット、英会話、調理・製菓、手話、茶道などがあります。年度により開講状況が変わる場合があります。",campus:"〒210-0006 神奈川県川崎市川崎区砂子1-2-4 川崎砂子ビルディング3F。京急川崎駅から徒歩約2分、JR川崎駅から徒歩約5分。電話 044-874-6096。",check:"希望専攻の開講曜日・授業料、週0〜5日の選び方、個別学習支援、卒業後の進路サポート、必修スクーリング会場。",links:[["川崎学習センター公式案内","https://www.hchs.ed.jp/campus/kawasaki/"],["学習スタイル・5つのコース","https://www.hchs.ed.jp/style/"],["専門分野の紹介","https://www.hchs.ed.jp/"]]},
 "kashima-kawasaki":{learning:"川崎キャンパスでは週2〜5日制・週1日制を案内。レポート・視聴票のサポート授業に関するキャンパス発信も確認できます。",schooling:"キャンパスへの通学と、鹿島学園の必修スクーリングは別の予定です。スクーリング会場・日程・宿泊の有無を学校に確認してください。",courses:"大学進学、ネイル・メイク・美容、音楽、スキルアップなどのオプションコースを案内。キャンパスごとの実施内容を確認してください。",campus:"〒210-0002 神奈川県川崎市川崎区榎町1-1 川崎センタービル4階。電話 044-380-3236。",check:"週1日と週2〜5日の違い、レポート・視聴票サポートの曜日、希望オプションの追加費用、スクーリング会場、年間総費用。",links:[["川崎キャンパス公式案内","https://kg-school.net/gakuen/campus/kawasaki/"],["学習スタイル","https://kg-school.net/gakuen/schoollife/styles"],["入学案内・学費","https://kg-school.net/gakuen/admission/"]]},
 "kashima-mizonokuchi":{learning:"溝の口キャンパスでは週2〜5日制・週1日制・自宅学習制を案内しています。通学頻度を抑えたい場合も、自宅学習を中心にしたい場合も比較できます。",schooling:"キャンパスへの登校日数と、鹿島学園の必修スクーリングは別の予定です。会場・日程・交通費を出願前に確認してください。",courses:"大学進学、アニメ・マンガ・ゲーム、ネイル・メイク・美容、音楽などの学習オプションを案内。受講可能な曜日・追加費用はキャンパスに確認してください。",campus:"〒213-0011 神奈川県川崎市高津区久本1-7-13 3F。電話 044-820-6240。",check:"自宅学習制の学習管理方法、週1日・週2〜5日の違い、オプション授業の追加費用、スクーリング会場、年間総費用。",links:[["溝の口キャンパス公式案内","https://kg-school.net/gakuen/campus/mizonokuchi"],["学習スタイル","https://kg-school.net/gakuen/schoollife/styles"],["入学案内・学費","https://kg-school.net/gakuen/admission/"]]}
};

Object.assign(correspondenceProfileDetails,{
 n:{mark:"N",markNote:"N高グループの識別表示（校章画像ではありません）",media:[{src:"https://images.microcms-assets.io/assets/70ff8b7d885148cfbdf46fef66f097bb/2c4e178dcb034b8fb7068b1fc36a2c63/top_kv_1.jpg",caption:"N高グループ公式サイトのメインビジュアル"}],resources:[["公式資料請求・説明会","https://www.nnn.ed.jp/"],["2027年度入学案内","https://www.nnn.ed.jp/admission/"],["必修授業・スクーリング","https://www.nnn.ed.jp/attractiveness/curriculum/"],["コース紹介","https://www.nnn.ed.jp/course/"],["大学合格実績・進路","https://www.nnn.ed.jp/career/"]]},
 s:{mark:"S",markNote:"N高グループの識別表示（校章画像ではありません）",media:[{src:"https://images.microcms-assets.io/assets/70ff8b7d885148cfbdf46fef66f097bb/2c4e178dcb034b8fb7068b1fc36a2c63/top_kv_1.jpg",caption:"N高グループ共通の公式ビジュアル。S高固有の校舎写真ではありません"}],resources:[["公式資料請求・説明会","https://www.nnn.ed.jp/"],["入学案内","https://www.nnn.ed.jp/admission/"],["スクーリングについて","https://www.nnn.ed.jp/attractiveness/curriculum/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},
 r:{mark:"R",markNote:"N高グループの識別表示（校章画像ではありません）",media:[{src:"https://images.microcms-assets.io/assets/70ff8b7d885148cfbdf46fef66f097bb/2c4e178dcb034b8fb7068b1fc36a2c63/top_kv_1.jpg",caption:"N高グループ共通の公式ビジュアル。R高固有の校舎写真ではありません"}],resources:[["公式資料請求・説明会","https://www.nnn.ed.jp/"],["入学案内","https://www.nnn.ed.jp/admission/"],["スクーリングについて","https://www.nnn.ed.jp/attractiveness/curriculum/"],["コース紹介","https://www.nnn.ed.jp/course/"],["キャンパス一覧","https://www.nnn.ed.jp/campus/"]]},
 "asuka-kawasaki":{mark:"飛",markNote:"学校名を用いた識別表示（公式校章ではありません）",media:[{src:"https://www.sanko.ac.jp/asuka/content/uploads/sites/4/2026/10/2.png",caption:"川崎キャンパスの建物（公式紹介記事）"},{src:"https://www.sanko.ac.jp/asuka/content/uploads/sites/4/2026/10/5.png",caption:"川崎キャンパスの教室（公式紹介記事）"},{src:"https://www.sanko.ac.jp/asuka/content/uploads/sites/4/2026/10/%E5%90%8D%E7%A7%B0%E6%9C%AA%E8%A8%AD%E5%AE%9A%E3%81%AE%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-56.png",caption:"川崎キャンパスの図書・資料スペース（公式紹介記事）"}],resources:[["川崎キャンパス公式ページ","https://www.sanko.ac.jp/asuka/kibou/kawasaki/"],["2027年度募集要項","https://www.sanko.ac.jp/asuka/kibou/kawasaki/entry/"],["キャンパス情報・アクセス","https://www.sanko.ac.jp/asuka/kibou/kawasaki/information/"],["通学スタイル","https://www.sanko.ac.jp/asuka/kibou/kawasaki/"],["校舎紹介・写真","https://www.sanko.ac.jp/asuka/kibou/kawasaki/news/36352/"],["資料請求・説明会","https://www.sanko.ac.jp/asuka/kibou/kawasaki/entry/"]]},
 "human-kawasaki":{mark:"H",markNote:"学校名を用いた識別表示（公式校章ではありません）",media:[{src:"https://www.hchs.ed.jp/assets_c/2026/01/e595169d2744148b1788ed945ae8d584002514f0-thumb-500xauto-261891.jpg",caption:"川崎学習センター公式ビジュアル"}],resources:[["川崎学習センター公式ページ","https://www.hchs.ed.jp/campus/kawasaki/"],["学習スタイル・コース","https://www.hchs.ed.jp/course/"],["専門分野の紹介","https://www.hchs.ed.jp/special/"],["入学案内","https://www.hchs.ed.jp/"],["神奈川県の学習センター一覧","https://www.hchs.ed.jp/area/kanagawa.php"]]},
 "kashima-kawasaki":{mark:"鹿",markNote:"学校名を用いた識別表示（公式校章ではありません）",media:[],resources:[["川崎キャンパス公式案内","https://kg-school.net/gakuen/campus/kawasaki/"],["募集要項・出願書類","https://kg-school.net/gakuen/admission/requirements"],["学費・ローン","https://kg-school.net/gakuen/admission/tuition"],["学習スタイル","https://kg-school.net/gakuen/schoollife/styles"],["デジタルパンフレット","https://kg-school.net/gakuen/campus/kawasaki/"]]},
 "kashima-mizonokuchi":{mark:"鹿",markNote:"学校名を用いた識別表示（公式校章ではありません）",media:[],resources:[["溝の口キャンパス公式案内","https://kg-school.net/gakuen/campus/mizonokuchi"],["募集要項・出願書類","https://kg-school.net/gakuen/admission/requirements"],["学費・ローン","https://kg-school.net/gakuen/admission/tuition"],["学習スタイル","https://kg-school.net/gakuen/schoollife/styles"],["デジタルパンフレット","https://kg-school.net/gakuen/campus/mizonokuchi"]]}
});


const correspondenceCompareSources={
 nnn:[["2027年度募集要項","https://www.nnn.ed.jp/admission/"],["2026年度学費資料（参考）","https://nnn.ed.jp/pamphlet/application_guide_2026.pdf"],["卒業要件","https://www.nnn.ed.jp/attractiveness/curriculum/"],["2026年大学合格実績","https://www.nnn.ed.jp/results/next_stage/"]],
 asuka:[["川崎2027年度募集要項","https://www.sanko.ac.jp/asuka/kibou/kawasaki/entry/"],["学費公開表","https://www.sanko.ac.jp/asuka/admissions/fee/"],["卒業要件","https://www.sanko.ac.jp/asuka/tsushinsei/flow/"],["進路実績（グループ）","https://www.sanko.ac.jp/asuka/graduate/achievement/"]],
 human:[["2027年度学校案内告知","https://www.hchs.ed.jp/news/2026/entry137151.php"],["学費・入学案内","https://www.hchs.ed.jp/guide/"],["卒業要件","https://www.hchs.ed.jp/faq/"],["進路実績","https://www.hchs.ed.jp/about/shinro.php"],["川崎学習センター","https://www.hchs.ed.jp/campus/kawasaki/"]],
 kashima:[["2027年度募集要項","https://kg-school.net/gakuen/admission/requirements"],["学費","https://kg-school.net/gakuen/admission/tution"],["卒業要件","https://kg-school.net/gakuen/schoollife/learning"],["デジタルパンフレット","https://my.ebook5.net/kg-school/ksge2502/"]]
};
const nnnCompare={tuition:"2026年度公式資料の参考値：通信課程・普通科モデル3年間206,200円、普通科ベーシック739,000円。週5・週3・週1＋や提携スクールは別料金。2027年度額は最新要項で確認。",admission:"2027年度募集要項を公開。Web出願。新入学・転入学・編入学で必要書類や選考が異なる。週5・週3・週1＋は通信課程とは別に出願・選考が必要な場合あり。",graduation:"3年以上在籍、必履修科目を含む74単位以上、特別活動の必要時間数、学費等の納入。科目ごとにレポート・スクーリング・テスト・評定条件を満たす。",career:"N高グループ合算の2026年大学合格実績：国公立205名、主要私立4,057名。GMARCH325名。延べ合格者数で、N/S/R別・川崎拠点別ではない。",year:"学費は2026年度資料／募集は2027年度"};
const asukaCompare={tuition:"グループ公開学費表（2026年掲載）：ベーシック・ネット年間目安225,000円、スタンダード305,000円、3DAY・5DAY405,000円（就学支援金適用例）。選考料・選択コース費・行事費等は別。川崎2027要項で要確認。",admission:"川崎キャンパス2027年度募集要項あり。出願前に説明会・相談会等へ参加。選考は書類審査・面接。新入学・転入学・編入学を受付。",graduation:"3年以上在籍、必履修科目を含む74単位以上、特別活動30時間以上。レポート・スクーリング・単位認定試験を履修。転編入は前籍校の単位・在籍期間を個別確認。",career:"公式ページは飛鳥未来高校グループの進路例を掲載。ただし飛鳥未来きぼう高校・川崎キャンパス単独の人数ではないため、実績数として転用しない。",year:"学費は2026年掲載のグループ参考表／募集は2027年度"};
const humanCompare={tuition:"2027年度掲載・年間24単位モデル：一般通信は初年度122,000円／次年度92,000円、通学242,000円／212,000円、専門チャレンジ412,000円／382,000円、専門562,000円／532,000円（就学支援金適用例）。教材・スクーリング・端末等は別途。",admission:"新入学・転入学・編入学を受付。選考は随時実施、検定料15,000円、合格通知は選考後7日以内に郵送。のぞみ高校用の指定書式を使用。",graduation:"3年以上在籍、必修科目を含む74単位以上、特別活動30単位時間以上。レポート・スクーリング・試験で単位修得。転編入は前籍校の単位・在籍期間を引継ぎ可能。",career:"2025年度のヒューマンキャンパス高校・のぞみ高校合算：国公立大3名、私立大219名、短大27名、美術・芸術大21名、専門学校425名。川崎学習センター単独ではない。",year:"学費は2027年度掲載の年間24単位モデル／進路は2025年度2校合算"};
const kashimaCompare={tuition:"公式標準新入生モデル（就学支援金適用例）：入学金0円、施設費年24,000円、授業料1単位12,000円、管理・通信費年49,000円、共済掛金252円。25・25・24単位モデル3年間219,756円。学習センター・通学・オプション費は別。",admission:"2027年4月入学の出願期間は2026年11月1日〜2027年4月15日。書類選考・面接、結果は原則2週間以内。転入・編入は随時受付。キャンパス別の受入状況は要確認。",graduation:"3年以上在籍、必履修科目を含む74単位以上、特別活動36時間以上。レポート・スクーリング・単位認定試験で単位修得。公式案内ではスクーリング年間約10日。",career:"川崎・溝の口キャンパス別の進学・就職人数は公式公開資料で未確認。各キャンパスの進路指導内容と最新実績を個別相談で確認。",year:"学費は公式標準モデル／募集は2027年度"};
["n","s","r"].forEach(id=>correspondenceProfileDetails[id].comparison={...nnnCompare,sources:correspondenceCompareSources.nnn});
correspondenceProfileDetails["asuka-kawasaki"].comparison={...asukaCompare,sources:correspondenceCompareSources.asuka};
correspondenceProfileDetails["human-kawasaki"].comparison={...humanCompare,sources:correspondenceCompareSources.human};
["kashima-kawasaki","kashima-mizonokuchi"].forEach(id=>correspondenceProfileDetails[id].comparison={...kashimaCompare,sources:correspondenceCompareSources.kashima});

function openCorrespondenceProfile(id){
 const profile=correspondenceSchoolProfiles.find(item=>item.id===id);
 const root=document.getElementById('correspondenceDetailContent');
 if(!profile||!root)return;
 const detail=correspondenceProfileDetails[id]||{};
 const renderPanel=(title,value)=>value?'<section class="correspondence-detail-panel"><h3>'+esc(title)+'</h3><p>'+esc(value)+'</p></section>':'';
 const links=[...(profile.links||[]),...(detail.links||[])].filter((item,index,array)=>Array.isArray(item)&&item[1]&&array.findIndex(x=>x[1]===item[1])===index);
 const media=(detail.media||[]).map(m=>'<figure class="correspondence-media-item"><img src="'+esc(m.src)+'" alt="'+esc(profile.name+' '+m.caption)+'" loading="lazy"><figcaption>'+esc(m.caption)+'</figcaption></figure>').join('');
 const resources=(detail.resources||[]).map(x=>'<a class="correspondence-resource-link" href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer"><span>'+esc(x[0])+'</span><b>↗</b></a>').join('');
 const mark='<div class="correspondence-school-mark" aria-label="'+esc(detail.markNote||'学校識別表示')+'">'+esc(detail.mark||'学')+'</div>';
 const cmp=detail.comparison||{};
 const comparisonHtml='<section class="correspondence-comparison"><div class="correspondence-section-heading"><span>AT A GLANCE / VERIFIED DATA</span><h2>学費・入試・卒業・進路</h2><p>'+esc(cmp.year||'掲載年度を確認してください')+'</p></div><div class="correspondence-comparison-grid">'+[['学費',cmp.tuition],['入試・出願',cmp.admission],['卒業要件',cmp.graduation],['進路実績',cmp.career]].map(([label,value])=>'<article class="correspondence-comparison-card"><h3>'+esc(label)+'</h3><p>'+esc(value||'公式資料で確認できた情報は未登録です。')+'</p></article>').join('')+'</div><div class="correspondence-source-list">'+(cmp.sources||[]).map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join('')+'</div></section>';
 root.innerHTML='<div class="correspondence-detail-shell"><header class="correspondence-detail-hero"><div class="correspondence-detail-kicker">FOLIO.EXAM / SCHOOL GUIDE</div><div class="correspondence-detail-brand">'+mark+'<div><h1>'+esc(profile.name)+'</h1><div class="correspondence-detail-sub">'+esc(profile.subtitle)+'</div></div></div><p class="correspondence-detail-overview">'+esc(profile.overview)+'</p><div class="correspondence-detail-tags">'+profile.features.slice(0,4).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><p class="correspondence-mark-note">'+esc(detail.markNote||'学校識別表示')+'</p></header>'+comparisonHtml+(media?'<section class="correspondence-media-section"><div class="correspondence-section-heading"><span>01 / GALLERY</span><h2>校舎・学びの風景</h2><p>学校・キャンパス公式サイトに掲載された画像を使用しています。</p></div><div class="correspondence-media-grid">'+media+'</div></section>':'')+'<section class="correspondence-detail-section"><div class="correspondence-section-heading"><span>02 / LEARNING</span><h2>学びの仕組み</h2></div><div class="correspondence-detail-grid">'+renderPanel('学習の進め方',detail.learning)+renderPanel('スクーリング・登校',detail.schooling)+renderPanel('コース・専門分野',detail.courses)+renderPanel('学習スタイル・コース',profile.styles)+renderPanel('サポート・学習環境',profile.support)+'</div></section><section class="correspondence-detail-section"><div class="correspondence-section-heading"><span>03 / SCHOOL</span><h2>学校・キャンパス情報</h2></div><div class="correspondence-detail-grid">'+renderPanel('所在地・アクセス',detail.campus)+renderPanel('学校の主な特徴',profile.features.join('／'))+renderPanel('学校選びの確認ポイント',detail.check||profile.check)+'</div></section><section class="correspondence-detail-check"><div class="correspondence-section-heading"><span>04 / CHECKLIST</span><h2>説明会で確認すること</h2></div><ul><li>年間の登校日数と、キャンパス通学・必修スクーリングの違い</li><li>年間総費用（入学金・授業料・施設費・教材費・専門授業料・交通費）</li><li>レポート提出の締切、質問対応、遅れた場合のフォロー</li><li>卒業までの単位・特別活動の進捗管理と担任面談</li><li>転入・編入時に認定される単位・在籍期間</li><li>大学進学・専門学校・就職に向けた支援内容</li></ul></section><section class="correspondence-detail-section"><div class="correspondence-section-heading"><span>05 / OFFICIAL MATERIALS</span><h2>公式資料・募集要項・学校情報</h2><p>出願年度の最新資料を必ず確認してください。</p></div><div class="correspondence-resource-grid">'+resources+'</div></section><div class="correspondence-detail-links">'+links.map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join('')+'</div><p class="correspondence-detail-disclaimer">掲載内容は各学校・キャンパスの公式案内をもとに整理しています。表示マークは学校名の識別用で、公式校章・校章画像ではありません。公式校章が公開素材として確認できた学校については、権利・利用条件を確認したうえで別途掲載します。学費の具体額、入試日程、募集条件、開講コース、登校日数、スクーリング会場は年度・コース・履修状況により異なります。未確認の数値は推測で掲載していません。学習センター・キャンパスは在籍する高等学校本体と異なる場合があります。</p></div>';
 showPage('correspondence-detail');
}
function isCorrespondenceSchoolRecord(s,profile){
 const text=[s?.name,s?.branchType,s?.type,profile?.kind,profile?.course].filter(Boolean).join(' ');
 const name=String(s?.name||'').normalize('NFKC');
 return /通信制|通信教育|広域通信|単位制.*通信/.test(text)||/^[ＮNＳSＲR]高等学校$/.test(name)||/飛鳥未来きぼう高等学校|ヒューマンキャンパスのぞみ高等学校/.test(name);
}
function getCorrespondenceProfileIdForText(value){
 const text=String(value||'').normalize('NFKC').replace(/[　\\s]/g,'');
 const rules=[['n',/(?:^|[^A-Z])N高等学校|Ｎ高等学校/],['s',/(?:^|[^A-Z])S高等学校|Ｓ高等学校/],['r',/(?:^|[^A-Z])R高等学校|Ｒ高等学校/],['asuka-kawasaki',/飛鳥未来きぼう高等学校(?:川崎キャンパス)?/],['human-kawasaki',/ヒューマンキャンパスのぞみ高等学校(?:川崎学習センター)?/],['kashima-kawasaki',/鹿島学園高等学校.*川崎キャンパス/],['kashima-mizonokuchi',/鹿島学園高等学校.*溝の口キャンパス/]];
 return rules.find(([,pattern])=>pattern.test(text))?.[0]||'';
}

async function renderSchoolsAsync(catalogAlreadyReady=false){
 const el=document.getElementById('schoolRows');if(!el)return;
 const renderToken=(window.__folioSchoolSearchToken||0)+1;
 window.__folioSchoolSearchToken=renderToken;
 const rawQuery=(document.getElementById('schoolSearch')?.value||'').trim().toLowerCase();
 const queryTokens=rawQuery.split(/[\s　]+/).map(normalizeSchoolQueryToken).filter(Boolean);
 const q=rawQuery,type=document.getElementById('schoolFilter')?.value||'';
 const schoolCategory=document.getElementById('schoolCategoryFilter')?.value||'';
 const schoolMode=document.getElementById('schoolModeFilter')?.value||'';
 const prefecture=document.getElementById('prefectureFilter')?.value||'';
 const clubType=document.getElementById('clubFinderType')?.value||'all';
 const sort=document.getElementById('schoolSort')?.value||'name';
 const schoolResults=[];
 const needsClubData=clubType!=='all'; // キーワード検索だけでは全校の部活動情報を先読みしない
 const getCachedSchool=(s)=>{
  const cacheKey=String(s.schoolCode||s.id||s.name);
  let cached=schoolRenderCache.get(cacheKey);
  if(!cached){
   const research=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[s.schoolCode]:null)||schoolResearch[schoolKey(s.name)]||{};
   cached={research,profile:research.profile||{},clubEntries:null,basicSearchable:null,baseSearchable:null};
   schoolRenderCache.set(cacheKey,cached);
  }
  return cached;
 };
 const getClubEntries=(s,cached)=>{
  if(!cached.clubEntries){
   const lists=getSchoolClubLists(s),entries=[];
   for(const [key,label] of [['sports','運動部'],['culture','文化部']]){
    for(const name of splitClubEntries(lists[key]))entries.push({name,category:label});
   }
   cached.clubEntries=entries;
  }
  return cached.clubEntries;
 };
 const progressCount=document.getElementById('schoolCount');
 let catalogPromise=null;
 if(!catalogAlreadyReady&&prefecture){
  if(progressCount)progressCount.textContent=prefecture+'の保存済みデータを表示中…';
  // Load only the selected prefecture. Never fetch all 47 shards for an
  // unfiltered database view; the user can choose another region on demand.
  catalogPromise=ensureSchoolCatalog(prefecture).catch(error=>{
   console.error('folio.exam: prefecture catalog load failed',error);
   return null;
  });
 }else if(!prefecture&&progressCount){
  progressCount.textContent='都道府県を選択すると、その地域の高校データを読み込みます';
 }
 // Narrow the source before the expensive search pass. The previous version
 // walked every national record even when a prefecture was selected.
 const schoolSource=getSchoolDirectoryOrder(sort).filter(s=>{
  if(!prefecture)return true;
  const code=String(s.schoolCode||'');
  const codePrefecture=code.startsWith('D1')?(schoolCatalogPrefectureCodes[code.slice(2,4)]||''):'';
  if(codePrefecture===prefecture)return true;
  const place=String(s.place||'')+' '+String(s.address||'');
  if(place.includes(prefecture))return true;
  const research=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[s.schoolCode]:null)||schoolResearch[schoolKey(s.name)]||{};
  return String(research.profile?.address||'').includes(prefecture);
 });
 if(progressCount)progressCount.textContent=(prefecture||'全国')+'の高校データを確認中… 0 / '+schoolSource.length+'件';
 for(let schoolIndex=0;schoolIndex<schoolSource.length;schoolIndex++){
  if(renderToken!==window.__folioSchoolSearchToken)return;
  if(schoolIndex>0&&schoolIndex%96===0){
   const count=document.getElementById('schoolCount');
   if(count)count.textContent=(prefecture||'全国')+'の高校データを確認中… '+schoolIndex+' / '+schoolSource.length+'件';
   await new Promise(resolve=>setTimeout(resolve,12));
   if(renderToken!==window.__folioSchoolSearchToken)return;
  }
  const s=schoolSource[schoolIndex];
  /* Ignore malformed legacy/local records without allowing one bad row
     to abort the entire directory render. Keep the original saved data intact. */
  if(!s||typeof s!=='object'||typeof s.name!=='string'||!s.name.trim())continue;
  if(type&&!String(s.type||'').includes(type))continue;
  if(schoolCategory&&s.schoolKind!==schoolCategory)continue;
  const cached=getCachedSchool(s),profile=cached.profile;
  if(schoolMode==='correspondence'&&!isCorrespondenceSchoolRecord(s,profile))continue;
  if(schoolMode==='other'&&isCorrespondenceSchoolRecord(s,profile))continue;
  const addressText=[s.place,s.address,profile.address].filter(Boolean).join(' ');
  const schoolCodePrefecture=String(s.schoolCode||'').startsWith('D1')?(schoolCatalogPrefectureCodes[String(s.schoolCode).slice(2,4)]||''):'';
  if(prefecture&&schoolCodePrefecture!==prefecture&&!addressText.includes(prefecture))continue;
  let visibleClubs=[];
  if(needsClubData){
   const entries=getClubEntries(s,cached);
   visibleClubs=clubType==='all'?entries:entries.filter(x=>x.category===(clubType==='sports'?'運動部':'文化部'));
   if(clubType!=='all'&&!visibleClubs.length)continue;
  }
  if(queryTokens.length){
   // Most searches are by school name or municipality. Check the small,
   // frequently-used fields first; build the heavier comparison/detail index
   // only when the basic fields do not match.
   if(!cached.basicSearchable){
    cached.basicSearchable=normalizeSchoolSearchText([s.name,s.place,s.address,s.schoolCode,s.type,s.schoolKind,s.branchType,s.url,profile.address,profile.kind,profile.course].join(' '));
   }
   let matches=queryTokens.every(token=>cached.basicSearchable.includes(token));
   if(!matches){
    if(!cached.baseSearchable){
     const research=cached.research;
     const nonClubResearch=(research.items||[]).filter(x=>x&& !String(x[0]||'').includes('部活動')).map(x=>Array.isArray(x)?x.join(' '):'').join(' ');
     const detail=schoolDetails&&typeof schoolDetails==='object'?schoolDetails[String(s.id)]||schoolDetails[String(s.schoolCode)]||{}:{};
     cached.baseSearchable=normalizeSchoolSearchText([cached.basicSearchable,Object.values(detail&&typeof detail==='object'?detail:{}).join(' '),nonClubResearch].join(' '));
    }
    matches=queryTokens.every(token=>cached.baseSearchable.includes(token));
   }
   if(!matches){
    const entries=getClubEntries(s,cached);
    visibleClubs=clubType==='all'?entries:entries.filter(x=>x.category===(clubType==='sports'?'運動部':'文化部'));
    const clubSearchable=normalizeSchoolSearchText(visibleClubs.map(x=>x.name).join(' '));
    if(!queryTokens.every(token=>clubSearchable.includes(token)))continue;
   }
  }
  const matchedClubs=q?visibleClubs.filter(x=>queryTokens.every(token=>normalizeSchoolSearchText(x.name).includes(token))):visibleClubs;
  schoolResults.push({school:s,profile,clubEntries:visibleClubs,matchedClubs,cached});
 }
 // schoolSource is already sorted and cached; avoid sorting filtered results on every search.
 const campusPanel=document.getElementById('correspondenceCampusDirectory');
 const campusCards=campusPanel?[...campusPanel.querySelectorAll('.correspondence-campus-card')]:[];
 const campusResults=campusCards.filter(card=>(!q||queryTokens.every(token=>normalizeSchoolSearchText(card.textContent).includes(token)))&&!type&&!schoolCategory&&clubType==='all'&&(!schoolMode||schoolMode==='correspondence')&&(!prefecture||card.textContent.includes(prefecture))).map(card=>({title:card.querySelector('h3')?.textContent||'通信制キャンパス',profileId:getCorrespondenceProfileIdForText(card.querySelector('h3')?.textContent||''),kind:card.querySelector('.campus-card-tag')?.textContent||'通信制施設',text:[...card.querySelectorAll('p')].map(p=>p.textContent).join(' '),url:card.querySelector('a')?.href||'',link:card.querySelector('a')?.textContent||'公式情報を見る'}));
 const total=schoolResults.length+campusResults.length;
 if(queryTokens.length){const score=item=>{const name=normalizeSchoolSearchText(item.school?.name||item.title||'');return queryTokens.reduce((n,t)=>n+(name===t?100:name.startsWith(t)?30:name.includes(t)?15:0),0)};schoolResults.sort((a,b)=>score(b)-score(a));}
 const count=document.getElementById('schoolCount');
 if(count)count.textContent='検索結果 '+total.toLocaleString('ja-JP')+'件　｜　高校 '+schoolResults.length.toLocaleString('ja-JP')+'校・通信制キャンパス等 '+campusResults.length+'施設　｜　登録データ '+schools.length.toLocaleString('ja-JP')+'件';
 const schoolHtml=schoolResults.slice(0,schoolResultLimit).map(x=>{
  const s=x.school,p=x.profile;
  const research=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[s.schoolCode]:null)||schoolResearch[schoolKey(s.name)]||{};
  const audit=schoolAuditFlags[schoolKey(s.name)];
  const kindLabel=s.schoolKind==='D2'?'中等教育学校（後期課程）':s.schoolKind==='E1'?'特別支援学校（学部構成は別確認）':'高等学校';
  const visibleClubs=q?x.matchedClubs:(x.clubEntries.length?x.clubEntries:(needsClubData?[]:getClubEntries(s,x.cached)));
  const clubHtml=visibleClubs.length?'<div class="unified-result-clubs">'+visibleClubs.slice(0,12).map(club=>'<span class="unified-result-club">'+esc(club.category)+'：'+esc(club.name)+'</span>').join('')+(visibleClubs.length>12?'<span class="unified-result-club">ほか '+(visibleClubs.length-12)+' 件</span>':'')+'</div>':'';
  const researchMeta=(research.items||[]).length?'個別調査 '+research.items.length+'項目 ・ 出典 '+(research.links||[]).length+'件'+(research.checkedAt?' ・ 確認 '+research.checkedAt:''):'個別調査情報は未登録';
  const official=p.official||(s.url&&/^https:/.test(s.url)?s.url:'');
  const correspondence=isCorrespondenceSchoolRecord(s,p);
  // Defer comparison-data extraction until a user expands this school's details.
  const extraDetails='<details class="school-db-expanded" ontoggle="loadSchoolDatabaseDetails(this,\''+esc(s.schoolCode||'')+'\',\''+esc(s.name||'').replace(/'/g,'&#39;')+'\')"><summary>比較データを使って学校情報を表示 <span>開いて確認</span></summary><div class="school-db-expanded-body"><p class="school-db-no-detail">必要な情報だけ読み込みます。</p></div></details>';
  return '<article class="unified-result-card"><div class="unified-result-top"><label class="school-print-select"><input type="checkbox" data-school-select data-school-code="'+esc(s.schoolCode||'')+'" data-school-name="'+esc(s.name||'')+'"> 印刷</label><button type="button" class="unified-result-title unified-result-title-button" style="appearance:none;border:0;background:transparent;padding:0;color:inherit;font:inherit;font-weight:inherit;text-align:left;cursor:pointer" data-school-detail data-school-code="'+esc(s.schoolCode||'')+'" data-school-name="'+esc(s.name||'')+'" aria-label="'+esc(s.name)+'の詳細を開く">'+esc(s.name)+'　↗</button><span class="unified-result-kind">'+esc(kindLabel)+'・'+esc(s.type||'区分未確認')+(correspondence?'・通信制':'')+(s.branchType==='分校'?'・分校':'')+'</span></div><div class="unified-result-meta">'+esc(p.address||s.address||s.place||'所在地未確認')+(p.deviationLabel?' ・ 偏差値目安 '+esc(p.deviationLabel):'')+(audit?' ・ '+esc(audit.label):'')+'</div><div class="unified-result-research">'+esc(researchMeta)+'</div>'+clubHtml+extraDetails+'<div class="unified-result-actions">'+(official?'<a href="'+esc(official)+'" target="_blank" rel="noopener">公式サイト ↗</a>':'<span class="small">公式URL未確認</span>')+'<button class="btn light" type="button" data-print-school-code="'+esc(s.schoolCode||'')+'" data-print-school-name="'+esc(s.name||'')+'" onclick="printSchoolSheet(this.dataset.printSchoolCode,this.dataset.printSchoolName)">1校PDF・印刷</button><button class="btn light" type="button" data-school-detail data-school-code="'+esc(s.schoolCode||'')+'" data-school-name="'+esc(s.name||'')+'">学校詳細を見る ↗</button><button class="btn compare-school-add" type="button" onclick="toggleCompareBySchoolCode(this)" data-school-code="'+esc(s.schoolCode||'')+'" data-school-name="'+esc(s.name||'')+'">'+(compareIds.some(id=>String(id)===String(s.id))?'比較から外す':'＋ 比較に追加')+'</button></div></article>';
 }).join('');
 const campusHtml=campusResults.map(x=>'<article class="unified-result-card"><div class="unified-result-top"><div class="unified-result-title">'+esc(x.title)+'</div><span class="unified-result-kind">通信制キャンパス・学習施設</span></div><div class="unified-result-meta">'+esc(x.kind)+' ・ '+esc(x.text)+'</div><div class="unified-result-actions"><a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(x.link)+' ↗</a>'+(x.profileId?'<button type="button" class="btn light" onclick="openCorrespondenceProfile(\''+x.profileId+'\')">独自紹介ページ ↗</button>':'')+'<span class="small">高校本体とは別の施設表示</span></div></article>').join('');
 el.innerHTML=total?'<div class="school-print-toolbar"><span>チェックした高校をまとめて印刷</span><button type="button" class="btn light" onclick="printSelectedSchools()">選択した高校を冊子用に印刷</button></div>'+schoolHtml+campusHtml+(schoolResults.length>schoolResultLimit?'<div class="school-load-more-wrap"><button type="button" class="btn light school-load-more" onclick="showMoreSchools()">さらに '+Math.min(40,schoolResults.length-schoolResultLimit)+' 校を表示（残り '+(schoolResults.length-schoolResultLimit)+' 校）</button></div>':''):'<div class="empty unified-result-empty">一致するデータがありません。学校名・地域・通信制・部活動名を変えて検索してください。未調査の部活動は詳細ページ・公式サイトも確認してください。</div>';
 if(catalogPromise){
  catalogPromise.then(result=>{
   if(result&&renderToken===window.__folioSchoolSearchToken&&document.getElementById('page-schools')?.classList.contains('active')){
    renderSchoolsAsync(true);
   }else if(!result&&renderToken===window.__folioSchoolSearchToken&&progressCount){
    progressCount.textContent='保存済みデータを表示中（最新データは未取得）';
   }
  });
 }
}

function renderSchools(){
 const rows=document.getElementById('schoolRows');
 const count=document.getElementById('schoolCount');
 if(rows&&!rows.dataset.hasResults)rows.innerHTML='<div class="notice" role="status" aria-live="polite">高校データを確認しています… 必要な地域のデータを読み込みます。</div>';
 if(count)count.textContent='高校データを読み込み中…';
 renderSchoolsAsync().then(()=>{if(rows)rows.dataset.hasResults='true'}).catch(error=>{
  console.error('folio.exam: school directory render failed',error);
  const rows=document.getElementById('schoolRows');
  const count=document.getElementById('schoolCount');
  if(count)count.textContent='高校一覧を表示できませんでした';
  if(rows)rows.innerHTML='<div class="notice" role="alert"><strong>高校一覧を読み込めませんでした。</strong><p>原因：'+esc(error?.message||'不明なエラー')+'</p><details><summary>技術情報</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(error?.stack||'スタック情報なし')+'</pre></details><p>保存済みの記録は変更していません。</p><button type="button" class="btn light" onclick="renderSchools()">もう一度読み込む</button></div>';
 });
}

function getSchoolClubLists(school){
 const override=(typeof schoolClubOverridesByCode!=='undefined'&&schoolClubOverridesByCode)?schoolClubOverridesByCode[school.schoolCode]:null;
 const research=override?{items:override.items}:((typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[school.schoolCode]:null)||schoolResearch[schoolKey(school.name)]);
 const items=research?.items||[];
 return {
  sports:items.find(x=>String(x[0]||'').includes('部活動（運動部）'))?.[1]||'',
  culture:items.find(x=>String(x[0]||'').includes('部活動（文化部）'))?.[1]||''
 };
}
function splitClubEntries(value){return String(value||'').split(/[、,，;；／・]+|\n/).map(x=>x.trim()).filter(Boolean).filter(x=>x.length<90)}
function renderClubFinder(){
 const root=document.getElementById('clubFinderResults');if(!root)return;
 const query=(document.getElementById('schoolSearch')?.value||'').trim().toLowerCase();
 const schoolType=document.getElementById('schoolFilter')?.value||'';
 const type=document.getElementById('clubFinderType')?.value||'all';
 const allSchools=schools.filter(s=>schoolKey(s.name)!=='麻生総合'&&(!schoolType||s.type===schoolType));
 const results=[];
 allSchools.forEach(s=>{
  const lists=getSchoolClubLists(s),categories=[];
  [['sports','運動部'],['culture','文化部']].forEach(([key,label])=>{
   if(type!=='all'&&type!==key)return;
   const raw=lists[key];if(!raw)return;
   const entries=splitClubEntries(raw);
   const schoolText=(s.name+' '+(s.place||'')+' '+(s.address||'')).toLowerCase();
   const matches=query?entries.filter(x=>x.toLowerCase().includes(query)):entries;
   const schoolMatches=!!query&&schoolText.includes(query);
   if((query&&(matches.length||schoolMatches))||(!query&&raw.trim()))categories.push({label,entries:matches.length?matches:entries,raw});
  });
  if(categories.length)results.push({school:s,categories});
 });
 const summary=document.getElementById('clubFinderSummary');
 if(summary)summary.textContent=query?'共通検索「'+query+'」に関連する部活動情報：'+results.length+'校 ／ 部活動情報の掲載校 '+allSchools.filter(s=>{const l=getSchoolClubLists(s);return !!(l.sports||l.culture)}).length+'校':'部活動情報を掲載している高校：'+results.length+'校 ／ 対象：登録高校全体';
 root.innerHTML=results.length?results.map(x=>'<article class="club-finder-card"><div class="club-finder-card-head"><strong>'+esc(x.school.name)+'</strong><span class="club-finder-place">'+esc(x.school.place||x.school.address||'所在地未確認')+'</span><button type="button" class="btn light" data-school-code="'+esc(x.school.schoolCode||'')+'" data-school-name="'+esc(x.school.name||'')+'" onclick="openSchoolDetailByCode(this.dataset.schoolCode,this.dataset.schoolName)">学校詳細を見る ↗</button></div>'+x.categories.map(c=>'<div class="club-finder-category"><span>'+c.label+'</span><div class="club-finder-tags">'+c.entries.map(entry=>'<span class="club-finder-tag">'+esc(entry)+'</span>').join('')+'</div></div>').join('')+'</article>').join(''):'<div class="empty">共通検索に一致する部活動情報は見つかりませんでした。学校名・地域・部活動名を変えて検索してください。未調査の高校は学校別詳細ページ・公式サイトも確認してください。</div>';
}
let activeSchoolDetailId=null;let activeSchoolDetailCode=null;let activeSchoolDetailName=null;let schoolDetails=load('schoolDetails',{});if(!schoolDetails||typeof schoolDetails!=='object'||Array.isArray(schoolDetails))schoolDetails={};
function sameSchoolIdentity(school,id){const key=String(id??'');return !!school&&key!==''&&[school.id,school.schoolCode,school.name].some(value=>value!==undefined&&value!==null&&String(value)===key)}
function getActiveSchoolDetail(){return schools.find(s=>sameSchoolIdentity(s,activeSchoolDetailId)||sameSchoolIdentity(s,activeSchoolDetailCode)||sameSchoolIdentity(s,activeSchoolDetailName))||null}
function openSchoolDetail(id){const school=schools.find(x=>String(x.id??'')===String(id??''))||schools.find(x=>String(x.schoolCode||'')===String(id||''))||schools.find(x=>String(x.name||'')===String(id||''));if(!school){console.warn('folio.exam: school not found',id);return false}activeSchoolDetailId=school.id??null;activeSchoolDetailCode=school.schoolCode||null;activeSchoolDetailName=school.name||null;const opened=showPage('school-detail');if(!opened)return false;try{renderSchoolDetail();return true}catch(error){console.error('folio.exam: detail render failed',error);const el=document.getElementById('schoolDetailContent');if(el)el.innerHTML='<div class="notice school-detail-error"><strong>学校詳細の表示中にエラーが発生しました。</strong><p>学校：'+String(school.name||'不明').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</p><p>原因：'+String(error&&error.message||error||'不明').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</p><details open><summary>エラー発生箇所（診断用）</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px">'+String(error&&error.stack||'スタック情報なし').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</pre></details></div>';return false}}
async function openSchoolDetailByCode(code,name){
 const findSchool=()=>schools.find(x=>code&&String(x.schoolCode||'')===String(code))||schools.find(x=>String(x.name||'')===String(name||''));
 let school=findSchool();
 if(!school){
  const el=document.getElementById('schoolDetailContent');
  if(el)el.innerHTML='<div class="notice" role="status">学校情報を確認しています…</div>';
  const normalizedCode=String(code||'');
  const prefectureCode=normalizedCode.startsWith('D1')?normalizedCode.slice(2,4):'';
  const prefecture=schoolCatalogPrefectureCodes[prefectureCode]||'';
  try{
   await ensureSchoolCatalog(prefecture);
   school=findSchool();
  }catch(error){console.error('folio.exam: detail catalog recovery failed',error)}
 }
 if(!school){
  console.warn('folio.exam: school not found',code,name);
  const el=document.getElementById('schoolDetailContent');
  if(el)el.innerHTML='<div class="notice" role="alert">学校情報を読み込めませんでした。通信状態を確認して、一覧に戻って再度お試しください。</div>';
  return false;
 }
 return openSchoolDetail(school.id??school.schoolCode??school.name);
}
/* iOS-safe delegated handler: school detail buttons are handled even if inline onclick is unavailable. */
document.addEventListener('click',function(event){const button=event.target&&event.target.closest?event.target.closest('button[data-school-detail]'):null;if(!button)return;event.preventDefault();event.stopPropagation();openSchoolDetailByCode(button.getAttribute('data-school-code')||'',button.getAttribute('data-school-name')||'')},true);
var schoolResearch={"高津":{"checkedAt":"2026/11/27","items":[["学校種別・学科","川崎市立の全日制・普通科。神奈川県公立高校の共通選抜で選抜。"],["所在地・アクセス","川崎市高津区久本3-11-1。武蔵溝ノ口駅・溝の口駅から徒歩約7分（学校公式案内）。"],["教育課程","1年次は基礎・基本の定着、2年次は数学Ⅱ・Bを全員履修、3年次は進路や興味に応じた選択科目を多く設置。"],["学びの特色","英語学習の強化、理数教育の充実、基礎・基本の徹底、豊富な選択科目を学校の教育方針として掲載。"],["理数・ICT","数学Ⅰ・Ⅱ・A・Bを2年次までに全員履修する方針。ICTスキルの実践的習得も教育課程の柱。"],["進路指導","3年間を通した進路指導、学年別ガイダンス・模試、個々の希望に応じた支援。公式サイトに2025年度進路状況・過去3年間の大学短大合格実績PDFを掲載。"],["学校行事・生活","体育祭「積木祭」、文化祭、修学旅行、定期考査、芸術鑑賞など。学生食堂あり。"],["2027年度入試日程","志願情報申請1/25〜1/29、志願変更2/4〜2/8、学力検査2/16、合格発表2/26（神奈川県公式）。"],["選抜方法・選考比率","令和9年度（2027年度）は神奈川県公立全日制の共通選抜。学力検査は国語・数学・英語・理科・社会の5教科。第1次選考は調査書：学力検査＝5：5、第2次選考は学力検査：主体的に学習に取り組む態度＝6：4。特色検査なし。神奈川県教育委員会の令和9年度選考基準PDFで確認（2026/11/28）。"],["説明会","2026年度第2回学校説明会は11月14日実施と掲載。説明会動画、学校見学・部活動見学の案内あり。"],["部活動","学校公式ページでは運動部13団体・文化部12団体、計25団体を案内。ほとんどの生徒が部活動に参加すると紹介。活動日・部費・部員数・実績は各部の最新ページで確認。"],["学費（2027年度予定）","川崎市立・全日制の公立高校に適用される予定額：受検料2,200円、入学料5,650円、授業料年額118,800円。就学支援金等の認定で授業料負担が相殺される場合あり。教材・制服・端末・修学旅行積立等は別途。"],["確認事項","最新募集定員、学校別選考比率、重点化、部活動の活動日・実績、学食の利用条件は公式資料で再確認。"]],"links":[["高津高校公式サイト","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/1,html"],["教育課程","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/7,0,24,html"],["グランドデザイン","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/7,452,c,html/452/school_policy.pdf"],["進路実績","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/12,0,45,html"],["学校生活・年間行事","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/8,0,31,html"],["令和9年度選考基準","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html"],["令和9年度入試日程","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/r9/r9nyusen-nittei.html"]],"note":"入試日程は神奈川県教育委員会の令和9年度公式発表を反映。学校別の選考比率・重点化は県の選考基準PDF原本で確認してください。進路実績は年度表記を確認して参照してください。","profile":{"postal":"〒213-0011","address":"神奈川県川崎市高津区久本3-11-1","phone":"044-811-2555","fax":"044-812-7030","kind":"市立・公立／全日制・普通科","gender":"共学","deviation":"49","deviationLabel":"49（2027年度・参考値）","deviationSource":"みんなの高校情報・2027年度版","deviationUrl":"https://www.minkou.jp/hischool/school/deviation/1358/?c=1","access":"JR南武線 武蔵溝ノ口駅 徒歩約7分／東急田園都市線 溝の口駅 徒歩約7分","official":"https://kawasaki-edu.jp/5/takatsu-zen/","map":"https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E5%B7%9D%E5%B4%8E%E5%B8%82%E9%AB%98%E6%B4%A5%E5%8C%BA%E4%B9%85%E6%9C%AC3-11-1"}},"自由ヶ丘学園":{"checkedAt":"2026/11/27","items":[["学校の基本構成","東京都目黒区自由が丘の私立高校。2023年度から男女共学。2026年度から3コース・8専攻制。"],["3コース・8専攻","プログレス：PGS（海外・国公立）、PGA（国公立・最難関私大理系）、PGT（最難関私大文系）、PGI（難関私大文理）。アドバンス：ILA国際教養、STEAM理数。アカデミック：HS文理共創、ASアスリートサイエンス。"],["プログレス","高い学力と国際教養を養い、国公立大学・難関私立大学を目指す。専攻別に進路目標を設定。"],["アドバンス","ILAは国際的な言語能力・多文化理解、STEAM理数はプログラミングや理数を軸に分野横断の探究・創造を重視。"],["アカデミック","HS文理共創は文理をバランスよく学び進路を探る。ASアスリートサイエンスは競技力向上とスポーツ科学（心理・栄養等）を組み合わせる。"],["2027年度募集枠","公式募集要項は推薦入試135名（推薦1・2計）、一般入試135名を掲載。専攻別内訳は要項本文で確認。"],["推薦入試1","第一志望で中学校長の推薦が必要。9教科に評定「1」がないこと等の条件があり、専攻別基準を満たす必要。英語・国語・数学の適性検査と個人面接。"],["推薦入試日程","出願1/15〜1/18（消印有効）、試験1/22、発表1/23。受験料23,000円、入学金250,000円（特待等の例外あり）。"],["一般入試","一般専願（特待・上位コースチャレンジ）、併願優遇、一般入試1・2を設置。方式・資格・試験内容は区分ごとに異なる。"],["教育の特色","ILA国際教養プログラム、STEAM AIプログラムなどを専攻に合わせて展開。主体的に考え、発信・挑戦する学びを掲げる。"],["費用・制度","2027年度募集要項に受験料、入学金、学納金、特待制度、親族減免制度を掲載。入学後費用は要項20〜21ページで確認。"],["学校生活","学校説明会、鳳凰祭、クラブ活動、制服、生徒支援、カリキュラムを公式案内。"]],"links":[["2027年度入試要項","https://www.jiyugaoka.ed.jp/exam/examination/"],["コース・8専攻","https://www.jiyugaoka.ed.jp/exam/course/"],["学校公式サイト","https://www.jiyugaoka.ed.jp/"]],"note":"募集人数・日程・受験料は2027年度公式要項に基づく。併願優遇の内申基準、専攻別条件、特待制度は該当区分と中学校との事前相談で確認してください。","profile":{"postal":"〒152-0035","address":"東京都目黒区自由が丘2-21-1","phone":"03-3717-0388（代表）／03-4330-2530（入試広報部）","fax":"03-3718-5943","kind":"私立・全日制・普通科","gender":"共学","deviation":"42-52","deviationLabel":"42〜52（コース別）","deviationSource":"みんなの高校情報・2027年度版","deviationUrl":"https://www.minkou.jp/hischool/school/deviation/2316/","access":"東急東横線・大井町線 自由が丘駅 徒歩約7分","official":"https://www.jiyugaoka.ed.jp/","map":"https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E9%83%BD%E7%9B%AE%E9%BB%92%E5%8C%BA%E8%87%AA%E7%94%B1%E3%81%8C%E4%B8%982-21-1"}},"大西学園":{"checkedAt":"2026/11/27","items":[["基本情報","川崎市中原区小杉町2-284。普通科は男女共学、家庭科は女子募集。"],["学科・コース","普通科・進学コース（特進クラス／大学進学クラス）と家庭科・生活総合コース。"],["普通科・特進クラス","国公立大学・難関私立大学への現役合格を目標に、成績上位者でクラスを構成。発展的な学習指導と補習を実施。"],["普通科・大学進学クラス","4年制大学進学に対応。少人数制選択授業、英語教育、英検取得支援、進学補習・進路別講座を案内。"],["普通科の学習支援","希望者向け「スタディジム」は外部講師による学習計画・大学受験対策。教員による実力増進講習や主要教科の補習もある。"],["家庭科・生活総合","栄養学・食品学・調理実習、洋裁・和裁、色彩・デザインなど、生活に関わる専門的・実践的な学習。大学・専門学校への進学も視野。"],["資格・検定","家庭科技術検定（食物・被服）に取り組み、授業や補習で取得を支援。普通科では英語検定にも注力。"],["2027年度募集人員","公式高校入試ページでは普通科（男女）110名、家庭科（女子）50名を掲載。区分別内訳は募集要項で確認。"],["2027年度日程","推薦入試1/22、併願・一般2/10。出願は推薦1/14〜1/20、併願・一般1/25〜2/6（郵送締切等の条件あり）。"],["試験内容","併願・一般は国語・数学・英語の学科試験と受験生本人の面接。推薦の科目・提出書類は最新募集要項で確認。"],["特待生制度","公式案内では3教科得点率70%以上かつ中学3年の遅刻・欠席合計3日以内等を基準に、入学金・施設費・1年間の授業料免除を案内。"],["学校生活","年間行事、制服、クラブ活動、施設紹介を公開。ブラスバンド部の活動情報も掲載。"]],"links":[["大西学園公式サイト","https://www.ohnishigakuen.ac.jp/"],["普通科・進学コース","https://www.ohnishigakuen.ac.jp/senioreducation/futuka/"],["家庭科・生活総合コース","https://www.ohnishigakuen.ac.jp/senioreducation/kateika/"],["2027年度高校入試情報","https://www.ohnishigakuen.ac.jp/admission/seniorexam/"],["進路について","https://www.ohnishigakuen.ac.jp/introduction/shinro/"]],"note":"募集人員・日程・特待条件は学校公式の高校入試案内を参照。特待制度の遅刻・欠席条件等は出願前に中学校と学校へ確認してください。","profile":{"postal":"〒211-0063","address":"神奈川県川崎市中原区小杉町2-284","phone":"044-722-2332","fax":"未確認","kind":"私立・全日制・普通科／家庭科","gender":"普通科は男女・家庭科は女子募集（最新要項確認）","deviation":"40-43","deviationLabel":"40〜43（学科別）","deviationSource":"みんなの高校情報・2027年度版","deviationUrl":"https://www.minkou.jp/hischool/school/901/","access":"JR南武線 武蔵小杉駅 徒歩約4分／東急東横線・目黒線 武蔵小杉駅 徒歩約5分（路線により異なる）","official":"https://www.ohnishigakuen.ac.jp/","map":"https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E5%B7%9D%E5%B4%8E%E5%B8%82%E4%B8%AD%E5%8E%9F%E5%8C%BA%E5%B0%8F%E6%9D%89%E7%94%BA2-284"}},"大森学園":{"checkedAt":"2026/11/27","items":[["基本情報","東京都大田区大森西3丁目2番12号。普通科と工業科を設置。普通科は特選・選抜・総進・英語、工業科は情報技術・機械技術・電気技術コースを公式紹介。"],["普通科・特選","国公立大学・最難関私立大学への現役合格を目標。文理に分かれても5教科を学び、3年次は共通テスト・個別入試を意識した演習科目を設定。iPad活用授業と進学支援センターを案内。"],["普通科・選抜","GMARCHクラスの難関私立大学を目標。文系は英語・国語・地歴公民、理系は英語・数学・理科を強化。進学支援センターも活用。"],["普通科・総進","有名私立大学を目標に基礎学力を向上。1年次にiPadを用いたオンライン英会話、3年次は自由選択科目を7〜10時間設定。一般選抜・総合型選抜に対応。"],["工業科","情報技術・機械技術・電気技術コースを設置。実習内容・取得資格・卒業後の進路は工業科の最新公式資料で確認。"],["部活動","野球、サッカー、陸上、バレーボール、ロボット研究、パソコン研究、鉄道研究、書道同好会などを公式一覧に掲載。"],["2027年度募集要項","令和9年度募集要項を公式公開。推薦・専願優遇・併願優遇・一般入試があり、優遇制度・特待制度の基準は要項本文で確認。"],["内申の対象時期","中学3年1学期または2学期の5段階評定。2期制は前期または中間期に学校が証明する評定。"],["優遇制度","専願優遇・併願優遇は第1回・第2回入試に適用。併願優遇で一般入試を志願し、公立推薦に合格した場合の扱いも公式要項に記載。"],["2027年度の募集・試験","公式ページの募集表は普通科特選20名・選抜40名・総進80名、工業科40名を区分別に記載。推薦1/22、一般第1回2/10、第2回2/12、第3回2/16。"],["試験内容・発表","推薦は面接、一般は英語・国語・数学の筆記と面接（入試回により異なる）。合格発表はWeb。"],["費用・ICT","学費・端末費用は年度で変わる。過年度のiPad費用を2027年度の確定額として扱わず、最新募集要項・学納金資料を確認。"]],"links":[["大森学園公式サイト","https://www.omori-gakuen.ed.jp/"],["2027年度募集要項","https://www.omori-gakuen.ed.jp/ad-admission"],["特選コース","https://www.omori-gakuen.ed.jp/course_general_national"],["選抜コース","https://www.omori-gakuen.ed.jp/course_general_selection"],["総進コース","https://www.omori-gakuen.ed.jp/course_general_higher"],["工業科・情報技術コース","https://www.omori-gakuen.ed.jp/course_industrial_it"]],"note":"募集枠の内訳・優遇基準・入学手続金・学納金・ICT端末費用は募集要項PDFの該当箇所で確認してください。","profile":{"postal":"〒143-0015","address":"東京都大田区大森西3-2-12","phone":"03-3762-7336","fax":"03-3766-0314","kind":"私立・全日制・普通科／工業科","gender":"共学","deviation":"39-58","deviationLabel":"39〜58（コース・学科別）","deviationSource":"みんなの高校情報・2027年度版","deviationUrl":"https://www.minkou.jp/hischool/school/deviation/906/","access":"京急本線 大森町駅 徒歩約5分／平和島駅 徒歩約8分","official":"https://www.omori-gakuen.ed.jp/","map":"https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%A4%A7%E7%94%B0%E5%8C%BA%E5%A4%A7%E6%A3%AE%E8%A5%BF3-2-12"}},"橘学苑":{"checkedAt":"2026/11/27","items":[["基本情報","横浜市鶴見区獅子ヶ谷1-10-35。普通科男女募集。2025年度から特進選抜・文理総合・デザイン美術の3コース制。"],["教育の5つの柱","人間教育・教科教育・探究教育・国際理解教育・キャリア教育を教育の柱として掲げる。"],["特進選抜","高い学力と教養を身につけ、難関大学進学を目指すコース。"],["文理総合","幅広い知識と思考力を養い、四年制大学進学を目指すコース。"],["デザイン美術","作品制作やプロとの出会いを通して技術・知識を学び、芸術系大学進学を目指す専門コース。"],["探究・選択学習","コースごとの教育課程に加え、土曜ゼミナールなど授業外の学びを設置。"],["2025年度卒業生の進路","学校公表の令和7年度卒業生データでは4年制大学進学率80.8%。コース別の進路状況も公開。"],["2027年度募集人員","普通科男女110名。特進選抜15名、文理総合80名、デザイン美術15名。"],["推薦入試","2027/1/22実施。特進選抜・文理総合は調査書・面接、デザイン美術は提出課題も含む。第一志望で学校所定の推薦基準を満たす必要。"],["一般入試","専願・併願・オープンを設定。筆記試験・書類選考・面接の方式があり、コースと選考区分で異なる。"],["一般入試日程・科目","選考日は2027/2/10および2/12。筆記方式は国語・数学・英語、デザイン美術はデッサンを含む方式あり。"],["入学手続時納入金","2027年度要項では361,000円（入学料212,000円・施設設備費149,000円）。授業料・施設維持費・教育充実費・学年費・旅行積立等は別途。"],["ICT・購入用品","2027年度要項にiPad等の購入用品費の目安約110,000円を掲載。年度・購入条件で変動する可能性あり。"],["通学アクセス","鶴見駅・京急鶴見駅、新綱島駅、綱島駅、新横浜駅、新川崎駅などから臨港バス。「橘学苑・橘テニスアカデミー前」下車。"]],"links":[["2027年度募集要項","https://my.ebook5.net/tachibana02/sr_requirements/"],["高校入試情報","https://www.tachibana.ac.jp/exam/"],["3コース・教育課程","https://www.tachibana.ac.jp/course/"],["進学実績","https://www.tachibana.ac.jp/advancement/achievement/"],["受験生応援サイト","https://www.tachibana.ac.jp/support/"]],"note":"入試日程・募集人員・入学時納入金・iPad等の費用は2027年度公式募集要項を参照。入学時納入金だけで初年度総額と判断しないこと。","profile":{"postal":"〒230-0073","address":"神奈川県横浜市鶴見区獅子ヶ谷1-10-35","phone":"045-581-0063","fax":"045-584-8643","kind":"私立・全日制・普通科","gender":"共学","deviation":"43-52","deviationLabel":"43〜52（コース別）","deviationSource":"みんなの高校情報・2027年度版","deviationUrl":"https://www.minkou.jp/hischool/school/deviation/2541/","access":"鶴見駅西口から臨港バス約10分／新綱島駅から約20分／新横浜駅から約25分。「橘学苑・橘テニスアカデミー前」下車","official":"https://www.tachibana.ac.jp/","map":"https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E6%A8%AA%E6%B5%9C%E5%B8%82%E9%B6%B4%E8%A6%8B%E5%8C%BA%E7%8D%85%E5%AD%90%E3%83%B6%E8%B0%B71-10-35"}},"駒場学園":{"checkedAt":"2026/11/27","items":[["基本情報","東京都世田谷区代沢1-23-8。普通科に特別進学・国際・進学の3コース、食物調理科を設置。"],["教育方針","「自律学習」を目標に、知識・思考・探究・体験の4視点から学習意欲と主体性を育てる。"],["普通科・特別進学","幅広い教養と難関大学合格を目指す。予習型授業、小テスト、0限、進学補習、勉強合宿、GMARCHプログラムなどを案内。"],["普通科・国際","外国人教員、オンライン英会話、英語力向上プログラム、探究・ディスカッション、海外体験旅行などで国際理解と発信力を育てる。"],["普通科・進学","多様な進路に対応。タブレット教材、KGサポート、オンライン学習、スタディデーなどICTを活用した学習支援。"],["ICT教育","iPadを活用した授業・オンライン学習を案内。進学コースではタブレット教材による家庭学習・反転学習支援を説明。端末の購入・貸与条件は要確認。"],["自習・学習支援","自習室を早朝および放課後〜18:30に開放。主要教科の小テスト、長期休業中の進学補習も実施。"],["探究・キャリア","PBL型授業、放課後探究プログラム、課題発見・解決型の学びを実施。"],["食物調理科","調理実習で知識・技術を学び、卒業時に調理師免許資格取得を目指す。現役シェフによる実習、海外で食文化を学ぶ体験などを案内。"],["食物調理科の募集変更","学校公式発表では食物調理科は2027年4月入学者を最後に募集停止。2028年度以降の受験検討では特に注意。"],["2027年度説明会","普通科は特別進学・国際・進学のコース別説明会を実施。Web予約制で、原則2週間前から申込開始。"],["入試情報の確認","普通科の募集人員・入試方式・内申基準・学納金は最新の公式募集要項で確認。説明会後に個別相談・校舎見学ができる日程あり。"]],"links":[["駒場学園公式サイト","https://www.komabagakuen.ac.jp/"],["自律学習・教育方針","https://www.komabagakuen.ac.jp/education/"],["特別進学コース","https://www.komabagakuen.ac.jp/education/special.html"],["国際コース","https://www.komabagakuen.ac.jp/education/global.html"],["進学コース","https://www.komabagakuen.ac.jp/education/college.html"],["食物調理科・募集停止","https://www.komabagakuen.ac.jp/education/food.html"],["2027年度説明会日程","https://komabagakuen.ac.jp/exam/information/"],["受験生向け入試情報","https://www.komabagakuen.ac.jp/exam/"]],"note":"食物調理科は2027年4月入学者を最後に募集停止する旨を学校が公表。普通科の募集人員・入試方式・費用は最新募集要項で確認してください。","profile":{"postal":"〒155-0032","address":"東京都世田谷区代沢1-23-8","phone":"03-3413-5561","fax":"03-3795-9068","kind":"私立・全日制・普通科／食物調理科","gender":"共学","deviation":"45-57","deviationLabel":"45〜57（コース・学科別）","deviationSource":"みんなの高校情報・2027年度版","deviationUrl":"https://www.minkou.jp/hischool/school/deviation/1868/","access":"京王井の頭線 池ノ上駅・駒場東大前駅 徒歩約10分／東急田園都市線 池尻大橋駅 徒歩約10分／小田急線 下北沢駅 徒歩約15分","official":"https://www.komabagakuen.ac.jp/","map":"https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E9%83%BD%E4%B8%96%E7%94%B0%E8%B0%B7%E5%8C%BA%E4%BB%A3%E6%B2%A21-23-8"}},"川崎北":{"checkedAt":"2026/11/27","items":[["学校種別・学科","神奈川県立の全日制課程・普通科。男女共学。"],["区役所からの距離","宮前区役所（宮前平2-20-5）から約1.84km。区役所と学校の公表座標を用いた直線距離の概算で、徒歩・自転車・車の移動距離ではありません。"],["教育の特色","学校目標として、すべての生徒が共に学び相互理解を深める教育を掲げ、インクルーシブ教育の視点を重視。主体的・対話的で深い学び、個々の進路実現、教育相談体制の充実を目指しています。"],["教育課程","1年次は芸術科目を除き共通科目を学び、基礎学力の定着を図ります。2年次から文型・理型に分かれ、3年次は必修選択・自由選択を通じて進路や興味に応じた科目を選択します。長期休業中の補習・講習も実施。"],["学校生活・行事","学校公式サイトで学校行事、年間予定、北斗祭（文化祭）などを案内。年度ごとの日程は最新の公式発表を確認してください。"],["部活動","運動部・文化部ともに活動。公式掲載例：陸上競技、硬式テニス、サッカー、男女バスケットボール、バドミントン、野球、水泳、弓道、バレーボール、ダンス、吹奏楽、軽音楽、茶道、美術、合唱、写真、科学、放送、演劇など。活動状況は年度により変わる場合があります。"],["進路情報","学校公式サイトに進路状況を掲載。公開資料の対象年度を確認したうえで参照し、最新の進学・就職実績は学校の更新情報で確認してください。"],["アクセス","東急田園都市線の鷺沼駅または宮前平駅から徒歩約18分。鷺沼駅などからバスを利用し「中有馬」下車、徒歩約5分の経路も案内されています。"],["入試情報","県立高校の入学者選抜に関する募集人員・日程・選考基準は、神奈川県教育委員会の当該年度公式資料で確認してください。学校説明会・学校見学の日程は学校公式サイトで随時更新されます。"],["掲載上の注意","偏差値・内申目安・合格可能性は学校公式の確定値ではないため、ここでは断定していません。募集要項、選考基準、費用、進路実績は年度ごとの公式資料を優先してください。"]],"links":[["川崎北高校公式サイト","https://www.pen-kanagawa.ed.jp/kawasakikita-h/index.html"],["アクセス・所在地・電話番号","https://www.pen-kanagawa.ed.jp/kawasakikita-h/access.html"],["教育課程","https://www.pen-kanagawa.ed.jp/kawasakikita-h/tokushoku/kyoikukatei.html"],["学校目標・教育方針","https://www.pen-kanagawa.ed.jp/kawasakikita-h/tokushoku/gakkoumokuhyou.html"],["部活動","https://www.pen-kanagawa.ed.jp/kawasakikita-h/seikatsu/bukatsudou.html"],["進路情報","https://www.pen-kanagawa.ed.jp/kawasakikita-h/shinro/index.html"],["神奈川県教育委員会・県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],"note":"学校の教育内容・所在地・部活動は学校公式サイトを優先して整理。区役所からの距離は川崎市公表の区役所座標と、川崎市公共基準点成果表に記載された川崎北高校の座標から算出した直線距離の概算です。入試日程・選考基準・費用・進路実績は年度更新があるため、必ず最新の公式資料で確認してください。","profile":{"postal":"〒216-0003","address":"神奈川県川崎市宮前区有馬3-22-1","phone":"044-855-2631","fax":"044-855-7769","kind":"県立・公立／全日制・普通科","gender":"共学","access":"東急田園都市線 鷺沼駅または宮前平駅から徒歩約18分／鷺沼駅等からバス「中有馬」下車 徒歩約5分","official":"https://www.pen-kanagawa.ed.jp/kawasakikita-h/index.html","map":"https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E7%AB%8B%E5%B7%9D%E5%B4%8E%E5%8C%97%E9%AB%98%E7%AD%89%E5%AD%A6%E6%A0%A1"}}}

Object.assign(schoolResearch,{
"生田":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。県の高校紹介ページで課程・学科を確認。"],
  ["探究・理数教育","2026年度から文部科学省のスーパーサイエンスハイスクール（SSH）Ⅰ期校に指定。理数探究、データサイエンス、大学・企業等との連携を通じた探究活動を進める。"],
  ["学校生活","学校公式サイトで学校生活・行事・施設紹介を公開。2026年度は文化祭「銀杏祭」の一般公開案内を掲載。"],
  ["部活動","学校公式サイトに部活動紹介ページを設置。最新の部活動一覧・活動状況は公式ページを参照。"],
  ["進路","学校公式サイトが2026年5月に進路実績ページを更新。大学等の進路実績は年度別資料で確認する。"],
  ["入試・説明会","2026年度の学校説明会・学校見学会の案内を掲載。2027年度の選考基準は神奈川県教育委員会の最新資料で確認する。"]
 ],
 links:[
  ["生田高校公式サイト","https://www.pen-kanagawa.ed.jp/ikuta-h/"],
  ["SSHの取組","https://www.pen-kanagawa.ed.jp/ikuta-h/tokushoku/ssh_top.html"],
  ["部活動紹介","https://www.pen-kanagawa.ed.jp/ikuta-h/seikatsu/bukatu.html"],
  ["進路実績","https://www.pen-kanagawa.ed.jp/ikuta-h/shinro/cou-achievement.html"],
  ["学校説明会・見学会","https://www.pen-kanagawa.ed.jp/ikuta-h/nyugaku/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"学校公式サイトと神奈川県公式資料を確認。進路実績・説明会・選抜基準は年度更新があるため、最新年度の資料を優先。",
 profile:{postal:"〒214-0035",address:"神奈川県川崎市多摩区長沢3-17-1",phone:"044-977-3800",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/ikuta-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市多摩区長沢3-17-1"}
},
"多摩":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["授業・教育課程","70分×5校時の時程を採用。2年次の地歴・理科に一部選択科目を設置し、3年次は文理一律のコース分けではなく、進路や興味に応じて科目を選択できる。"],
  ["探究・理数教育","学校公式サイトでスーパーサイエンスハイスクール（SSH）の取組を公開。"],
  ["学校生活・行事","2026年度学校案内に学校概要・キャリア教育・SSH・学校行事・部活動・アクセスを掲載。文化祭「多摩高祭」の案内も公式サイトで公開。"],
  ["部活動","運動部・文化部の紹介を公式サイトで公開。2026年11月10日に部活動紹介ページを更新。"],
  ["進路","2026年度学校案内に進路実績ページを掲載。年度・卒業期を確認したうえで実績を比較する。"]
 ],
 links:[
  ["多摩高校公式サイト","https://www.pen-kanagawa.ed.jp/tama-h/"],
  ["教育課程","https://wwwhost1.pen-kanagawa.ed.jp/tama-h/tokushoku/kyouikukatei/kyouikukatei.html"],
  ["2026年度学校案内","https://wwwhost1.pen-kanagawa.ed.jp/tama-h/nyugaku/movie_and_pamphlet.html"],
  ["SSHの取組","https://www.pen-kanagawa.ed.jp/tama-h/ssh_top.html"],
  ["部活動紹介","https://www.pen-kanagawa.ed.jp/tama-h/seikatsu/bukatsu_syuusei.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"教育課程・学校案内・部活動情報は学校公式サイトを確認。SSHや進路実績の詳細はリンク先の最新資料を参照。",
 profile:{postal:"〒214-0021",address:"神奈川県川崎市多摩区宿河原5-14-1",phone:"044-911-7107",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/tama-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市多摩区宿河原5-14-1"}
},
"新城":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["教育課程","学校公式の学校案内に教育課程を掲載。2026年度入学生向けのカリキュラム資料では、国語・数学・理科・英語・情報などの科目配置と学年ごとの履修内容を確認できる。"],
  ["進路・学習","大学入学共通テストへの対応と、多様な進路希望に応じた科目選択を目指すカリキュラムを学校案内で説明。"],
  ["学校生活","公式サイトで学校行事・学校紹介動画・学校生活を掲載。2026年度は修学旅行などの活動報告を更新。"],
  ["部活動","公式サイトに部活動紹介と部活動体験・見学会の案内を掲載。"],
  ["入試・説明会","学校説明会・部活動体験の予約情報を公式サイトで随時更新。選考基準は県の年度別資料を参照。"]
 ],
 links:[
  ["新城高校公式サイト","https://www.pen-kanagawa.ed.jp/shinjo-h/"],
  ["学校案内・パンフレット","https://www.pen-kanagawa.ed.jp/shinjo-h/nyugaku/gakkouannai.html"],
  ["2026年度教育課程資料","https://wwwhost1.pen-kanagawa.ed.jp/shinjo-h/nyugaku/documents/r7_pamphlet.pdf"],
  ["進路状況","https://www.pen-kanagawa.ed.jp/shinjo-h/shinro/index.html"],
  ["学校生活・行事","https://www.pen-kanagawa.ed.jp/shinjo-h/seikatsu/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"教育課程の具体的な科目配置は2026年度入学生向け公式資料を参照。募集要項・説明会は年度ごとの最新情報を確認。",
 profile:{postal:"〒211-0042",address:"神奈川県川崎市中原区下新城1-14-1",phone:"044-766-7457",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/shinjo-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市中原区下新城1-14-1"}
},
"住吉":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["教育目標・学び","進路希望に適合した教育課程を編成し、論理的思考力・情報活用能力・協働して問題を解決する力を育成する方針を掲げる。"],
  ["進路指導","1年次から学部学科別説明会・学力診断テストを実施。職業体験やインターンシップの機会を設け、2年次には上級学校訪問を行う。"],
  ["部活動","運動部・文化部を設置。公式ページに活動実績や地域行事への参加について掲載。"],
  ["学校生活","公式サイトで学校行事・学校説明会・学校見学等を案内。"],
  ["入試","募集要項・選考基準は神奈川県教育委員会の年度別公式資料で確認する。"]
 ],
 links:[
  ["住吉高校公式サイト","https://www.pen-kanagawa.ed.jp/sumiyoshi-h/"],
  ["教育目標","https://www.pen-kanagawa.ed.jp/sumiyoshi-h/gaiyou/kyoikumokuhyo.html"],
  ["進路指導・進路実績","https://www.pen-kanagawa.ed.jp/sumiyoshi-h/shinro/shinro.html"],
  ["部活動","https://www.pen-kanagawa.ed.jp/sumiyoshi-h/seikatsu/bukatsu.html"],
  ["学校説明会","https://www.pen-kanagawa.ed.jp/sumiyoshi-h/nyugaku/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"教育目標・進路指導・部活動は学校公式ページを確認。進路実績は年度別PDFで内容を確認する。",
 profile:{postal:"〒211-0021",address:"神奈川県川崎市中原区木月住吉町34-1",phone:"044-433-8555",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/sumiyoshi-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市中原区木月住吉町34-1"}
},
"百合丘":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["授業・教育課程","2026年度学校案内によると55分授業を実施。1・2年次に基礎学力と幅広い教養を身につけ、3年次は進路に応じた科目を選択する。授業ではグループワーク・プレゼンテーション・ICT活用を取り入れる。"],["学校生活・行事","公式サイトと2026年度学校案内で、文化祭「風音祭」、体育祭、修学旅行、スポーツ大会、地域交流活動などを紹介。"],
  ["部活動","2026年度の部活動紹介パンフレットを公開。体育系・文化系の部活動一覧を確認できる。"],
  ["学校広報","公式X・Instagram等の発信案内を学校公式サイトに掲載。"],
  ["入試・説明会","2026年度の学校説明会・部活動体験の申込情報を公式サイトで案内。"],
  ["選抜基準","2027年度入試の学校別選考基準・重点化は県教育委員会の公式資料で確認する。"]
 ],
 links:[
  ["百合丘高校公式サイト","https://www.pen-kanagawa.ed.jp/yurigaoka-h/"],
  ["部活動一覧","https://www.pen-kanagawa.ed.jp/yurigaoka-h/seikatsu/bukatsu-base/bukatsu-base.html"],
  ["学校説明会・入学希望者向け情報","https://www.pen-kanagawa.ed.jp/yurigaoka-h/nyugaku/index.html"],
  ["学校生活","https://www.pen-kanagawa.ed.jp/yurigaoka-h/seikatsu/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"学校行事・部活動・説明会は学校公式サイトの2026年度掲載情報を確認。募集要項・選考基準は最新年度の県資料を参照。",
 profile:{postal:"〒214-0036",address:"神奈川県川崎市多摩区南生田4-2-1",phone:"044-977-8955",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/yurigaoka-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市多摩区南生田4-2-1"}
},
"生田東":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["教育課程","2026年度学校案内では、1・2年次に基礎を定着させ、3年次に進路実現に向けたコース・科目選択を行うカリキュラムを紹介。"],
  ["ICT・授業づくり","学校公式サイトによると、ICT利活用授業の研究を推進し、2026年度に学校情報化優良校として認定。探究・協働・自ら学びを調整する授業づくりを進めている。"],
  ["進路指導","2026年度の進路の手引きと、2026年3月卒業生（47期生）の進路状況を公式サイトで公開。"],
  ["部活動","文化系・運動系の部活動を紹介。公式サイトでは県大会・関東大会に出場する部の活動について掲載。"],
  ["学校行事","体育祭・文化祭「東陵祭」・修学旅行・球技大会などを年間行事として掲載。"],
  ["入試・説明会","2026年度学校案内、学校説明会、入学者選抜情報を公式サイトで案内。"]
 ],
 links:[
  ["生田東高校公式サイト","https://www.pen-kanagawa.ed.jp/ikutahigashi-h/"],
  ["2026年度学校案内","https://www.pen-kanagawa.ed.jp/ikutahigashi-h/nyugaku/index.html"],
  ["ICT利活用授業の取組","https://www.pen-kanagawa.ed.jp/ikutahigashi-h/nyugaku/index.html"],
  ["進路状況","https://www.pen-kanagawa.ed.jp/ikutahigashi-h/shinro/index.html"],
  ["部活動一覧","https://www.pen-kanagawa.ed.jp/ikutahigashi-h/bukatsu.html"],
  ["学校生活・行事","https://www.pen-kanagawa.ed.jp/ikutahigashi-h/seikatsu/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"ICT・教育課程・進路・部活動は学校公式の2026年度掲載情報を確認。部活動の掲載数はページ更新時期により異なるため、最新の一覧を参照。",
 profile:{postal:"〒214-0038",address:"神奈川県川崎市多摩区生田4-32-1",phone:"044-932-1211",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/ikutahigashi-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市多摩区生田4-32-1"}
},
"菅":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["部活動","公式サイトでは運動部15、文化部13、同好会2を紹介。運動部・文化部・同好会それぞれの一覧を確認できる。"],
  ["学校生活","学校公式サイトで学校生活・行事・特色・進路情報を掲載。"],
  ["入試・説明会","2026年12月12日開催予定の第2回学校説明会について、2026年11月時点で申込案内を掲載。日程は変更の可能性があるため公式サイトで確認。"],
  ["選抜基準","2027年度入試の選考基準・重点化は神奈川県教育委員会の公式資料を参照。"]
 ],
 links:[
  ["菅高校公式サイト","https://www.pen-kanagawa.ed.jp/suge-h/"],
  ["部活動一覧","https://www.pen-kanagawa.ed.jp/suge-h/bukatsu/bukatsutop.html"],
  ["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/suge-h/nyugaku/index.html"],
  ["学校生活","https://www.pen-kanagawa.ed.jp/suge-h/seikatsu/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"部活動と学校説明会は学校公式サイトの2026年11月掲載情報を確認。日程・募集要項は最新の公式案内で再確認。",
 profile:{postal:"〒214-0004",address:"神奈川県川崎市多摩区菅馬場4-2-1",phone:"044-944-4141",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/suge-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市多摩区菅馬場4-2-1"}
},
"麻生":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立・全日制普通科。"],
  ["入学希望者向け資料","2026年度の学校案内・パンフレットを公式サイトで公開。学校生活・制服・部活動・教育課程・進路・入学者選抜の説明を掲載。"],
  ["学校説明会","学校説明会では学校生活・制服・部活動・教育課程・進路・入学者選抜の説明、生徒発表、校舎見学、個別相談等を実施する案内を掲載。"],
  ["学校生活・進路","学校公式サイトで学校生活・特色・進路に関する情報を公開。年度ごとの最新資料を確認する。"],
  ["入試","2027年度入学者選抜の選考基準への案内を公式サイトに掲載。選抜比率・重点化は県の原資料で確認する。"]
 ],
 links:[
  ["麻生高校公式サイト","https://www.pen-kanagawa.ed.jp/asao-h/"],
  ["入学希望者向け情報・学校案内","https://www.pen-kanagawa.ed.jp/asao-h/nyugaku/index.html"],
  ["学校説明会","https://www.pen-kanagawa.ed.jp/asao-h/nyugaku/nyuugaku_gakkousetumeika.html"],
  ["学校生活","https://www.pen-kanagawa.ed.jp/asao-h/seikatsu/index.html"],
  ["県公式・住所と電話番号","https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/zennichifutsuu.html"]
 ],
 note:"学校案内・説明会の内容は学校公式サイトの2026年度情報を確認。最新の日程・選考基準は必ず公式案内を確認。",
 profile:{postal:"〒215-0006",address:"神奈川県川崎市麻生区金程3-4-1",phone:"044-966-7766",kind:"県立・公立／全日制・普通科",official:"https://www.pen-kanagawa.ed.jp/asao-h/",map:"https://www.google.com/maps/search/?api=1&query=神奈川県川崎市麻生区金程3-4-1"}
}
});


Object.assign(schoolResearch,{
"橘":{
 checkedAt:"2026/11/28",
 items:[
  ["設置学科・課程","川崎市立の全日制に普通科・国際科・スポーツ科、定時制に普通科を設置。課程ごとの募集情報を分けて確認する。"],
  ["普通科・国際科・スポーツ科","学科ごとに学習内容や選抜方法が異なる。普通科・国際科は特色検査（面接）を実施する年度があり、スポーツ科は実技検査の対象となる。"],
  ["学校の位置づけ","川崎市立高校改革の対象校。市は2026年8月に市立高校再編の方向性を公表しているため、入学年度に関係する変更情報を必ず確認する。"],
  ["入試・選抜","2027年度の学科別募集人員・選考基準は神奈川県教育委員会の最新資料で確認。学科により検査内容が異なる。"],
  ["確認が必要な情報","全日制公式ページの最新教育課程、進路実績、部活動一覧、説明会日程、2027年度募集要項は追加確認が必要。"]
 ],
 links:[
  ["川崎市立高校改革の概要（2026年公表）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/itiritsukoukou_panfu2.pdf"],
  ["橘高校・定時制公式情報（設置課程・基本情報）","https://kawasaki-edu.jp/5/tachibana-highschool-tei/index.cfm/7%2C73%2C36%2Chtml"],
  ["神奈川県・2027年度公立高校入試情報","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/index.html"]
 ],
 note:"川崎市・学校公式資料で設置課程と再編方針を確認。全日制の詳細な学校案内・入試資料は追加確認が必要なため、未確認項目を推測で補っていない。",
 profile:{kind:"市立・公立／全日制・普通科・国際科・スポーツ科（ほか定時制普通科）",official:"https://www.city.kawasaki.jp/880/page/0000115278.html"}
},
"幸":{
 checkedAt:"2026/11/28",
 items:[
  ["設置学科","全日制に普通科とビジネス教養科を設置。各学科3クラスで、学科により募集区域が異なる。"],
  ["普通科の学び","「社会で生き抜く力を身につけ、前に進もう（進学）」をコンセプトに、総合的な探究の時間「幸探究」などを通じて主体的・協働的な学びを進める。"],
  ["ビジネス教養科","川崎市唯一の商業系学科として、簿記会計・情報処理・商業計算などを学ぶ。普通科目約60％、商業科目約40％の構成を案内。"],
  ["資格・検定","簿記実務、商業経済、珠算・電卓、情報処理、ビジネス文書、秘書、英語、漢字などの検定に挑戦できる。"],
  ["実践的な学び","ビジネス教養科では1年次に全員対象のインターンシップを実施し、職業理解や専門科目への学習意欲につなげる。"],
  ["2027年度入試","全日制はビジネス教養科3クラス（全県一区）、普通科3クラス（川崎市内学区）を募集予定と公式案内に掲載。"],
  ["確認が必要な情報","普通科・ビジネス教養科それぞれの教育課程、最新進路実績、部活動、学校説明会は公式サイトの年度別資料で確認。"]
 ],
 links:[
  ["幸高校公式サイト","https://kawasaki-edu.jp/5/saiwai/"],
  ["普通科の特色・カリキュラム","https://www.kawasaki-edu.jp/5/saiwai/index.cfm/15%2C0%2C35%2C161%2Chtml"],
  ["ビジネス教養科の特色・カリキュラム","https://www.kawasaki-edu.jp/5/saiwai/index.cfm/15%2C0%2C34%2C156%2Chtml"],
  ["2027年度入試概要","https://kawasaki-edu.jp/5/saiwai/index.cfm/1%2C120%2C13%2C136%2Chtml"],
  ["学校の特色","https://kawasaki-edu.jp/5/saiwai/index.cfm/1%2C2295%2C13%2C137%2Chtml"]
 ],
 note:"学科・教育課程・2027年度募集情報は川崎市立幸高校の公式掲載内容を確認。募集条件・学区・定員は最新の県・市資料で再確認。",
 profile:{kind:"市立・公立／全日制・普通科・ビジネス教養科",gender:"共学",official:"https://kawasaki-edu.jp/5/saiwai/"}
},
"荏田":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県立の全日制普通科。"],
  ["教育課程","学校公式サイトで教育課程表を公開。掲載資料は入学年度別のため、自分の入学年度に対応する表を確認する必要がある。"],
  ["部活動","運動部・文化部・同好会を設置。陸上競技、男女バレーボール、卓球、バドミントン、創作ダンス、体操、野球、男女バスケットボール、サッカー、ハンドボール、吹奏楽、美術、合唱、書道、軽音楽、競技かるたなどを掲載。"],
  ["進路実績","2026年3月卒業の45期生の進路状況と、45・44・43期生の大学・短大・専門学校・就職状況を公式サイトで公開。"],
  ["所在地・連絡先","〒224-0007 神奈川県横浜市都筑区荏田南3-9-1。電話045-941-3111。"],
  ["入試","公立高校共通選抜。2027年度の学校別選考基準・募集人員・日程は神奈川県教育委員会の公式資料で確認。"]
 ],
 links:[
  ["荏田高校公式サイト","https://www.pen-kanagawa.ed.jp/eda-h/"],
  ["教育課程","https://www.pen-kanagawa.ed.jp/eda-h/seikatsu/kyouikukatei.html"],
  ["部活動一覧","https://www.pen-kanagawa.ed.jp/eda-h/seikatsu/bukatudou.html"],
  ["卒業生の進路（45期生ほか）","https://www.pen-kanagawa.ed.jp/eda-h/shinro/sotugyouseinosinnro.html"]
 ],
 note:"教育課程・部活動・進路は神奈川県立荏田高校の公式情報を確認。選考比率や重点化は2027年度の県公式選考基準で確認する。",
 profile:{postal:"〒224-0007",address:"神奈川県横浜市都筑区荏田南3-9-1",phone:"045-941-3111",kind:"県立・公立／全日制・普通科",gender:"共学",official:"https://www.pen-kanagawa.ed.jp/eda-h/"}
},
"国士舘":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・課程","東京都世田谷区の私立高校。全日制課程と昼間定時制課程があり、今回の登録対象は全日制課程。"],
  ["クラス構成","全日制普通科に選抜クラス・進学クラスを設置。国士舘大学進学クラスは昼間定時制課程の案内であり、全日制と混同しないこと。"],
  ["教育の特色","生徒一人ひとりを尊重し、自ら考え伸びる授業を重視。短期海外語学研修、体験学習、平和教育を柱とする修学旅行などを実施。"],
  ["学習サポート","自学自習の習慣づくりを支援し、クラブ活動終了後も利用できる学習スペースを設置。授業計画・到達目標をシラバスで公開。"],
  ["進路指導","1年次からキャリアガイダンス・適性検査・小論文指導・実力テスト・国士舘大学の学部説明会やキャンパス見学などを実施。"],
  ["2027年度入試","2027年度の推薦・一般入学試験募集要項を2026年7月17日に掲載。募集要項で募集人数・出願資格・試験科目・手続日程を確認できる。"],
  ["奨学制度","学業優秀奨学制度・運動技能特待制度などを案内。適用条件は公式募集要項で確認。"],
  ["所在地・連絡先","〒154-8553 東京都世田谷区若林4-32-1。全日制課程代表03-5481-3131。"]
 ],
 links:[
  ["国士舘高校・全日制公式サイト","https://hs.kokushikan.ed.jp/"],
  ["教育内容","https://hs.kokushikan.ed.jp/education/"],
  ["進路指導","https://hs.kokushikan.ed.jp/career/support/"],
  ["2027年度受験生向け情報","https://hs.kokushikan.ed.jp/future/"],
  ["2027年度募集要項掲載のお知らせ","https://hs.kokushikan.ed.jp/future/news/details_16440.html"],
  ["入試情報","https://hs.kokushikan.ed.jp/admission/"]
 ],
 note:"全日制と昼間定時制の募集区分を分けて掲載。募集要項は2027年度版を参照し、内申基準や優遇条件は必ず該当年度のPDFで確認。",
 profile:{postal:"〒154-8553",address:"東京都世田谷区若林4-32-1",phone:"03-5481-3131",kind:"私立・全日制・普通科（選抜／進学クラス）",gender:"共学",official:"https://hs.kokushikan.ed.jp/"}
},
"横浜隼人":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","神奈川県横浜市瀬谷区の私立・共学校。全日制高校に普通科と国際語科を設置。"],
  ["普通科のコース","普通科はプログレスコースとアドバンストコースを案内。アドバンストは難関国公立・早慶を視野に入れた学習、プログレスはGMARCHを中心とする幅広い進路に対応。"],
  ["国際語科","日常的に英語に触れる環境や海外研修など、国際的な視野と実践的な語学力を育てる学びを展開。詳細は最新の学校案内で確認。"],
  ["探究・高大連携","高校では探究学習、高大連携プログラム、海外プログラム、キャリア開発講座などを展開。"],
  ["2027年度入試","高校募集要項を公式サイトで公開。普通科・国際語科の募集区分、推薦・専願・併願・オープン等の方式は2027年度PDFで確認する。"],
  ["所在地・連絡先","〒246-0026 神奈川県横浜市瀬谷区阿久和南1-3-1。電話045-364-5101。"]
 ],
 links:[
  ["横浜隼人中学・高等学校公式サイト","https://www.hayato.ed.jp/"],
  ["高校募集要項","https://www.hayato.ed.jp/admission-hs/yoko-hs/"],
  ["2027年度生徒募集要項（高校）","https://www.hayato.ed.jp/contents/wp-content/uploads/2026/09/20260915123215.pdf"]
 ],
 note:"コース名は学年・年度により表記が更新される場合がある。2027年度の出願区分・募集人数・試験内容は高校募集要項PDFを優先。",
 profile:{postal:"〒246-0026",address:"神奈川県横浜市瀬谷区阿久和南1-3-1",phone:"045-364-5101",kind:"私立・全日制／普通科・国際語科",gender:"共学",official:"https://www.hayato.ed.jp/"}
},
"横浜清風":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","横浜市保土ケ谷区の私立・共学校。全日制普通科、三学期制。"],
  ["コース","特進コース・総合進学コースの2コース制。特進は大学進学に向けた学習プログラム、総合進学は基礎基本を固めながら多様な進路に対応。"],
  ["総合進学の教育課程","1年次は文理共通。2年次以降は文系・理系を選択し、希望進路に応じて科目を履修。理系では数学Ⅲを選択できる科目構成も案内。"],
  ["宗教教育・人間教育","仏教精神を基盤とした人間育成を建学の精神とし、仏教の授業や式典などを実施。"],
  ["部活動","運動部16、文化部14、同好会5を神奈川県私立中高協会の学校紹介で掲載。関東大会・全国大会への出場実績を紹介。"],
  ["学校生活・研修","2年次に海外（ハワイ）または国内（沖縄）の選択制修学旅行、1年次に高野山研修旅行を実施する案内。"],
  ["2027年度入試","募集要項・説明会・学費・奨学金・インターネット出願の流れを公式サイトで案内。方式別条件は最新募集要項を確認。"],
  ["所在地・連絡先","〒240-0023 神奈川県横浜市保土ケ谷区岩井町447。電話045-731-4361。"]
 ],
 links:[
  ["横浜清風高校公式サイト","https://www.y-seifu.ac.jp/"],
  ["コース・学習指導","https://www.y-seifu.ac.jp/education/"],
  ["総合進学コース","https://www.y-seifu.ac.jp/education/sougou/"],
  ["入試Q&A","https://www.y-seifu.ac.jp/admission/qa/"],
  ["神奈川県私立中高協会・学校紹介","https://phsk.or.jp/school/10019/"]
 ],
 note:"コース構成・学習内容・学校生活は学校公式情報を確認。部活動数は神奈川県私立中高協会の学校紹介。2027年度の内申基準・学費は募集要項で確認。",
 profile:{postal:"〒240-0023",address:"神奈川県横浜市保土ケ谷区岩井町447",phone:"045-731-4361",kind:"私立・全日制・普通科",gender:"共学",official:"https://www.y-seifu.ac.jp/"}
},
"横浜商科大学":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","横浜市旭区の私立高校。普通科と総合ビジネス科を設置。"],
  ["普通科のコース","普通科は特進コース・進学コースの2コース。特進は難関大学の一般選抜に対応し、進学コースは幅広い進路に向けた学習を行う。"],
  ["特進コースの学習","平日7時間目授業、隔週土曜講習、夏期・冬期講習を実施。文系・理系を選択し、一般選抜に必要な学力を養う。"],
  ["総合ビジネス科","商業・ビジネス分野の専門学習を行う学科。科目・資格・実習内容は公式学科案内と募集要項で確認。"],
  ["部活動","弓道・剣道・ゴルフ・サッカー・テニス・卓球・バスケットボール・バレーボール・ダンス・ハンドボール・バドミントン・フェンシング・野球・陸上競技などの運動部と文化部を設置。"],
  ["進路・入試","進路指導・進学実績・募集要項・学費・特待制度を公式サイトで公開。2027年度の条件は最新の募集要項を確認。"],
  ["学校説明会","学校説明会・オープンスクールの案内を公式サイトで更新。開催日・予約条件は最新情報を確認。"]
 ],
 links:[
  ["横浜商科大学高校公式サイト","https://www.shodai-h.ed.jp/"],
  ["普通科・コース紹介","https://www.shodai-h.ed.jp/general/"],
  ["部活動","https://www.shodai-h.ed.jp/club/"]
 ],
 note:"普通科の2コースと特進の授業構成、部活動一覧は学校公式ページを確認。総合ビジネス科の最新カリキュラム・募集条件は公式案内で追加確認。",
 profile:{kind:"私立・全日制／普通科・総合ビジネス科",gender:"共学",official:"https://www.shodai-h.ed.jp/"}
},
"武相":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","横浜市港北区の私立男子校。高校に進学・総合・体育の各コースを設置。"],
  ["進学コース・特進クラス","国公立・難関私立大学の現役合格を目標に、独自カリキュラムと講習で学習を深める。"],
  ["進学コース・進学クラス","学業とクラブ活動の両立を重視。学校公式は例年約8割が現役で大学進学と紹介。"],
  ["総合コース","文系・理系の基礎をじっくり学び、経験を通して将来像を明確にする。"],
  ["体育コース","競技力・人間力を高めるアスリート教育を展開。具体的な活動・入試条件は最新のコース案内で確認。"],
  ["進路実績","2026年3月卒業生の大学進学者データを公式サイトで公開。特進・進学・総合・体育別の受験方式と現役合格数を掲載。"],
  ["入試・学費","2027入試ガイド、募集要項、学費・学費支援制度を公式サイトで案内。推薦・一般の基準は最新資料で確認。"],
  ["所在地","〒222-0023 神奈川県横浜市港北区仲手原2-34-1。電話045-401-9042。"]
 ],
 links:[
  ["武相高校公式サイト","https://buso.ac.jp/highschool"],
  ["進路実績（2026年3月卒業生）","https://buso.ac.jp/highschool/pathway"],
  ["高校入試・学費情報","https://buso.ac.jp/highschool"]
 ],
 note:"男子校。コース構成・進路実績は学校公式サイトを確認。2027年度の募集要項・内申基準・学費は最新の入試ガイドで確認。",
 profile:{postal:"〒222-0023",address:"神奈川県横浜市港北区仲手原2-34-1",phone:"045-401-9042",kind:"私立・全日制・男子校",gender:"男子校",official:"https://buso.ac.jp/highschool"}
},
"横浜創学館":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・学科","横浜市金沢区の私立・共学校。普通科に特別進学・文理選抜・総合進学の3系列を設置。"],
  ["特別進学","国公立・難関私立大学を目標に、週2回の7時間授業、学校設定科目、予備校講師とのチームティーチング、勉強合宿などを実施。"],
  ["文理選抜","学習と部活動・課外活動の両立を重視。1年次に基礎を固め、2年次に文系・理系を選択。Classi等を活用した課題管理も紹介。"],
  ["総合進学","大学・短大・専門学校・就職など多様な進路に対応。簿記・プログラミング・ダンス、科学実験・卒業研究などの選択学習を展開。"],
  ["ICT教育","1人1台のタブレットPC、全教室の電子黒板・Wi-Fiを導入。Google Classroom、スタディサプリ、すらら等を活用し、情報リテラシーや主体的な学びを支援。"],
  ["進路状況","学校公式トップページの2026年4月1日現在データで、進路決定率93％、大学・短大・専門学校への進学率90％を掲載。"],
  ["部活動・行事","32の運動部・文化部・愛好会が活動。文化祭「夕照祭」、スポーツ祭、修学旅行、海外研修などを実施。"],
  ["アクセス","京急本線の金沢八景駅・追浜駅、シーサイドラインの金沢八景駅・野島公園駅から徒歩約15分と公式案内。"]
 ],
 links:[
  ["横浜創学館高校公式サイト","https://so-gakukan.ed.jp/"],
  ["3コース紹介","https://so-gakukan.ed.jp/education/course/"],
  ["ICT教育","https://so-gakukan.ed.jp/education/ict/"],
  ["部活動","https://so-gakukan.ed.jp/school_life/club/"],
  ["学校生活・行事","https://so-gakukan.ed.jp/school_life/"]
 ],
 note:"コース・ICT・部活動・進路数値は学校公式サイトの掲載内容を確認。進路数値は2026年4月1日現在の学校公表値。入試基準・費用は2027年度募集要項を確認。",
 profile:{kind:"私立・全日制・普通科",gender:"共学",official:"https://so-gakukan.ed.jp/"}
},
"鶴見大学附属":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・課程","横浜市鶴見区の私立中高一貫校。高校は特進コース・総合進学コースを設置。"],
  ["教育課程・授業","3学期制・週6日制。平日6時間、週1回7時間、土曜日4時間の授業構成を公式サイトで紹介。"],
  ["学習支援・検定","英語検定・漢字検定を全員が年2回受検。文章検定、GTEC、数学検定などにも取り組み、小テスト・要約・模試で学習習慣を支援。"],
  ["特進・総合進学","特進コース・総合進学コースで希望進路に応じた指導を展開。詳細な科目配置・選択条件は高校向け教育課程表で確認。"],
  ["進路志望","学校公式は生徒の97％が4年制大学進学を志望すると紹介。国公立・早慶上智・GMARCHなどを目標とする生徒もいる。これは進学志望の割合であり、合格率ではない。"],
  ["学校生活","授業・検定・模試を組み合わせて基礎学力と自学自習の習慣を育てる。"],
  ["入試","2027年度募集要項・高校入試情報は公式サイトの最新資料を確認。"]
 ],
 links:[
  ["鶴見大学附属中学校・高等学校公式サイト","https://tsurumi-fuzoku.ed.jp/"],
  ["独自の教育システム","https://tsurumi-fuzoku.ed.jp/education_system.php"]
 ],
 note:"授業時間・検定・進路志望割合は学校公式ページを確認。97％は進学志望割合であり、実際の大学進学率・合格率とは区別する。",
 profile:{kind:"私立・全日制／特進コース・総合進学コース",gender:"共学",official:"https://tsurumi-fuzoku.ed.jp/"}
},
"英理女子学院":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・募集","横浜市港北区の私立女子校。全日制高校。"],
  ["5つのコース","iグローバル、進学教養、ビジネスデザイン、情報デザイン、ライフデザイン（フード専攻・ファッション専攻）を設置。入学時に選択し、原則3年間同じコースで学ぶ。"],
  ["iグローバル","STEAMの学びやグローバルな視点・探究心を育て、難関4年制大学・海外大学を目指す。"],
  ["進学教養","幅広い教科を学び、英語の授業時間を充実。選択科目で国語・数学・理科・社会を重点的に学び、上位〜難関大学を目指す。"],
  ["ビジネスデザイン","会計・マーケティングを中心に、会社の仕組みや商品・サービスの企画を学ぶ。"],
  ["情報デザイン","手描きとデジタルの両面からデザイン力を養い、作品制作を通じて美術・デザイン・情報分野への進学を目指す。"],
  ["ライフデザイン","フード専攻・ファッション専攻で生活・食・衣服に関する専門性を学ぶ。"],
  ["2026年度カリキュラム","進学教養コースは2026年度入学者向け教育課程を公式公開。コースごとに履修科目が異なる。"]
 ],
 links:[
  ["英理女子学院公式サイト","https://www.eiri.ed.jp/"],
  ["5つのコース紹介","https://www.eiri.ed.jp/course/"],
  ["進学教養コース・2026年度教育課程","https://www.eiri.ed.jp/course/l-arts/"],
  ["神奈川県私立中高協会・学校紹介","https://phsk.or.jp/school/10028/"]
 ],
 note:"女子校。5コースの内容と進学教養コースの2026年度カリキュラムは公式サイトを確認。入試基準・学費・ICT端末費用は2027年度募集要項で確認。",
 profile:{kind:"私立・全日制・女子校",gender:"女子校",official:"https://www.eiri.ed.jp/"}
},
"桐光学園":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・課程","川崎市麻生区の私立中高一貫校。高校は男女別学の教育環境を採用し、男女それぞれの学びの場を設ける。"],
  ["高校1年次のクラス","高校1年次は特進クラスのSAコースとAコースに分かれて学ぶ。"],
  ["高校2年次以降のコース","進路希望・学習状況に応じ、文I（国公立文系）、理I（国公立理系）、文II（私立文系）、理II（私立理系）に分かれる。"],
  ["科目選択・進路設計","適性検査や自己理解プログラム等を通じて将来像を明確にし、文理コース・選択科目を決める。"],
  ["探究・学校生活","学年ごとの教育テーマやプログラムを設定。学校公式サイトで学年別の教育活動を紹介。"],
  ["入試","2027年度高校募集要項・入試日程・男女別募集枠は公式の入試案内で確認する。"]
 ],
 links:[
  ["桐光学園中学校・高等学校公式サイト","https://www.toko.ed.jp/"],
  ["高校・各学年における教育テーマ","https://www.toko.ed.jp/high/study/index.html"]
 ],
 note:"コース名称・学年進行は学校公式の高校教育案内を確認。募集人数・男女別区分・入試方式は2027年度募集要項で確認。",
 profile:{kind:"私立・全日制・普通科（中高一貫）",gender:"男女別学",official:"https://www.toko.ed.jp/"}
},
"法政大学第二":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・課程","川崎市中原区の私立中高一貫校。高校は普通科。"],
  ["教育方針","幅広い教養と自ら考える力を身につけ、豊かな人格を形成することを教育の柱とする。"],
  ["カリキュラム","週6日制。高校3年間で文系・理系の進路に応じた科目構成を設け、国語・地歴公民・数学・理科・外国語などを体系的に履修。"],
  ["部活動","高校部活動は生徒が目標を設定し、練習計画を立てる自主的な活動を重視。文化・体育連盟の活動に加え、顧問教員や専属コーチが支援。"],
  ["2027年度入試","2027年度高校入学試験要項を2026年9月15日に公式公開。出願方式・募集人数・試験内容・日程は要項原本で確認。"],
  ["学校公開","授業・部活動の学校公開や受験生向けイベントを案内。年度ごとの開催情報を確認する。"]
 ],
 links:[
  ["法政大学第二中・高等学校公式サイト","https://www.hosei2.ed.jp/"],
  ["高校カリキュラム","https://www.hosei2.ed.jp/hs/curriculum"],
  ["高校部活動紹介","https://www.hosei2.ed.jp/schoollife/club"],
  ["2027年度高校入試情報","https://www.hosei2.ed.jp/admission/hs"]
 ],
 note:"カリキュラム・部活動・2027年度入試要項の公開情報は学校公式サイトを確認。法政大学への推薦条件や他大学受験の扱いは最新要項・進路資料で確認。",
 profile:{kind:"私立・全日制・普通科",gender:"共学",official:"https://www.hosei2.ed.jp/"}
},
"東海大学付属相模":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・課程","相模原市南区の私立中高一貫校。高校は全日制普通科。"],
  ["教育方針","東海大学の建学の精神に基づき、高校・大学の一貫教育を推進。文理に偏らない基本的な学習を通じて総合力を育成する。"],
  ["2026年度入学生カリキュラム","2026年度入学生からの高校カリキュラムを公式サイトで公開。現代文明論、国語、地歴公民、数学、理科、外国語などの科目を学年・文理別に配置。"],
  ["大学進学制度","学校公式によると、卒業生の約80％が東海大学・ハワイ東海大学へ付属推薦で進学。人物評価、定期試験・学園基礎学力試験、部活動・生徒会活動、出欠状況などを総合評価する。"],
  ["学校生活・部活動","学習だけでなくクラブ活動・生徒会・学校行事への自主的な参加を重視。"],
  ["授業・生活時間","公式FAQでは50分授業、6時間目終了は15時15分、登校は8時30分までと案内。"],
  ["入試","高校入試情報・募集要項・説明会は公式サイトで案内。2027年度の募集要項で最新条件を確認。"]
 ],
 links:[
  ["東海大学付属相模高校公式サイト","https://www.sagami.tokai.ed.jp/senior/"],
  ["2026年度入学生カリキュラム","https://www.sagami.tokai.ed.jp/senior/curriculum/"],
  ["進路について","https://www.sagami.tokai.ed.jp/senior/course/"],
  ["高校入試FAQ","https://www.sagami.tokai.ed.jp/admission/senior/faq/"]
 ],
 note:"東海大学への約80％進学は学校公式が示す卒業生進路の目安。推薦基準・進学者割合は年度で変わるため、最新の進路資料・募集要項を確認。",
 profile:{kind:"私立・全日制・普通科",gender:"共学",official:"https://www.sagami.tokai.ed.jp/senior/"}
},
"横浜創英":{
 checkedAt:"2026/11/28",
 items:[
  ["学校種別・教育理念","横浜市神奈川区の私立共学校。建学の精神は「考えて行動のできる人」の育成。"],
  ["育成する力","自律・対話・創造の3つのコンピテンシーを掲げ、計画・実行・振り返り、協働、科学的な課題解決、情報リテラシーなどの力を育てる。"],
  ["探究学習「創学」","総合的な探究の時間を「創学」と呼び、将来の夢や社会との関わりを考えながら、体験・調査・発表を通じて自ら学ぶ意欲を育成。"],
  ["進路指導","職業研究・キャリアガイダンス・大学模擬授業・学部学科別説明会など、学年に応じた進路支援を実施。"],
  ["学習サポート","スタディサプリ、Qubena、特別講座、外部模試、成績ファイル、三者面談などを組み合わせて学習・進路を支援。"],
  ["大学入試への対応","一般選抜・総合型選抜・学校推薦型選抜・大学入学共通テストなど多様な入試方式に対応する指導を展開。"],
  ["入試・学校案内","高校募集要項・コース・カリキュラム・部活動・ICT環境は公式サイトの高校向け最新案内で確認。"]
 ],
 links:[
  ["横浜創英中学・高等学校公式サイト","https://www.soei.ed.jp/"],
  ["教育方針","https://www.soei.ed.jp/aboutus/message/"],
  ["高校の進路支援","https://www.soei.ed.jp/s_senior/graduatecourse/"]
 ],
 note:"教育理念・探究学習・進路支援は学校公式サイトを確認。高校の最新コース構成・募集人数・学費・端末費用は2027年度募集要項で確認。",
 profile:{kind:"私立・全日制・普通科",gender:"共学",official:"https://www.soei.ed.jp/"}
}
});

Object.keys({"川崎北":["45","45（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"生田":["57","57（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"多摩":["67","67（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"新城":["63","63（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"住吉":["53","53（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"百合丘":["46","46（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"生田東":["43","43（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"菅":["39","39（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"麻生":["47","47（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"橘":["57","57（2027年度・標準偏差値・普通科目安）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"幸":["46","46（2027年度・標準偏差値・普通科目安）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"荏田":["50","50（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"国士舘":["51-55","51〜55（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/1850/"],"横浜隼人":["57-64","57〜64（2027年度・コース／学科別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4925/"],"横浜清風":["41-50","41〜50（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4922/"],"横浜商科大学":["42-54","42〜54（2027年度・コース／学科別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4911/"],"武相":["40-54","40〜54（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4183/"],"横浜創学館":["41-52","41〜52（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4924/"],"鶴見大学附属":["53-58","53〜58（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/2731/"],"英理女子学院":["41-56","41〜56（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/1828/"],"桐光学園":["68","68（2027年度・男女SAコース）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/2993/"],"法政大学第二":["69","69（2027年度）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4205/"],"東海大学付属相模":["59","59（2027年度）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/2765/"],"横浜創英":["52-58","52〜58（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4923/"]}).forEach(k=>{const x={"川崎北":["45","45（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"生田":["57","57（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"多摩":["67","67（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"新城":["63","63（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"住吉":["53","53（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"百合丘":["46","46（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"生田東":["43","43（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"菅":["39","39（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"麻生":["47","47（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"橘":["57","57（2027年度・標準偏差値・普通科目安）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"幸":["46","46（2027年度・標準偏差値・普通科目安）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"荏田":["50","50（2027年度・標準偏差値）","市進 高校受験情報ナビ・2027年春入試用","https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/"],"国士舘":["51-55","51〜55（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/1850/"],"横浜隼人":["57-64","57〜64（2027年度・コース／学科別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4925/"],"横浜清風":["41-50","41〜50（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4922/"],"横浜商科大学":["42-54","42〜54（2027年度・コース／学科別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4911/"],"武相":["40-54","40〜54（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4183/"],"横浜創学館":["41-52","41〜52（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4924/"],"鶴見大学附属":["53-58","53〜58（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/2731/"],"英理女子学院":["41-56","41〜56（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/1828/"],"桐光学園":["68","68（2027年度・男女SAコース）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/2993/"],"法政大学第二":["69","69（2027年度）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4205/"],"東海大学付属相模":["59","59（2027年度）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/2765/"],"横浜創英":["52-58","52〜58（2027年度・コース別）","みんなの高校情報・2027年度版","https://www.minkou.jp/hischool/school/deviation/4923/"]}[k];schoolResearch[k].profile=Object.assign({},schoolResearch[k].profile||{},{deviation:x[0],deviationLabel:x[1],deviationSource:x[2],deviationUrl:x[3]});});

Object.assign(schoolResearch,{
"中央大学附属横浜":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","横浜市都筑区の私立共学校。中高一貫教育を行い、高校からの入学者募集も実施。"],["教育の特色","中央大学の附属校として、幅広い教養と主体的に学ぶ姿勢を重視。大学との連携・高大接続を教育の柱とする。"],["学習・進路","基礎学力の定着に加え、探究・発表・協働的な学びを取り入れ、大学進学後を見据えた学力を育成。"],["大学進学","中央大学への推薦制度がある。推薦条件や他大学受験との関係は年度別の進路・募集資料で確認。"],["入試","2027年度高校入試の募集要項・出願資格・試験科目・募集人数は公式入試情報を確認。"]],
 links:[["中央大学附属横浜公式サイト","https://www.yokohama-js.chuo-u.ac.jp/"],["高校入試情報","https://www.yokohama-js.chuo-u.ac.jp/admission/"]],
 note:"偏差値は2027年度版の外部模試集計値。附属推薦の条件は年度・成績等により異なるため、公式資料を確認。",
 profile:{kind:"私立・全日制・普通科",gender:"共学",deviation:"66",deviationLabel:"66（2027年度）",deviationSource:"みんなの高校情報・2027年度版",deviationUrl:"https://www.minkou.jp/hischool/school/deviation/2706/",official:"https://www.yokohama-js.chuo-u.ac.jp/"}
},
"麻布大学附属":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","相模原市中央区の私立共学校。高校から入学する生徒を中心とした全日制普通科。"],["3段階のコース","S特進・特進・進学の3コースを設置し、習熟度や進路希望に応じた学習を行う。"],["学習支援","授業に加えて講習・英検対策・学習サポートを展開。校内での学習習慣づくりを支援。"],["探究・学校生活","生徒が主体となって動かす学校行事や、大学・地域とつながる学習機会を設ける。"],["2027年度入試","2027年度募集要項・推薦書・一般入試B方式作文用紙を公式サイトで公開。検定加点の申請案内も掲載。"]],
 links:[["麻布大学附属高校公式サイト","https://www.azabu-univ-high-school.jp/"],["教育の特色","https://www.azabu-univ-high-school.jp/education/"],["2027年度募集要項","https://www.azabu-univ-high-school.jp/admission/exam/"]],
 note:"コース構成と2027年度入試資料は学校公式情報。偏差値は外部模試集計によるコース別の目安。",
 profile:{postal:"〒252-0206",address:"神奈川県相模原市中央区淵野辺1-17-50",phone:"042-757-2403",kind:"私立・全日制・普通科（S特進／特進／進学）",gender:"共学",deviation:"52-62",deviationLabel:"52〜62（2027年度・コース別）",deviationSource:"みんなの高校情報・2027年度版",deviationUrl:"https://www.minkou.jp/hischool/school/deviation/2525/",official:"https://www.azabu-univ-high-school.jp/"}
},
"日本大学":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","横浜市港北区の私立共学校。中高一貫教育と高校募集を行う全日制普通科。"],["コース構成","特別進学コース、総合進学コース、総合進学コース・スーパーグローバルクラスを設置。"],["学びの特色","大学進学を見据えた教科指導に加え、国際理解・探究・ICTを活用した学習を展開。"],["大学との連携","日本大学への推薦制度を設ける一方、他大学進学を目指す学習にも対応。学部別の推薦条件・進学割合は最新資料で確認。"],["入試","2027年度の募集要項・コース別出願条件・試験科目・学費は公式入試案内を確認。"]],
 links:[["日本大学高校公式サイト","https://www.yokohama.hs.nihon-u.ac.jp/"],["教育・コース案内","https://www.yokohama.hs.nihon-u.ac.jp/education/"],["入試情報","https://www.yokohama.hs.nihon-u.ac.jp/admission/"]],
 note:"コース別偏差値は2027年度版の外部模試集計値。附属推薦の条件は最新の学校資料を確認。",
 profile:{kind:"私立・全日制・普通科（特別進学／総合進学／SG）",gender:"共学",deviation:"65-66",deviationLabel:"65〜66（2027年度・コース別）",deviationSource:"みんなの高校情報・2027年度版",deviationUrl:"https://www.minkou.jp/hischool/school/deviation/3591/",official:"https://www.yokohama.hs.nihon-u.ac.jp/"}
},
"洗足学園":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","川崎市高津区の私立女子中高一貫校。6年間を通した教育を行う。"],["高校入試について","公式募集要項は中学入試を案内しており、高校からの一般募集は行っていない。高校入試の偏差値は対象外。"],["教育方針","主体的に挑戦する姿勢を重視し、学習・国際交流・自治活動を組み合わせた教育を展開。"],["学習・国際交流","授業と学習支援講座、海外との交流プログラム、英語教育などを実施。"],["学校生活","クラブ活動・生徒自治活動・学校行事を通じて、主体性と協働性を育む。"]],
 links:[["洗足学園中学高等学校公式サイト","https://www.senzoku-gakuen.ed.jp/"],["教育方針・授業と学習","https://www.senzoku-gakuen.ed.jp/education/"],["募集要項・入試情報","https://www.senzoku-gakuen.ed.jp/admission/"]],
 note:"高校募集を行わない中高一貫校のため、高校入試用の偏差値は設定せず「対象外」と表示。中学受験偏差値と混同しないこと。",
 profile:{kind:"私立・女子中高一貫校（高校募集なし）",gender:"女子校",deviation:"対象外",deviationLabel:"高校募集なし（中学募集のみ）",deviationSource:"洗足学園公式・入試情報",deviationUrl:"https://www.senzoku-gakuen.ed.jp/admission/",official:"https://www.senzoku-gakuen.ed.jp/"}
},
"カリタス女子":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","川崎市多摩区の私立女子中高一貫校。カトリックの精神を基盤とした6年間の教育を行う。"],["高校入試について","2027年度の公式入試要項は中学校入試を案内。高校からの募集は行っていないため、高校入試偏差値は対象外。"],["教育の特色","普遍的な愛をもって人に尽くす精神を大切にし、知性・人間性・他者への奉仕を育む。"],["語学・国際理解","複数言語や異文化理解に触れる学習、国際交流を通じて視野を広げる。"],["進路・学校生活","6年間の継続的な進路指導と、学習・クラブ活動・行事を通した成長を支援。"]],
 links:[["カリタス女子中学高等学校公式サイト","https://www.caritas.ed.jp/"],["2027年度入試要項","https://www.caritas.ed.jp/admission/guide/"],["学校紹介","https://www.caritas.ed.jp/about/"]],
 note:"高校募集なし。中学受験時の偏差値を高校入試偏差値として掲載しない。",
 profile:{kind:"私立・女子中高一貫校（高校募集なし）",gender:"女子校",deviation:"対象外",deviationLabel:"高校募集なし（中学募集のみ）",deviationSource:"カリタス女子公式・2027年度入試要項",deviationUrl:"https://www.caritas.ed.jp/admission/guide/",official:"https://www.caritas.ed.jp/"}
},
"日本女子大学附属":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","川崎市多摩区の私立女子校。中高一貫教育を行い、高校からの募集も実施。"],["教育方針「自学自動」","自ら考え、自ら学び、自ら行う姿勢を教育の根幹とし、学習活動と自治活動を柱にする。"],["学習の特色","幅広い分野の基礎を深く理解し、自分の関心や進路に応じた学びを進める。"],["自治活動","生徒が企画・実行する活動の機会を多く設け、リーダーシップや協調性を育てる。"],["入試","2027年度生徒募集要項を公式公開。推薦・一般など入試区分、出願資格、試験内容を要項で確認。"]],
 links:[["日本女子大学附属高校公式サイト","https://www.jwu.ac.jp/hsc/"],["教育方針","https://www.jwu.ac.jp/hsc/prospectus/concept.html"],["2027年度募集要項","https://www.jwu.ac.jp/hsc/h-exam/entry.html"]],
 note:"女子校。偏差値は2027年度版の外部模試集計値。募集区分・出願資格は最新の公式募集要項を優先。",
 profile:{kind:"私立・全日制・普通科",gender:"女子校",deviation:"65",deviationLabel:"65（2027年度）",deviationSource:"みんなの高校情報・2027年度版",deviationUrl:"https://www.minkou.jp/hischool/school/deviation/3590/",official:"https://www.jwu.ac.jp/hsc/"}
},
"鶴見":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育課程","普通科の教科・科目を体系的に履修し、基礎学力の定着と進路実現を目指す。最新の学年別教育課程表を公式サイトで公開。"],["学校生活","学校行事・部活動・委員会活動などを通して、学習と自主活動の両立を図る。"],["進路指導","大学・短大・専門学校等への進路実現に向け、進路情報やガイダンスを提供。"],["入試","神奈川県公立高校共通選抜。2027年度の学校別選考基準・募集人員は県教育委員会資料で確認。"]],
 links:[["鶴見高校公式サイト","https://www.pen-kanagawa.ed.jp/tsurumi-h/"],["学校概要・教育課程","https://www.pen-kanagawa.ed.jp/tsurumi-h/gaiyou/index.html"],["学校案内","https://www.pen-kanagawa.ed.jp/tsurumi-h/gakkoannnai.html"]],
 note:"設置課程・学科は神奈川県教育委員会の学校一覧。偏差値は2027年度入試用の市進標準偏差値。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"54",deviationLabel:"54（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/tsurumi-h/"}
},
"鶴見総合":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制・単位制総合学科。"],["科目選択","共通教科・専門教科の多様な科目から、興味・関心や進路希望に応じて履修科目を選択できる。"],["系列・専門分野","国際・情報・商業・福祉・環境・表現・体育など幅広い選択科目を用意。年度ごとの科目選択資料を公開。"],["学校生活","翔麗祭・体育祭・部活動体験会などを実施。2026年度学校案内でカリキュラム・進路・部活動を紹介。"],["入試","公立高校共通選抜。総合学科の募集・選考条件は最新の県公式資料で確認。"]],
 links:[["鶴見総合高校公式サイト","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/"],["学校概要","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/gaiyou/gakkougaiyou.html"],["教育課程","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/gaiyou/kyouikukatei.html"],["科目選択資料","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/hogosha/kamokusenntaku.html"],["2026年度学校案内","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/nyugaku/topi.html"]],
 note:"単位制・総合学科のため、普通科高校の科目固定型カリキュラムと異なる。選択科目の開講状況は年度で確認。",
 profile:{kind:"県立・公立／全日制・単位制・総合学科",gender:"共学",deviation:"42",deviationLabel:"42（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/"}
},
"神奈川工業":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立。全日制に機械・建設・電気・デザインの4学科、定時制に普通・機械・建設・電気の課程を設置。"],["専門学習","実験・実習・製図・制作など、専門分野の基礎から応用までを学ぶ。"],["資格・進路","各学科の専門性を生かし、大学・専門学校・就職など多様な進路を目指す。取得可能な資格は学科・年度により異なる。"],["施設・設備","実習設備を用いた実践的な学びを展開。設備・実習内容は学校見学で確認できる。"],["入試","全日制・定時制で募集区分が異なる。学科別募集人員・選考基準は2027年度の県公式資料を確認。"]],
 links:[["神奈川工業高校公式サイト","https://www.pen-kanagawa.ed.jp/kanagawa-th/"],["全日制課程","https://www.pen-kanagawa.ed.jp/kanagawa-th/zen/"],["定時制課程","https://www.pen-kanagawa.ed.jp/kanagawa-th/teiji/"]],
 note:"偏差値44は2026年度入試の学校別標準値を参考表示。学科ごとの難易度差があるため、全学科共通の値として扱わない。",
 profile:{kind:"県立・公立／全日制・機械・建設・電気・デザイン科、定時制課程あり",gender:"共学",deviation:"44",deviationLabel:"44（2026年度・学科横断の参考値）",deviationSource:"カナガク・神奈川県公立高校学校別標準偏差値2026",deviationUrl:"https://kanagaku.com/archives/85831",official:"https://www.pen-kanagawa.ed.jp/kanagawa-th/"}
},
"神奈川総合":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","神奈川県立の全日制・単位制。普通科の個性化コース・国際文化コースと舞台芸術科を設置。"],["個性化コース","自由選択科目と5つのフィールド科目群を設け、関心のある分野を深く学ぶ。"],["国際文化コース","英語に加え、中国語・ドイツ語・フランス語・ハングル・スペイン語などの第二外国語を選択できる。"],["舞台芸術科","舞台芸術に関する専門的な学習・実技・発表を通じて表現力を育てる。"],["入試","コース・学科ごとに募集枠や選抜内容が異なる。2027年度の県公式選考基準を確認。"]],
 links:[["神奈川総合高校公式サイト","https://www.pen-kanagawa.ed.jp/kanagawasohgoh-h/"],["個性化・国際文化コース","https://www.pen-kanagawa.ed.jp/kanagawasohgoh-h/tokushoku/tokushoku01/t19003.html"],["学校案内・募集情報","https://www.pen-kanagawa.ed.jp/kanagawasohgoh-h/nyugaku/"]],
 note:"普通科のコースと舞台芸術科で偏差値が異なるため、66（個性化）・64（国際文化）・58（舞台芸術）の参考帯で掲載。",
 profile:{kind:"県立・公立／全日制・単位制・普通科（個性化／国際文化）・舞台芸術科",gender:"共学",deviation:"58-66",deviationLabel:"58〜66（2027年度・コース／学科別）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/kanagawasohgoh-h/"}
},
"横浜翠嵐":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制・定時制普通科。"],["学習の特色","高い学習目標を掲げ、主体的な学習・探究活動を通して進路実現を目指す。"],["学校生活","学習活動だけでなく、学校行事・部活動・自治活動にも取り組む。"],["進路","大学進学を中心に、個々の進路目標に向けた指導・情報提供を行う。"],["入試","2027年度の公立共通選抜。学校別選考基準・特色検査・募集人員は県公式資料を確認。"]],
 links:[["横浜翠嵐高校公式サイト","https://www.pen-kanagawa.ed.jp/yokohamasuiran-h/"],["全日制課程","https://www.pen-kanagawa.ed.jp/yokohamasuiran-h/zen/"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/yokohamasuiran-h/nyugaku/"]],
 note:"偏差値72は2027年度入試用の市進標準偏差値。模試の種類・合格可能性の基準が異なる数値とは直接比較しない。",
 profile:{kind:"県立・公立／全日制・定時制・普通科",gender:"共学",deviation:"72",deviationLabel:"72（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/yokohamasuiran-h/"}
},
"城郷":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育活動","学校目標に基づき、基礎学力の定着と主体的に学ぶ姿勢を育てる。"],["インクルーシブ教育","インクルーシブ教育実践推進校として、共に学び合う教育活動を進める。募集・支援内容は公式資料で確認。"],["部活動・行事","運動部・文化部の活動や学校行事を通じて、協働性や自主性を育む。"],["入試","公立高校共通選抜。学校別選考基準・募集人員は県公式資料を確認。"]],
 links:[["城郷高校公式サイト","https://www.pen-kanagawa.ed.jp/shirosato-h/"],["学校目標・学校概要","https://www.pen-kanagawa.ed.jp/shirosato-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/shirosato-h/nyugaku/"]],
 note:"偏差値49は市進の2027年度標準偏差値。インクルーシブ教育の対象・募集条件は最新の県資料を確認。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"49",deviationLabel:"49（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/shirosato-h/"}
},
"横浜平沼":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育課程","普通科の幅広い教科を学び、進路希望に応じた科目選択を行う。最新の学校案内・教育課程表を確認。"],["ICT・端末","個人所有の生徒一人一台端末を活用した学びの充実について、学校公式が案内を公開。端末条件・費用は入学年度の案内で確認。"],["学校生活","学校行事・部活動の活動報告を公式サイトで継続更新。"],["入試","2027年度公立共通選抜。募集人員・選考基準は県公式資料で確認。"]],
 links:[["横浜平沼高校公式サイト","https://www.pen-kanagawa.ed.jp/yokohamahiranuma-h/"],["学校案内・入学希望者向け情報","https://www.pen-kanagawa.ed.jp/yokohamahiranuma-h/nyugaku/tanmatsu.html"],["学校概要","https://www.pen-kanagawa.ed.jp/yokohamahiranuma-h/gaiyou/index.html"]],
 note:"偏差値63は市進の2027年度標準偏差値。ICT端末の購入・費用条件は最新の入学案内で確認。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"63",deviationLabel:"63（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/yokohamahiranuma-h/"}
},
"横浜緑ケ丘":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["探究・SSH","SSH関連の取組や学年横断型の探究企画、海外研修等を公式サイトで発信。年度・対象学年ごとの実施内容を確認。"],["学習活動","教科横断的な探究成果発表や研究活動を通じ、課題発見・分析・発信力を育てる。"],["学校生活","緑高祭、部活動、学校見学・説明会などを実施。"],["進路・入試","進路情報・大学合格実績・2027年度公立入試情報を公式サイトと県資料で確認。"]],
 links:[["横浜緑ケ丘高校公式サイト","https://www.pen-kanagawa.ed.jp/y-midorigaoka-h/"],["SSH・探究活動","https://www.pen-kanagawa.ed.jp/y-midorigaoka-h/tokushoku/ssh.html"],["進路情報","https://www.pen-kanagawa.ed.jp/y-midorigaoka-h/shinro/index.html"]],
 note:"偏差値68は市進の2027年度標準偏差値。SSHや海外研修は年度により内容が変わるため最新情報を確認。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"68",deviationLabel:"68（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/y-midorigaoka-h/"}
},
"横浜立野":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育活動","普通科目の学習を基盤に、学校行事・探究・部活動を通じた主体性の育成を進める。"],["学校生活","部活動・文化祭・体育祭などの活動情報を学校公式サイトで公開。"],["進路","大学・短大・専門学校等の進路に向け、進路情報や相談機会を提供。"],["入試","2027年度公立共通選抜。募集人員・選考基準は県公式資料で確認。"]],
 links:[["横浜立野高校公式サイト","https://www.pen-kanagawa.ed.jp/y-tateno-h/"],["学校概要","https://www.pen-kanagawa.ed.jp/y-tateno-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/y-tateno-h/nyugaku/"]],
 note:"偏差値48は市進の2027年度標準偏差値。学校独自の合格基準ではない。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"48",deviationLabel:"48（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/y-tateno-h/"}
},
"横浜清陵":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","神奈川県立の全日制・単位制普通科。"],["単位制の特色","単位制の仕組みを生かし、興味・関心や進路希望に応じて科目を選択する。"],["教育活動","基礎学力の定着と進路に応じた学習を進め、学校行事・部活動にも取り組む。"],["進路","進路ガイダンス・相談・各種情報提供を通じて卒業後の進路実現を支援。"],["入試","2027年度公立共通選抜。単位制普通科の募集・選考基準は県公式資料を確認。"]],
 links:[["横浜清陵高校公式サイト","https://www.pen-kanagawa.ed.jp/y-seiryo-h/"],["学校概要","https://www.pen-kanagawa.ed.jp/y-seiryo-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/y-seiryo-h/nyugaku/"]],
 note:"偏差値51は市進の2027年度標準偏差値。単位制の科目選択は最新の教育課程表で確認。",
 profile:{kind:"県立・公立／全日制・単位制・普通科",gender:"共学",deviation:"51",deviationLabel:"51（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/y-seiryo-h/"}
},
"横浜国際":{
 checkedAt:"2026/11/28",
 items:[["学校種別・課程","神奈川県立の全日制・単位制国際科。"],["国際教育","英語運用能力と異文化理解を重視し、国際的な課題を学ぶ授業・探究活動を展開。"],["コース・選択","国際科の学びを軸に、年度・募集区分に応じたコースや科目選択を設ける。IB等のプログラムの最新募集区分は公式案内で確認。"],["語学・交流","英語を中心に、国際交流や発表・協働型学習を行う。"],["入試","国際科の募集区分・選考基準・特色検査等は2027年度県公式資料で確認。"]],
 links:[["横浜国際高校公式サイト","https://www.pen-kanagawa.ed.jp/yokohamakokusai-h/"],["学校概要・教育内容","https://www.pen-kanagawa.ed.jp/yokohamakokusai-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/yokohamakokusai-h/nyugaku/"]],
 note:"偏差値は国際科のコース別目安（2027年度・市進標準値）。国際バカロレア等の募集対象・選抜条件は最新年度の要項で確認。",
 profile:{kind:"県立・公立／全日制・単位制・国際科",gender:"共学",deviation:"61-65",deviationLabel:"61〜65（2027年度・国際科の区分別）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/yokohamakokusai-h/"}
},
"港北":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育課程","普通科の基礎・応用科目を学び、進路希望に応じた学習を進める。"],["学校生活","部活動・学校行事・委員会活動などを通じて、学習と自主活動の両立を図る。"],["進路","進路ガイダンスや面談等を通じて、大学・短大・専門学校等への進路選択を支援。"],["入試","2027年度公立共通選抜。募集人員・学校別選考基準は県公式資料を確認。"]],
 links:[["港北高校公式サイト","https://www.pen-kanagawa.ed.jp/kohoku-h/"],["学校概要","https://www.pen-kanagawa.ed.jp/kohoku-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/kohoku-h/nyugaku/"]],
 note:"偏差値57は市進の2027年度標準偏差値。模試によって数値は変わる。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"57",deviationLabel:"57（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/kohoku-h/"}
},
"新羽":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育活動","基礎学力の定着を重視し、個々の進路希望に応じた学習支援を行う。"],["学校生活","学校行事・部活動・委員会活動を通じて、協働性と主体性を育てる。"],["進路","進路情報・面談・ガイダンスを通じて、卒業後の進路選択を支援。"],["入試","2027年度公立共通選抜。最新の募集人員・選考基準を県公式資料で確認。"]],
 links:[["新羽高校公式サイト","https://www.pen-kanagawa.ed.jp/nippa-h/"],["学校概要","https://www.pen-kanagawa.ed.jp/nippa-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/nippa-h/nyugaku/"]],
 note:"偏差値43は市進の2027年度標準偏差値。年度・模試によって異なる。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"43",deviationLabel:"43（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/nippa-h/"}
},
"岸根":{
 checkedAt:"2026/11/28",
 items:[["学校種別・学科","神奈川県立の全日制普通科。"],["教育活動","基礎・基本の学習と、探究・協働的な活動を通じた学びを進める。"],["部活動・行事","運動部・文化部・学校行事を通じて、生徒の自主性や協調性を育む。"],["進路指導","大学・短大・専門学校・就職など多様な進路に向けたガイダンスや相談を実施。"],["入試","2027年度公立共通選抜。募集人員・選考基準は県教育委員会の最新資料で確認。"]],
 links:[["岸根高校公式サイト","https://www.pen-kanagawa.ed.jp/kishine-h/"],["学校概要","https://www.pen-kanagawa.ed.jp/kishine-h/gaiyou/index.html"],["入学希望者向け情報","https://www.pen-kanagawa.ed.jp/kishine-h/nyugaku/"]],
 note:"偏差値52は市進の2027年度標準偏差値。学校独自の合格基準ではない。",
 profile:{kind:"県立・公立／全日制・普通科",gender:"共学",deviation:"52",deviationLabel:"52（2027年度・標準偏差値）",deviationSource:"市進 高校受験情報ナビ・2027年春入試用",deviationUrl:"https://www.ko-jukennavi.net/nyushi/hensachi/kanagawa/",official:"https://www.pen-kanagawa.ed.jp/kishine-h/"}
}
});

const verifiedSchoolLinks={"中央大学附属横浜":[["中央大学附属横浜公式サイト","https://www.yokohama-js.chuo-u.ac.jp/"]],"麻布大学附属":[["麻布大学附属高校公式サイト","https://www.azabu-univ-high-school.jp/"],["2027年度募集要項","https://www.azabu-univ-high-school.jp/admission/exam/"]],"日本大学":[["日本大学高校公式サイト","https://www.yokohama.hs.nihon-u.ac.jp/"]],"洗足学園":[["洗足学園中学高等学校公式サイト","https://www.senzoku-gakuen.ed.jp/"]],"カリタス女子":[["カリタス女子中学高等学校公式サイト","https://www.caritas.ed.jp/"],["2027年度入試要項","https://www.caritas.ed.jp/admission/guide/"]],"日本女子大学附属":[["日本女子大学附属高校公式サイト","https://www.jwu.ac.jp/hsc/"],["教育方針","https://www.jwu.ac.jp/hsc/prospectus/concept.html"],["2027年度募集要項","https://www.jwu.ac.jp/hsc/h-exam/entry.html"]],"鶴見":[["鶴見高校公式サイト","https://www.pen-kanagawa.ed.jp/tsurumi-h/"],["学校概要・教育課程","https://www.pen-kanagawa.ed.jp/tsurumi-h/gaiyou/index.html"],["学校案内","https://www.pen-kanagawa.ed.jp/tsurumi-h/gakkoannnai.html"],["教育課程","https://www.pen-kanagawa.ed.jp/tsurumi-h/kyouikukatei.html"]],"鶴見総合":[["鶴見総合高校公式サイト","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/"],["学校概要","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/gaiyou/gakkougaiyou.html"],["教育課程","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/gaiyou/kyouikukatei.html"],["科目選択資料","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/hogosha/kamokusenntaku.html"],["2026年度学校案内","https://www.pen-kanagawa.ed.jp/tsurumisogo-ih/nyugaku/topi.html"]],"神奈川工業":[["神奈川工業高校公式サイト","https://www.pen-kanagawa.ed.jp/kanagawa-th/"]],"神奈川総合":[["神奈川総合高校公式サイト","https://www.pen-kanagawa.ed.jp/kanagawasohgoh-h/"],["個性化・国際文化コース","https://www.pen-kanagawa.ed.jp/kanagawasohgoh-h/tokushoku/tokushoku01/t19003.html"]],"横浜翠嵐":[["横浜翠嵐高校公式サイト","https://www.pen-kanagawa.ed.jp/yokohamasuiran-h/"]],"城郷":[["城郷高校公式サイト","https://www.pen-kanagawa.ed.jp/shirosato-h/"]],"横浜平沼":[["横浜平沼高校公式サイト","https://www.pen-kanagawa.ed.jp/yokohamahiranuma-h/"],["学校案内・入学希望者向け情報","https://www.pen-kanagawa.ed.jp/yokohamahiranuma-h/nyugaku/tanmatsu.html"]],"横浜緑ケ丘":[["横浜緑ケ丘高校公式サイト","https://www.pen-kanagawa.ed.jp/y-midorigaoka-h/"]],"横浜立野":[["横浜立野高校公式サイト","https://www.pen-kanagawa.ed.jp/y-tateno-h/"]],"横浜清陵":[["横浜清陵高校公式サイト","https://www.pen-kanagawa.ed.jp/y-seiryo-h/"]],"横浜国際":[["横浜国際高校公式サイト","https://www.pen-kanagawa.ed.jp/yokohamakokusai-h/"]],"港北":[["港北高校公式サイト","https://www.pen-kanagawa.ed.jp/kohoku-h/"]],"新羽":[["新羽高校公式サイト","https://www.pen-kanagawa.ed.jp/nippa-h/"]],"岸根":[["岸根高校公式サイト","https://www.pen-kanagawa.ed.jp/kishine-h/"]]};Object.keys(verifiedSchoolLinks).forEach(k=>{schoolResearch[k].links=verifiedSchoolLinks[k];});

/* SCHOOL PROFILE ENRICHMENT 2026-11-28 */
(function enrichAllSchoolProfiles(){
 const educationPattern=/教育目標|教育方針|教育の特色|学びの特色|教育課程|探究|キャリア|学習支援|STEAM|SSH|グローバル|国際理解|進路指導|主体的|自律学習|自学自動|学校の特色/;
 const ictPattern=/ICT|iPad|タブレット|端末|DXハイスクール|学校情報化|電子黒板|オンライン学習|情報活用能力|Google Classroom|スタディサプリ|すらら|デジタル/;
 Object.keys(schoolResearch).forEach(function(name){
  const r=schoolResearch[name];
  if(!r||!Array.isArray(r.items))return;
  const original=r.items.slice();
  const edu=original.filter(x=>educationPattern.test(String(x[0]||"")+" "+String(x[1]||""))).slice(0,3);
  const ict=original.filter(x=>ictPattern.test(String(x[0]||"")+" "+String(x[1]||""))).slice(0,3);
  const eduText=edu.length
   ? "登録済みの学校案内・教育課程・特色情報から整理。"+edu.map(x=>x[0]+"："+x[1]).join("／")+"。※学校が掲げる方針と実際の授業内容は年度・学科・コースで異なるため、リンク先の最新資料も確認してください。"
   : "現在登録している資料だけでは、学校独自の教育目標・育成方針を具体的な原文で確認できていません。学校公式サイトの「学校目標」「スクール・ポリシー」「教育課程」「学校案内」を確認する必要があります。未確認の理念を推測で補っていません。";
  const ictText=ict.length
   ? "登録済み資料で確認できたICT・デジタル活用情報："+ict.map(x=>x[0]+"："+x[1]).join("／")+"。端末の購入・貸与、指定機種、費用、家庭での通信環境、利用アプリまで確認できたとは限らないため、入学年度の案内で別途確認してください。"
   : "このプロフィールに登録済みの資料では、1人1台端末の有無、端末の種類、購入・貸与、BYOD、授業で使うアプリ・学習システムなどを確定できる記載が見つかっていません。これはICT教育を実施していないという意味ではありません。学校案内・入学者向け端末案内・説明会で確認が必要です。";
  const ictLinks=(r.links||[]).filter(x=>ictPattern.test(String(x[0]||"")+" "+String(x[1]||"")));
  const eduLinks=(r.links||[]).filter(x=>educationPattern.test(String(x[0]||"")+" "+String(x[1]||"")));
  const sourceNames=[...new Set([...eduLinks,...ictLinks].map(x=>x[0]))];
  const sourceText=sourceNames.length?"参照先："+sourceNames.join("・")+"。":"参照先：この学校の公式サイト・学校案内（登録済みリンク）を起点に、最新の学校目標・教育課程・ICT案内を確認してください。";
  if(!original.some(x=>x[0]==="教育目標・育成したい力（登録資料の整理）")){
   r.items.push(["教育目標・育成したい力（登録資料の整理）",eduText+" "+sourceText]);
  }
  if(!original.some(x=>x[0]==="ICT教育・デジタル活用（確認状況）")){
   r.items.push(["ICT教育・デジタル活用（確認状況）",ictText+" "+sourceText]);
  }
  if(!original.some(x=>x[0]==="端末・ICT費用を確認するときのポイント")){
   r.items.push(["端末・ICT費用を確認するときのポイント","端末が必要な場合は、①学校指定か自由選択か ②購入・貸与・家庭所有のどれか ③本体・キーボード・保証・保険の費用 ④在学中の修理・買替え ⑤授業アプリや家庭学習での利用 ⑥卒業時の扱い、を分けて確認してください。現時点で金額や購入方式が確認できない学校については、未確定として扱います。"]);
  }
  if(r.profile&&r.profile.kind&&/県立/.test(r.profile.kind)){
   r.links=r.links||[];
   if(!r.links.some(x=>x[1]==="https://www.pref.kanagawa.jp/docs/dc4/sp/index.html")){
    r.links.push(["神奈川県立高校スクール・ポリシー一覧（公式）","https://www.pref.kanagawa.jp/docs/dc4/sp/index.html"]);
   }
  }
 });
})();

/* Corrected profiles: official school pages checked 2026-11-28. */
Object.assign(schoolResearch,{
 "光明学園相模原":{
  checkedAt:"2026/11/28",
  items:[
   ["正式校名・所在地","光明学園相模原高等学校。神奈川県相模原市南区当麻856。学校公式サイトの学校案内・アクセスで確認。"],
   ["課程・学科","全日制・普通科。総合コース、体育科学コース、文理コースを設置。"],
   ["学校生活・教育","コースごとの学習内容、進路指導、クラブ活動、年間行事、施設情報を公式サイトで公開。"],
   ["入試・募集要項","2027年度学校案内・募集要項を公式サイトで案内。募集区分、募集人数、試験科目、出願日程、学納金は当該年度の募集要項を基準に確認する。"],
   ["掲載上の注意","旧カタログ名「相模原高等学校」を公式サイト表記「光明学園相模原高等学校」に修正。偏差値・内申目安は公式確定値ではないため、出典と年度を別途確認する。"]
  ],
  links:[["学校公式サイト","https://www.komyo.ed.jp/"],["2027年度募集要項・資料請求","https://www.komyo.ed.jp/contact_info/"]],
  note:"校名・所在地・課程・コースは学校公式サイトで確認。入試条件の数値は2027年度募集要項の原本で確認してください。",
  profile:{postal:"〒252-0336",address:"神奈川県相模原市南区当麻856",kind:"私立・全日制・普通科",gender:"共学",official:"https://www.komyo.ed.jp/"}
 },
 "開志創造":{
  checkedAt:"2026/11/28",
  items:[
   ["正式校名・課程","開志創造高等学校。学校教育法第1条に定める広域通信制・普通科。2025年4月開校。"],
   ["本校所在地（現行）","2026年4月から新潟県新潟市中央区米山3丁目1番53号。2026年3月に新校舎への移転完了を学校が公表。旧住所を現行住所として掲載しない。"],
   ["教育の特色","オンラインを中心とする映像授業、メタバースキャンパス、独自のeラーニング学習管理システムを活用。NSGグループの大学・専門学校と連携したキャリア教育を掲げる。"],
   ["学習・卒業","卒業に必要な74単位の取得をオンライン中心に支援。スクーリングや学習サポートの詳細は最新の入学案内で確認する。"],
   ["募集情報","新入学・転入学・編入学の案内を公式サイトで公開。募集地域・出願資格・定員・学費は年度ごとの最新募集要項を確認する。"]
  ],
  links:[["学校公式・学校概要","https://kaishi-souzou.ed.jp/about/"],["教育理念・スクールポリシー","https://kaishi-souzou.ed.jp/educational-policy/"],["2026年3月・新校舎移転のお知らせ","https://kaishi-souzou.ed.jp/itenkanryo/"],["入学案内","https://kaishi-souzou.ed.jp/admission/"]],
  note:"本校住所は2026年4月以降の公式移転先に修正。スクーリング会場・学習等支援施設は本校住所と区別して掲載してください。",
  profile:{postal:"〒950-0916",address:"新潟県新潟市中央区米山3丁目1番53号",kind:"私立・広域通信制・普通科",official:"https://kaishi-souzou.ed.jp/"}
 },
 "シンギュラリティ":{
  checkedAt:"2026/11/28",
  items:[
   ["正式校名・開校","シンギュラリティ高等学校。2025年4月1日開校。広島県に設置認可を受けた通信制高等学校。"],
   ["キャンパス所在地","安浦キャンパス：広島県呉市安浦町大字中切330。向洋駅前キャンパス：広島県安芸郡府中町青崎南5番11号。公式学校概要で2拠点を確認。"],
   ["課程・募集地域","通信制。公式入学案内では募集地域・学科・新入学／転入学／編入学の条件を案内。年度ごとの最新情報を確認する。"],
   ["学びの特色","興味・関心に応じた学習や特別活動、AI・eスポーツ・スポーツ・美術・英会話などの課外活動を案内。"],
   ["入学情報","オンライン出願・個別相談の案内あり。募集定員・対象地域・出願期間は年度により更新されるため、公式入学案内を参照。"],
   ["掲載上の注意","旧学校コード住所を現在の通学先住所と誤認しないよう、公式に案内される2キャンパスを併記。"]
  ],
  links:[["学校公式・学校概要","https://singularity.ed.jp/information/"],["入学案内・募集地域","https://singularity.ed.jp/admission/"],["学校公式トップ","https://singularity.ed.jp/"]],
  note:"学校の公式案内に基づき、2キャンパスを区別して掲載。キャンパスごとの授業・スクーリング実施場所は出願前に学校へ確認してください。",
  profile:{postal:"〒737-2504／〒735-0017",address:"安浦キャンパス：広島県呉市安浦町大字中切330／向洋駅前キャンパス：広島県安芸郡府中町青崎南5番11号",kind:"私立・通信制",official:"https://singularity.ed.jp/"}
 },
 "橘":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・学科","川崎市立の全日制。普通科・国際科・スポーツ科を設置。所在地は川崎市中原区中丸子562。"],
   ["教育目標","知性と品性、豊かな情操、協同友愛、自治の精神、勤労と責任を重視。学校公式の教育目標に基づく。"],
   ["授業・教育方針","学校のグランドデザインでは、基礎・基本の定着を土台に、応用力・課題解決力・探究力を育成。進路を見据えた教育活動と主体性の育成を掲げる。"],
   ["普通科","基礎・基本から発展的・実践的な学びへ段階的に深め、大学進学等の進路実現を支援。"],
   ["国際科","英語4技能をバランスよく学び、コミュニケーション能力と国際感覚を育成。国際系学部などへの進路実現を目指す。"],
   ["スポーツ科","体育・スポーツを主体的・合理的・計画的に学び、運動技能や専門的知識を高め、スポーツリーダーを目指す。"],
   ["部活動","学校公式ページに運動部・文化部あわせて23団体を掲載。バレーボール、野球、サッカー、陸上、吹奏楽、書道、軽音楽、天文科学など。部員数・活動日・実績は各部のページで確認。"],
   ["部活動の具体例","サッカー部は学校グラウンド・上平間グラウンド等で活動。学校公式ページには2026年度の関東大会準優勝、インターハイ・選手権ベスト4を掲載。これはサッカー部の実績であり、学校全体の実績ではありません。"],
   ["ICT・特色","学校公式サイトでDXハイスクールや1人1台端末に関する案内を掲載。端末の機種・購入／貸与・費用は入学年度の案内で確認。"],
   ["学費（2027年度予定）","川崎市立・全日制の公立高校の予定額：受検料2,200円、入学料5,650円、授業料年額118,800円。就学支援金等の認定で授業料負担が相殺される場合あり。学科別の教材・実習・制服等の費用は別途確認。"]
  ],
  links:[
   ["学校公式サイト","https://kawasaki-edu.jp/5/tachibana-highschool-zen/"],
   ["教育目標","https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/9,0,28,html"],
   ["教育課程（2026年度以降入学生）","https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/9,0,32,html"],
   ["グランドデザイン・教育方針","https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/9,69,c,html/69/20250710-111059.pdf"],
   ["部活動一覧","https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/15,0,25,html"],
   ["サッカー部の活動・大会実績","https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/15,88,25,154,html"],
   ["令和9年度公立高校の受検料等","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_jukenryoutou.pdf"]
  ],
  note:"学校公式サイトの教育目標・教育課程・部活動情報と、県公式の令和9年度公立高校募集案内を参照。部活動の活動状況・学費総額・端末費用は年度や学科により異なるため、入学年度の案内で確認してください。",
  profile:{postal:"〒211-0012",address:"神奈川県川崎市中原区中丸子562",kind:"市立・公立／全日制・普通科・国際科・スポーツ科",gender:"共学",official:"https://kawasaki-edu.jp/5/tachibana-highschool-zen/",phone:"044-411-2640"}
 }
});

/* KAWASAKI CITY CLUB ACTIVITY DATA — official school pages checked 2026-11-28.
   Lists below reproduce published club names; they do not imply current recruitment for schools flagged as reorganized/closed. */
const kawasakiClubResearch={
 "高津":{
  sports:"バドミントン部、野球部、バスケットボール部、チアリーディング部、ダンス部、ハンドボール部、剣道部、サッカー部、女子ソフトテニス部、女子ソフトボール部、卓球部、陸上競技部、バレーボール部",
  culture:"視聴覚委員会（放送）、箏曲部、美術部、吹奏楽部、演劇部、書道部、合唱部、科学部、軽音楽部、漫画研究部、表千家茶道部、裏千家茶道部",
  note:"全日制。学校公式案内では運動部13・文化部12の計25団体。"
 },
 "川崎":{
  sports:"サッカー部、野球部、陸上競技部、バドミントン部、バスケットボール部、バレーボール部、卓球部、テニス部、剣道部、ソフトテニス部、ダンス部。空手同好会、ウェイトトレーニング同好会も掲載",
  culture:"吹奏楽部、軽音楽部、コンピュータ部、ボランティア部、放送部、書道部、漫画研究部、美術部、陶芸部、茶道部、クッキング部、写真部、文芸部、ESS部、養蜂部、手芸部、将棋部、競技かるた部。定時制にはイラスト研究部・多文化クラブ等も掲載",
  note:"全日制・定時制で活動団体が異なる。学校公式ページの（全）（定）表示を確認すること。"
 },
 "川崎北":{
  sports:"陸上競技部、硬式テニス部、サッカー部、男子バスケットボール部、女子バスケットボール部、バドミントン部、硬式野球部、水泳部、ワンダーフォーゲル部、弓道部、男子バレーボール部、女子バレーボール部、ハンドボール部、卓球部、ダンス部",
  culture:"吹奏楽部、軽音楽部、茶道部、美術部、合唱部、家庭科部、写真部、科学部、放送部。演劇同好会、映像研究同好会も掲載",
  note:"2026年7月17日更新の学校公式一覧。"
 },
 "多摩":{
  sports:"陸上競技部、水泳部、男子バレーボール部、女子バレーボール部、男子バスケットボール部、女子バスケットボール部、ソフトテニス部、バドミントン部、男子サッカー部、女子サッカー部、男子ハンドボール部、女子ハンドボール部、卓球部、剣道部、ワンダーフォーゲル部、野球部、ダンスドリル部、硬式テニス部",
  culture:"吹奏楽部、ギターアンサンブル部、合唱部",
  note:"2026年11月10日更新の学校公式一覧。"
 },
 "新城":{
  sports:"サッカー部、ハンドボール部、ソフトテニス部、ラグビー部、陸上競技部、剣道部、ダンス部、硬式テニス部、バスケットボール部、野球部、バドミントン部、水泳部、バレーボール部、体操部",
  culture:"演劇部、家庭科部、軽音楽部、合唱部、将棋部、吹奏楽部、茶道部、美術部、文芸部、競技かるた部。放送委員会も活動一覧に掲載",
  note:"学校公式の部活動ページ掲載内容。"
 },
 "住吉":{
  sports:"サッカー部、卓球部、ダンス部、チアリーディング部、テニス部、男子バスケットボール部、女子バスケットボール部、バドミントン部、男子バレーボール部、女子バレーボール部、野球部、ラグビー部、陸上競技部、ラクロス部",
  culture:"アコースティックギター部、軽音楽部、茶道部、吹奏楽部、ハンドメイド研究部、美術部、マルチメディア部（文芸・写真・演劇）、プログラミング研究部",
  note:"学校公式ページの運動部・文化部一覧。"
 },
 "川崎工科":{
  sports:"陸上部、水泳部（休部表示あり）、バレーボール部、バスケットボール部、ソフトテニス部（休部表示あり）、バドミントン部、サッカー部、卓球部、剣道部、弓道部、テニス部、空手道部、硬式野球部、アウトドア部",
  culture:"写真部、吹奏楽部、茶道部、放送部、囲碁将棋部、軽音楽部、機械研究部、電気研究部、化学研究部、アマチュア無線部、模型部、美術部",
  note:"学校公式ページに休部表示のある部は、現役活動中と区別して表示する必要あり。"
 },
 "大師":{
  sports:"ボウリング部、野球部、サッカー部、陸上競技部、バスケットボール部、バドミントン部、バレーボール部、卓球部、テニス部、ダンス部",
  culture:"吹奏楽部、演劇部、漫画研究部、園芸部、茶道部、軽音楽部、美術部、放送部、合唱部、写真部",
  note:"学校公式の部活動案内。"
 },
 "百合丘":{
  sports:"男子サッカー部、女子サッカー部、水泳部、ソフトボール部、卓球部、ダンス部、チアリーディング部、男子テニス部、女子テニス部、男子バスケットボール部、女子バスケットボール部、男子バレーボール部、女子バレーボール部、男子ハンドボール部、女子ハンドボール部、バドミントン部、野球部、陸上競技部、ワンダーフォーゲル部",
  culture:"ESS、軽音楽部、メディアクリエイション部、茶道部、吹奏楽部、美術部、料理部",
  note:"令和8年度部活動紹介パンフレット掲載内容。"
 },
 "生田東":{
  sports:"硬式野球部、陸上競技部、バレーボール部、ソフトテニス部、男子バスケットボール部、女子バスケットボール部、バドミントン部、ハンドボール部、卓球部、剣道部、ワンダーフォーゲル部、チアリーディング部、サッカー部、ダンス部、硬式テニス部",
  culture:"吹奏楽部、軽音楽部、美術部、イラスト部、JRC部、茶道部、演劇部、パソコン部、新聞部。書道同好会も掲載",
  note:"2025年4月25日更新。文化部・文化同好会10、運動部・運動同好会15の計25団体。"
 },
 "生田":{
  sports:"剣道部、硬式野球部、サッカー部、水泳部、ソフトテニス部、ソフトボール部、ダンス部、テニス部、バスケットボール部、バドミントン部、バレーボール部、ハンドボール部、ラグビー部、陸上競技部、ワンダーフォーゲル部",
  culture:"科学部、グリーンクラブ、軽音楽部、交通研究部、茶道部、写真部、書道部、吹奏楽部、パソコン研究部、美術部、文芸部、放送部、漫画研究部",
  note:"学校公式の学校案内・生徒会部活動紹介資料。計28部（運動15・文化13）。"
 },
 "菅":{
  sports:"陸上競技部、サッカー部、野球部、男子バレーボール部、女子バレーボール部、バドミントン部、男子バスケットボール部、女子バスケットボール部、卓球部、テニス部、ソフトテニス部、柔道部、剣道部、ダンス部、フィールドワーク部",
  culture:"美術部、軽音楽部、吹奏楽部、茶道部、華道部、鉄道研究部、コンピューター部、演劇部、写真部、創作部、放送部、書道部、調理部",
  note:"運動部15・文化部13・同好会2。学校公式一覧にはカルタ同好会、キャップ野球同好会を掲載。"
 },
 "麻生総合":{
  sports:"過年度の学校公式ページでは野球部、陸上競技部、サッカー部、バレーボール部、男女バスケットボール部、バドミントン部、テニス部、ダンス部、剣道部、卓球部等を掲載",
  culture:"過年度の学校公式ページでは文化部12団体を案内。ただし現行校としての募集・活動状況は要確認",
  note:"旧・麻生総合高校は再編対象。2026年度以降の現行校の部活動として扱わず、過年度参考情報として区別。"
 },
 "麻生":{
  sports:"県公式の部活動選択表に掲載あり。個別の現行部名は学校公式一覧との照合が必要",
  culture:"県公式の部活動選択表に掲載あり。個別の現行部名は学校公式一覧との照合が必要",
  note:"学校公式の最新部活動一覧を確認できていないため、未確認として表示。"
 },
 "橘":{
  sports:"バレーボール部、硬式野球部、剣道部、陸上部、ソフトテニス部、硬式テニス部、サッカー部、バドミントン部、山岳部、ダンス部、卓球部、バスケットボール部、水泳部",
  culture:"吹奏楽部、書道部、美術部、茶道部、軽音楽部、漫画研究部、ICC部、天文科学部、JRC部、将棋部",
  note:"川崎市立橘高校・全日制。学校公式ページに掲載された一覧。"
 },
 "幸":{
  sports:"空手道部、弓道部、剣道部、女子サッカー部、男子サッカー部、ソフトテニス部、ソフトボール部、卓球部、ダンス部、女子バスケットボール部、男子バスケットボール部、バドミントン部、バレーボール部、ハンドボール部、野球部、陸上競技部",
  culture:"英語部、演劇部、軽音楽部、コンピュータ部、茶道部、写真部、書道部、吹奏楽部、調理研究部、美術部、簿記部、漫画研究部",
  note:"2026年度は運動部16・文化部12の計28団体と学校公式が案内。"
 },
 "桐光学園":{
  sports:"空手道部、弓道部、剣道部、サッカー部、山岳部、柔道部、水泳部、スキー部、ソフトテニス部、ソフトボール部、卓球部、ダンス部、テニス部、バスケットボール部、バドミントン部、バレーボール部、ハンドボール部、野球部、ラグビー部、陸上部",
  culture:"囲碁・将棋部、インターアクトクラブ、映画研究部、英語部、演劇部、合唱部、家庭科部、華道部、落語研究部、技術工作部、ギター部、郷土史研究部、折り紙研究部、弦楽部、航空研究部、茶道部、JRC、写真部、吹奏楽部、生物部、鉄道研究部、電子工学部、美術部、物理化学部、文藝部、模擬国連英語ディベート部、社会科学部、競技かるた部等",
  note:"学校公式では運動部・文化部合わせて49クラブと案内。中高合同クラブを含むため高校生の参加条件は各クラブへ確認。"
 },
 "洗足学園":{
  sports:"バレーボール、バスケットボール、バドミントン、スキー、ソフトボール、ダンス、ソフトテニス、硬式テニス、陸上、卓球、剣道、新体操、スカッシュ、サッカー",
  culture:"写真、美術、演劇、書道、華道、茶道、イラストマンガ、弦楽合奏、軽音楽、吹奏楽、合唱、科学、クッキング。ほかにPC・文芸・ボランティア・MUN・かるた等の同好会、研究会、フィルハーモニー管弦楽団",
  note:"学校公式の部活動・学外活動案内。団体区分は部活動・同好会・研究会・特別クラブに分かれる。"
 },
 "カリタス女子":{
  sports:"水泳部、ソフトボール部、卓球部、ダンス部、テニス部、バスケットボール部、バレーボール部、フットサル部",
  culture:"E.S.S.、演劇部、オーケストラ部、華道部、かるた部、クッキング部、軽音楽部、コーラス部、茶道部、写真部、生物部、美術部、漫画研究会、理科部",
  note:"学校公式クラブ活動ページ掲載。中高合同で紹介されているクラブを含むため、高校生の活動条件は学校へ確認。"
 },
 "日本女子大学附属":{
  sports:"クラブ活動は学校公式案内で全40クラブと紹介。個別一覧は公式サイト内のQ.20「クラブ活動」で確認する構成",
  culture:"クラブ活動は学校公式案内で全40クラブと紹介。個別一覧は公式サイト内のQ.20「クラブ活動」で確認する構成",
  note:"公式ページは2026年4月時点の活動日・人数案内へリンク。個別団体名はリンク先を追加確認中。"
 }
};
const kawasakiClubSources={
 "高津":"https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/8,0,29,html",
 "川崎":"https://www.pen-kanagawa.ed.jp/kawasaki-h/seikatsu/bukatsu.html",
 "川崎北":"https://www.pen-kanagawa.ed.jp/kawasakikita-h/seikatsu/bukatsudou.html",
 "多摩":"https://www.pen-kanagawa.ed.jp/tama-h/seikatsu/bukatsu_syuusei.html",
 "新城":"https://www.pen-kanagawa.ed.jp/shinjo-h/seikatsu/bukatsu/",
 "住吉":"https://www.pen-kanagawa.ed.jp/sumiyoshi-h/seikatsu/bukatsu.html",
 "川崎工科":"https://www.pen-kanagawa.ed.jp/kawasakikoka-th/seikatsu/undo_bu.html",
 "大師":"https://www.pen-kanagawa.ed.jp/daishi-ih/seikatsu/bukatsu.html",
 "百合丘":"https://www.pen-kanagawa.ed.jp/yurigaoka-h/seikatsu/bukatsu-base/bukatsu-base.html",
 "生田東":"https://www.pen-kanagawa.ed.jp/ikutahigashi-h/bukatsu.html",
 "生田":"https://www.pen-kanagawa.ed.jp/ikuta-h/nyugaku/documents/seitokai.pdf",
 "菅":"https://www.pen-kanagawa.ed.jp/suge-h/seikatsu/bukatsu.html",
 "麻生総合":"https://www.pen-kanagawa.ed.jp/asaosogo-ih/seikatsu/club.html",
 "橘":"https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/15,0,25,html",
 "幸":"https://kawasaki-edu.jp/5/saiwai/index.cfm/14,0,38,html",
 "桐光学園":"https://www.toko.ed.jp/high/campuslife/club.html",
 "洗足学園":"https://www.senzoku-gakuen.ed.jp/life/club_activities.html",
 "カリタス女子":"https://www.caritas.ed.jp/schoollife/club/",
 "日本女子大学附属":"https://www.jwu.ac.jp/hsc/h-campus/club/index.html"
};
Object.keys(kawasakiClubResearch).forEach(name=>{
 const c=kawasakiClubResearch[name];
 const rec=schoolResearch[name]||(schoolResearch[name]={items:[],links:[],note:""});
 rec.items=rec.items||[];rec.links=rec.links||[];
 rec.items.push(["部活動（運動部）",c.sports],["部活動（文化部）",c.culture],["部活動情報の注意",c.note+" 2026年11月28日確認。休部・同好会・中高合同の区分は本文を参照。"]);
 if(kawasakiClubSources[name]&&!rec.links.some(x=>x[1]===kawasakiClubSources[name]))rec.links.push(["部活動・学校公式",kawasakiClubSources[name]]);
 rec.clubsCheckedAt="2026/11/28";
});



/* 追加照合：川崎市内の残りの学校。未公表情報は未確認と明記。 */
[
 ["向の岡工業","サッカー、ハンドボール、野球、陸上競技、空手道、剣道、柔道、卓球、バスケットボール、バドミントン、バレーボール、弓道、山岳、ソフトテニス、水泳、相撲","吹奏楽、軽音楽、美術、写真、放送、アマチュア無線、自動車、機械研究、パソコン、鉄道研究。硬式テニス同好会・模型同好会","全日制の学校公式ページ掲載。定時制は別の活動一覧。2026年度の学校公式部活動ページを参照。","https://www.pen-kanagawa.ed.jp/mukainooka-th/zennichi/seikatsu/bukatudou.html"],
 ["法政大学第二","アメリカンフットボール、グランドホッケー、硬式野球、ゴルフ、サッカー、ソフトテニス、軟式野球、バドミントン、空手、剣道、柔道、重量挙、水泳、スキー、体操、卓球、テニス、男子バスケットボール、男子バレーボール、ハンドボール、フェンシング、ラグビー、陸上競技、女子バスケットボール、女子バレーボール、チアリーディング","映画研究、英語、演劇、音楽、化学、生物、地学、数学研究、鉄道研究、文芸日本古典研究、物理、カメラ、社会科学・歴史研究、囲碁将棋、吹奏楽、美術、放送、合唱、家庭科、茶華道","2027年度から化学・生物・地学部を統合、映画研究・放送部を統合予定。自転車競技・登山は高校募集停止。中高合同部は参加条件を確認。","https://www.hosei2.ed.jp/schoollife/club"],
 ["川崎総合科学","公式サイトで個別紹介を確認できた部：ソフトテニス部、バドミントン部、サッカー部、テクノクラフト部など。全日制の完全な部活動一覧は今回の調査では確認できず","ものづくり・技術系のテクノクラフト部（ロボット研究部・モータースポーツ部の統合団体）を公式紹介で確認。文化部全体一覧は未確認","全日制と定時制で部活動が異なる。定時制公式一覧ではバスケットボール、バドミントン、陸上、野球、鉄道旅行研究、囲碁将棋、電子工作、資格検定、ハンドメイド、音楽、ドローン等。卓球・空手・パソコン・社会福祉は休部表示。","https://kawasaki.kst-h.ed.jp/kst_hp/index.html"],
 ["大西学園","学校公式サイト上で高校の部活動を網羅した最新一覧を確認できず。個別団体名は未確認","学校公式サイト上で高校の文化部を網羅した最新一覧を確認できず。個別団体名は未確認","未確認を「部活動なし」と解釈しない。学校案内・説明会で最新の設置部、活動日、加入条件を確認する。","https://www.ohnishigakuen.ac.jp/"]
].forEach(row=>{
 const name=row[0],rec=schoolResearch[name]||(schoolResearch[name]={items:[],links:[],note:""});
 rec.items=rec.items||[];rec.links=rec.links||[];
 rec.items.push(["部活動（運動部）",row[1]],["部活動（文化部）",row[2]],["部活動情報の確認事項",row[3]+" 2026年11月28日確認。"]);
 if(!rec.links.some(x=>x[1]===row[4]))rec.links.push(["部活動・学校公式",row[4]]);
 rec.clubsCheckedAt="2026/11/28";
});

/* 2026/12/09 公式資料照合：日本体育大学荏原・横浜市立高校 */
Object.assign(schoolResearch,{
 "日本体育大学荏原":{
  checkedAt:"2026/12/09",
  items:[
   ["正式名称・所在地","日本体育大学荏原高等学校。東京都大田区池上8-26-1。学校コード D113311100060。旧称・通称として「日体大荏原」「日大荏原」と検索される場合がありますが、掲載名は現行の正式名称を使用します。"],
   ["学科・コース","普通科にアカデミックコース、アドバンストコース、スポーツコースの3コースを設置。"],
   ["アカデミックコース","国公立大学を含む難関大学への現役合格を目指す。2年次から文系・理系に分かれ、進路に応じて科目を選択。"],
   ["アドバンストコース","大学・専門学校への進学を目指す。2年次から人文・社会学系、理数系、スポーツ健康・幼児教育系の3分野、3年次から7専攻の探究学習を展開。"],
   ["スポーツコース","体育大学・体育学部への進学を視野に、競技活動に加えてトレーニング・コンディショニング等の学びを行う。"],
   ["2027年度入試","学校公式の令和9年度募集要項を公開。推薦入試はコースにより適性検査または作文と面接、一般入試は国語・英語・数学の学力検査と面接。推薦・併願優遇・専願優遇・一般の条件はコース別要項を確認。"],
   ["施設・学校生活","公式施設紹介で校舎、複数の体育館、グラウンド、温水プール、食堂、図書室、実験室等を紹介。写真は公式施設ページを出典として参照。"],
   ["情報更新の注意","募集人数・評定基準・欠席条件・費用は年度とコースで異なります。2027年度の最新募集要項を確認してください。偏差値は学校公式の合格基準ではありません。"]
  ],
  links:[
   ["学校公式サイト","https://nittai-ebara.jp/"],
   ["学習コース・3コース紹介","https://nittai-ebara.jp/course"],
   ["2027年度募集要項・入試情報","https://nittai-ebara.jp/examinee/examination/application_requirements"],
   ["施設紹介・校舎写真","https://nittai-ebara.jp/schoollife/facility"],
   ["本校の歩み","https://nittai-ebara.jp/about/history/"]
  ],
  note:"学校名・所在地・コース構成・入試方式は学校公式サイトおよび令和9年度募集要項に基づきます。出願条件・日程・費用は必ず最新要項で確認してください。",
  profile:{
   postal:"〒146-8588",
   address:"東京都大田区池上8-26-1",
   phone:"03-3759-3291",
   kind:"私立・全日制・普通科（3コース）",
   gender:"共学",
   official:"https://nittai-ebara.jp/"
  }
 },
 "横浜市立金沢":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・普通科。横浜市公式の市立高校一覧に掲載。"],["学校の特色・教育活動","学校公式サイトで学校紹介、学校経営、特色、学校生活、進路指導、部活動を公開。最新の教育内容・募集情報は公式ページで確認。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/kanazawa/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"課程・学科は横浜市公式一覧に基づく。校舎写真・校章は学校公式ページの掲載素材を確認し、使用条件が確認できる場合のみ表示します。"
 },
 "横浜市立桜丘":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・普通科。横浜市公式一覧に掲載。"],["教育目標","知育・徳育・体育の調和的伸長を学校教育目標とし、進学指導重点校として学力育成、自主自立、個性と能力の伸長を掲げています。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/sakura/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"課程・学科は横浜市公式一覧、教育目標は学校公式トップページに基づく。最新の進路実績・説明会・部活動情報は学校公式サイトで確認してください。"
 },
 "横浜市立戸塚":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・普通科（一般コース、音楽コース）。定時制課程は別ページで案内されているため、課程を混同しないでください。"],["学校生活・専門コース","学校公式サイトで学校紹介、音楽コース、部活動、進路指導、行事予定を公開。"]],
  links:[["全日制・学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/totsuka/"],["定時制・学校公式サイト","https://www.edu.city.yokohama.jp/sch/hs/totsuka-t/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"全日制と定時制を分けて扱います。音楽コースの募集・カリキュラムは最新の学校公式案内を確認してください。"
 },
 "横浜市立東":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・普通科。横浜市公式一覧に掲載。"],["教育・学校生活","学校公式サイトで学校概要、教育、校章・校歌、施設、部活動、進路、入試概要を公開。ユネスコスクールとしての取組も紹介。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.jp/school/hs/higashi/"],["校章・校歌","https://www.edu.city.yokohama.jp/school/hs/higashi/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"課程・学科は横浜市公式一覧に基づく。校章画像は公式ページ内の掲載物を確認し、画像の直接利用条件が確認できた場合のみ登録します。"
 },
 "横浜市立南":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・普通科。横浜市公式一覧に掲載。併設型中高一貫教育校のため、附属中学校からの進学枠と高校募集枠を区別して確認してください。"],["学校情報","学校公式サイトで教育活動・学校生活・入試関連情報を公開。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/minami/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"募集人員は附属中学校からの進学枠を含む総数と高校募集人数を混同しないよう、年度別募集要項で確認してください。"
 },
 "横浜市立横浜サイエンスフロンティア":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・理数科。横浜市公式一覧に掲載。"],["中高一貫教育","附属中学校を併設。附属中学校からの進学枠と高校募集枠を分けて確認してください。"],["教育内容","学校公式サイトで理数教育、研究活動、学校生活、進路、入学希望者向け情報を公開。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/sfh/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"課程・学科は横浜市公式一覧に基づく。高校入試の募集人員・選考方法は附属中学校からの進学者数と区別して年度別資料を確認してください。"
 },
 "横浜市立横浜商業":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制。商業科・国際学科・スポーツマネジメント科を設置。"],["別科","理容科・美容科の別科を設置。高校の全日制課程とは別の募集・制度として扱います。"],["学校情報","学校公式サイトで学科紹介、学校生活、進路、入試情報を公開。"]],
  links:[["全日制・学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/y-shogyo/"],["別科・理容科・美容科","https://www.edu.city.yokohama.lg.jp/school/hs/y-sho-bekka/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"全日制の3学科と別科（理容科・美容科）は別の区分として登録。募集資格・修業年限・選抜方法はそれぞれの公式案内を確認してください。"
 },
 "横浜市立みなと総合":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","全日制・総合学科。横浜市公式一覧に掲載。"],["教育内容","学校公式サイトで学校紹介、教育課程、進路、学校生活、入試情報を公開。総合学科の系列・選択科目は最新の教育課程資料で確認してください。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/m-sogo/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"課程・学科は横浜市公式一覧に基づく。系列・科目選択・卒業要件は年度ごとの学校案内で確認してください。"
 },
 "横浜市立横浜総合":{
  checkedAt:"2026/12/09",
  items:[["課程・学科","定時制・総合学科。横浜市公式一覧に掲載。"],["三部制","定時制課程として、募集区分・授業時間帯・選抜日程を全日制高校と区別して確認してください。"],["学校情報","学校公式サイトで教育内容、学校生活、入試情報を公開。"]],
  links:[["学校公式サイト","https://www.edu.city.yokohama.lg.jp/school/hs/y-sogo/"],["横浜市立高校一覧・課程学科","https://www.city.yokohama.lg.jp/kosodate-kyoiku/kyoiku/sesaku/hischool/itiritukoko.html"]],
  note:"定時制・総合学科として掲載。募集区分や入試制度は年度ごとの公式募集案内で確認してください。"
 }
});

/* 神奈川県立（横浜市・川崎市）の未登録校にも県公式の一覧・選考資料への導線を付与。
   既存の個別調査データは上書きせず、学校コード単位で不足分のみ補完する。 */

/* 2027年度 推薦・併願優遇・検定換算制度の詳細（公式募集要項を優先） */
schoolResearch["駒場学園"].checkedAt="2026/12/11";
schoolResearch["駒場学園"].items.push(
 ["2027年度・推薦入試の評定基準","普通科アカデミック：5教科22以上。特別進学：3教科12以上または5教科19以上。国際：3教科11以上または5教科18以上（いずれも英語4以上）。進学：3教科10以上または5教科16以上。部活動強化は対象部の顧問に事前相談。"],
 ["推薦入試の加点","世田谷区立中学校在籍者は5教科評定に＋1（アカデミック・部活動強化を除く）。英検準2級以上（アカデミックは2級以上）は入試相談により5教科評定＋1。いずれも3教科基準には加点されず、世田谷区立中学校加点と英検加点は併用不可。"],
 ["2027年度・併願優遇の評定基準","東京都・神奈川県の公立中学校在籍者の場合、アカデミック：5教科23以上。特別進学：3教科12以上または5教科21以上。国際：3教科11以上または5教科19以上（英語4以上）。進学：3教科10以上または5教科18以上。"],
 ["併願優遇の加点・地区優遇","英検準2級以上（アカデミックは2級以上）は入試相談により5教科評定＋1。進学コースのみ、世田谷区立中学校は5教科＋2、目黒区・杉並区・渋谷区・狛江市・調布市・三鷹市立中学校は5教科＋1。地区優遇と検定加点の併用は最大＋2。3教科基準には加点不可。川崎市立中学校在籍者にはこの地区優遇は記載されていない。"],
 ["併願優遇の共通条件・試験","他校を第一志望とする併願方式。9教科に評定1がないこと、第3学年の欠席6日以内（超える場合は理由証明書）などが条件。出願前に中学校教員と学校の入試相談が必要。試験は国語・数学・英語各50分（英語はリスニング含む）の学力試験と質問票記入。"],
 ["推薦と併願優遇の違い","推薦は本校第一志望・中学校長推薦が必要で、適性検査（国数英各30分、英語リスニング）と面接。併願優遇は他校を第一志望とする制度で、推薦とは加点上限・条件が異なる。"],
 ["特待制度との区別","特待制度の評定基準は推薦・併願優遇の加点とは別制度。特待は評定・出席状況や一般入試の学力試験結果等で判定され、入学金・施設費・教育充実費等の免除内容が異なる。"]
);
schoolResearch["駒場学園"].links.push(
 ["2027年度入試要項（学校公式PDF）","https://www.komabagakuen.ac.jp/guide/download/2027_examguideline.pdf"],
 ["受験生向け入試情報・入試相談","https://www.komabagakuen.ac.jp/exam/"]
);
schoolResearch["駒場学園"].note="2027年度公式入試要項（学校公式PDF）に基づく。評定加点はコース・入試区分・3教科/5教科で適用範囲が異なる。地区優遇は指定された自治体立中学校のみ。中学校教員を通じた事前相談で最終確認してください。";

schoolResearch["自由ヶ丘学園"].checkedAt="2026/12/11";
schoolResearch["自由ヶ丘学園"].items.push(
 ["2027年度・推薦1の加点上限","推薦1は出願基準に対し、9教科合計で最大＋3、5教科合計で最大＋1。推薦1は本校第一志望で、中学校との事前相談が必要。"],
 ["推薦1・＋2の対象例","生徒会長、全国レベルの大会・作品展等で上位の実績、英検・数検・漢検2級以上など。"],
 ["推薦1・＋1の対象例","3年間皆勤、都県レベルの大会・作品展等で上位の実績、英検・数検・漢検準2級（英検準2プラス含む）、部活動部長または部活動3年間継続、父・兄・姉・叔父等が卒業生または在校生、スポーツ・芸術・生徒会等の実績など。"],
 ["推薦1・2項目で＋1となる例","3年次皆勤（3年間皆勤を除く）、生徒会役員・委員長・体育祭役員、英検・数検・漢検3級、学校が認める探究・協働学習・特別活動・部活動等の取り組み。該当項目や実績の扱いは中学校教員と学校に確認。"],
 ["2027年度・併願優遇の加点","併願優遇は9教科合計で最大＋1。5教科には加点できない。対象例は生徒会長、全国・都県レベルの大会や作品展等の実績、英検・数検・漢検2級以上または準2級、3年間皆勤、部活動部長・3年間継続、親族の卒業・在学、スポーツ・芸術・生徒会等の実績など。2項目該当で＋1となる例もあり、併願全体の上限は＋1。"],
 ["併願優遇の共通条件","9教科に評定1がないこと、3年間の欠席が30日以内程度など。中学校と学校の事前相談が必要。東京都・神奈川県の公立中学校以外（国立・私立中学校等）は学校入試部へ個別相談。"],
 ["特待制度との区別","プログレスコースには専攻別特待制度があり、他コースにもS・A・T特待がある。特待の評定基準は加点利用不可と明記され、推薦・併願優遇の加点とは別に判定される。"]
);
schoolResearch["自由ヶ丘学園"].links.push(
 ["2027年度入試要項（学校公式）","https://www.jiyugaoka.ed.jp/exam/examination/"],
 ["特待制度（学校公式）","https://www.jiyugaoka.ed.jp/exam/scholarship/"]
);
schoolResearch["自由ヶ丘学園"].note="2027年度学校公式募集要項に基づく。推薦1は9科＋3/5科＋1、併願優遇は9科＋1のみで5科加点不可。個別の活動実績の認定・併用可否は中学校教員を通じて学校へ確認してください。";

schoolResearch["橘学苑"].checkedAt="2026/12/11";
schoolResearch["橘学苑"].items.push(
 ["2027年度・推薦入試の優遇","推薦は本校を第一志望とする専願方式。公立中学校卒業見込みで、学校所定の推薦基準（成績・出席状況等）を満たし、中学校長の推薦書が必要。公開募集要項の本文ではコース別の具体的な評定点数や検定による評定加点は示されていないため、数値を推測して掲載しない。"],
 ["2027年度・一般併願の条件","一般入試には専願・併願・オープンがある。募集要項上の「一般（併願）」は、公立高校との併願で、他の私立高校を受験しない者が対象。一般的な私立高校同士の併願優遇制度と同一ではない。"],
 ["併願方式の内申加点","2027年度公式募集要項に、英検・数検・漢検、部活動、生徒会、皆勤、地域在住等による内申評定の加点表は掲載されていない。入試相談で個別の扱いがあるかは学校へ確認し、公開されていない加点を確定制度として扱わない。"],
 ["書類選考・筆記試験の違い","一般入試には筆記試験と書類選考の区分がある。書類選考はエントリーシート・調査書等を用いる方式で、筆記試験はコース別に国語・数学・英語等を実施。方式により出願資格・判定方法が異なる。"],
 ["検定・資格の扱い","2027年度公式要項では、検定資格による内申加点・英語得点換算を明記していない。資格が評価対象になるかは、出願前に学校へ確認する。"],
 ["入学手続金減免（加点とは別）","在学生または卒業生の2親等以内の親族が入学する場合、施設設備費の半額を減免。兄弟姉妹が同時入学する場合は弟妹の施設設備費半額を減免。これは入試の評定加点・合格優遇ではなく、入学手続金の減免制度。"]
);
schoolResearch["橘学苑"].links.push(
 ["2027年度募集要項（学校公式）","https://my.ebook5.net/tachibana02/sr_requirements/"],
 ["高校入試情報（学校公式）","https://www.tachibana.ac.jp/exam/"]
);
schoolResearch["橘学苑"].note="2027年度公式募集要項に基づく。公開要項に数値の評定加点表は確認できない。一般併願は公立高校との併願かつ他私立高校を受験しない条件が記載されている。推薦基準の詳細・個別相談事項は学校へ確認してください。";

schoolResearch["大阪桐蔭"]={
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・入試方式","普通科はI類エクシード、I類特進、Ⅲ類体育芸術の3コース。専願・併願を募集。公開要項上、東京型の内申点による「併願優遇」や推薦加点表とは異なる制度設計。"],
  ["英語の外部検定優遇","1次入試の専願・併願ともに、外部検定スコアに応じて英語の入試得点を保障。英検準1級以上は90点、2級は70点、準2級・準2級プラスは50点。TOEFL Junior、IELTS、GTEC CBT、TOEICにも対応する換算表がある。保障点と当日の英語得点を比べ、高い方を合否判定に使用。"],
  ["数学の外部検定優遇","数学検定準1級以上は90点、2級は70点、準2級・準2級プラスは50点を保障。保障点と当日の数学得点を比べ、高い方を合否判定に使用。"],
  ["検定優遇の提出方法","外部機関が認証したスコアシートまたは合格証明書の写し（A4）を、入学志願書の裏面に貼付して提出。アセスメント版は不可。出願時に証明書類が必要。"],
  ["優遇対象・対象外の整理","英語・数学の得点保障は1次入試（1.5次入試は実施未定）の専願・併願に適用。内申点への加算ではなく、当日の該当教科の得点を一定点以上として扱う制度。"],
  ["特別奨学生制度（入試優遇と別）","入試成績またはスポーツ・文化芸術活動等に秀でた者を対象に、A（初年度70万円・2年目以降40万円）、B（初年度50万円・2年目以降20万円）、C（初年度のみ30万円）の特別奨学金を給付。出願時申請不要で、受験生全体から選考。"],
  ["試験の基本構成","2027年度1次入試は国語・英語・数学・社会・理科の5教科各100点・各50分。面接なし。"]
 ],
 links:[
  ["2027年度高校入試要項（学校公式）","https://www.osakatoin.ed.jp/examination/senior/"]
 ],
 note:"2027年度学校公式入試要項に基づく。外部検定優遇は内申加点ではなく英語・数学の得点保障。奨学金制度とは区別して掲載。"
};

schoolResearch["灘"]={
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・高校募集と選抜","高校募集人員は約40名。2027年度入試は2月10日に数学・理科、2月11日に英語・国語を実施。"],
  ["推薦・併願優遇の掲載状況","2027年度公式入試案内・高校入試要項の公開情報では、推薦入試、併願優遇、内申評定への加点制度、外部検定による得点換算は案内されていない。"],
  ["選考で確認すべき点","一般入試の学力試験と、学校所定の調査書等の出願書類に基づく選抜。公開資料にない加点・優遇を推定して合格可能性へ反映しない。"],
  ["併願について","出願・入学手続の条件は年度ごとの公式高校入試要項を確認する。東京・神奈川の私立高校で用いられる中学校との事前相談型「併願優遇」と同じ仕組みとして扱わない。"]
 ],
 links:[
  ["令和9年度 灘中学校・灘高等学校 入試関係情報（学校公式）","https://www.nada.ac.jp/nyuugaku.html?id=chousasho"]
 ],
 note:"令和9年度の学校公式入試案内を確認。推薦・併願優遇・検定加点の制度は公開案内に見当たらないため、制度なしと断定するより「公式公開資料で確認できず」として掲載。"
};

var schoolResearchByCode=Object.create(null);
/* 対象地域の学校詳細を、設置者別の最新公式資料へ接続する。未確認の学校別情報は推測で補完しない。 */
schools.filter(s=>{
 if(!s||!s.schoolCode)return false;
 const place=String(s.place||s.address||"");
 const kanagawaPrivate=s.type==="私立"&&/神奈川県(?:川崎市|横浜市)/.test(place);
 const tokyoWard=/東京都(?:新宿区|渋谷区|世田谷区)/.test(place)&&["公立","私立"].includes(s.type);
 const kanagawaPublic=s.type==="公立"&&/^神奈川県立/.test(String(s.name||""))&&place.startsWith("神奈川県");
 return kanagawaPrivate||tokyoWard||kanagawaPublic;
}).forEach(s=>{
 const key=schoolKey(s.name);
 if(schoolResearch[key])return;
 const place=String(s.place||s.address||"");
 const isKanagawaPrivate=s.type==="私立"&&/神奈川県(?:川崎市|横浜市)/.test(place);
 const isTokyo=/東京都(?:新宿区|渋谷区|世田谷区)/.test(place);
 const links=isKanagawaPrivate
  ?[["神奈川県私立学校名簿（認可校・所在地）","https://www.pref.kanagawa.jp/docs/v3e/kihonteikyo/meibo30.html"],["令和9年度 神奈川県私立高校募集要項・納付金概要","https://www.pref.kanagawa.jp/docs/v3e/prs/r3416067.html"],["神奈川の高校ガイドブック（学校別紹介）","https://www.pref.kanagawa.jp/docs/dc4/koukouten/hsguidebook.html"]]
  :isTokyo&&s.type==="公立"
   ?[["令和8年度 都立高等学校等一覧（所在地・課程）","https://www.kyoiku.metro.tokyo.lg.jp/school/high_school/list"],["令和9年度 都立高校入学者選抜実施要綱","https://www.kyoiku.metro.tokyo.lg.jp/ja/admission/high_school/exam/release20260917_r9yoko"],["都立高校検索・学校情報","https://www.kyoiku.metro.tokyo.lg.jp/school/high_school"]]
   :isTokyo
    ?[["東京都認可 私立高等学校一覧（全日制・定時制・通信制）","https://www.seikatubunka.metro.tokyo.lg.jp/shigaku/kankeisya/ninka/0000000140"],["令和9年度 都内私立高校入学者選抜実施要項","https://www.my.metro.tokyo.lg.jp/w/116-20261007-270259347"],["東京私学ドットコム 高校検索（学校公式サイトへの導線）","https://h.tokyoshigaku.com/school/result/lists"]]
    :[["神奈川県立高校一覧（課程・学科・市別）","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"],["令和9年度選考基準・特色検査","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html"],["神奈川県公立学校名簿","https://www.pref.kanagawa.jp/docs/u5t/gakkoumeibo/"]];
 schoolResearchByCode[s.schoolCode]={
  checkedAt:"2026/12/11",
  profile:kanagawaPublic?{address:s.address||"",postal:s.postal||"",kind:"神奈川県立・公立",course:"課程・学科は神奈川県教育委員会の県立高校一覧で学校別確認",official:"https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"}:undefined,
  items:[
   ["学校データの基本情報","学校名・所在地・設置者・学校コードは、文部科学省の学校コードに基づく既存マスターを使用しています。"],
   ["学科・課程・コース","学科・課程・コースの名称や募集有無は年度・入試区分で変わるため、上記の自治体・学校団体の最新公式資料と各学校の公式サイトを確認してください。未確認のコース名は掲載していません。"],
   ["入試・過去問の確認","募集人員、推薦・一般の区分、試験科目、日程、内申条件、併願優遇・加点制度は学校ごとに異なります。学校別募集要項を確認できた内容のみ採用し、未確認の基準や過去問内容は推測で記載しません。"],
   ["進学実績・学校生活","進学実績は卒業年度・現役/既卒・延べ人数/実人数を区別して確認します。教育方針、行事、部活動、施設も学校公式の最新掲載を優先してください。"]
  ],
  links,
  note:"この学校は今回の重点調査地域に含まれます。現在表示している学校名・所在地は学校コードマスター由来です。学校別のコース・入試基準・過去問・進学実績の詳細は、年度と出典を個別確認した情報のみ追加します。偏差値や内申基準、併願優遇条件を未確認のまま断定しません。"
 };
});

/* 日本体育大学荏原の校舎写真は学校公式の施設ページを出典として明示 */
/* 川崎市立高校の再編方針：現行校情報と将来構想を分けて表示 */
["川崎","幸","橘","高津","川崎総合科学"].forEach(name=>{
 const rec=schoolResearch[name];
 if(!rec)return;
 rec.items=rec.items||[];rec.links=rec.links||[];
 const label="市立高校改革・再編方針";
 if(!rec.items.some(x=>x[0]===label)){
  rec.items.push([label,"川崎市は2026年8月21日に市議会へ報告した改革案で、市立高校5校を特色ある4校に再編するとともに、高等専門学校の設立を目指す方針を公表しています。これは将来構想を含む計画情報です。現在の学校名・課程・募集情報と、再編後の構想を混同しないでください。"]);
 }
 const url="https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/itiritsukoukou_panfu2.pdf";
 if(!rec.links.some(x=>x[1]===url))rec.links.push(["川崎市立高校改革・再編方針（市公式資料）",url]);
});
/* 同名校（県立川崎・市立川崎）の部活動情報を学校コードで分離 */
var schoolClubOverridesByCode={
 "D114213020019":{
  items:[
   ["部活動（運動部）","剣道部、ダンス部、ソフトテニス部、バスケットボール部、バドミントン部、陸上競技部、卓球部、バレーボール部、サッカー部"],
   ["部活動（文化部）","コンピューター部、華道部、福祉ボランティア部、茶道部、クッキング部、服飾部、美術部、漫画研究部、書道部、演劇部、科学部、吹奏楽部、放送部、クイズ研究部、市川グローカルクラブ、軽音楽部"],
   ["部活動情報の確認事項","川崎市立川崎高校・全日制の学校公式一覧。部員数は運動部が2026年4月、文化部が2025年4月現在の掲載。2026年11月28日確認。"]
  ],
  links:[["部活動・学校公式","https://www.kaw-s.ed.jp/kawasaki-hs/custom5.html"]]
 }
};

/* VERIFIED CLUB DETAILS — official pages checked 2026-11-28 */
schoolResearch["高津"].items.push(
 ["サッカー部の活動実態（2026年度）","部員31名（選手26名・マネージャー5名）。平日は火〜金の放課後〜18:30、月曜休み。土日祝は練習・練習試合・公式戦。活動場所は高津高校グラウンド、等々力第一・第二グラウンド等。"],
 ["バドミントン部の活動実態","男子30名・女子10名。活動日は月・火・水・木・土・日で、土日は半日練習や練習試合。活動場所は第2体育館。"]
);
schoolResearch["橘"].items.push(
 ["軽音楽部の活動実態（2026年度）","部員92名（1年31名・2年26名・3年35名）。月〜金の朝・昼休み・放課後に活動し、土日祝は原則休み。校内ライブ、文化祭ライブ、クリスマスライブ、卒業ライブ等を実施。"]
);
schoolClubOverridesByCode?.["D114213020019"].items.push(
 ["部員数の参考（運動部）","学校公式ページ掲載値：剣道7、ダンス16、ソフトテニス19、バスケットボール36、バドミントン40、陸上競技24、卓球10、バレーボール16、サッカー21名。2026年4月現在。"],
 ["部員数の参考（文化部）","学校公式ページ掲載値：コンピューター12、華道10、福祉ボランティア12、茶道17、クッキング11、服飾19、美術15、漫画研究10、書道8、演劇11、科学24、吹奏楽35、放送20、クイズ研究17、市川グローカル28、軽音楽48名。2025年4月現在。"]
);
/* FACT-CHECKED KAWASAKI + USER PRIORITY SCHOOL PROFILES
   Sources checked 2026-11-28. Annual figures retain their source year. */
const upsertSchoolResearch=(key,facts,links,note)=>{
 const rec=schoolResearch[key]||(schoolResearch[key]={items:[],links:[],note:""});
 rec.items=rec.items||[];rec.links=rec.links||[];
 facts.forEach(([title,body])=>{
  const i=rec.items.findIndex(x=>x[0]===title);
  if(i>=0)rec.items[i]=[title,body];else rec.items.push([title,body]);
 });
 links.forEach(([title,url])=>{if(!rec.links.some(x=>x[1]===url))rec.links.push([title,url])});
 rec.checkedAt="2026/11/28";
 rec.note=[rec.note,note].filter(Boolean).join(" ");
};
const kawasakiMunicipalProfiles={};
const municipalProfile=(code,key,facts,links,note)=>{
 const base=schoolResearch[key]||{items:[],links:[],note:""};
 const copy={...base,items:[...(base.items||[])],links:[...(base.links||[])],checkedAt:"2026/11/28",note:[base.note,note].filter(Boolean).join(" ")};
 facts.forEach(([title,body])=>{const i=copy.items.findIndex(x=>x[0]===title);if(i>=0)copy.items[i]=[title,body];else copy.items.push([title,body])});
 links.forEach(([title,url])=>{if(!copy.links.some(x=>x[1]===url))copy.links.push([title,url])});
 kawasakiMunicipalProfiles[code]=copy;
};
/* Kawasaki City municipal schools: source is the city's Nov 2026 draft plan.
   Student numbers are as of May 2026; capacity is not a 2027 admissions promise. */
municipalProfile("D114213020055","高津",[
 ["設置者・課程・学科","川崎市立。全日制は普通科、定時制は夜間の普通科。市の2026年11月計画素案では全日制7学級・280人、定時制2学級・70人。"],
 ["在籍状況（2026年5月）","川崎市教育委員会の計画素案では全日制822人／収容定員840人、定時制70人／280人。入学募集人数とは別の在籍統計。"],
 ["学校の教育方針","基礎的・基本的な学習の充実を土台に、幅広い知識・思考力・判断力を育成。興味・関心や進路希望に応じた選択科目を設け、自立と進路実現を支援する。"],
 ["カリキュラムの具体例","学校公式の教育課程では、1年次に基礎・基本を定着、2年次は数学Ⅱ・数学Bを全員履修、3年次は進路や興味に応じた選択科目を配置。別資料では英語学習の強化、理数教育、ICTスキルの実践的習得を掲げる。"],
 ["部活動の規模","学校公式ページは運動部13団体・文化部12団体、計25団体と紹介。『ほとんどの生徒が参加』との説明あり。個々の活動日・部費・部員数は部ごとに要確認。"],
 ["入試の制度（2027年度）","川崎市立高校は神奈川県公立高校の共通選抜。高津の全日制は普通科。学校別の選考比率・特色検査等は令和9年度の学校別選考基準原本で確認する。"],
 ["費用・制度の確認","公立高校共通の授業料・入学料等に加え、制服・教材・端末・行事積立等の学校別費用がある。高津の2027年度初年度総額は公式配布資料で要確認。"]
],[["学校公式・教育課程","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/7,0,24,html"],["学校公式・教育目標","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/7,452,c,html/452/school_policy.pdf"],["学校公式・部活動","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/8,0,29,html"],["川崎市・市立高校改革計画素案（2026年11月）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/keikaku-soan.pdf"],["川崎市・2027年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"]],
"在籍数・学級数は川崎市の2026年11月公表計画素案に記載された2026年5月時点の値。2027年度の募集定員と混同しない。入試は年度ごとの正式要綱を優先。");
municipalProfile("D114213020046","橘",[
 ["設置者・課程・学科","川崎市立。全日制は普通科・スポーツ科・国際科、定時制は夜間普通科。市の2026年11月計画素案では全日制計7学級・280人、定時制2学級・70人。"],
 ["在籍状況（2026年5月）","市の計画素案では全日制普通科593/600人、スポーツ科115/120人、国際科115/120人。定時制普通科76/280人。いずれも在籍／収容定員であり募集人数ではない。"],
 ["学科別の学び","普通科は多様な選択科目と探究を通じて進路実現を支援。国際科は英語力・国際感覚・コミュニケーション力を伸ばす。スポーツ科は体育・スポーツを体系的・体験的に学ぶ。"],
 ["教育目標","知性と品性、豊かな情操、自治の精神、協同友愛、勤労愛好の習慣を育成することを学校公式の教育目標に掲げる。"],
 ["進路の見方","市の計画素案が示す主な進学先例は、普通科：早稲田・立教・法政・明治・中央・北里・駒澤、国際科：上智・早稲田・立教・津田塾・青山学院・学習院、スポーツ科：日本体育・国士舘・日本・桜美林・帝京科学。年度別の合格者数ではなく主な進路例。"]
],[["学校公式・教育目標","https://kawasaki-edu.jp/5/tachibana-highschool-zen/index.cfm/9,0,28,html"],["川崎市・市立高校改革計画素案（2026年11月）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/keikaku-soan.pdf"],["川崎市・2027年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"]],
"川崎市立橘高校（中原区）と、横浜市鶴見区の私立・橘学苑高校は別の学校。");
municipalProfile("D114213020028","幸",[
 ["設置者・課程・学科","川崎市立。全日制に普通科・ビジネス教養科を設置。市の2026年11月計画素案では各科120人／学年、計6学級・240人。"],
 ["在籍状況（2026年5月）","普通科349/360人、ビジネス教養科351/360人。市資料の在籍／収容定員で、2027年度募集人数とは異なる。"],
 ["普通科の特色","総合的な探究の時間に幸区役所と連携した『幸探究』を実施。地域との関わりを通して、主体的・協働的に学ぶ姿勢を育成する。"],
 ["ビジネス教養科の特色","簿記検定対策講座や企業と連携した実践的な学習を実施。商業科目を通してビジネスの専門性を身につける。"],
 ["進路の参考","市の計画素案が挙げる進路例：普通科は桜美林・国士舘・神奈川・専修等、ビジネス教養科は横浜商科・国士舘・大原学園・日本工学院のほか企業就職例。これは主な進路先例で、最新年度の合格者数一覧ではない。"]
],[["川崎市・市立高校改革計画素案（2026年11月）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/keikaku-soan.pdf"],["川崎市・市立高校一覧","https://kawasaki-edu.jp/index.cfm/9,0,62,html"],["川崎市・2027年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"]],
"学校の学科・在籍数・教育特色は川崎市教育委員会の2026年11月計画素案に基づく。");
municipalProfile("D114213020037","川崎総合科学",[
 ["設置者・課程・学科","川崎市立。全日制は情報工学・総合電気・電子機械・建設工学・デザインの工業5科と、理数系の科学科。定時制にはクリエイト工学科・商業科を設置。"],
 ["全日制の募集規模（2026年度資料）","市の2026年11月計画素案では全日制6学級・240人（各学科40人／学年）。定時制は2学級・70人。2027年度募集定員は最新要綱で確認。"],
 ["在籍状況（2026年5月）","情報工学115/120、総合電気109/120、電子機械110/120、建設工学115/120、デザイン112/120、科学113/120。市資料の在籍／収容定員。"],
 ["工業系の学び","情報・電気・機械・建設・デザインの専門知識と技能を学び、産業界と連携した実践・体験型学習を重視。専門設備を備えたビル型校舎と市の計画素案に記載。"],
 ["科学科の学び","理数分野の探究心と教養を高め、理数に重点を置いた教育課程で進学・キャリア実現を支援。市の計画素案では東京科学大・横浜国立大・東京農工大等を主な進路例として掲載。"],
 ["進路実績の読み方","市の計画素案にある工業5科の進路割合は大学45％・就職39％・専門学校14％・その他2％。資料掲載の集計値であり、年度・学科別の最新値は学校公表資料で再確認。"],
 ["定時制の区分","定時制は全日制と別課程。学校公式の定時制部活動・教育課程・募集情報を全日制の情報と混ぜずに確認する。"]
],[["川崎市立川崎総合科学高校公式","https://kawasaki.kst-h.ed.jp/kst_hp/index.html"],["川崎市・市立高校改革計画素案（2026年11月）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/keikaku-soan.pdf"],["川崎市・2027年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"]],
"学科・在籍数・進路割合は川崎市の2026年11月計画素案。全日制と定時制は別情報として掲載。");
municipalProfile("D114213020019","川崎市立川崎",[
 ["設置者・課程・学科","川崎市立。全日制は普通科（附属中学校との併設型中高一貫）・生活科学科・福祉科。定時制は昼間部普通科。高校から入学する場合、全日制普通科は中学からの内部進学枠であり、生活科学科・福祉科とは募集形態が異なる。"],
 ["全日制の募集規模（2026年度資料）","市の2026年11月計画素案では普通科120人、生活科学科40人、福祉科40人／学年。定時制昼間部普通科140人／学年。2027年度の正式募集枠は要綱を確認。"],
 ["在籍状況（2026年5月）","普通科340/360人、生活科学科108/120人、福祉科101/120人、定時制昼間部普通科321/560人。市資料の在籍／収容定員。"],
 ["普通科の学び","附属中学校での学びを発展させる探究的学習、発展的学習、多様な選択科目、国際交流プログラムを通じてグローバル人材を育成する方針。"],
 ["生活科学科の学び","食物・服飾などの専門教育に加え、市内企業と連携した商品開発を実施。生活を科学的に捉え、課題発見・解決を学ぶ。"],
 ["福祉科の学び","実習設備を活用した実践的・体験的な専門教育。介護・福祉分野の知識・技術を身につけ、介護福祉士国家資格の取得を目指す。"],
 ["入試・進路上の注意","普通科は附属中学校からの内部進学が基本。高校外部受験を考える場合は、生活科学科・福祉科の募集条件と募集人数を市の最新募集要綱で確認する。"]
],[["川崎市・市立高校改革計画素案（2026年11月）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/keikaku-soan.pdf"],["川崎市・市立高校一覧","https://kawasaki-edu.jp/index.cfm/9,0,62,html"],["川崎市・2027年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"]],
"県立川崎高校とは別の学校。学校コードでプロフィールを分離。");

const cityPrefFacts={
 "生田":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は358人。令和6年度に文部科学省DXハイスクールに採択された学校として川崎市資料に掲載。採択年度と現在の全活動内容は区別して確認。"]],
 "多摩":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は279人。学力向上進学重点校として同資料に掲載。指定の継続期間・最新の重点取組は県・学校の年度資料を確認。"]],
 "新城":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は278人。海外帰国生徒の受入枠10人を同資料に掲載。実際の募集資格・枠は当該年度の募集要項を確認。"]],
 "住吉":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は358人。プログラミング教育研究推進校として同資料に掲載。最新の授業内容・端末環境は学校公式資料で確認。"]],
 "川崎北":[["設置・学科","神奈川県立・全日制普通科。"],["教育目標の具体","学校公式は、インクルーシブ教育の視点から相互理解を深める教育を推進。全教科の授業改善・授業のユニバーサルデザイン化、探究学習と進路実現、チームによる教育相談を掲げる。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は299人。インクルーシブ教育実践推進校として掲載。"]],
 "百合丘":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は358人。人権教育・国際教育を実施する学校として掲載。各年度の具体的な活動計画は学校公式資料を確認。"]],
 "生田東":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は318人。ICT利活用授業研究推進校・通級指導導入校として掲載。対象・実施内容は年度により変わるため最新の学校教育計画を確認。"]],
 "菅":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は299人。インクルーシブ教育実践推進校として掲載。支援内容・対象は学校へ確認。"]],
 "麻生":[["設置・学科","神奈川県立・全日制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は318人。横浜薬科大学との連携を特色として掲載。連携講座・対象学年等は最新の学校案内を確認。"]],
 "大師":[["設置・学科","神奈川県立・全日制単位制普通科。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は225人。在県外国人等の特別募集枠13人を同資料に掲載。応募資格・選考内容は当該年度の県公式要項で確認。"]],
 "川崎工科":[["設置・学科","神奈川県立・全日制総合技術科。"],["2026年度募集規模・学び","川崎市資料の2026年度募集定員は238人。2年次に機械・情報・環境・食品系など6コースから選択する特色を掲載。コース名称・選択条件は学校公式の最新教育課程を確認。"]],
 "向の岡工業":[["設置・学科","神奈川県立。全日制は機械・電気・建設系の専門学科。"],["募集状況の重要事項","川崎市の2026年11月計画素案は、定時制課程が2025年度に募集停止となったと明記。全日制課程と定時制課程を混同しないこと。全日制の最新募集・学科名は2027年度県公式要項を確認。"],["2026年度募集規模","川崎市資料の2026年度募集定員は機械・電気・建設各78人。定時制70人の数値は募集停止年度との関係を確認し、現行募集枠として扱わない。"]],
 "麻生総合":[["学校の現状","旧・神奈川県立麻生総合高校。川崎市の2026年11月計画素案によれば、田奈高校とともに2026年度に統合。現在の募集校として扱わず、統合後の青葉総合高校の情報と分離する。"]],
 "川崎":[["設置・課程・学科","神奈川県立・全日制単位制普通科と定時制単位制普通科。川崎市立川崎高校とは別の学校。"],["2026年度募集規模・特色","川崎市資料の2026年度募集定員は全日制単位制普通科240人、定時制70人。在県外国人等13人、中途退学者5人の特別募集枠を同資料に掲載。フレキシブルスクールとして紹介。応募条件は県の年度別要項を確認。"]]
};
const cityPrefLinks=[["神奈川県教育委員会・県立高校一覧","https://www.pen-kanagawa.ed.jp/koukou.html"],["川崎市・県立／私立高校の特色と2026年度募集定員","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"],["川崎市・県立高校再編状況（2026年11月）","https://www.city.kawasaki.jp/880/cmsfiles/contents/0000115/115278/keikaku-soan.pdf"]];
Object.entries(cityPrefFacts).forEach(([key,facts])=>upsertSchoolResearch(key,facts,cityPrefLinks,"募集定員・特色は川崎市公表資料に記載された2026年度値。2027年度の最新募集要項・選考基準とは区別する。"));
upsertSchoolResearch("桐光学園",[
 ["川崎市資料で確認できる学校区分","川崎市内の私立・併設型中高一貫校。男女別学。2026年度高校募集定員として男子140人・女子60人を川崎市資料が掲載。"],
 ["入試の確認ポイント","帰国生入試を別途実施する旨を川崎市資料に掲載。2027年度の募集区分・人数・出願資格は学校公式募集要項で確認。"]
],[["学校公式・高校","https://www.toko.ed.jp/high/"],["川崎市・県立／私立高校の特色と2026年度募集定員","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"]],"2026年度募集定員を2027年度の確定値として転用しない。");
upsertSchoolResearch("法政大学第二",[
 ["川崎市資料で確認できる学校区分","川崎市内の私立・併設型中高一貫校。2026年度高校募集定員は男子200人・女子200人と川崎市資料に掲載。"],
 ["入試・クラブの確認ポイント","高校募集の方式・人数、クラブごとの高校生参加条件や2027年度の再編は学校公式情報で確認。中学と高校で活動条件が異なる場合がある。"]
],[["学校公式","https://www.hosei2.ed.jp/"],["学校公式・クラブ活動","https://www.hosei2.ed.jp/schoollife/club"],["川崎市・県立／私立高校の特色と2026年度募集定員","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"]],"2026年度募集定員と2027年度募集要項は区別。");
upsertSchoolResearch("洗足学園",[
 ["川崎市資料で確認できる学校区分","川崎市内の私立女子・中高一貫校。川崎市の2026年度資料では高校募集定員0人。これは2026年度の高校外部募集枠の数値であり、学校が存在しないという意味ではない。"],
 ["受験検討上の注意","高校からの外部募集の有無は年度で確認が必要。中学募集・内部進学の情報を高校受験情報として混同しない。"]
],[["学校公式","https://www.senzoku-gakuen.ed.jp/"],["学校公式・クラブ活動","https://www.senzoku-gakuen.ed.jp/life/club_activities.html"],["川崎市・県立／私立高校の特色と2026年度募集定員","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"]],"高校募集枠0人は2026年度資料の値。2027年度の募集有無は最新公式要項で再確認。");
upsertSchoolResearch("カリタス女子",[
 ["川崎市資料で確認できる学校区分","川崎市内の私立女子・連携型中高一貫校。英語・フランス語の複言語教育等を含むグローバル教育を特色として川崎市資料に掲載。2026年度高校募集定員0人。"],
 ["受験検討上の注意","高校外部募集枠0人は2026年度資料の値。中学入試・内部進学と高校入試を混同しない。2027年度の募集有無は最新の学校公式情報を確認。"]
],[["学校公式","https://www.caritas.ed.jp/"],["学校公式・クラブ活動","https://www.caritas.ed.jp/schoollife/club/"],["川崎市・県立／私立高校の特色と2026年度募集定員","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"]],"高校募集枠0人は2026年度資料の値。");
upsertSchoolResearch("日本女子大学附属",[
 ["川崎市資料で確認できる学校区分","川崎市内の私立女子校。幼稚園から大学までを併設する学校として川崎市資料に掲載。2026年度高校募集定員は約130人。"],
 ["進路・併設大学の確認","併設大学への進学制度・推薦条件・他大学受験との関係は年度や制度で異なるため、学校公式の進路・募集要項で確認。"]
],[["学校公式","https://www.jwu.ac.jp/hsc/"],["学校公式・クラブ活動","https://www.jwu.ac.jp/hsc/h-campus/club/index.html"],["川崎市・県立／私立高校の特色と2026年度募集定員","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"]],"2026年度募集定員は川崎市資料の概数。");
upsertSchoolResearch("大西学園",[
 ["2027年度募集人員・試験日","学校公式は普通科（男女）110名、家庭科（女子）50名を掲載。推薦入試は2027年1月22日、併願・一般は2月10日。推薦出願1月14〜20日、併願・一般出願1月25日〜2月6日。"],
 ["2027年度選抜内容","推薦入試は受験生本人の面接。併願・一般は国語・数学・英語の3教科と受験生本人の面接。"],
 ["2027年度特待制度","3教科得点率70％以上、かつ中学3年の遅刻・欠席合計3日以内が基準。入学金・施設費免除、授業料は1年間免除。推薦合格後に特待チャレンジを希望する場合の手続きも公式ページに記載。"],
 ["募集要項の注意","学校公式ページの募集人数は普通科110・家庭科50。普通科の特進・大学進学クラス、家庭科の募集内訳は公式募集要項PDFで確認する。内申基準を公開情報なしに推定しない。"]
],[["大西学園・2027年度高校入試情報","https://www.ohnishigakuen.ac.jp/admission/seniorexam/"],["普通科・進学コース","https://www.ohnishigakuen.ac.jp/senioreducation/futuka/"],["家庭科・生活総合コース","https://www.ohnishigakuen.ac.jp/senioreducation/kateika/"],["学校公式・クラブ活動","https://www.ohnishigakuen.ac.jp/schoollife/club/"]],"募集人員・試験日・特待条件は2027年度学校公式入試情報（2026/11/28確認）。");
upsertSchoolResearch("大森学園",[
 ["2027年度募集要項の確認","学校公式は令和9年度募集要項を公開。推薦・専願優遇・併願優遇・特待制度の詳細基準は募集要項PDFに記載。内申は中学3年1学期または2学期の5段階評定（2期制は前期または中間期に学校が証明する評定）。"],
 ["2027年度優遇制度の適用範囲","専願優遇・併願優遇は第1回・第2回入試に適用。第3回入試には適用しない。中学校との事前相談等の条件を含め、学校の最新要項で確認。"],
 ["普通科コース","特選・選抜・総進・英語のコースを設置。特選は国公立・最難関私大を目標とし、iPadを使う授業と進学支援センターを活用。選抜はGMARCH等の難関私大を目標に文理別の重点科目を設定。"],
 ["工業科","情報技術・機械技術・電気技術の3コースを公式サイトで案内。各コースの実習、資格、卒業後の進路は工業科の最新パンフレットで確認。"],
 ["部活動（公式掲載）","公式クラブ紹介には男子バレーボール、陸上、硬式野球、サッカー、テニス、柔道、男女バスケットボール、バドミントン、卓球、剣道、チアリーディング、女子バレーボール、自動車、パソコン研究、ロボット研究、美術・工芸、ブラスバンド、鉄道研究、囲碁将棋、模型、書道同好会、科学研究、放送・演劇同好会、華道教室、ハンドメイド同好会、ESS同好会を掲載。"]
],[["大森学園・2027年度募集要項","https://www.omori-gakuen.ed.jp/ad-admission"],["大森学園・特選コース","https://www.omori-gakuen.ed.jp/course_general_national"],["大森学園・選抜コース","https://www.omori-gakuen.ed.jp/course_general_selection"],["大森学園・公式クラブ紹介","https://www.omori-gakuen.ed.jp/course_general_national"]],"募集要項は2027年度。クラブは公式サイトの掲載名であり、活動実態・募集状況は各部に要確認。");
upsertSchoolResearch("駒場学園",[
 ["教育方針・スクールミッション","学校公式は『四海に通じる人間形成』を掲げ、探究心・幅広い知識・寛容さ・克己心を備えた若者の育成をスクールミッションとして説明。"],
 ["学習支援の具体","学校公式のKG-Visionは知識・思考・探究・体験の4視点。主要教科の小テスト、長期休業中の進学補習、PBL型授業、週1時間の総合的な探究、学期ごとのHAKUSHIKI全学統一テスト、放課後メンタールーム等を案内。"],
 ["普通科コース","特別進学は国公立・難関私大、国際はネイティブ・バイリンガル教員によるSHR・海外体験旅行・希望者向け3か月ターム留学、進学は有名私大を目標とする。"],
 ["食物調理科","調理師養成施設として認可。学校公式は卒業と同時に調理師免許を取得できると案内（法令上の欠格事由等の例外あり）。ホテル料理長・専門講師による実習を掲載。"],
 ["2027年度説明会","普通科はコース別説明会。事前Web予約が必要で、予約開始は開催日の2週間前。説明会後に個別相談・校舎見学が可能だが、授業見学は不可。食物調理科は体験授業と説明会が別枠。"]
],[["駒場学園・学園概要／教育方針","https://www.komabagakuen.ac.jp/about/history.html"],["駒場学園・自律学習の教育内容","https://komabagakuen.ac.jp/education/"],["駒場学園・2027年度入試イベント","https://www.komabagakuen.ac.jp/exam/information/"],["駒場学園・2027年度入試要項PDF","https://www.komabagakuen.ac.jp/guide/download/2027_examguideline.pdf"]],"コース・教育内容は学校公式。入試日程・基準は2027年度要項を優先し、2026年度資料を混ぜない。");
upsertSchoolResearch("橘学苑",[
 ["学校の教育理念","学校公式は人間教育・教科教育・探究教育・国際理解教育・キャリア教育の5つを教育の柱として、自律的な人間の育成を掲げる。"],
 ["2025年度以降の3コース","特進選抜は高い学力・教養と難関大学進学、文理総合は知識・思考力と四年制大学進学、デザイン美術は作品・プロとの出会いを通じて美術系進学を目指す。"],
 ["2027年度入試・確認資料","学校公式の受験生向けページに高校募集要項、インターネット出願、学校説明会、進学実績、教育課程を掲載。コース・試験方式ごとの最新条件は募集要項PDFを参照。"],
 ["ICT・学費の確認","端末がiPadか、購入か貸与か、端末代・保険・通信費を含む初年度総額は、今回確認した公開ページだけでは確定できない。2027年度の学校案内・学納金資料で確認が必要。"]
],[["橘学苑・高校入試情報","https://www.tachibana.ac.jp/exam/"],["橘学苑・受験生応援サイト","https://www.tachibana.ac.jp/support/"],["橘学苑・学校公式","https://www.tachibana.ac.jp/"]],"川崎市立橘高校とは別の学校。所在地は横浜市鶴見区。");
upsertSchoolResearch("自由ヶ丘学園",[
 ["2027年度募集人員","学校公式の2027年入試要項では推薦入試135名（推薦1・2計）、一般入試135名。プログレス30、アドバンス45、アカデミック60のコース別内訳を掲載。"],
 ["推薦1の条件","第一志望で中学校との事前相談が必要。中学校長推薦と9教科に評定『1』がないこと等が条件。2027年1月22日試験、1月23日発表、受験料23,000円。"],
 ["推薦2の条件","アカデミックコース（文理共創）第一志望向け。5教科16以上または9教科28以上、欠席は3年間60日または3年次20日以内等を要項に記載。適性検査（英語・国語・数学）と個人面接。"],
 ["一般入試の区分","一般専願（特待・上位コースチャレンジ）、併願優遇、一般入試1・2を設定。併願優遇は中学校との事前相談が必要で、9教科に『1』がないこと等の条件あり。専攻別基準は公式要項の表を必ず確認。"],
 ["費用・減免","2027年度要項に受験料23,000円、入学金250,000円、親族減免（条件を満たす二親等内親族等に入学金一部返金）、特待制度、学納金・諸費用（要項20〜21ページ）を掲載。"]
],[["自由ヶ丘学園・2027年度入試要項","https://www.jiyugaoka.ed.jp/exam/examination/"],["自由ヶ丘学園・コース詳細","https://www.jiyugaoka.ed.jp/exam/course/"],["自由ヶ丘学園・教育の特色","https://www.jiyugaoka.ed.jp/"]],"推薦2の基準と推薦1・併願優遇のコース別基準を混同しない。欠席条件・事前相談を含め中学校と確認。");
upsertSchoolResearch("川崎特区明蓬館",[
 ["川崎市内の学校かどうか","『川崎特区』という名称だが、学校の設置位置・本校所在地は福岡県田川郡川崎町。川崎市内に所在する高校として数えない。学校コード・所在地も福岡県として管理する。"],
 ["課程・学科・コース","学校公式の2025年度情報は広域通信制課程・単位制・普通科。スクール、ネット、セルフ、SNECスクール、SNECネット等のコースを案内。"],
 ["学習・卒業要件の確認","通信制のレポート、スクーリング、単位認定試験等の仕組みや、学習センターの所在地・通学頻度はコースにより異なる。川崎市内の通学先と誤認しないよう、実際の学習センターを別途確認。"]
],[["明蓬館高校・学校概要","https://at-mhk.com/about/outline/"],["明蓬館高校・情報公開（2025年度資料）","https://at-mhk.com/about/information/"],["明蓬館高校・学習センター一覧","https://at-mhk.com/center/"]],"校名に『川崎』を含むが、川崎市ではなく福岡県川崎町に設置された学校。所在地データは福岡県のまま。");
Object.assign(schoolResearchByCode,kawasakiMunicipalProfiles);

/* Kawasaki-area prefectural school profiles — official pages checked 2026-11-28.
   Only published facts are included; unverified admissions/deviation/fees are deliberately omitted. */
Object.assign(schoolResearch,{
 "川崎":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制単位制・定時制単位制の課程を設置。"],
   ["学科","普通科。課程・履修方法の詳細は学校公式の教育課程資料で確認してください。"],
   ["所在地・連絡先","〒210-0845 神奈川県川崎市川崎区渡田山王町22-6／電話 044-344-5821。"],
   ["学校生活・行事","公式サイトで学校見学会・説明会、文化祭等の案内を掲載。開催年度・申込方法は最新のお知らせを確認してください。"],
   ["入試・募集情報","募集人員・選考基準・日程は年度ごとの神奈川県教育委員会の公表資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/kawasaki-h/index.html"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"課程・学科は神奈川県教育委員会の県立高校一覧、住所・電話・学校行事は学校公式サイトで確認。偏差値・内申基準・学費の学校独自数値は未確認のため掲載していません。",
  profile:{postal:"〒210-0845",address:"神奈川県川崎市川崎区渡田山王町22-6",phone:"044-344-5821",kind:"県立・公立／全日制単位制・定時制単位制／普通科",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/kawasaki-h/index.html"}
 },
 "大師":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制単位制。"],
   ["学科","普通科。学びの内容・教育課程の詳細は学校公式資料で確認してください。"],
   ["所在地・連絡先","〒210-0827 神奈川県川崎市川崎区四谷下町25-1／電話 044-276-1201。"],
   ["学校行事・説明会","公式サイトで学校説明会、文化祭「翔心祭」、学校行事・年間予定を案内。"],
   ["入試・募集情報","年度別の募集人員・選考基準・日程は神奈川県教育委員会の最新資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/daishi-ih/"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"課程・学科は県教育委員会、所在地・電話・学校行事は学校公式サイトで確認。学校独自の内申基準・偏差値・学費は未確認です。",
  profile:{postal:"〒210-0827",address:"神奈川県川崎市川崎区四谷下町25-1",phone:"044-276-1201",kind:"県立・公立／全日制単位制・普通科",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/daishi-ih/"}
 },
 "川崎工科":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制課程。"],
   ["学科・専門分野","総合技術科。工業分野を中心とする専門学科として県の学校一覧に掲載。コース・系列・実習内容は公式の学科案内を確認してください。"],
   ["所在地・連絡先","〒211-0013 神奈川県川崎市中原区上平間1700-7／電話 044-511-0114。"],
   ["学校説明会","公式サイトで2026年度の学校説明会等広報行事、第3回・第4回説明会の案内を掲載。日程・申込状況は公式ページで確認してください。"],
   ["専門学習・資格","工業系の学習内容・取得可能資格・実習設備は、学校公式の学科紹介・進路資料で個別確認が必要です。"],
   ["入試・募集情報","募集人員・選考基準・日程は神奈川県教育委員会の年度別資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/kawasakikoka-th/"],["学校説明会等広報行事","https://www.pen-kanagawa.ed.jp/kawasakikoka-th/nyugaku/index.html"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"学科・課程は県教育委員会の一覧、所在地・電話・説明会案内は学校公式サイトで確認。資格・進路実績の数値は未照合のため記載していません。",
  profile:{postal:"〒211-0013",address:"神奈川県川崎市中原区上平間1700-7",phone:"044-511-0114",kind:"県立・公立／全日制・総合技術科",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/kawasakikoka-th/"}
 },
 "新城":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制課程。"],
   ["学科","普通科。"],
   ["所在地・連絡先","〒211-0042 神奈川県川崎市中原区下新城1-14-1／電話 044-766-7457。"],
   ["学校生活・部活動","公式サイトに部活動紹介、学校行事、進路状況への案内を掲載。2026年11月には部活動体験・見学会の案内を更新。"],
   ["学校説明会","2026年度の秋の学校説明会・動画説明・部活動体験見学会について公式案内あり。募集状況・予約可否は公式ページで確認してください。"],
   ["進路情報","進路状況を学校公式サイトで公開。年度別の進学・就職実績は掲載年度を確認して参照してください。"],
   ["入試・募集情報","年度別の募集人員・選考基準・日程は神奈川県教育委員会の最新資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/shinjo-h/"],["部活動紹介","https://www.pen-kanagawa.ed.jp/shinjo-h/seikatsu/bukatsu.html"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"課程・学科は県教育委員会、住所・電話・行事・部活動への案内は学校公式サイトで確認。部活動の全団体・活動日・実績の網羅は今後の個別確認対象です。",
  profile:{postal:"〒211-0042",address:"神奈川県川崎市中原区下新城1-14-1",phone:"044-766-7457",kind:"県立・公立／全日制・普通科",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/shinjo-h/"}
 },
 "住吉":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制課程。"],
   ["学科","普通科。"],
   ["所在地・連絡先","〒211-0021 神奈川県川崎市中原区木月住吉町34-1／電話 044-433-8555。"],
   ["学校生活・行事","公式サイトで学校説明会、学校行事、文化祭「羽月祭」等の案内を掲載。"],
   ["部活動・活動実績","公式サイトで部活動の実績について2026年11月に更新。部ごとの活動日・部員数・費用は各部の最新情報で確認してください。"],
   ["入試・募集情報","年度別の募集人員・選考基準・日程は神奈川県教育委員会の最新資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/sumiyoshi-h/"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"課程・学科は県教育委員会、住所・電話・行事・部活動情報への案内は学校公式サイトで確認。偏差値・内申基準・部活動の詳細数値は未確認です。",
  profile:{postal:"〒211-0021",address:"神奈川県川崎市中原区木月住吉町34-1",phone:"044-433-8555",kind:"県立・公立／全日制・普通科",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/sumiyoshi-h/"}
 },
 "多摩":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制課程。"],
   ["学科","普通科。"],
   ["所在地・連絡先","〒214-0021 神奈川県川崎市多摩区宿河原5-14-1／電話 044-911-7107。"],
   ["探究・理数教育","学校公式サイトでスーパーサイエンスハイスクール（SSH）の取組を案内。具体的な研究テーマ・実施内容は公式資料で確認してください。"],
   ["学校生活・部活動","公式サイトで部活動紹介を更新。2026年10月には「かながわ部活ドリーム大賞グランプリ」受賞を掲載。"],
   ["学校説明会","2026年度第3回学校説明会の案内を2026年11月に掲載。日程・申込方法は公式ページで確認してください。"],
   ["入試・募集情報","年度別の募集人員・選考基準・日程は神奈川県教育委員会の最新資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/tama-h/"],["SSHの取組","https://www.pen-kanagawa.ed.jp/tama-h/"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"課程・学科は県教育委員会、住所・電話・SSH・部活動・説明会情報は学校公式サイトで確認。SSHの指定期間・研究実績の詳細は公式資料の年度表記を確認してください。",
  profile:{postal:"〒214-0021",address:"神奈川県川崎市多摩区宿河原5-14-1",phone:"044-911-7107",kind:"県立・公立／全日制・普通科",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/tama-h/"}
 },
 "向の岡工業":{
  checkedAt:"2026/11/28",
  items:[
   ["学校種別・課程","神奈川県立の公立高校。全日制課程と定時制課程を設置。"],
   ["学科・専門分野","全日制は機械・電気・建設の専門学科、定時制は総合学科として県の学校一覧に掲載。"],
   ["所在地・連絡先","〒214-0022 神奈川県川崎市多摩区堰1-28-1／電話 044-833-5221。"],
   ["課程別案内","学校公式サイトから全日制課程・定時制課程それぞれの案内へ進めます。課程によって授業時間・募集・教育内容が異なるため、分けて確認してください。"],
   ["募集状況の注意","定時制課程は2025年度入学者選抜から募集停止。全日制課程と混同しないでください。"],
   ["入試・募集情報","全日制の年度別募集人員・選考基準・日程は神奈川県教育委員会の最新資料を確認してください。"]
  ],
  links:[["学校公式サイト","https://www.pen-kanagawa.ed.jp/mukainooka-th/"],["全日制課程","https://www.pen-kanagawa.ed.jp/mukainooka-th/zen/"],["定時制課程","https://www.pen-kanagawa.ed.jp/mukainooka-th/teiji/"],["神奈川県立高校一覧","https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html"]],
  note:"課程・学科は県教育委員会、所在地・電話・課程別ページは学校公式サイトで確認。定時制の募集停止は課程限定の情報で、全日制の募集停止を意味しません。",
  profile:{postal:"〒214-0022",address:"神奈川県川崎市多摩区堰1-28-1",phone:"044-833-5221",kind:"県立・公立／全日制（機械・電気・建設）・定時制（総合）",gender:"未確認",official:"https://www.pen-kanagawa.ed.jp/mukainooka-th/"}
 }
});

/* 2027年度偏差値の参考値：コース別の値がある学校は幅または学科別で表示。 */
const deviationUpdates={
 "川崎":["47","47（2027年度・4サイト比較の参考値）","ハマジュク編集部集計（みんなの高校情報・じゅけラボ・市進・高校受験ナビ、2027年春入試用）","https://hamajyuku.com/column/kanagawa-koukou-hensachi/"],
 "大師":["40","40（2027年度・4サイト比較の参考値）","ハマジュク編集部集計（みんなの高校情報・じゅけラボ・市進・高校受験ナビ、2027年春入試用）","https://hamajyuku.com/column/kanagawa-koukou-hensachi/"],
 "川崎工科":["39","39（2027年度・総合技術科の参考値）","ハマジュク編集部集計（みんなの高校情報・じゅけラボ・市進、2027年春入試用）","https://hamajyuku.com/column/kanagawa-koukou-hensachi/"],
 "新城":["61","61（2027年度・4サイト比較の参考値）","ハマジュク編集部集計（みんなの高校情報・じゅけラボ・市進・高校受験ナビ、2027年春入試用）","https://hamajyuku.com/column/kanagawa-koukou-hensachi/"],
 "住吉":["54","54（2027年度・4サイト比較の参考値）","ハマジュク編集部集計（みんなの高校情報・じゅけラボ・市進・高校受験ナビ、2027年春入試用）","https://hamajyuku.com/column/kanagawa-koukou-hensachi/"],
 "多摩":["68","68（2027年度・4サイト比較の参考値）","ハマジュク編集部集計（みんなの高校情報・じゅけラボ・市進・高校受験ナビ、2027年春入試用）","https://hamajyuku.com/column/kanagawa-koukou-hensachi/"],
 "向の岡工業":["37-38","37〜38（2027年度・学科別：機械37／電気37／建設38）","みんなの高校情報・2027年度版（学科別）","https://www.minkou.jp/hischool/exam/kanagawa/deviation/"]
};
Object.entries(deviationUpdates).forEach(([name,x])=>{
 const profile=schoolResearch[name]?.profile;
 if(profile) Object.assign(profile,{deviation:x[0],deviationLabel:x[1],deviationSource:x[2],deviationUrl:x[3]});
});
 
/* Hokkaido private high school profiles: official Hokkaido roster (2026-06-01), school websites, and prefectural enrollment data (2026-05-01). */
const hokkaidoPrivateProfileRows=[["旭川志峯高等学校","079-8505","北海道旭川市永山7条16丁目3-16","0166-48-1221","共学","全日制・普通科","https://shiho.ed.jp/"],["旭川実業高等学校","071-8138","北海道旭川市末広8条1丁目","0166-51-1246","共学","全日制・普通科／商業科／工業科（自動車・機械システム）","https://www.asahikawa-jitsugyo.ed.jp/"],["旭川藤星高等学校","070-0901","北海道旭川市花咲町6丁目","0166-51-8125","共学","全日制・普通科","https://asahikawa-tosei.jp/"],["旭川明成高等学校","070-0823","北海道旭川市緑町14丁目","0166-51-3220","共学","全日制・総合学科","https://www.takarada.ed.jp/meisei/"],["旭川龍谷高等学校","078-8340","北海道旭川市東旭川町共栄15-2","0166-39-2700","共学","全日制・普通科","https://ryukoku.info/"],["遺愛女子高等学校","040-8543","北海道函館市杉並町23番11号","0138-51-0418","女子校","全日制・普通科／外国語科（英語）","https://www.iaijoshi-h.ed.jp/"],["海星学院高等学校","050-0072","北海道室蘭市高砂町3丁目7番7号","0143-46-8888","共学","全日制・普通科","https://kaisei-gakuin.ed.jp/"],["駒澤大学附属苫小牧高等学校","053-8541","北海道苫小牧市美園町1丁目9番3号","0144-32-6291","共学","全日制・普通科","https://www.komazawa-uth.ed.jp/"],["札幌光星高等学校","065-0013","北海道札幌市東区北13条東9丁目1-1","011-711-7161","共学","全日制・普通科","https://www.sapporokosei.ac.jp/"],["札幌山の手高等学校","063-0002","北海道札幌市西区山の手2条8丁目5-12","011-611-7301","共学","全日制・普通科／定時制・普通科","https://www.yamanote.ed.jp/"],["札幌新陽高等学校","005-0005","北海道札幌市南区澄川5条7丁目1番1号","011-821-6161","共学","全日制・普通科","https://sapporoshinyo-h.ed.jp/"],["札幌静修高等学校","064-0916","北海道札幌市中央区南16条西6丁目2番1号","011-521-0234","共学","全日制（普通科・ユニバーサル科）／広域通信制・普通科","https://www.sapporoseishu.ed.jp/"],["札幌創成高等学校","001-8501","北海道札幌市北区北29条西2丁目1番1号","011-726-1578","共学","全日制・普通科","https://www.sosei.jp/"],["札幌大谷高等学校","065-0016","北海道札幌市東区北16条東9丁目1-1","011-731-2451","共学","全日制・普通科／音楽科／美術科","https://www.s-ohtani.ed.jp/"],["札幌第一高等学校","062-0021","北海道札幌市豊平区月寒西1条9丁目10-15","011-851-9361","共学","全日制・普通科","https://www.kibou.ac.jp/daiichi/"],["札幌日本大学高等学校","061-1103","北海道北広島市虹ヶ丘5丁目7番地1","011-375-2614","共学","全日制・普通科／国際バカロレア（IB）コース","https://www.sapporonichidai.ed.jp/high/"],["札幌北斗高等学校","065-0015","北海道札幌市東区北15条東2丁目1-10","011-711-6121","共学","全日制・普通科","https://www.sapporohokuto-h.ed.jp/"],["札幌龍谷学園高等学校","060-0004","北海道札幌市中央区北4条西19丁目1-2","011-631-4386","共学","全日制・普通科","https://sapporo-ryukoku.ac.jp/"],["小樽双葉高等学校","047-0014","北海道小樽市住ノ江1丁目3番17号","0134-32-1828","共学","全日制・普通科／狭域通信制・普通科","https://www.r-futaba.ed.jp/"],["小樽明峰高等学校","047-8586","北海道小樽市最上1丁目14番17号","0134-22-7755","共学","全日制・普通科","https://www.meihou.ed.jp/"],["星槎国際高等学校","004-0014","北海道札幌市厚別区もみじ台北5丁目12-1","011-899-3830","共学","広域通信制・普通科等（札幌本部校）","https://seisa.ed.jp/sapporo/"],["清尚学院高等学校","041-0813","北海道函館市亀田本町5番17号","0138-41-6584","共学","全日制・家庭科（調理・製菓衛生師）","https://www.seisho-h.ed.jp/"],["帯広大谷高等学校","080-2469","北海道帯広市西19条南4丁目35番1号","0155-33-5813","共学","全日制・普通科","https://www.obihiro-ohtani.ed.jp/"],["帯広北高等学校","080-0833","北海道帯広市稲田町基線8番地2","0155-47-0121","共学","全日制・普通科","https://www.obihirokita.ac.jp/"],["池上学院高等学校","062-0903","北海道札幌市豊平区豊平3条5丁目1-38","011-811-5297","共学","狭域通信制・普通科等","https://www.ikegamigakuin.ed.jp/"],["稚内大谷高等学校","097-0012","北海道稚内市富岡1丁目1番1号","0162-32-2660","共学","全日制・普通科","https://wakkanaiotani-h.jp/"],["東海大学付属札幌高等学校","005-8602","北海道札幌市南区南沢5条1丁目1番1号","011-571-5175","共学","全日制・普通科","https://www.sapporo.tokai.ed.jp/"],["北星学園女子高等学校","064-8523","北海道札幌市中央区南4条西17丁目2-2","011-561-7153","女子校","全日制・普通科等","https://www.hokusei-ghs-jh.ed.jp/"],["藤女子高等学校","001-0016","北海道札幌市北区北16条西2丁目1-2","011-707-5001","女子校","全日制・普通科","https://www.fuji-gjshs.jp/"],["北海高等学校","062-8601","北海道札幌市豊平区旭町4丁目1-41","011-841-1161","共学","全日制・普通科","https://www.hokkai.ed.jp/"],["北海学園札幌高等学校","062-8603","北海道札幌市豊平区旭町4丁目1-42","011-841-1161","共学","全日制・普通科","https://www.hgs.ed.jp/"],["北海道科学大学高等学校","006-0817","北海道札幌市手稲区前田7条15丁目4番2号","011-821-0173","共学","全日制・普通科","https://hs.hus.ac.jp/"],["北海道文教大学附属高等学校","061-1449","北海道恵庭市黄金中央5丁目207番11","0123-25-5570","共学","全日制・普通科／家庭科（食物）","https://www.bunkyo.ed.jp/"],["北星学園大学附属高等学校","004-0007","北海道札幌市厚別区厚別町下野幌38番地","011-897-2881","共学","全日制・普通科","https://www.hokusei-s-h.ed.jp/"],["函館大学付属有斗高等学校","042-8588","北海道函館市湯川町2丁目43番1号","0138-57-1381","男子校","全日制・普通科","https://www.yuto.ed.jp/"],["函館大学付属柏稜高等学校","042-0942","北海道函館市柏木町1番34号","0138-51-1481","共学","全日制・普通科／商業科","https://www.kandai-hakuryo.ed.jp/"],["函館白百合学園高等学校","041-8560","北海道函館市山の手2丁目6番3号","0138-55-6682","女子校","全日制・普通科","https://www.hakodate-shirayuri.ed.jp/"],["函館大谷高等学校","041-0852","北海道函館市鍛治1丁目2番3号","0138-52-1834","共学","全日制・普通科","https://www.hakodate-otani-h.ed.jp/"],["函館大妻高等学校","040-0002","北海道函館市柳町14番23号","0138-52-1890","女子校","全日制・普通科／家政科／食物健康科／福祉科","https://www.hakodate-otsuma.ed.jp/"],["函館ラ・サール高等学校","041-0842","北海道函館市日吉町1丁目12番1号","0138-52-0365","男子校","全日制・普通科","https://www.h-lasalle.ed.jp/"],["北照高等学校","047-8558","北海道小樽市最上2丁目5番1号","0134-32-0331","共学","全日制・普通科","https://www.hokusho.ed.jp/"],["北海道大谷室蘭高等学校","050-0061","北海道室蘭市八丁平3丁目1番1号","0143-44-5641","共学","全日制・普通科／狭域通信制・普通科","https://hokkaido-otani.ed.jp/"],["武修館高等学校","085-0806","北海道釧路市武佐5丁目9番1号","0154-47-3211","共学","全日制・普通科","https://www.bushukan.jp/"],["北見藤高等学校","090-8642","北海道北見市三楽町213番地","0157-23-3212","共学","全日制・普通科","https://kitafuji.h-catholic.ed.jp/"],["苫小牧中央高等学校","053-0811","北海道苫小牧市光洋町3丁目13番2号","0144-74-4200","共学","全日制・普通科","https://www.haragakuen.ac.jp/"],["立命館慶祥高等学校","069-0832","北海道江別市西野幌640番地1","011-381-8888","共学","全日制・普通科","https://www2.spc.ritsumei.ac.jp/"],["酪農学園大学附属とわの森三愛高等学校","069-8533","北海道江別市文京台緑町569番地","011-386-3111","共学","全日制（普通科・農業科）／広域通信制・普通科等","https://www.san-ai.ed.jp/"],["日本航空高等学校北海道","066-8622","北海道千歳市泉沢1007番地95","0123-28-1155","共学","全日制・航空科","https://www.jaaw-hs.net/hokkaido/"],["北海道芸術高等学校","048-2411","北海道余市郡仁木町東町5丁目4番地1","0135-48-5131","共学","広域通信制・普通科","https://www.kyokei.ac.jp/"],["北星学園余市高等学校","046-0003","北海道余市郡余市町黒川町19丁目2番地1","0135-22-6211","共学","全日制・普通科","https://www.hokusei-y-h.ed.jp/"],["北海道教育学園三和高等学校","098-0112","北海道上川郡和寒町字三和412番地","","共学","広域通信制・普通科",""],["北海道栄高等学校","059-1266","北海道苫小牧市錦西町3丁目2番1号","0144-84-5300","共学","全日制・普通科","https://www.hokkaidosakae.ed.jp/"],["白樺学園高等学校","082-0082","北海道河西郡芽室町北伏古東7線10番1","0155-62-7411","共学","全日制・普通科","https://www.shirakaba.ac.jp/"],["クラーク記念国際高等学校","078-0151","北海道深川市納内町3丁目2番40号","0164-24-2001","共学","広域通信制・普通科／国際・情報科学系","https://www.clark.ed.jp/"]];
hokkaidoPrivateProfileRows.push(["北嶺高等学校","004-0839","北海道札幌市清田区真栄448-1","011-883-4651","男子校","全日制・普通科","https://www.hokurei.ed.jp/"]);
const hokkaidoPrivateEnrollment={"北海高等学校":[385,369,1117],"北海学園札幌高等学校":[400,561,1364],"藤女子高等学校":[160,100,298],"北星学園女子高等学校":[250,175,492],"北星学園大学附属高等学校":[255,310,807],"北海道科学大学高等学校":[300,303,906],"札幌大谷高等学校":[320,310,866],"札幌静修高等学校":[280,303,857],"札幌北斗高等学校":[340,354,918],"札幌光星高等学校":[360,420,1132],"札幌山の手高等学校":[290,292,792],"札幌新陽高等学校":[280,243,637],"札幌第一高等学校":[400,535,1168],"北海道文教大学附属高等学校":[160,146,389],"札幌龍谷学園高等学校":[300,302,988],"東海大学付属札幌高等学校":[280,295,891],"札幌創成高等学校":[305,378,1087],"北嶺高等学校":[120,124,353],"立命館慶祥高等学校":[305,361,991],"酪農学園大学附属とわの森三愛高等学校":[300,300,859],"札幌日本大学高等学校":[389,413,1124],"函館大学付属有斗高等学校":[180,115,340],"函館大学付属柏稜高等学校":[180,99,304],"遺愛女子高等学校":[225,165,551],"函館白百合学園高等学校":[140,83,241],"函館大谷高等学校":[130,102,355],"清尚学院高等学校":[103,64,183],"函館大妻高等学校":[170,142,345],"函館ラ・サール高等学校":[120,72,241],"北照高等学校":[120,75,197],"小樽双葉高等学校":[175,86,256],"小樽明峰高等学校":[120,59,186],"北星学園余市高等学校":[140,51,173],"旭川志峯高等学校":[225,166,448],"旭川実業高等学校":[325,326,882],"旭川龍谷高等学校":[240,241,621],"旭川藤星高等学校":[140,139,380],"旭川明成高等学校":[206,204,615],"稚内大谷高等学校":[90,61,159],"北見藤高等学校":[140,192,451],"北海道大谷室蘭高等学校":[185,151,383],"海星学院高等学校":[105,89,201],"苫小牧中央高等学校":[120,50,152],"駒澤大学附属苫小牧高等学校":[280,248,705],"北海道栄高等学校":[140,141,383],"帯広大谷高等学校":[260,286,764],"帯広北高等学校":[230,155,428],"白樺学園高等学校":[188,130,386],"武修館高等学校":[140,52,202],"日本航空高等学校北海道":[80,76,188]};
const hokkaidoPrivateEnriched={"旭川志峯高等学校":[["教育・コース","公式サイトでは特進エリアに選抜コース・グローバルコース、進学探究エリアに進学コース・ライセンスコース・スポーツ系の学びを案内。選抜コースは基礎基本、放課後講習、自主学習と国公立大学進学を重視。グローバルコースは国際交流・探究活動・英語力を掲げる。"],["ICT・学習支援","ICTを活用した授業、自分のペースで進める学習、個別指導・多様な学習プログラムを学校の特徴として紹介。"]],"旭川実業高等学校":[["学科構成","北海道の2026年6月1日現在の私立高校名簿では、普通科・商業科・工業科を設置。工業科は自動車・機械システムの学科定員を掲載。"],["学校生活・進路","学校公式サイトに進学・就職・国際交流、校舎・施設案内、学校評価等の情報を掲載。"]],"函館大谷高等学校":[["コース","公式サイトで普通コース・体育コースを案内。"],["ICT・資格","ICT機器の活用、選択授業・資格取得支援について公式案内を設置。"],["学校生活","年間行事・クラブ活動を公式サイトで紹介。"],["入試・校納金","入試要項と校納金の公式案内を公開。金額は年度別資料を確認。"]],"清尚学院高等学校":[["学科・専門学習","北海道の2026年6月1日現在の私立高校名簿では家庭科系の調理・製菓衛生師課程を掲載。公式サイトでも調理・製菓の実習や生徒作品の販売会を紹介。"]],"函館大妻高等学校":[["学科構成","学校公式サイトでは家政科・福祉科・食物健康科・普通科を案内。"],["学校生活","公式サイトで部活動・学校行事・制服・校内施設を紹介。"]],"北星学園大学附属高等学校":[["コース","公式サイトで特別進学コース・進学コースを案内。"],["特色ある教育","キリスト教教育、グローバル教育、探究活動、北星学園大学との高大連携を掲載。"]],"札幌大谷高等学校":[["学科構成","北海道の2026年6月1日現在の私立高校名簿では普通科・音楽科・美術科を設置。"],["学校生活・活動","公式サイトで音楽科定期演奏会、美術科校外展、弁論部・チアダンス部・吹奏楽部等の活動報告を掲載。"]],"札幌静修高等学校":[["コース・学科","公式サイトで全日制のユニバーサル科、普通科特進、普通科総合を案内。"],["国際交流・部活動","国際交流は全生徒が参加可能と案内。30以上のクラブ・課外活動の場を紹介。"],["通信制課程","別ページで通信制課程を案内。全日制と通信制の課程を区別して確認すること。"]],"札幌日本大学高等学校":[["教育コース","公式サイトでプレミアS、特進、総合進学、国際バカロレア（IB）の4つの高校教育コースを案内。中高一貫コースは別枠として掲載。"]],"酪農学園大学附属とわの森三愛高等学校":[["コース","公式サイトで獣医進学、フードクリエイト、総合教育、トップアスリート健康、機農の5コースを案内。"],["通信制課程","通信制課程は別ページで案内。全日制課程と通信制課程の募集要項・費用を混同しないこと。"]],"日本航空高等学校北海道":[["コース・ステージ","公式サイトで航空工学コース・国際コースを案内し、情報、航空整備士・グランドハンドリング、総合、キャビンアテンダント、アスリート・芸術等のステージを掲載。"],["入試・学校見学","推薦・一般入試のWEB出願とオープンキャンパス日程の案内を掲載。日程・要件は年度別の公式案内を確認。"]],"北星学園余市高等学校":[["学び・支援環境","公式サイトは転入・編入、不登校や学業面で困難を経験した生徒への支援情報を掲載。本人の状況に応じた相談・受入条件は学校に確認。"],["寮・下宿","寮・下宿生活と費用、生活支援に関する案内を公式サイトに掲載。寮・下宿の利用条件と費用は最新資料を確認。"]],"クラーク記念国際高等学校":[["課程・本校","北海道の2026年6月1日現在の私立高校名簿では、深川市の本校を置く広域通信制高校として掲載。"],["キャンパスの扱い","札幌・旭川・函館等の学習拠点は本校とは別の通学拠点として区別し、施設ごとの募集・授業形態を確認。"]],"星槎国際高等学校":[["課程・本部校","北海道の2026年6月1日現在の私立高校名簿では、札幌市厚別区の広域通信制高校として掲載。"],["キャンパス情報","札幌本部校・札幌北・北広島等の学習拠点は、学校本体と施設所在地を分けて確認。"]],"池上学院高等学校":[["課程・本校","北海道の2026年6月1日現在の私立高校名簿では、札幌市豊平区の狭域通信制高校として掲載。"],["学習拠点","公式の学校案内では札幌市内外に複数の学習拠点を案内。各拠点は高校本体の所在地とは別に表示する。"]],"北海道芸術高等学校":[["課程・本校","北海道の2026年6月1日現在の私立高校名簿では、余市郡仁木町を本校とする広域通信制高校として掲載。"],["学校情報の確認","札幌等の学習拠点と本校所在地を区別し、専攻・スクーリング・学費は最新の学校公式資料で確認。"]],"北海道教育学園三和高等学校":[["課程","北海道の2026年6月1日現在の私立高校名簿では、上川郡和寒町に所在する広域通信制・普通科として掲載。"],["公式情報","学校公式ウェブサイトは今回確認できていないため、教育内容・募集要項・費用は未確認。北海道の公的名簿に記載された基本情報のみ掲載。"]]};
const hokkaidoOfficialRosterUrl="https://www.pref.hokkaido.lg.jp/fs/1/3/2/2/4/9/6/5/_/%E7%A7%81%E7%AB%8B%E9%AB%98%E7%AD%89%E5%AD%A6%E6%A0%A1%E5%90%8D%E7%B0%BF(R8.6.1).pdf";
const hokkaidoEnrollmentUrl="https://www.pref.hokkaido.lg.jp/fs/1/3/1/7/7/3/7/9/_/%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6%E7%A7%81%E7%AB%8B%E5%AD%A6%E6%A0%A1%E7%94%9F%E5%BE%92%E6%95%B0%E4%B8%80%E8%A6%A7%28R8.5.1%E7%8F%BE%E5%9C%A8%29.pdf";
hokkaidoPrivateProfileRows.forEach(row=>{
 const existing=schoolResearch[row[0]]||{items:[],links:[],note:""};
 const items=[...(existing.items||[])];
 const put=(label,value)=>{if(!items.some(x=>x[0]===label))items.push([label,value]);};
 put("設置者・課程・学科","私立・"+row[5]+"。課程・学科・男女区分は北海道の令和8年度私立高等学校名簿（2026年6月1日現在）に基づく。");
 put("所在地・連絡先",(row[1]?"〒"+row[1]+" ":"")+row[2]+(row[3]?"／電話 "+row[3]:"／電話番号は名簿上で確認できず")+"。北海道の令和8年度私立高等学校名簿に基づく。");
 const stat=hokkaidoPrivateEnrollment[row[0]];
 if(stat)put("2026年度在籍状況（全日制）","2026年5月1日現在：第1学年学則定員 "+stat[0]+"名／第1学年実員 "+stat[1]+"名／全学年実員 "+stat[2]+"名。北海道公表の令和8年度私立学校生徒数等一覧に基づく。募集人員・合格者数とは異なる。");
 (hokkaidoPrivateEnriched[row[0]]||[]).forEach(x=>put(x[0],x[1]));
 const links=[...(existing.links||[])];
 const add=(label,url)=>{if(url&&!links.some(x=>x[1]===url))links.push([label,url]);};
 add("北海道公式・私立高校名簿（2026年6月1日現在）",hokkaidoOfficialRosterUrl);
 if(stat)add("北海道公式・2026年度生徒数等一覧（2026年5月1日現在）",hokkaidoEnrollmentUrl);
 add("北海道私立学校協会・学校検索","https://www.doshigaku.jp/search/");
 if(row[6])add("学校公式サイト",row[6]);
 if(row[0]==="札幌静修高等学校")add("通信制課程公式サイト","https://tsushin.sapporoseishu.ed.jp/");
 if(row[0]==="酪農学園大学附属とわの森三愛高等学校")add("通信制課程公式サイト","https://t3ih.jp/");
 if(row[0]==="小樽双葉高等学校")add("通信制課程公式サイト","https://www.r-futaba.ed.jp/tsushin/");
 const note="確認日：2026年11月28日。所在地・課程・学科・男女区分・電話番号は北海道の令和8年度私立高等学校名簿を優先。生徒数は2026年5月1日現在の北海道公表値。学校独自の教育課程・募集条件・費用は年度別の学校公式資料で確認し、未確認事項を推測で補っていない。";
 schoolResearch[row[0]]={...existing,checkedAt:"2026/11/28",items,links,note,profile:{...(existing.profile||{}),postal:row[1]?"〒"+row[1]:"",address:row[2],phone:row[3]||"",kind:"私立・"+row[5],gender:row[4],official:row[6]||"",map:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(row[2])}};
});

var admissionResearch={"高津":{"year":"令和9年度","status":"神奈川県公式選考基準","items":[["第1次選考","調査書：学力検査＝5：5。"],["第2次選考","学力検査：主体的に学習に取り組む態度＝6：4。"],["特色検査","令和9年度は特色検査なし。"],["入試方式","神奈川県公立高校の共通選抜。私立型の併願優遇・単願推薦ではない。"]],"sources":[["県公式・選考基準","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html"]]},"自由ヶ丘学園":{"year":"2027年度","status":"学校公式募集要項","items":[["推薦1基準","PGS：9科45または5科25、PGA：42または23、PGT：39または22、PGI：36または20、ILA・STEAM：34または19、HS：32または18。9科に1なし。"],["推薦1の条件","中学校長推薦・事前相談が必要。9科+3または5科+1まで加点。欠席3年間30日以内程度。作文を含む適性検査・個人面接。"],["併願優遇基準","推薦1と同じコース別評定基準。9科に1なし。9科+1まで加点（5科加点不可）。欠席3年間30日以内程度。事前相談が必要。"],["併願優遇の試験","英語・国語・数学と個人面接。A日程2/10またはB日程2/12。"],["推薦2","HS文理共創が第一志望。5科16以上または9科28以上。欠席3年間60日または3年次20日以内。"]],"tables":[{"title":"2027年度 推薦1・併願優遇のコース別内申目安","columns":["コース・専攻","5教科","9教科","評定条件"],"rows":[["PGS","25以上","45以上","9教科に1なし"],["PGA","23以上","42以上","9教科に1なし"],["PGT","22以上","39以上","9教科に1なし"],["PGI","20以上","36以上","9教科に1なし"],["ILA・STEAM","19以上","34以上","9教科に1なし"],["HS","18以上","32以上","9教科に1なし"]]},{"title":"入試方式ごとの主な条件","columns":["方式","内申基準","加点","欠席条件・補足"],"rows":[["推薦1","上記コース別基準","9教科+3 または 5教科+1まで","3年間30日以内程度／中学校長推薦・事前相談"],["併願優遇","上記コース別基準","9教科+1まで（5教科加点不可）","3年間30日以内程度／事前相談"],["推薦2（HS）","5教科16以上 または 9教科28以上","詳細は要項確認","3年間60日または3年次20日以内"]]}],"sources":[["2027年度募集要項","https://www.jiyugaoka.ed.jp/exam/examination/"]]},"大森学園":{"year":"令和9年度","status":"学校公式募集要項PDF","items":[["特選・推薦Ⅰ／専願優遇","3科13以上、または5科21以上、または9科36以上。9科に1・2なし。3年次欠席10日以内、遅刻・早退合計10日以内。"],["特選・推薦Ⅱ／併願優遇","3科14以上、または5科22以上、または9科37以上。9科に1・2なし。3年次欠席10日以内、遅刻・早退合計10日以内。"],["選抜・推薦Ⅰ／専願優遇","3科11以上、または5科18以上、または9科31以上。5科に2なし、9科に1なし。"],["選抜・推薦Ⅱ／併願優遇","3科12以上、または5科19以上、または9科32以上。5科に2なし、9科に1なし。"],["総進・推薦Ⅰ／専願優遇","5科15以上、または9科27以上。9科に1なし。"],["総進・推薦Ⅱ／併願優遇","5科16以上、または9科29以上。9科に1なし。"],["工業・推薦Ⅰ／専願優遇","9科22以上。9科に1なし。"],["工業・推薦Ⅱ／併願優遇","9科24以上。9科に1なし。"],["共通条件・相談","上記の欠席条件は3年次欠席10日以内、遅刻・早退合計10日以内。学校説明会等への参加と中学校教員との入試相談が必要。"],["一般入試","第1・2回は国数英（各100点・50分、マークシート）と面接。英検2級以上は英語100点、準2級は70点換算制度あり。"]],"tables":[{"title":"2027年度 推薦・併願優遇 内申基準","columns":["コース","方式","3教科","5教科","9教科","評定条件"],"rows":[["特選","推薦Ⅰ・専願","13以上","21以上","36以上","9教科に1・2なし"],["特選","推薦Ⅱ・併願","14以上","22以上","37以上","9教科に1・2なし"],["選抜","推薦Ⅰ・専願","11以上","18以上","31以上","5教科に2なし／9教科に1なし"],["選抜","推薦Ⅱ・併願","12以上","19以上","32以上","5教科に2なし／9教科に1なし"],["総進","推薦Ⅰ・専願","—","15以上","27以上","9教科に1なし"],["総進","推薦Ⅱ・併願","—","16以上","29以上","9教科に1なし"],["工業","推薦Ⅰ・専願","—","—","22以上","9教科に1なし"],["工業","推薦Ⅱ・併願","—","—","24以上","9教科に1なし"]]},{"title":"共通条件","columns":["項目","条件"],"rows":[["欠席","中学3年次10日以内"],["遅刻・早退","合計10日以内"],["入試相談","学校説明会等への参加と中学校教員との入試相談が必要"]]}],"sources":[["令和9年度募集要項PDF","https://www.omori-gakuen.ed.jp/images/pdf/oomori2027_bosyuyoko.pdf?20260617="]]},"橘学苑":{"year":"令和9年度","status":"公式募集要項ページ確認・数値照合中","items":[["コース","特進選抜・文理総合・デザイン美術の3コース。"],["入試情報","公式ページで募集要項・書類選考エントリーシート・Web出願案内を公開。"],["内申・併願基準","2027年度の数値基準は募集要項PDFの該当表を照合してから掲載。過年度数値は転用しない。"]],"sources":[["学校公式・入試情報","https://www.tachibana.ac.jp/exam/"]]}};
/* JIYUGAOKA GAKUEN — supplement verified from the school's 2027 admissions page */
admissionResearch["自由ヶ丘学園"].items.push(
 ["推薦1の試験内容","作文による適性検査と個人面接。推薦1は第一志望・中学校長推薦・中学校との事前相談が必要。"],
 ["推薦2（HS文理共創）","推薦1の基準に届かない場合の区分。HS文理共創が第一志望で、5科16以上または9科28以上。欠席は3年間60日または3年次20日以内。総合評価で不合格となる場合がある。"],
 ["一般専願（特待・上位コースチャレンジ）","2027年2月10日試験。国語・数学・英語の学力検査と個人面接。特待・上位コースチャレンジは当日の3科合計点に30点加算。"],
 ["併願優遇の正式条件","9教科に評定1がないこと。3学年評定でコース別基準を満たし、欠席は3年間30日以内程度。9教科合計で1点まで加点可能（5教科への加点不可）。中学校との事前相談が必要。"],
 ["一般入試1・2","出願基準なし。一般1は第一志望で、当日の学力検査合計点に10%加算。一般2は他校との併願。両方式とも英語・国語・数学の学力検査と個人面接。"],
 ["2027年度の主な日程（一般）","一般専願：出願1月25日〜29日、試験2月10日、発表2月11日。併願優遇：出願1月25日〜2月5日、試験は2月10日または12日。一般1・2：試験は2月10日または12日。"]
);
admissionResearch["自由ヶ丘学園"].tables.push({
 title:"2027年度 一般入試の区分別ポイント",
 columns:["入試区分","第一志望条件","試験・加点","入学手続期限"],
 rows:[
  ["一般専願","第一志望","国数英＋個人面接／特待・上位コースチャレンジは合計点+30点","2月12日"],
  ["併願優遇","他校との併願可・事前相談必須","国数英＋個人面接／上位コースへのスライド合格あり","3月3日"],
  ["一般1","第一志望","国数英＋個人面接／当日合計点+10%","A日程2月12日・B日程2月14日"],
  ["一般2","他校との併願可","国数英＋個人面接","3月3日"]
 ]
});
admissionResearch["自由ヶ丘学園"].sources.push(["自由ヶ丘学園・2027年入試募集要項（公式）","https://www.jiyugaoka.ed.jp/exam/examination/"]);

/* Official 2027 admissions details cross-checked against school-published pages/guides on 2026-11-28. */
schoolResearch["大西学園"].checkedAt="2026/11/28";
schoolResearch["橘学苑"].checkedAt="2026/11/28";
schoolResearch["橘学苑"].items.push(
 ["2027年度推薦入試の詳細","普通科男女110名（特進選抜15名・文理総合80名・デザイン美術15名）。推薦は2027年1月22日。出願は1月14日〜15日。特進選抜・文理総合は調査書と面接、デザイン美術は提出課題も選考対象。"],
 ["2027年度一般入試の区分","一般（専願・併願・オープン）を設定。選考日は2月10日・12日。筆記試験または書類選考があり、区分・コースにより来校の要否や面接の有無が異なる。"],
 ["筆記試験の科目・判定","特進選抜は国語・数学・英語の3科目すべてを判定。文理総合・デザイン美術は3科目を受験し、上位2科目を判定対象。デザイン美術はデッサンも実施。"],
 ["学校公表の合格のめやす","一般筆記の目安は特進選抜：国数英各65点、文理総合：各50点、デザイン美術：国数英各60点・デッサン55点。学校公表の目安であり、合格最低点や合格保証ではない。"],
 ["学費・端末費用の目安","入学手続時納入金361,000円（入学料212,000円・施設設備費149,000円）。入学時購入用品としてiPad等約110,000円を掲載。授業料・維持費・教育充実費・学年費・旅行積立等は別途。"],
 ["内申基準の掲載状況","2027年度募集要項の公開ページでは推薦基準を「成績・出席状況など」と記載しているが、コース別の数値内申基準は確認できない。未確認の数値は掲載せず、学校・中学校の進路担当へ確認する。"]
);
admissionResearch["大西学園"]={
 year:"令和9年度（2027年度）",
 status:"学校公式・高校入試情報（2026/11/28確認）",
 items:[
  ["募集人員","普通科（男女）110名：推薦40名、併願・一般70名。家庭科（女子）50名：推薦20名、併願・一般30名。"],
  ["試験日・集合","推薦入試：2027年1月22日（金）、併願・一般：2月10日（水）。いずれも8:50までに集合。"],
  ["出願期間","推薦：1月14日〜20日（郵送は1月18日必着）。併願・一般：1月25日〜2月6日（郵送は2月5日必着）。"],
  ["試験内容","推薦は学科試験なし・受験生本人の面接。併願・一般は国語・数学・英語と受験生本人の面接。"],
  ["合格発表","推薦：1月25日（月）10:00〜10:30、併願・一般：2月12日（金）10:00〜12:00。いずれも学校での手渡し。"],
  ["特待生基準","入学試験3教科（国語・数学・英語）の得点率70%以上、かつ中学3年の遅刻・欠席合計3日以内。入学金・施設費免除、授業料1年間免除。"],
  ["内申基準","学校公式の2027年度高校入試情報ページに、コース別の数値内申基準は掲載されていない。数値を推測せず、学校・中学校の進路担当へ確認する。"],
  ["募集学科の性別条件","普通科は男女、家庭科は女子募集。"]
 ],
 tables:[
  {title:"2027年度 募集人員・入試方式",columns:["学科","推薦","併願・一般","合計"],rows:[["普通科（男女）","40名","70名","110名"],["家庭科（女子）","20名","30名","50名"]]},
  {title:"2027年度 日程",columns:["項目","推薦","併願・一般"],rows:[["試験日","1月22日（金）","2月10日（水）"],["出願","1月14日〜20日","1月25日〜2月6日"],["郵送必着","1月18日","2月5日"],["合格発表","1月25日 10:00〜10:30","2月12日 10:00〜12:00"]]}
 ],
 sources:[["大西学園・2027年度高校入試情報（公式）","https://www.ohnishigakuen.ac.jp/admission/seniorexam/"],["普通科・進学コース（公式）","https://www.ohnishigakuen.ac.jp/senioreducation/futuka/"],["家庭科・生活総合コース（公式）","https://www.ohnishigakuen.ac.jp/senioreducation/kateika/"]]
};
admissionResearch["橘学苑"]={
 year:"令和9年度（2027年度）",
 status:"学校公式・2027年度募集要項（ebook5公開版、2026/11/28確認）",
 items:[
  ["募集人員","普通科男女110名。特進選抜15名、文理総合80名、デザイン美術15名。"],
  ["推薦入試","2027年1月22日（金）。出願は1月14日〜15日。第一志望で、学校所定の推薦基準（成績・出席状況等）を満たすこと。特進選抜・文理総合は調査書・面接、デザイン美術は提出課題も選考対象。"],
  ["一般入試区分","一般（専願）・一般（併願）・一般（オープン）。筆記試験と書類選考の区分があり、選考日・コース・区分により来校の有無や面接の有無が異なる。"],
  ["一般入試日程","2027年2月10日（水）・2月12日（金）。出願期間は1月24日〜27日。"],
  ["筆記試験","国語・数学・英語。特進選抜は3科目すべてを判定。文理総合・デザイン美術は3科目中の上位2科目を判定。デザイン美術はデッサンを含む。"],
  ["学校公表の合格のめやす","特進選抜：国数英各65点、文理総合：各50点、デザイン美術：国数英各60点・デッサン55点。学校公表の目安であり、合格最低点・合格保証ではない。"],
  ["入学手続時納入金","361,000円（入学料212,000円・施設設備費149,000円）。授業料・施設維持費・教育充実費・学年費・旅行積立等は別途。"],
  ["ICT・端末費用","入学時購入用品の目安としてiPad等約110,000円を掲載。金額は物価等により変更される可能性がある。"],
  ["内申基準の掲載状況","2027年度募集要項の公開版には、推薦基準を成績・出席状況等とする記載はあるが、コース別の数値内申基準は確認できない。未確認の数値は掲載しない。"]
 ],
 tables:[
  {title:"2027年度 コース別募集人員",columns:["コース","募集人員"],rows:[["特進選抜","15名"],["文理総合","80名"],["デザイン美術","15名"],["合計","110名"]]},
  {title:"学校公表・一般筆記の合格のめやす",columns:["コース","国語","数学","英語","デッサン"],rows:[["特進選抜","65点","65点","65点","—"],["文理総合","50点","50点","50点","—"],["デザイン美術","60点","60点","60点","55点"]]},
  {title:"入学時納入金・購入用品の目安",columns:["項目","金額"],rows:[["入学料","212,000円"],["施設設備費","149,000円"],["入学手続時合計","361,000円"],["iPad等購入用品","約110,000円"]]}
 ],
 sources:[["橘学苑・2027年度募集要項（公式公開）","https://my.ebook5.net/tachibana02/sr_requirements/"],["橘学苑・高校入試情報（公式）","https://www.tachibana.ac.jp/exam/"],["受験生応援サイト（公式）","https://www.tachibana.ac.jp/support/"]]
};
var admissionGlossary=[["単願推薦","その高校を第一志望とする推薦方式。"],["併願推薦","別の第一志望校を持ちながら推薦枠で受験する方式。"],["併願優遇","内申・欠席・検定等の基準と中学校との事前相談を条件に、私立一般入試で優遇を受ける制度。合格確約とは限らない。"],["専願優遇","その高校を第一志望とすることを条件に一般入試等で優遇を受ける制度。"],["オープン入試","事前相談基準によらず、当日の学力検査等を中心に選考する方式を指すことが多い。"],["入試相談","中学校の先生と高校が成績・出欠・出願区分等を確認する手続。"],["内申基準","5科・9科・3科の評定条件。対象学期、「または」条件、加点可否まで確認する。"],["加点制度","検定・部活動・皆勤・生徒会等を基準に加算する制度。対象項目と上限を確認。"],["欠席条件","欠席上限と対象期間。遅刻・早退を合算する学校もある。"],["スライド合格","希望コースで基準に届かない場合、別コースで合格判定する仕組み。"],["調査書","中学校が作成する成績・出欠・活動等の書類。"],["特待生","成績・試験結果等により入学金や授業料等が減免される制度。継続条件を確認。"]];
/* 2027 ADMISSION COVERAGE + VERIFIED EVENT NOTES
   未公表・未照合の数値を推測で補完しない。学校公式資料で確認できた内容のみ確定表示。 */
Object.keys(schoolResearch).forEach(key=>{
 if(!admissionResearch[key]){
  const rec=schoolResearch[key]||{};
  const related=(rec.items||[]).filter(x=>/入試|選抜|推薦|一般|併願|内申|募集|試験|出願|合格|日程/.test(String(x[0]||'')+' '+String(x[1]||'')));
  const official=(rec.links||[]).filter(x=>/募集要項|入試|受験生|選考基準|公式/.test(String(x[0]||''))).slice(0,5);
  admissionResearch[key]={year:'2027年度（令和9年度）',status:'学校別の数値基準は公式資料との照合が必要',items:[
   ['確認できる入試情報',related.length?related.map(x=>x[0]+'：'+x[1]).join('\n\n'):'このプロフィール内に入試方式の確認済み記載はありません。'],
   ['推薦・単願の内申基準','公式募集要項でコース別の評定条件・対象学期・欠席条件・加点条件を確認中。未確認の数値は掲載していません。'],
   ['併願優遇・併願推薦の基準','制度の有無、内申（3科・5科・9科）、欠席条件、事前相談の要否を学校別に照合する必要があります。'],
   ['一般入試','試験科目・配点・面接・日程は当該年度の募集要項で確認してください。'],
   ['確認上の注意','過年度の基準や塾資料の目安を2027年度の確定基準として扱いません。中学校を通じた入試相談で最終確認してください。']
  ],sources:official};
 }
});
if(schoolResearch['駒場学園']){
 const k=schoolResearch['駒場学園'];
 if(!k.items.some(x=>String(x[0]).includes('12月5日'))) k.items.push(['2027年度入試・直近の説明会日程','普通科の生徒・保護者対象説明会：2026年12月5日（土）15:00。Web予約制で、申込は開催日の2週間前から。説明会後に個別相談・校舎見学が可能。定員に達すると締切。公式イベント日程で確認。']);
}

/* KOMABA GAKUEN 2027 ADMISSIONS — official 2027 guideline PDF */
admissionResearch["駒場学園"]={
 year:"2027年度（令和9年度）",
 status:"学校公式・2027年度入試要項PDFを確認（2026/11/28）",
 items:[
  ["2027年度のコース改編","普通科に「アカデミックコース」「部活動強化コース」を新設。既存の特別進学・国際・進学コース、食物調理科と合わせた募集構成。"],
  ["普通科・推薦の募集","普通科推薦の募集人員は160名（各コース合計。進学コースの募集にはサッカー部活動推薦を含む）。中学校長推薦が必要で、本校を第一志望とすること。"],
  ["普通科・推薦の内申基準","アカデミック：5科22以上。特別進学：3科12以上または5科19以上。国際：3科11以上または5科18以上（いずれも英語4以上）。進学：3科10以上または5科16以上。"],
  ["推薦の欠席条件・加点","中学3年の欠席6日以内（やむを得ない事情は欠席理由証明書を提出）。英検準2級以上は5科評定+1、アカデミックは英検2級以上で+1。3科基準には加点しない。"],
  ["普通科・併願優遇の内申基準","東京都・神奈川県の公立中学校の場合：アカデミック5科23以上、特別進学3科12以上または5科21以上、国際3科11以上または5科19以上（英語4以上）、進学3科10以上または5科18以上。"],
  ["併願優遇の条件・加点","他校を第一志望とし、中学3年の欠席6日以内が条件。出願前に中学校教員と学校との入試相談が必要。英検準2級以上（アカデミックは2級以上）は5科評定+1。世田谷区立中学校は進学コースの5科に+2、目黒・杉並・渋谷・狛江・調布・三鷹の各市区立中学校は進学コースの5科に+1（特記事項との併用上限+2）。"],
  ["併願優遇の試験","第1回または第2回を選択。国語・数学・英語（各50分、英語はリスニング10分を含む）のマーク式学力試験と質問票記入。"],
  ["一般入試","普通科・食物調理科とも第1回2月10日、第2回2月11日。国語・数学・英語（各50分）のマーク式学力試験と受験生本人の面接。英語にはリスニング10分を含む。英検2級は90点換算、準2級は80点換算（当日得点が高ければ当日得点を採用）。"],
  ["推薦の日程","Web出願：1月15日〜17日。試験：1月22日（金）8:45集合。国語・数学・英語（各30分）と英語リスニング（10分）、面接資料記入、受験生本人の面接。合格発表：1月23日（土）10:00 Web。"],
  ["併願優遇・一般の日程","併願優遇・一般のWeb出願：1月25日〜27日。併願優遇の試験：第1回2月10日、第2回2月11日。合格発表：第1回2月11日、第2回2月12日（Web）。入学手続は併願優遇の場合3月3日まで延納可。"],
  ["食物調理科・推薦","募集20名（男女）。推薦基準は3科9以上または5科15以上。3年間皆勤、体育・文化活動で優秀、または英検・漢検・数検3級以上のいずれかで、入試相談により5科基準に+1（3科基準には適用しない）。"],
  ["検定料・入学金","入学検定料25,000円。入学金はアカデミックコース免除、その他の普通科コース・食物調理科は250,000円。アカデミックコース合格者には入学後、給付型奨学金100,000円を各年支給と要項に記載。"],
  ["重要な確認事項","内申基準は東京都・神奈川県の公立中学校向け。その他の公立中学校・国立・私立中学校は学校入試部への相談が必要。出願前の中学校経由の入試相談を必ず確認。"]
 ],
 tables:[
  {title:"2027年度 普通科・推薦／併願優遇のコース別基準",columns:["コース","推薦基準","併願優遇基準","補足"],rows:[
   ["アカデミック","5科22以上","5科23以上","推薦は英検2級以上で5科+1"],
   ["特別進学","3科12以上 または 5科19以上","3科12以上 または 5科21以上","英検準2級以上で5科+1"],
   ["国際","3科11以上 または 5科18以上","3科11以上 または 5科19以上","いずれも英語4以上／英検準2級以上で5科+1"],
   ["進学","3科10以上 または 5科16以上","3科10以上 または 5科18以上","地区優遇の対象・上限あり"]
  ]},
  {title:"2027年度 主な入試日程",columns:["区分","出願","試験日","合格発表"],rows:[
   ["推薦","1/15〜1/17","1/22","1/23 10:00 Web"],
   ["併願優遇 第1回","1/25〜1/27","2/10","2/11 Web"],
   ["併願優遇 第2回","1/25〜1/27","2/11","2/12 Web"],
   ["一般 第1回","1/25〜1/27","2/10","2/11 Web"],
   ["一般 第2回","1/25〜1/27","2/11","2/12 Web"]
  ]}
 ],
 sources:[
  ["駒場学園・2027年度入試要項（公式PDF）","https://www.komabagakuen.ac.jp/guide/download/2027_examguideline.pdf"],
  ["駒場学園・受験生向け公式サイト","https://www.komabagakuen.ac.jp/exam/"],
  ["駒場学園・2027年度説明会日程","https://www.komabagakuen.ac.jp/exam/information/"]
 ]
};

/* PUBLIC SCHOOL HISTORICAL BENCHMARKS
   2026年度（令和8年度）神奈川全県模試追跡調査に掲載された合格者平均。
   公式の合格最低点・合格保証ラインではない。内申は135点満点、学力検査は原則500点満点。
*/
const publicBenchmarks2026={
"生田":["普通科",108.3,364.8],"多摩":["普通科",124.7,445.3],"新城":["普通科",120.6,411.0],"住吉":["普通科",99.2,328.8],"百合丘":["普通科",86.6,242.4],"生田東":["普通科",78.6,205.9],"菅":["普通科",71.2,175.7],"麻生":["普通科",88.7,262.7],"荏田":["普通科",93.0,295.1],"鶴見":["普通科",102.5,332.4],"鶴見総合":["総合学科",79.5,204.9],"神奈川工業":["工業科（学科別差あり）",83.7,249.6],"横浜翠嵐":["普通科",127.6,470.2],"城郷":["普通科",90.5,278.7],"横浜平沼":["普通科",122.3,411.2],"横浜緑ケ丘":["普通科",127.8,443.6],"横浜立野":["普通科",93.5,286.6],"横浜清陵":["普通科",96.0,301.8],"港北":["普通科",109.3,365.0],"新羽":["普通科",79.5,213.7],"岸根":["普通科",97.8,327.8],
"神奈川総合・個性化":["個性化コース",123.0,434.0],"神奈川総合・国際文化":["国際文化コース",119.7,332.6],"神奈川総合・舞台芸術":["舞台芸術科",110.9,308.6],"横浜国際・本体":["国際科（本体）",114.5,398.3],"横浜国際・IB":["国際科IB",112.0,375.9]
};
Object.entries(publicBenchmarks2026).forEach(([name,row])=>{
 const [course,grade,score]=row;
 const key=schoolKey(name.replace(/・(個性化|国際文化|舞台芸術|本体|IB)$/,''));
 const target=admissionResearch[key]||(admissionResearch[key]={year:'2027年度（令和9年度）／参考実績：2026年度',status:'公立高校・過年度合格者平均を掲載',items:[],sources:[]});
 target.items=target.items||[];
 target.items=target.items.filter(x=>!String(x[0]).includes('2026年度 合格者平均'));
 target.items.push(['2026年度 合格者平均（'+course+'）','内申 '+grade+'／135点満点、学力検査 '+score+'／500点満点。神奈川全県模試の追跡調査をもとにした合格者平均であり、合格最低点・安全圏・2027年度の合格基準ではありません。']);
 target.sources=target.sources||[];
 [['2026年度・学校別合格者平均内申点','https://kanagaku.com/archives/85799'],['2026年度・学校別合格者平均入試得点','https://kanagaku.com/archives/85813'],['神奈川県・令和9年度入学者選抜','https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/kanagawa.html']].forEach(x=>{if(!target.sources.some(y=>y[1]===x[1]))target.sources.push(x)});
 target.year='2027年度（令和9年度）／参考実績：2026年度';
 target.status='公立高校：過年度の合格者平均（参考値）を掲載。公式合格基準ではありません。';
});
/* 2027 admissions: cross-checked against the schools' current official guides on 2026-11-28. */
admissionResearch["駒場学園"]={
 year:"2027年度",
 status:"学校公式・2027年度入試要項PDF（16ページ）",
 items:[
  ["2027年度の新コース","2027年度から普通科にアカデミックコースと部活動強化コースを新設。従来の特別進学・国際・進学コースと食物調理科を含む構成に更新。旧年度のコース一覧を2027年度情報として使わない。"],
  ["普通科・推薦入試の募集","普通科推薦の募集人員は160名。進学コースの募集人員にはサッカー部活動推薦を含む。推薦出願は中学校長推薦・第一志望・中学校との事前相談が必要。"],
  ["普通科・推薦の評定基準","2027年度要項の表：アカデミック＝5教科22以上、特別進学＝3教科12以上または5教科19以上、国際＝3教科11以上または5教科18以上（いずれも英語4以上）、進学＝3教科10以上または5教科16以上。部活動強化コースは対象部の顧問へ事前相談。"],
  ["普通科・推薦の出欠・加点","中学3年の欠席6日以内（超える場合は欠席理由証明書）。英検準2級以上（アカデミックは2級以上）は入試相談により5教科評定+1。世田谷区立中学校在籍者は一部コースを除き5教科評定+1。"],
  ["普通科・推薦の試験","2027年1月22日、集合8:45。マーク式の国語・数学・英語（各30分）と英語リスニング10分、面接資料記入15分、受験生本人の面接。検定料25,000円。"],
  ["普通科・併願優遇の評定基準","東京都・神奈川県の公立中学校在籍者向け：アカデミック＝5教科23以上、特別進学＝3教科12または5教科21、国際＝3教科11または5教科19（英語4以上）、進学＝3教科10または5教科18。欠席6日以内等の条件と中学校との事前相談が必要。"],
  ["普通科・一般／併願優遇の試験","第1回2月10日、第2回2月11日。国語・数学・英語（各50分、英語にリスニング10分を含む）。併願優遇は第1回・第2回のいずれかを選択。高得点者の入学金免除制度あり。"],
  ["食物調理科の募集・基準","推薦20名、一般20名。推薦は3教科9以上または5教科15以上。中学3年欠席6日以内。一般入試は国数英（各50分）と面接。英検2級は英語90点換算、準2級は80点換算（当日得点が高い場合は当日得点）。"],
  ["費用・奨学金","検定料25,000円。入学金は通常250,000円。アカデミックコース合格者は入学金免除に加え、入学後に給付型奨学金100,000円を各年支給と要項に記載。その他の学納金・諸費用は要項で確認。"]
 ],
 tables:[
  {title:"2027年度 普通科・推薦の評定基準",columns:["コース","3教科","5教科","補足"],rows:[
   ["アカデミック","—","22以上","推薦・中学校との事前相談"],
   ["特別進学","12以上","19以上","いずれか"],
   ["国際","11以上","18以上","3・5教科とも英語4以上"],
   ["進学","10以上","16以上","いずれか"],
   ["部活動強化","個別相談","個別相談","対象部顧問へ相談"]
  ]},
  {title:"2027年度 食物調理科・推薦の評定基準",columns:["方式","3教科","5教科","出欠"],rows:[["推薦","9以上","15以上","中学3年欠席6日以内"]]}
 ],
 sources:[["駒場学園・2027年度入試要項PDF","https://www.komabagakuen.ac.jp/guide/download/2027_examguideline.pdf"],["駒場学園・2027年度イベント日程","https://www.komabagakuen.ac.jp/exam/information/"],["駒場学園・教育方針・学園概要","https://www.komabagakuen.ac.jp/about/history.html"]]
};
admissionResearch["大西学園"]={
 year:"令和9年度（2027年度）",
 status:"学校公式・高校入試情報（2026/11/28確認）",
 items:[
  ["募集人員","普通科（男女）110名：推薦40名、併願・一般70名。家庭科（女子）50名：推薦20名、併願・一般30名。"],
  ["試験日・集合","推薦入試：2027年1月22日（金）、併願・一般：2月10日（水）。いずれも8:50までに集合。"],
  ["出願期間","推薦：1月14日〜20日（郵送は1月18日必着）。併願・一般：1月25日〜2月6日（郵送は2月5日必着）。"],
  ["試験内容","推薦は学科試験なし・受験生本人の面接。併願・一般は国語・数学・英語の3教科と受験生本人の面接。"],
  ["合格発表","推薦：1月25日10:00〜10:30に手渡し。併願・一般：2月12日10:00〜12:00に手渡し。"],
  ["特待生制度","3教科（国語・数学・英語）の得点率70％以上、かつ中学3年の遅刻・欠席合計3日以内。入学金・施設費免除、授業料は1年間免除。"],
  ["内申基準の公開状況","学校公式入試ページでは数値の内申基準を確認できない。非公開・未確認として扱い、他校の基準を流用しない。推薦・併願の可否は中学校と学校へ確認。"]
 ],
 tables:[
  {title:"2027年度 募集人数",columns:["学科","推薦","併願・一般","合計"],rows:[["普通科（男女）","40","70","110"],["家庭科（女子）","20","30","50"]]},
  {title:"2027年度 入試日程",columns:["方式","出願期間","試験日","発表"],rows:[["推薦","1/14〜1/20（郵送1/18必着）","1/22","1/25・手渡し"],["併願・一般","1/25〜2/6（郵送2/5必着）","2/10","2/12・手渡し"]]}
 ],
 sources:[["大西学園・2027年度高校入試情報","https://www.ohnishigakuen.ac.jp/admission/seniorexam/"],["大西学園・普通科進学コース","https://www.ohnishigakuen.ac.jp/senioreducation/futuka/"],["大西学園・家庭科生活総合コース","https://www.ohnishigakuen.ac.jp/senioreducation/kateika/"]]
};
/* Keep the current-year course list in the school profile aligned with the 2027 official guide. */
const komabaProfile=schoolResearch["駒場学園"];
if(komabaProfile){
 komabaProfile.items=komabaProfile.items.filter(x=>!["普通科コース","科・コース","2027年度の普通科コース"].includes(x[0]));
 const facts=[
  ["2027年度の普通科コース構成","2027年度からアカデミックコースと部活動強化コースを新設。普通科はアカデミック・部活動強化・特別進学・国際・進学の5コース。別に食物調理科を設置。"],
  ["アカデミックコース（2027新設）","早慶等の難関大学進学を目標に、7時間授業、専属メンターによる放課後学習、専用自習室LABO、給食制度を用意。2年次以降は土曜プログラムで探究・体験・講座を行う。"],
  ["部活動強化コース（2027新設）","全国レベルの舞台を目指し、競技力と人間力を育成。「自分を知る・身体を知る・社会を知る」を柱とした教育プログラム。対象部・入試相談は2027年度募集要項で確認。"]
 ];
 facts.forEach(x=>komabaProfile.items.push(x));
 komabaProfile.checkedAt="2026/11/28";
 komabaProfile.links=komabaProfile.links||[];
 if(!komabaProfile.links.some(x=>x[1]==="https://www.komabagakuen.ac.jp/guide/download/2027_examguideline.pdf"))komabaProfile.links.push(["2027年度入試要項PDF","https://www.komabagakuen.ac.jp/guide/download/2027_examguideline.pdf"]);
}
/* Admission records for municipal Kawasaki schools must be keyed by school code:
   municipal 川崎高校 and prefectural 川崎高校 have the same short name. */
var admissionResearchByCode={
 "D114213020055":admissionResearch["高津"],
 "D114213020046":{year:"令和9年度（2027年度）",status:"川崎市教育委員会・市立高校共通選抜要綱",items:[
  ["選抜制度","川崎市立橘高校は神奈川県公立高校の共通選抜を実施。全日制は募集定員の100％を共通選抜で募集。"],
  ["学科別の確認","全日制は普通科・スポーツ科・国際科。学科別に募集・志願する。募集人数・学校別選考比率・特色検査は令和9年度の正式な学校別資料で確認。"],
  ["定時制","夜間定時制普通科は全日制とは別課程。共通選抜に加えて定通分割選抜の対象。"],
  ["内申・当日点の比率","このデータでは学校別の比率を未確認としている。高津高校の5:5を橘高校に流用しない。"]
 ],sources:[["川崎市・令和9年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"],["神奈川県・令和9年度選考基準","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html"]]},
 "D114213020028":{year:"令和9年度（2027年度）",status:"川崎市教育委員会・市立高校共通選抜要綱",items:[
  ["選抜制度","川崎市立幸高校は神奈川県公立高校の共通選抜を実施。全日制は募集定員の100％を共通選抜で募集。"],
  ["学科別の確認","全日制は普通科・ビジネス教養科。学科別に募集・志願する。学校別の選考比率・特色検査・募集人数は令和9年度の正式な学校別資料で確認。"],
  ["内申・当日点の比率","学校別の比率は未確認。高津高校等の選考比率を転用しない。"]
 ],sources:[["川崎市・令和9年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"],["神奈川県・令和9年度選考基準","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html"]]},
 "D114213020037":{year:"令和9年度（2027年度）",status:"川崎市教育委員会・市立高校共通選抜要綱",items:[
  ["選抜制度","川崎市立川崎総合科学高校は神奈川県公立高校の共通選抜を実施。全日制は募集定員の100％を共通選抜で募集。"],
  ["学科別の確認","全日制の工業系5学科と科学科は学科別に募集・志願する。学科ごとの募集人数・選考比率・特色検査は令和9年度の正式な学校別資料で確認。"],
  ["定時制","定時制は全日制と別課程。共通選抜に加えて定通分割選抜の対象。"],
  ["内申・当日点の比率","学校別の比率は未確認。学科ごとに異なる可能性があるため一律の数値を表示しない。"]
 ],sources:[["川崎市・令和9年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"],["神奈川県・令和9年度選考基準","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html"]]},
 "D114213020019":{year:"令和9年度（2027年度）",status:"川崎市教育委員会・市立高校共通選抜要綱",items:[
  ["高校から受験できる学科","全日制普通科は附属中学校との中高一貫教育の内部進学枠。高校からの外部受験では、生活科学科・福祉科の募集要項を確認する。"],
  ["選抜制度","市立川崎高校の全日制専門学科は神奈川県公立高校の共通選抜。定時制昼間部普通科は募集定員の100％を共通選抜で募集し、在県外国人等特別募集も実施。"],
  ["定時制の注意","市立川崎高校の定時制は、他の市立定時制と異なり定通分割選抜の対象外。川崎市教育委員会の令和9年度案内で確認。"],
  ["学科別の比率・募集数","生活科学科・福祉科・定時制昼間部の学校別募集人数・選考比率は最新の市立募集要綱・県の学校別選考基準で確認。未確認の数値は掲載しない。"]
 ],sources:[["川崎市・令和9年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"],["川崎市・市立高校一覧","https://kawasaki-edu.jp/index.cfm/9,0,62,html"]]}
};
/* 2027 public-school selection ratios: official Kanagawa Prefecture criteria PDF.
   Ratios are listed as first selection (school record : academic test : special test),
   then second selection (academic test : attitude evaluation : special test). */
const public2027Selection={
 "新城":["普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "住吉":["普通科","4:6:0","8:2:0","学力検査5教科。特色検査なし。"],
 "川崎北":["普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "多摩":["普通科","4:6:2","8:2:2","学力検査5教科。特色検査は自己表現。"],
 "生田":["普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "百合丘":["普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "生田東":["普通科","4:6:0","8:2:0","学力検査5教科。特色検査なし。"],
 "菅":["普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "麻生":["普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "川崎":["単位制普通科","5:5:0","8:2:0","学力検査5教科。特色検査なし。"],
 "大師":["単位制普通科","5:5:0","8:2:0","学力検査5教科。第2次選考では調査書の音楽・美術・保健体育・技術家庭から最も高い1教科を2倍に重点化。"],
 "川崎工科":["総合技術科","6:4:0","7:3:0","学力検査5教科。特色検査なし。"],
 "向の岡工業":["機械科・建設科・電気科","4:6:0","8:2:0","各科とも学力検査5教科。特色検査なし。定時制の募集停止とは別に、ここは全日制の選考基準。"]
};
Object.entries(public2027Selection).forEach(([key,v])=>{
 const [course,first,second,note]=v;
 admissionResearch[key]={
  year:"令和9年度（2027年度）",
  status:"神奈川県教育委員会・令和9年度選考基準PDF",
  items:[
   ["課程・学科",course+"。"],
   ["学力検査",note],
   ["第1次選考の比率","調査書（評定）：学力検査：特色検査＝"+first+"。"],
   ["第2次選考の比率","学力検査：主体的に学習に取り組む態度＝"+second+"。"],
   ["基準の読み方","比率は選考資料の重み付けであり、合格最低点・必要内申点を意味しない。学力検査得点や評定の換算方法は県の募集案内2を参照。"],
   ["合格可能性の注意","この比率だけでは合格ラインは算出できない。募集人員、志願者数、得点分布、調査書の換算、重点化の有無を合わせて分析する。"]
  ],
  tables:[{title:"令和9年度 学校別選考比率",columns:["選考","評定","学力検査","特色検査／態度"],rows:[["第1次",first.split(":")[0],first.split(":")[1],first.split(":")[2]],["第2次","—",second.split(":")[0],second.split(":")[1]+"（特色 "+second.split(":")[2]+"）"]]}],
  sources:[["神奈川県・令和9年度選考基準PDF","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_senkokijun.pdf"],["神奈川県・令和9年度募集案内","https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/bosyuannai.html"]]
 };
});
/* Municipal school selection standards, course-specific where the official PDF distinguishes them. */
admissionResearchByCode["D114213020055"]={
 year:"令和9年度（2027年度）",status:"神奈川県教育委員会・令和9年度選考基準PDF",
 items:[
  ["対象課程・学科","川崎市立高津高校・全日制普通科。"],
  ["学力検査","国語・数学・英語・理科・社会の5教科。"],
  ["第1次選考","調査書（評定）：学力検査＝5：5。特色検査なし。"],
  ["第2次選考","学力検査：主体的に学習に取り組む態度＝6：4。"],
  ["比率の意味","選考資料の重み付け。5:5や6:4は必要内申点・合格点を直接表す数値ではない。"]
 ],
 tables:[{title:"令和9年度 高津高校・選考比率",columns:["選考","評定","学力検査","特色検査／態度"],rows:[["第1次","5","5","なし"],["第2次","—","6","態度4"]]}],
 sources:[["神奈川県・令和9年度選考基準PDF","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_senkokijun.pdf"]]
};
admissionResearchByCode["D114213020046"]={
 year:"令和9年度（2027年度）",status:"神奈川県教育委員会・令和9年度選考基準PDF",
 items:[
  ["普通科","学力検査5教科。第1次は評定：学力＝4：6、面接（特色検査）比率2。第2次は学力：態度＝8：2、面接比率3。"],
  ["国際科","学力検査5教科。第1次は評定：学力＝4：6、面接比率2。第2次は学力：態度＝8：2、面接比率3。英語を調査書・学力検査で2倍に重点化。"],
  ["スポーツ科","学力検査5教科と実技検査。第1次は評定：学力＝5：5、実技比率5。第2次は学力：態度＝5：5、実技比率5。"],
  ["注意","3学科で選考比率・特色検査が異なる。普通科の数値を国際科・スポーツ科に流用しない。"]
 ],
 tables:[{title:"令和9年度 橘高校・学科別選考比率",columns:["学科","第1次（評定:学力:特色）","第2次（学力:態度:特色）","重点化"],rows:[["普通科","4:6:面接2","8:2:面接3","なし"],["国際科","4:6:面接2","8:2:面接3","英語×2"],["スポーツ科","5:5:実技5","5:5:実技5","なし"]]}],
 sources:[["神奈川県・令和9年度選考基準PDF","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_senkokijun.pdf"]]
};
admissionResearchByCode["D114213020028"]={
 year:"令和9年度（2027年度）",status:"神奈川県教育委員会・令和9年度選考基準PDF",
 items:[
  ["普通科","学力検査5教科。第1次選考は評定：学力＝5：5。第2次選考は学力：態度＝5：5。特色検査なし。"],
  ["ビジネス教養科","学力検査5教科。第1次選考は評定：学力＝5：5。第2次選考は学力：態度＝5：5。特色検査なし。"],
  ["注意","両学科とも同じ比率だが、募集枠・学科内容・志願者層は別。比率は合格最低点を示すものではない。"]
 ],
 tables:[{title:"令和9年度 幸高校・学科別選考比率",columns:["学科","第1次（評定:学力）","第2次（学力:態度）","特色検査"],rows:[["普通科","5:5","5:5","なし"],["ビジネス教養科","5:5","5:5","なし"]]}],
 sources:[["神奈川県・令和9年度選考基準PDF","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_senkokijun.pdf"]]
};
admissionResearchByCode["D114213020037"]={
 year:"令和9年度（2027年度）",status:"神奈川県教育委員会・令和9年度選考基準PDF",
 items:[
  ["情報工学科","学力検査5教科。第1次5:5、第2次8:2。特色検査なし。"],
  ["総合電気科","学力検査は英語・国語・数学の3教科。自己表現検査あり。第1次5:5:自己表現3、第2次8:2:自己表現5。"],
  ["電子機械科","学力検査5教科。第1次5:5、第2次8:2。特色検査なし。"],
  ["建設工学科","学力検査は英語・国語・数学の3教科。自己表現検査あり。第1次5:5:自己表現3、第2次8:2:自己表現5。"],
  ["デザイン科","学力検査は英語・国語・数学の3教科と実技検査。第1次5:5:実技4、第2次8:2:実技5。調査書の美術を2倍に重点化。"],
  ["科学科","学力検査5教科。第1次4:6、第2次8:2。学力検査の数学・理科を1.5倍に重点化。"],
  ["注意","学科によって検査教科・特色検査・重点化が異なる。総合科学高校を一括した一つの選考比率で表さない。"]
 ],
 tables:[{title:"令和9年度 川崎総合科学・学科別選考基準",columns:["学科","学力検査","第1次比率","第2次比率","特色・重点化"],rows:[
  ["情報工学","5教科","5:5","8:2","なし"],
  ["総合電気","英・国・数","5:5","8:2","自己表現3／5"],
  ["電子機械","5教科","5:5","8:2","なし"],
  ["建設工学","英・国・数","5:5","8:2","自己表現3／5"],
  ["デザイン","英・国・数","5:5","8:2","実技4／5・美術評定×2"],
  ["科学","5教科","4:6","8:2","数学・理科の学力検査×1.5"]
 ]}],
 sources:[["神奈川県・令和9年度選考基準PDF","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_senkokijun.pdf"]]
};
admissionResearchByCode["D114213020019"]={
 year:"令和9年度（2027年度）",status:"神奈川県教育委員会・令和9年度選考基準PDF",
 items:[
  ["高校からの募集","全日制普通科は附属中学校からの内部進学が基本。高校からの外部募集対象は生活科学科・福祉科。"],
  ["生活科学科","学力検査5教科・面接。第1次は評定：学力＝6：4、面接比率5。第2次は学力：態度＝7：3、面接比率5。調査書の国語×1.5・技術家庭×2、学力検査の国語×2。"],
  ["福祉科","学力検査5教科・面接。第1次は評定：学力＝6：4、面接比率5。第2次は学力：態度＝4：6、面接比率5。"],
  ["定時制昼間部普通科","県公式要領では英語・数学・国語の学力検査と面接。学力検査300点＋面接100点、合計400点で選考。川崎市立川崎の定時制は定通分割選抜を実施しない。"],
  ["注意","県立川崎高校とは別校。普通科内部進学、生活科学科・福祉科の外部募集、定時制昼間部を区別して確認する。"]
 ],
 tables:[{title:"令和9年度 市立川崎高校・学科別選考基準",columns:["学科・課程","第1次比率","第2次比率","特色・重点化"],rows:[
  ["生活科学科","6:4:面接5","7:3:面接5","国語・技家・国語学力の重点化"],
  ["福祉科","6:4:面接5","4:6:面接5","なし"],
  ["定時制昼間部普通科","英数国＋面接","G300点＋M100点","合計400点"]
 ]}],
 sources:[["神奈川県・令和9年度選考基準PDF","https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_senkokijun.pdf"],["川崎市・令和9年度市立高校入試","https://www.city.kawasaki.jp/880/page/0000176313.html"]]
};
/* Save the same verified 2027 ratios in each detailed school profile for easy comparison. */
Object.entries(public2027Selection).forEach(([key,v])=>{
 const rec=schoolResearch[key]||(schoolResearch[key]={items:[],links:[],note:""});
 const title="2027年度 公立高校選考基準（公式）";
 const body="第1次選考："+v[1]+"（評定：学力：特色）。第2次選考："+v[2]+"（学力：主体的態度：特色）。"+v[3]+" 比率は選考資料の重みで、合格最低点ではない。";
 const i=rec.items.findIndex(x=>x[0]===title);if(i>=0)rec.items[i]=[title,body];else rec.items.push([title,body]);
 rec.checkedAt="2026/11/28";
});
/* TACHIBANA GAKUEN — 2027 official prospectus and fee schedule verified 2026-11-28 */
const tachibanaProfile=schoolResearch["橘学苑"];
if(tachibanaProfile){
 const facts=[
  ["2027年度募集人員","普通科男女110名。特進選抜15名、文理総合80名、デザイン美術15名。"],
  ["2027年度推薦入試","推薦は第一志望のみ。選考日は2027年1月22日。特進選抜・文理総合は調査書と面接、デザイン美術は調査書・面接・提出課題で選考。提出課題は水彩画（B3画用紙）または平面構成（B3ケント紙）1点。"],
  ["2027年度一般入試","一般は専願・併願・オープン。試験日は2月10日・12日。筆記試験は国語・数学・英語。特進選抜は3科すべて、文理総合は上位2科目、デザイン美術は上位2科目とデッサンを判定。書類選考方式もあり。"],
  ["学校公表の合格のめやす","一般筆記の目安：特進選抜は国数英各65点、文理総合は各50点、デザイン美術は国数英各60点・デッサン55点。学校が公表する目安であり、合格最低点・合格保証ではない。"],
  ["推薦の内申基準","2027年度募集要項は推薦資格を『推薦基準（成績、出席状況など）』と記載するが、コース別の数値内申基準は掲載していない。確認できない数値を他年度・他校から流用しない。"],
  ["2027年度の入学手続時納入金","合計361,000円（入学料212,000円＋施設設備費149,000円）。"],
  ["2027年度の年額学費","授業料480,000円。施設整備維持費は特進選抜・文理総合132,000円、デザイン美術156,000円。教育充実費36,000円。学校案内記載の年額合計は特進選抜648,000円、文理総合648,000円、デザイン美術672,000円。"],
  ["2027年度の入学時購入用品","iPad等 約110,000円。制服約70,000円、体操服・通学用リュック等約42,000円、教科書・副教材はコースにより約30,000〜35,000円。iPad単体価格ではなく『iPad等』の学校案内記載額。"],
  ["その他の費用","学年費は特進選抜126,000円、文理総合102,000円、デザイン美術168,000円。旅行積立金は研修旅行・探究型フィールドワーク等で別途。画材はデザイン美術コース約92,000円。物価変動等で変更の可能性あり。"]
 ];
 facts.forEach(x=>{const i=tachibanaProfile.items.findIndex(y=>y[0]===x[0]);if(i>=0)tachibanaProfile.items[i]=x;else tachibanaProfile.items.push(x)});
 const feeIdx=tachibanaProfile.items.findIndex(x=>x[0]==="ICT・学費の確認");
 if(feeIdx>=0)tachibanaProfile.items.splice(feeIdx,1);
 tachibanaProfile.checkedAt="2026/11/28";
 tachibanaProfile.links=tachibanaProfile.links||[];
 if(!tachibanaProfile.links.some(x=>x[1]==="https://my.ebook5.net/tachibana02/sr_requirements/"))tachibanaProfile.links.push(["2027年度募集要項・学費（公式電子版）","https://my.ebook5.net/tachibana02/sr_requirements/"]);
}
admissionResearch["橘学苑"]={
 year:"令和9年度（2027年度）",
 status:"学校公式・2027年度募集要項／学校案内",
 items:[
  ["募集人員","普通科男女110名：特進選抜15名、文理総合80名、デザイン美術15名。"],
  ["推薦入試","2027年1月22日。第一志望のみ。特進選抜・文理総合は調査書・面接、デザイン美術は調査書・面接・提出課題（水彩画または平面構成）で選考。"],
  ["一般入試の区分・日程","専願・併願・オープンを設定。2027年2月10日・12日。筆記試験・書類選考・面接の組み合わせはコースと入試区分で異なる。"],
  ["筆記試験の科目・判定","特進選抜は国語・数学・英語の3科目すべてを判定。文理総合は3科目中の上位2科目。デザイン美術は上位2科目にデッサンを加えて判定。"],
  ["学校公表の合格のめやす","特進選抜：国数英各65点、文理総合：各50点、デザイン美術：国数英各60点・デッサン55点。学校公表の目安であり合格最低点ではない。"],
  ["推薦の数値内申基準","2027年度募集要項には推薦基準として成績・出席状況等の記載はあるが、コース別の数値基準は掲載されていない。学校・中学校の進路担当へ確認。"],
  ["入学手続時納入金","361,000円（入学料212,000円＋施設設備費149,000円）。"],
  ["年額学費","特進選抜648,000円、文理総合648,000円、デザイン美術672,000円（授業料・施設整備維持費・教育充実費の合計）。"],
  ["iPad等の購入用品","学校案内記載はiPad等約110,000円。iPad単体の価格や機種・保証条件は資料上で特定されていない。"],
  ["追加費用","制服約70,000円、体操服・通学用リュック等約42,000円、教科書・副教材約30,000〜35,000円、学年費・旅行積立金等が別途。デザイン美術は画材約92,000円。"]
 ],
 tables:[
  {title:"2027年度 募集人員",columns:["コース","募集人員"],rows:[["特進選抜","15名"],["文理総合","80名"],["デザイン美術","15名"],["合計","110名"]]},
  {title:"2027年度 学費・主な入学時費用",columns:["項目","特進選抜","文理総合","デザイン美術"],rows:[
   ["入学手続時納入金","361,000円","361,000円","361,000円"],
   ["年額学費（3費目合計）","648,000円","648,000円","672,000円"],
   ["iPad等（入学時）","約110,000円","約110,000円","約110,000円"],
   ["制服","約70,000円","約70,000円","約70,000円"],
   ["体操服・通学用リュック等","約42,000円","約42,000円","約42,000円"]
  ]}
 ],
 sources:[["橘学苑・2027年度募集要項（公式電子版）","https://my.ebook5.net/tachibana02/sr_requirements/"],["橘学苑・2027年度学校案内（公式電子版）","https://my.ebook5.net/tachibana01/pamphlet_senior/"],["橘学苑・高校入試情報","https://www.tachibana.ac.jp/exam/"]]
};
/* 2027 admissions and school-fee schedules: verified against official guides.
   Figures marked 2026 actual are not represented as confirmed 2027 amounts. */
const appendOrReplaceFact=(key,title,body)=>{
 const rec=schoolResearch[key]||(schoolResearch[key]={items:[],links:[],note:""});
 rec.items=rec.items||[];
 const i=rec.items.findIndex(x=>x[0]===title);
 if(i>=0)rec.items[i]=[title,body];else rec.items.push([title,body]);
 rec.checkedAt="2026/11/28";
};
appendOrReplaceFact("駒場学園","2027年度学納金・タブレット費用（要注意）","学校公式2027年度入試要項の学納金表は『掲載額は2026年度実績。2027年度は改定予定で、正式金額は12月にWeb公表』と明記。2026年度実績では普通科の入学金250,000円・初年度施設費70,000円・授業料年額414,000円・維持費年額180,000円・厚生費18,000円、食物調理科は入学金250,000円・初年度施設費80,000円・授業料414,000円・維持費120,000円・実験実習料150,000円・厚生費18,000円。表の合計は普通科969,700円、食物調理科1,069,700円。教材等の預り金・旅行費用等は別。タブレット費用は2026年度実績37,580円（東京都タブレット購入補助金70,000円適用後）と記載。神奈川県在住者に同額が適用されるとは限らないため、補助対象と自己負担額を学校へ確認。");
appendOrReplaceFact("大森学園","2027年度入学時費用・ICT費（2026年度実績を含む）","2027年度募集要項の入学手続時納入金は345,000円（入学金200,000円、施設設備費120,000円、校友会入会金12,500円、誠和会入会金12,500円）。学費・ICT費の詳細表は2026年度実績と明記。普通科の月額合計は51,700円（授業料40,800円、教育充実費3,300円、空調費1,000円、諸会費等を含む）。ICT費はiPad購入費30,000円＋学年iPad運用費7,920円、計37,920円（2026年度実績）。2027年度の正式金額は学校の最新公表を再確認。");
appendOrReplaceFact("自由ヶ丘学園","2027年度学納金・Chromebook費用","学校公式2027年度費用表では入学金250,000円、施設費120,000円。4月以降の年額予定は授業料492,000円、施設維持費156,000円、その他約205,000〜243,000円（模擬試験代・学習支援費・Chromebook代・オリエンテーション代等を含みコースで差）。合計予定約853,000〜891,000円。修学旅行積立は含まない。Chromebookの個別金額は表で分離されていない。教科書・副教材約26,000〜30,000円、制服等は別途。金額は現1年生を参考にした予定額で変更の可能性あり。");
appendOrReplaceFact("大西学園","学費・ICT費の公開状況","2027年度高校入試ページで確認できるのは募集人員・日程・特待条件等。今回確認した学校公式公開ページでは、2027年度の入学時納入金・年間学費・iPad等端末費の内訳は確認できない。数値は未確認として、学校事務室へ最新の学費一覧を問い合わせる。公式ページには神奈川県・東京都の私立高校向け支援制度への案内がある。");
appendOrReplaceFact("橘学苑","2027年度学納金・iPad費用","学校公式2027年度募集要項では入学手続時納入金361,000円（入学料212,000円＋施設設備費149,000円）。年額学費合計は特進選抜648,000円、文理総合648,000円、デザイン美術672,000円。入学時購入用品として『iPad等』約110,000円（iPad単体の価格・機種は別途未特定）。制服約70,000円、体操服・通学用リュック等約42,000円、教科書・副教材約30,000〜35,000円。学年費・旅行積立・デザイン美術の画材費等も別途。金額は物価変動等で変更の可能性あり。");
/* Official 2027 fee data is also displayed in the admissions comparison cards. */
admissionResearch["駒場学園"].items.push(["学納金の更新時期","公式2027年度入試要項の学納金表は2026年度実績。2027年度金額は改定予定で、正式額は2026年12月に学校Webサイトで公表予定。"]);
admissionResearch["大森学園"].items.push(["費用・iPad（2026年度実績）","2027年度募集要項の入学手続時納入金345,000円。ICT費は2026年度実績でiPad購入30,000円＋運用費7,920円。学費表の月額合計51,700円も2026年度実績で、2027年度金額として確定扱いしない。"]);
admissionResearch["自由ヶ丘学園"].items.push(["2027年度学納金・端末","入学金250,000円・施設費120,000円。年額予定は授業料492,000円・施設維持費156,000円・その他205,000〜243,000円、合計約853,000〜891,000円。その他にChromebook代を含むが、端末単独額は非掲載。修学旅行積立は別。"]);
admissionResearch["橘学苑"].items.push(["2027年度iPad・初年度費用","入学手続時納入金361,000円。入学時購入用品としてiPad等約110,000円。制服・体操服・教材・学年費・旅行積立等は別途。"]);

/* Official Kawasaki-area public-school facts: FY2026 recruitment reference.
   Source: Kawasaki City Board of Education report (2026-05-28), pp.54-55.
   These are prior-year recruitment figures, not 2027 confirmed quotas. */
(()=>{
 const officialKawasaki2026={
  "川崎":["全日制・単位制普通科240人、定時制・単位制普通科昼間部70人。フレキシブルスクールとして多様な学び方を提供。在県外国人等13人・中途退学者5人の受入枠を資料に記載。"],
  "大師":["単位制普通科の2026年度募集定員225人。"],
  "川崎工科":["総合技術科の2026年度募集定員238人。2年次に機械・情報・環境・食品系の6コースから選択。"],
  "新城":["普通科の2026年度募集定員278人。海外帰国生徒10人の受入枠を資料に記載。"],
  "住吉":["普通科の2026年度募集定員358人。プログラミング教育研究推進校。"],
  "川崎北":["普通科の2026年度募集定員299人。インクルーシブ教育実践推進校。"],
  "多摩":["普通科の2026年度募集定員279人。学力向上進学重点校。"],
  "向の岡工業":["2026年度募集定員は機械科78人・電気科78人・建設科78人、定時制70人。ものづくり教育を特色とし、資料では卒業後の約7割が就職と紹介。"],
  "生田":["普通科の2026年度募集定員358人。2024年度に文部科学省DXハイスクール採択。"],
  "百合丘":["普通科の2026年度募集定員358人。人権教育・国際教育を特色として紹介。"],
  "生田東":["普通科の2026年度募集定員318人。ICT利活用授業研究推進校、通級指導導入校。"],
  "菅":["普通科の2026年度募集定員299人。インクルーシブ教育実践推進校。"],
  "麻生":["普通科の2026年度募集定員318人。横浜薬科大学との連携を特色として紹介。"]
 };
 const source=["川崎市公式・市立高校改革等に関する検討資料（2026年5月28日、参考資料p.55）","https://www.city.kawasaki.jp/980/cmsfiles/contents/0000186/186120/0805282%283%29.pdf"];
 Object.entries(officialKawasaki2026).forEach(([name,detail])=>{
  const key=schoolKey(name);
  const p=schoolResearch[key]||(schoolResearch[key]={checkedAt:"2026/11/28",items:[],links:[]});
  p.items=p.items||[];
  p.items=p.items.filter(x=>x[0]!=="2026年度募集定員・市公式資料");
  p.items.push(["2026年度募集定員・市公式資料",detail+" ※2026年度入試の参考値。2027年度募集定員とは区別。"]);
  p.links=p.links||[];
  p.links=p.links.filter(x=>x[0]!==source[0]);
  p.links.push(source);
  p.checkedAt="2026/11/28";
 });
})();

/* 2027年度・私立高校の検定加点／併願優遇（募集要項・公式案内を優先）。
   加点対象の入試区分と上限を分け、得点保証・特待制度とは混同しない。 */
Object.assign(schoolResearch,{
"相模女子大学高等部":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","推薦入試および一般入試の書類選考で検定加点を扱う。オープン入試は対象外。"],
  ["英検・漢検・数検の加点","各検定3級は＋1点、準2級（英検準2級プラスを含む）は＋2点、2級以上は＋3点。複数検定の加点を合算できる。"],
  ["加点上限","9教科の評定合計に最大＋3点。5教科の評定合計には加点しない。"],
  ["注意事項","加点を使える入試方式・証明書提出期限・評定の対象学期は、必ず2027年度募集要項で確認。加点後の数値は合格保証ではない。"]
 ],
 links:[["2027年度高等部入試・募集要項","https://www.sagami-wu.ac.jp/chukou/examination/h_exam/"]],
 note:"検定加点の点数は2027年度募集要項をもとに整理。出願前に公式PDFの最新版と中学校の進路担当者に確認。"
},
"聖セシリア女子":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","推薦および一般入試（専願・併願）の優遇措置。オープン入試は対象外。"],
  ["英検・漢検・数検の加点","各検定3級以上で＋1点、準2級以上で＋2点。同一検定は取得級に応じて上位級の点数を適用。"],
  ["加点上限","9教科の評定合計で最大＋3点、5教科の評定合計で最大＋1点。"],
  ["その他の加点項目","欠席日数、部活動・クラブチーム・稽古事の継続、学校説明会参加、親族の在籍・卒業、海外在住経験などの項目を募集要項に掲載。各項目の条件を要確認。"],
  ["特待生","9教科40以上（加点を含まない）で入学金免除の特待生合格基準を掲載。これは内申加点とは別制度。"]
 ],
 links:[["2027年度募集要項・入試情報","https://www.cecilia.ac.jp/exam/summary/"],["学校公式サイト","https://www.cecilia.ac.jp/"]],
 note:"2027年度の優遇措置・上限・特待基準を募集要項から整理。オープン入試に加点を流用しないこと。"
},
"横浜学園":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","推薦（専願）および一般入試（併願）の加点制度。第二次（専願）は加点制度なし。"],
  ["英検・漢検・数検の加点","4級は＋1点、3級以上は＋2点。内申の学力基準に届かない場合、9教科の評定合計に加点できる。"],
  ["加点上限","募集要項に一律の上限点数は明記されていない。複数資格の扱いは個別相談で確認。"],
  ["併願条件","一般入試の併願は公立高校等との併願制度。私立高校同士の併願可否・書類選考条件を募集要項で確認。"]
 ],
 links:[["令和9年度募集要項の案内","https://www.yokogaku.ed.jp/cms/exam/2026/09/5153/"],["募集要項・各種書類","https://www.yokogaku.ed.jp/entry/apply.php"]],
 note:"2027年度募集要項の記載を要約。加点の適用条件や複数検定の扱いは個別相談で確認。"
},
"英理女子学院":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","推薦入試および一般前期の併願入試（書類選考）で加点項目を扱う。前期オープン・後期・帰国生入試は、募集要項に同じ資格加点の記載なし。"],
  ["検定加点","英検・漢検・数検の3級以上は、内申合計に加点する10項目のうち1項目。"],
  ["加点上限","10項目から最大2項目まで。資格1件あたりの点数は募集要項に明記されていないため、勝手に＋1点などと換算しない。"],
  ["特待制度","2027年度はS・A・B・C特待を設定。内申基準はコースにより異なり、加点を使っての特待認定は不可。推薦で加点なしの基準充足者には第一志望特典あり。"]
 ],
 links:[["2027年度募集要項","https://www.eiri.ed.jp/jyukensei_navi/yoko/"],["2027年度募集要項PDF","https://www.eiri.ed.jp/wp/wp-content/uploads/2026/08/14cff152783f1522cc5accb71528518e.pdf"],["2027年度特待生制度","https://www.eiri.ed.jp/jyukensei_navi/tuitionfee/"]],
 note:"資格加点は項目数方式であり、点数換算は公表されていない。特待制度の基準は加点前の評定で判定。"
},
"日本大学藤沢":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","推薦入試（基準Ⅱ）および一般入試（専願・併願）に加点条件を掲載。"],
  ["検定加点","英検準2級以上、または漢検・数検準2級以上が加点条件の一つ。加点の扱い・併用条件は募集要項本文で確認。"],
  ["併願優遇の内申基準","5教科23以上かつ9教科39以上が基本。対象検定を取得している場合、5教科22以上かつ9教科38以上に基準緩和。9教科すべて評定3以上が前提。"],
  ["注意事項","一般入試の詳細基準は説明会等で案内される項目がある。公表資料にない点数換算や合格保証を追加しない。"]
 ],
 links:[["2027年度高校入試情報・募集要項","https://www.fujisawa.hs.nihon-u.ac.jp/exam/outline_senior/"],["学校公式サイト","https://www.fujisawa.hs.nihon-u.ac.jp/"]],
 note:"検定による基準緩和と内申への点数加算は区別して表示。2027年度募集要項の最新版で条件を再確認。"
},
"桐蔭学園":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","推薦入試および一般入試B方式（書類選考）で英検資格による評定基準の緩和を掲載。一般A方式は学力検査方式であり、英検による当日得点加算・英語試験免除と混同しない。"],
  ["英検による基準緩和","英検準2級以上の取得が推薦・一般B方式のコース別評定基準に関係する。コース別の必要評定と緩和幅は公式2027年度募集要項の表を参照。"],
  ["英検2級以上","スタンダードコースの推薦入試では、英検2級以上を別の出願基準として示す項目がある。"],
  ["注意事項","資格取得だけで合格が保証される制度ではない。一般A方式の試験得点に自動加点されると解釈しない。"]
 ],
 links:[["2027年度入試概要","https://toin.ac.jp/high/exam/guideline/"],["募集要項・各種ダウンロード","https://toin.ac.jp/high/exam/dl/"]],
 note:"コース別評定基準は公式募集要項の原表で確認。英検は推薦・B方式の出願基準緩和として整理し、一般A方式の得点加算とは扱わない。"
},
"日本大学":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・一般併願優遇","一般併願は5教科23以上かつ9教科39以上が基本。英検準2級以上の場合は5教科22以上かつ9教科38以上に基準緩和。9教科すべて評定3以上などの条件あり。"],
  ["英語試験免除","英検準1級以上の取得者は、一般併願・一般オープン等で英語試験免除を願い出られる制度を案内。証明書提出などの条件を確認。"],
  ["推薦入試","推薦は別の出願基準・提出書類が設定される。一般併願の基準と混同しない。"],
  ["奨学金","奨学金は入学後の学業成績等で選考する制度が案内されており、入試時の内申加点とは別。"]
 ],
 links:[["2027年度高校入試情報・募集要項","https://www.yokohama.hs.nihon-u.ac.jp/senior/admission/"],["高校入試Q&A","https://www.yokohama.hs.nihon-u.ac.jp/faq/"]],
 note:"英検準2級による内申基準緩和と、英検準1級以上による英語試験免除は別制度。年度版募集要項で対象方式・提出期限を確認。"
},
"森村学園":{
 checkedAt:"2026/12/11",
 items:[
  ["2027年度・対象入試","高等部の一般入試（書類選考）および帰国生入試A型に加点制度を掲載。"],
  ["加点対象","英検準2級以上、漢検準2級以上、各活動で顕著な成績を残した者など。"],
  ["加点上限","上限2点。各資格・活動が何点に相当するかは公開要項の記載範囲で確認し、未公表の配点を推定しない。"],
  ["特待制度","語学特待などの制度情報は入試加点と分けて扱う。2027年度の適用条件は学校に確認。"]
 ],
 links:[["高等部募集要項","https://www.morimura.ac.jp/jsh/admission/guideline/"],["学校公式サイト","https://www.morimura.ac.jp/"]],
 note:"高等部の2027年度要項を優先。中等部入試の英語資格加点表を高等部の制度として誤掲載しないこと。"
}
});
/* Verified profiles for the three requested schools. */
schoolResearch["駒場学園"]={checkedAt:"2026/12/11",profile:{postal:"〒155-0032",address:"東京都世田谷区代沢1-23-8",kind:"私立・共学",course:"普通科（特別進学・国際・進学）／食物調理科。2027年4月にアカデミック・部活動強化コース設置予定",phone:"03-3413-5561",official:"https://www.komabagakuen.ac.jp/"},items:[["学校の特色","普通科と食物調理科を設置。普通科は特別進学・国際・進学の各コース。食物調理科は卒業時の調理師免許取得を目指す。"],["2027年度の新コース","2027年4月からアカデミックコースと部活動強化コースを設置予定。"],["所在地・アクセス","東京都世田谷区代沢1-23-8。"],["過去問","声の教育社『3年間スーパー過去問』2027年度用。ISBN 9784799688038。"]],links:[["学校公式・学園概要／学科","https://www.komabagakuen.ac.jp/about/history.html"],["学校公式・受験生向け情報","https://www.komabagakuen.ac.jp/exam/"],["学校公式・アクセス","https://www.komabagakuen.ac.jp/access/"]],note:"学校公式ページを基準に掲載。2027年4月の新コースは設置予定として表記。"};
schoolResearch["自由ヶ丘学園"]={checkedAt:"2026/12/11",profile:{postal:"〒152-0035",address:"東京都目黒区自由が丘2-21-1",kind:"私立・共学",course:"PG（プログレス）・AD（アドバンス）・AC（アカデミック）の3コース／8専攻",phone:"03-3717-0388",official:"https://www.jiyugaoka.ed.jp/"},items:[["学校の特色","2023年度から共学化。PG・AD・ACの3コースと8専攻を設置。ILA国際教養プログラムやSTEAM AIプログラムなどを展開。"],["所在地・アクセス","東京都目黒区自由が丘2-21-1。東急東横線・大井町線 自由が丘駅から徒歩約7分。"],["過去問","教英出版『自由ケ丘高等学校 入学試験問題集』2027年春受験用、過去5年分。"]],links:[["学校公式・コース詳細","https://www.jiyugaoka.ed.jp/exam/course/"],["学校公式・2027年度入試要項","https://www.jiyugaoka.ed.jp/exam/examination/"],["学校公式・住所・アクセス","https://www.jiyugaoka.ed.jp/access/"],["教英出版・2027年春受験用過去問","https://kyoei-syuppan.net/books-h/?isbn=978-4-290-19459-5"]],note:"学校公式の2027年度入試要項・コース案内に基づく。"};
schoolResearch["麻布大学附属"]={checkedAt:"2026/12/11",profile:{postal:"〒252-0206",address:"神奈川県相模原市中央区淵野辺1-17-50",kind:"私立・共学",course:"S特進・特進・進学の3クラス",phone:"042-757-2403",official:"https://www.azabu-univ-high-school.jp/"},items:[["学校の特色","学力や進路目標に応じたS特進・特進・進学の3クラス制。実力テスト等により進級時にクラス間の移動機会がある。"],["所在地・アクセス","神奈川県相模原市中央区淵野辺1-17-50。JR横浜線 矢部駅から徒歩約4分。"],["過去問","東京学参『麻布大学附属高等学校 2027年度版』。2022〜2026年度の一般入試・国語／数学／英語を収録。英語リスニング音声は非対応。"]],links:[["学校公式・2027年度募集要項","https://www.azabu-univ-high-school.jp/admission/exam/"],["学校公式・3クラス制","https://www.azabu-univ-high-school.jp/education/features/"],["学校公式・入試Q&A","https://www.azabu-univ-high-school.jp/admission/faq/"],["東京学参・2027年度版過去問","https://www.gakusan.co.jp/麻布大学附属高等学校-2027年度版/"]],note:"学校公式の2027年度募集要項・教育特長を優先。過去問は東京学参の商品情報に基づく。"};

function renderSchoolDetail(){const el=document.getElementById('schoolDetailContent');if(!el)return;const school=getActiveSchoolDetail();if(!school){el.innerHTML='<div class="empty">学校情報が見つかりません。</div>';return}const correspondenceId=getCorrespondenceProfileIdForText([school.name,school.place,school.address].filter(Boolean).join(' '));if(correspondenceId&&correspondenceProfileDetails[correspondenceId]){openCorrespondenceProfile(correspondenceId);return}const storedSchoolDetail=(schoolDetails&&typeof schoolDetails==='object'&&!Array.isArray(schoolDetails))?(schoolDetails[String(school.id)]||schoolDetails[String(school.schoolCode||'')]||{}):{},d=storedSchoolDetail&&typeof storedSchoolDetail==='object'&&!Array.isArray(storedSchoolDetail)?storedSchoolDetail:{},currentRole=school.firstChoice?'第一志望':school.role||'',schoolIdArg=JSON.stringify(String(school.id??school.schoolCode??school.name)).replace(/\"/g,'&quot;');const officialSchoolPhotos={
  "東京都立千歳丘高等学校": "https://www.metro.ed.jp/chitosegaoka-h/img_sub/facility_img1.jpg",
  "東京都立新宿高等学校": "https://www.metro.ed.jp/shinjuku-h/site/zen/content/000027631.gif",
  "東京都立世田谷総合高等学校": "https://www.metro.ed.jp/setagayasogo-h/img_sub/fa01",
  "東京都立新宿山吹高等学校": "https://www.metro.ed.jp/shinjukuyamabuki-h/img_sub/02_02_toku000.jpg",
  "川崎市立高津高等学校": "https://jice.homemate-research.com/pubuser1/pubuser_facility_img/3/8/4/00000000000000206483/0000023615/00000000000000206483_0000023615_2.jpg?f=400",
  "高津高等学校": "https://jice.homemate-research.com/pubuser1/pubuser_facility_img/3/8/4/00000000000000206483/0000023615/00000000000000206483_0000023615_2.jpg?f=400",
  "駒場学園高等学校": "https://www.komabagakuen.ac.jp/about/img/history/school.jpg",
  "大森学園高等学校": "https://www.omori-gakuen.ed.jp/images/facility/11.png",
  "自由ヶ丘学園高等学校": "https://www.jiyugaoka.ed.jp/wp-content/uploads/2016/06/headImage23SP.jpg",
  "自由が丘学園高等学校": "https://www.jiyugaoka.ed.jp/wp-content/uploads/2016/06/headImage23SP.jpg",
  "大西学園高等学校": "https://upload.wikimedia.org/wikipedia/commons/5/55/Ohnishi_Gakuen_Junior_and_Senior_High_School._Schoolyard_and_school_building.jpg",
  "川崎市立川崎高等学校": "https://kawasaki-edu.jp/5/70202kawasaki-tei/images/content/58/frontside.jpg",
  "川崎市立橘高等学校": "https://www.jecto.co.jp/img_3/1093.jpeg",
  "神奈川県立菅高等学校": "https://pen-kanagawa.ed.jp/suge-h/nyugaku/images/shoumen.jpg",
  "神奈川県立百合丘高等学校": "https://www.pen-kanagawa.ed.jp/yurigaoka-h/gaiyou/kihon/images/soto08.jpg",
  "法政大学第二高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114313000020_01_00/6fc7702fca869874554b25cbab46b3b2.jpg",
  "カリタス女子高等学校": "https://poiend-pctr.c.yimg.jp/RbvIgEqcLh0WnvgGGwVVgTznkURkbN_CqctDurJdF3R9_Lntou7_5TiBHWBm48diV1yqKuB7Lnn4HeQAjv-kYW-tbfXSpZxX_-Lo_oXnCmeTX7HzmNcpvtdOzvYCS-tkAqO1Vt-s7AX_XAS3YlKqmCjQpvSjNCe2F6Oh9WmLLW2NqshzFxiD1c-UEwBRhvziEbkCIbHHWcsyoTnYqz4meHesg2oxBK6TphjzFVvscb12IjpdrlyL1jgxiOeXWiTjlLP2Nqvu7uLbfT3CFTk9GVLbhae160CaZWKeDnXTtMo%3D",
  "洗足学園高等学校": "https://oa-profile-media.line-scdn.net/0hwxpYl7sBKFdNIDj9wttXABt_JiZ-QnFTKkdkTR1XNDIZYzFqBwBjYQ1bPhw_bGdRLjZmSjdAfgwSe29gFDE6WjQoLAwVYzF-BDpmTR1QKjcFESk/w720",
  "桐光学園高等学校": "https://hinoki-seijo.com/wp-content/uploads/2022/06/5635fac4cb63356fa9400a576e4d0dc2-1024x768.jpeg",
  "日本女子大学附属高等学校": "https://schroute.jp/post-data/media/2023/04/%E6%97%A5%E6%9C%AC%E5%A5%B3%E5%AD%90%E5%A4%A7%E6%A0%A1%E8%88%8E%E5%86%99%E7%9C%9F-e1682329605825.jpg",
  "川崎市立幸高等学校": "https://jice.homemate-research.com/pubuser1/pubuser_facility_img/2/8/4/00000000000000206482/0000006480/00000000000000206482_0000006480_4.jpg?f=400",
  "川崎市立川崎総合科学高等学校": "https://kanagaku.com/wp-content/uploads/2020/03/kst-ichiritsukawasakisogokagaku-2020-02-06-130925.jpg",
  "神奈川県立新城高等学校": "https://kanagaku.com/wp-content/uploads/2022/05/shinjokoko-2019-01-30-124627-1024x683.jpg",
  "神奈川県立住吉高等学校": "https://kanagaku.com/wp-content/uploads/2019/08/sumiyoshikoko-2019-04-07-134118-1024x682.jpg",
  "神奈川県立川崎工科高等学校": "https://kanagaku.com/wp-content/uploads/2021/06/kawasakikoka-2021-02-04-165455-1024x683.jpg",
  "神奈川県立大師高等学校": "https://kanagaku.com/wp-content/uploads/2022/04/daishi-2020-02-06-144304-1024x683.jpg",
  "神奈川県立麻生総合高等学校": "https://jice.homemate-research.com/pubuser1/pubuser_facility_img/1/7/7/00000000000000210771/0000002072/00000000000000210771_0000002072_2.jpg?f=400",
  "神奈川県立川崎高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114213010011_02_00/61a5ca156683a68553f3d53a340224e1.jpg",
  "神奈川県立生田高等学校": "https://static.takeda.tv/uploads/2019/01/0qjf8z5EsTrDcD2K9Soi4JLiZaFtNlk6m0ptC0kG.jpeg",
  "神奈川県立生田東高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114213010119_01_00/33f1225e05231e2ddc48ee54cd698a78.jpg",
  "神奈川県立向の岡工業高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114213010084_01_00/32c3421d83dba057c37d8a6768ae07d2.jpg",
  "神奈川県立多摩高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114213010075_01_00/483d108d7949adaebf31e5f7c8f75e9f.jpg",
  "神奈川県立川崎北高等学校": "https://www.minkou.jp/images/school_img/1234/kawasakikitakoukou.jpg",
  "神奈川県立麻生高等学校": "https://www.minkou.jp/images/school_img/1194/asaokoukou.jpg",
  "神奈川県立岸根高等学校": "https://www.pen-kanagawa.ed.jp/kishine-h/gaiyou/images/forth.png",
  "東京都立日比谷高等学校": "https://www.metro.ed.jp/hibiya-h/img_sub/facility_img1.jpg",
  "神奈川県立小田原高等学校": "https://rakutano-school.com/img/school/odawara_hs01.jpg",
  "神奈川県立小田原東高等学校": "https://www.pen-kanagawa.ed.jp/odawarahigashi-h/images/top.jpg",
  "神奈川県立西湘高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114220610038_01_00/5a210807e36da6fc1798eb2342d52793.jpg",
  "神奈川県立足柄高等学校": "https://ferret-one.akamaized.net/images/6583f88ce8d48a41f906a0a3/original.png?utime=1703147660",
  "神奈川県立吉田島高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114236610016_01_00/698bea1b899d738bfdd0aa221ce93df3.jpg",
  "旭丘高等学校": "https://stat.dbsite.ameba.jp/school/schools/D114320600010_01_00/ee49aa526871e2a9e87b36358371bb07.jpg",
  "相洋高等学校": "https://sh.soyo.ac.jp/global-image/page/1667-20231221153800.jpg",
  "橘学苑高等学校": "https://www.tachibana.ac.jp/wp-content/uploads/2025/05/thumb01.jpg",
  "橘学苑中学校・高等学校": "https://www.tachibana.ac.jp/wp-content/uploads/2025/05/thumb01.jpg",
  "立花学園高等学校": "https://poiend-pctr.c.yimg.jp/RbvIgEqcLh0WnvgGGwVVgTznkURkbN_CqctDurJdF3TvnFUXyKvVLt0LioeBA9xbZ6zupM-MDHtdJGDhfmI-2NAFAB7Idx81J1YVU4e6d14VUWEmAkfsXEIg4ThoWKzJh6PaYaswc92y40mh8bPprDJv_xpdb2YxfA9y-SkC2xcFK_hgLAXZYK7vefmuMr8bqIOolpVClPDl-TK4XO5PwTce48YGChpH4lGuDLS4Z31kA6S01Bsb1EiSRX2-vu61A_3y3N4r2bsUn95OvGT3pA251OZHzkTp4eCWvthpbyM%3D",
  "函嶺白百合学園高等学校": "https://www.kanrei-shirayuri.ed.jp/mh/_src/92526336/kousha.jpg?v=1769057989204",
  "鹿島山北高等学校": "https://www.townnews.co.jp/0608/images/a000793211_01.jpg",
  "神奈川県立山北高等学校": "https://www.mext.go.jp/mirashoku/activities/images/post_012/main.jpg",
  "神奈川県立小田原北高等学校": "https://cdn-ak.f.st-hatena.com/images/fotolife/o/odawarahashibashi/20260407/20260407085201.jpg",
  "東京都立目黒高等学校": "https://www.metro.ed.jp/meguro-h/img_sub/facility_img1.jpg",
  "東京都立青山高等学校": "https://www.metro.ed.jp/aoyama-h/img_sub/facility_img1.jpg",
  "世田谷学園高等学校": "https://www.setagayagakuen.ac.jp/wp-content/themes/keni8-child/images/h/h01_02.jpg",
  "東京都立深沢高等学校": "https://www.metro.ed.jp/fukasawa-h/img_sub/facility_img1.jpg",
  "東京農業大学第一高等学校": "https://nodai1.sub.jp/20240301/wp-content/uploads/2019/10/shisetsu_0018_190111Nodai_0002.jpg",
  "国士舘高等学校": "https://www.kokushikan.ac.jp/houjin/assets/img/about/school_img02.webp",
  "東京都立園芸高等学校": "https://www.metro.ed.jp/engei-h/assets/snow06-01.jpg",
  "日本体育大学荏原高等学校": "https://nittai-ebara.jp/newp/wp-content/uploads/2019/12/img_ground03.jpg",
  "横浜市立東高等学校": "https://www.edu.city.yokohama.jp/sch/hs/higashi/image/00/kousya3-2.jpg",
  "大阪桐蔭高等学校": "https://www.osakatoin.ed.jp/wp-content/themes/toin/img/facilities/20230321/img_facilities_01.webp"
};;;;;;;;const photoUrl=officialSchoolPhotos[school.name]||d.image||'';
const officialSchoolEmblems={
  "川崎市立高津高等学校":"https://kawasaki-edu.jp/5/takatsu-zen/images/content/40/school_badge.jpg",
  "高津高等学校":"https://kawasaki-edu.jp/5/takatsu-zen/images/content/40/school_badge.jpg",
  "駒場学園高等学校":"https://www.komabagakuen.ac.jp/about/img/history/logo.svg",
  "横浜市立東高等学校":"https://www.edu.city.yokohama.jp/school/hs/higashi/web-page/01/kousyou.png",
  "自由ヶ丘学園高等学校":"https://img.gothru.org/5725/15733472768892929856/overlay/assets/20240530211326.LEhcrk.png?save=optimize",
  "自由が丘学園高等学校":"https://img.gothru.org/5725/15733472768892929856/overlay/assets/20240530211326.LEhcrk.png?save=optimize",
  "橘学苑高等学校":"https://member.jagda.or.jp/photo/portfolio/original/m_2001_1340020881.png"
};
const photoSourceMap={
  "日本体育大学荏原高等学校":["日本体育大学荏原高等学校・公式施設紹介","https://nittai-ebara.jp/schoollife/facility"],
  "横浜市立東高等学校":["横浜市立東高等学校・公式サイト（校舎写真）","https://www.edu.city.yokohama.jp/sch/hs/higashi/"],
  "川崎市立高津高等学校":["ホームメイト（掲載写真）","https://www.homemate-research-high-school.com/dtl/00000000000000206483/"],
  "高津高等学校":["ホームメイト（掲載写真）","https://www.homemate-research-high-school.com/dtl/00000000000000206483/"],
  "駒場学園高等学校":["駒場学園高等学校 公式サイト","https://www.komabagakuen.ac.jp/about/history.html"],
  "横浜市立東高等学校":["横浜市立東高等学校・公式サイト（校章）","https://www.edu.city.yokohama.jp/school/hs/higashi/web-page/01/1-4.php"],
  "自由ヶ丘学園高等学校":["自由ヶ丘学園 公式サイト","https://www.jiyugaoka.ed.jp/guide/facility/"],
  "自由が丘学園高等学校":["自由ヶ丘学園 公式サイト","https://www.jiyugaoka.ed.jp/guide/facility/"],
  "橘学苑高等学校":["橘学苑 公式サイト","https://www.tachibana.ac.jp/introduction/facility/"]
};
const emblemSourceMap={
  "川崎市立高津高等学校":["川崎市立高津高等学校 公式サイト","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/7,0,22,html"],
  "高津高等学校":["川崎市立高津高等学校 公式サイト","https://kawasaki-edu.jp/5/takatsu-zen/index.cfm/7,0,22,html"],
  "駒場学園高等学校":["駒場学園高等学校 公式サイト","https://www.komabagakuen.ac.jp/about/history.html"],
  "自由ヶ丘学園高等学校":["Tourmkr（学校ロゴ掲載）","https://tourmkr.com/F1byLtzrLH"],
  "自由が丘学園高等学校":["Tourmkr（学校ロゴ掲載）","https://tourmkr.com/F1byLtzrLH"],
  "橘学苑高等学校":["JAGDA WHO'S WHO（ロゴ掲載）","https://whoswho.jagda.or.jp/jp/portfolio/7677.html"]
};

const photoCredit=photoSourceMap[school.name],emblemCredit=emblemSourceMap[school.name];
const photoCreditHtml=photoCredit?'<div class="school-image-credit">写真出典：<a href="'+esc(photoCredit[1])+'" target="_blank" rel="noopener noreferrer">'+esc(photoCredit[0])+' ↗</a></div>':'';
const emblemCreditHtml=emblemCredit?'<span class="school-crest-credit">校章・ロゴ出典：<a href="'+esc(emblemCredit[1])+'" target="_blank" rel="noopener noreferrer">'+esc(emblemCredit[0])+' ↗</a></span>':'';
const researchBase=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[school.schoolCode]:null)||schoolResearch[schoolKey(school.name)];const emblemUrl=officialSchoolEmblems[school.name]||d.emblem||researchBase?.profile?.emblem||'';const emblemInitial=Array.from(String(school.name||'校').replace(/高等学校|高等部|高校/g,'').trim())[0]||'校';const clubOverride=schoolClubOverridesByCode?.[school.schoolCode];const research=clubOverride?({...researchBase,items:[...(researchBase?.items||[]).filter(x=>!String(x[0]||'').startsWith('部活動')), ...clubOverride.items],links:[...(researchBase?.links||[]),...clubOverride.links]}):researchBase;const p=research?.profile||{};const audit=schoolAuditFlags[schoolKey(school.name)];const auditHtml=audit?'<div class="notice"><strong>学校情報の状態：</strong>'+esc(audit.note)+' <a href="'+esc(audit.url)+'" target="_blank" rel="noopener noreferrer">公式確認資料 ↗</a><small>確認日：'+esc(audit.checkedAt)+'</small></div>':'';const v={postal:d.postal||p.postal||school.postal||'',address:d.address||p.address||school.address||school.place||'',phone:d.phone||p.phone||'',fax:d.fax||p.fax||'',gender:d.gender||p.gender||'',kind:d.kind||p.kind||school.type||'',course:d.course||p.course||'',deviation:d.deviation||p.deviationLabel||'',deviationSource:d.deviationSource||p.deviationSource||'',deviationUrl:d.deviationUrl||p.deviationUrl||'',access:d.access||p.access||'',official:d.official||p.official||school.url||'',map:d.map||p.map||''};const field=(label,key,placeholder)=>'<div class="field"><label>'+label+'</label><textarea id="sd_'+key+'" placeholder="'+placeholder+'">'+esc(d[key]||'')+'</textarea></div>';const facts=[['偏差値の目安',v.deviation,'chart-no-axes-column'],['学校種別',v.kind,'school'],['課程・学科',v.course,'book-open'],['所在地',((v.postal?v.postal+' ':'')+v.address),'map-pin'],['アクセス',v.access,'train-front'],['電話番号',v.phone,'phone'],['男女区分',v.gender,'users'],['学校コード',school.schoolCode||'','fingerprint']];const filled=facts.filter(x=>x[1]).length;const profileHtml='<section id="school-overview" class="school-detail-card school-overview"><div class="school-overview-head"><div><div class="eyebrow">AT A GLANCE</div><h2>学校の基本データ</h2></div><span class="school-data-count">'+filled+'/6 項目掲載</span></div><div class="school-fact-tiles">'+facts.map((x,i)=>'<article class="school-fact-tile '+(i===0?'school-fact-highlight':'')+'"><span class="school-fact-label">'+x[0]+'</span><strong>'+esc(x[1]||'情報未登録')+'</strong></article>').join('')+'</div><div class="school-profile-links">'+(v.official?'<a class="btn light" href="'+esc(v.official)+'" target="_blank" rel="noopener noreferrer">公式サイト ↗</a>':'')+'<a class="btn light" href="'+esc(v.map||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.address||school.name)))+'" target="_blank" rel="noopener noreferrer">地図・経路 ↗</a>'+(v.deviationUrl?'<a class="btn light" href="'+esc(v.deviationUrl)+'" target="_blank" rel="noopener noreferrer">偏差値の出典 ↗</a>':'')+'</div><p class="school-research-note">偏差値は外部模試・進学情報サイト等の参考値です。年度・模試・コースで異なり、合格可能性を保証するものではありません。出典：'+esc(v.deviationSource||'未登録')+'</p></section>';const ar=admissionResearchByCode?.[school.schoolCode]||(admissionResearch&&admissionResearch[schoolKey(school.name)]);const sourceStatusHtml='<section id="school-sources" class="school-detail-card school-source-status"><div class="eyebrow">DATA QUALITY / SOURCES</div><h2>掲載データと確認状況</h2><div class="school-source-status-grid"><article><span>学校名・学校コード</span><strong>'+(school.schoolCode?'学校コードあり':'学校コード未登録')+'</strong><small>'+esc(school.schoolCode||'コード未登録')+'</small></article><article><span>学校別の調査情報</span><strong>'+(research&&research.items?.length?'個別情報あり':'個別調査情報は未登録')+'</strong><small>'+(research?.checkedAt?'確認日 '+esc(research.checkedAt):'学校公式資料との照合が必要')+'</small></article><article><span>年度別入試情報</span><strong>'+(ar?'入試資料あり':'年度別の入試資料は未登録')+'</strong><small>'+(ar?.year?esc(ar.year):'募集要項の確認が必要')+'</small></article></div><p class="school-research-note">学校コード・校名・所在地の掲載は、現在の募集状況、学科、入試方式、偏差値を保証するものではありません。未確認項目は推測で補完せず、学校公式資料で確認できた情報から順次追加します。</p><div class="school-research-links"><a href="https://www.google.com/search?q='+encodeURIComponent(school.name+' 公式サイト')+'" target="_blank" rel="noopener noreferrer">学校公式サイトを検索 ↗</a><a href="https://www.mext.go.jp/b_menu/toukei/mext_01087.html" target="_blank" rel="noopener noreferrer">文部科学省・学校コード一覧 ↗</a>'+(String(school.place||school.address||'').includes('神奈川県')?'<a href="https://www.pref.kanagawa.jp/docs/dc4/sp/index.html" target="_blank" rel="noopener noreferrer">神奈川県・学校別スクールポリシー ↗</a><a href="https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/2025kagayake.html" target="_blank" rel="noopener noreferrer">神奈川県・公立高校紹介と部活動一覧 ↗</a>':'')+'</div></section>';const groups=[['学校概要',['基本','所在地','学校','男女','アクセス','住所','電話','募集人員']],['コース・教育',['コース','学科','教育','学習','ICT','理数','国際','探究','資格']],['入試・選抜',['入試','選抜','推薦','一般','併願','募集','内申','試験','日程','出願','合格']],['進路・学校生活',['進路','大学','行事','部活動','生活','説明会','自習','支援']],['費用・制度',['費用','学費','授業料','入学金','特待','奨学金','端末']]];const assigned=new Set();const sections=groups.map(g=>{const items=(research?.items||[]).filter(x=>g[1].some(k=>x[0].includes(k))&&!assigned.has(x));items.forEach(x=>assigned.add(x));return items.length?'<section class="school-topic-section"><div class="school-topic-heading"><span>'+g[0]+'</span><small>'+items.length+'項目</small></div><div class="school-topic-grid">'+items.map(x=>'<article class="school-topic-card"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join('')+'</div></section>':''}).join('');const rest=(research?.items||[]).filter(x=>!assigned.has(x));const researchHtml=research?'<section id="school-research" class="school-detail-card school-research"><div class="school-research-head"><div><div class="eyebrow">RESEARCH FILE</div><h2>学校情報を詳しく見る</h2><p class="school-section-intro">学校ごとの教育内容・入試・進路などをテーマ別に整理しています。</p></div><span class="school-research-date">確認日 '+esc(research.checkedAt||'未設定')+'</span></div>'+(sections+(rest.length?'<section class="school-topic-section"><div class="school-topic-heading"><span>その他の情報</span><small>'+rest.length+'項目</small></div><div class="school-topic-grid">'+rest.map(x=>'<article class="school-topic-card"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join('')+'</div></section>':''))+'<p class="school-research-note">'+esc(research.note||'掲載内容は公式資料で最新情報をご確認ください。')+'</p><div class="school-research-links">'+(research.links||[]).map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join('')+'</div></section>':'<section class="school-detail-card"><h2>調査情報</h2><p class="school-detail-empty">この高校の詳細調査情報は未登録です。</p></section>';const isKanagawaPublic=school.type==='公立'&&String(school.place||school.address||'').includes('神奈川県');
const kanagawaGuideHtml=isKanagawaPublic?'<section id="school-kanagawa-guide" class="school-detail-card kanagawa-student-guide"><div class="eyebrow">KANAGAWA / STUDENT GUIDE</div><h2>神奈川県公立高校の費用・部活動・教育方針</h2><p class="school-section-intro">2027年度入学生向けの県公式資料をもとにした共通情報です。金額は課程によって異なり、学校独自の費用は別途確認が必要です。</p><div class="school-topic-grid"><article class="school-topic-card"><h3>授業料・入学時費用（全日制）</h3><p><strong>授業料：年額118,800円</strong><br>受検料2,200円／入学料5,650円。2027年度入学生予定額として、県立・横浜市立・川崎市立・横須賀市立の全日制は同額です。就学支援金等が認定される場合、授業料負担は相殺されます。</p><a href="https://www.pref.kanagawa.jp/documents/63367/bosyuannai2_jukenryoutou.pdf" target="_blank" rel="noopener noreferrer">県公式：令和9年度募集案内・受検料等 ↗</a></article><article class="school-topic-card"><h3>部活動一覧・活動方針</h3><p>部活動の設置状況は学校・年度で変わります。県の高校別一覧や学校公式ページで部名を確認し、活動日・休養日・部費・部員数・大会実績は各部の最新案内で確認してください。</p><a href="https://www.pref.kanagawa.jp/docs/dc4/tokushoku/hsw/2025kagayake.html" target="_blank" rel="noopener noreferrer">県公式：公立高校ガイド・部活動一覧 ↗</a><br><a href="https://www.pref.kanagawa.jp/docs/cy3/gkt/bkd-shidou.html" target="_blank" rel="noopener noreferrer">県公式：部活動指導方針 ↗</a></article><article class="school-topic-card"><h3>教育目標・授業方針</h3><p>県立・市立それぞれの学校公式ページで、教育目標、スクール・ポリシー、学科・コース別カリキュラム、探究学習や進路指導を確認しましょう。学校ごとの内容を共通説明で代用せず、個別資料を優先します。</p><a href="https://www.pref.kanagawa.jp/docs/u5t/cnt/f531868/school_mission.html" target="_blank" rel="noopener noreferrer">県公式：県立高校のスクール・ミッション ↗</a></article><article class="school-topic-card"><h3>授業料以外に必要な費用</h3><p>教材・副教材、制服、体育着、端末、PTA・生徒会費、修学旅行積立などが別途必要です。年間総額や購入／貸与の別は、学校の入学案内・説明会で確認してください。定時制・通信制は金額体系が異なります。</p></article><article class="school-topic-card"><h3>学校比較チェック</h3><p>①初年度・2年目以降の総費用 ②希望部活の活動日と休養日 ③学科別の必修・選択科目 ④探究・ICT環境 ⑤補習・進路指導 ⑥通学時間を比較しましょう。</p></article></div><p class="school-research-note">金額は令和9年度入学生の予定額です。制度・金額は改定される場合があります。定時制・通信制、学校独自の諸費用、減免・支援制度は最新の募集案内と学校の事務室で確認してください。</p><div class="school-research-links"><a href="https://www.pref.kanagawa.jp/docs/dc4/koukouten/hsguidebook.html" target="_blank" rel="noopener noreferrer">神奈川県高校ガイドブック ↗</a><a href="https://www.pref.kanagawa.jp/kyouiku/ken-koukou.html" target="_blank" rel="noopener noreferrer">県立高校一覧・課程・学科 ↗</a></div></section>':'';const admissionTablesHtml=(Array.isArray(ar?.tables)?ar.tables:[]).map(t=>'<div class="admission-table-wrap"><h3>'+esc(t.title)+'</h3><div class="admission-table-scroll"><table><thead><tr>'+(t.columns||[]).map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+(t.rows||[]).map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></div>').join('');const schoolPastExamCatalog={
  publicKanagawa:{
    title:'神奈川県公立高校 共通選抜',
    items:[
      {title:'神奈川県公立高等学校 入学試験問題集 2027年春受験用',publisher:'教英出版',years:'過去3年分',detail:'実際の問題用紙・解答用紙に近いプリント形式。全教科の解説を掲載し、購入者向けの付録・リスニング音声にも対応。',image:'https://kyoei-syuppan.net/_books_img/9784290198876.jpg',links:[['出版社の商品詳細','https://kyoei-syuppan.net/books-h/?isbn=978-4-290-19887-6']]},
      {title:'神奈川県公立高校 2027年度版',publisher:'東京学参',years:'最近6年間＋DL版1年間',detail:'2021〜2026年度の5教科を中心に収録。詳しい解説、出題傾向分析、解答用紙・リスニング音声のダウンロードに対応。',image:'https://shop.r10s.jp/book/cabinet/0527/9784814140527_1_4.jpg?composite-to=%2A%2C%2A%7C560%3A400&fitin=560%3A400',links:[['出版社の商品詳細・購入','https://www.gakusan.co.jp/神奈川県公立高校-2027年度版/'],['学参ドットコムの商品情報','https://www.gakusan.com/home/info.php?code=0000010419557'],['楽天ブックス','https://books.rakuten.co.jp/rb/18596305/']]}
    ],
    officialLinks:[['神奈川県教育委員会・無料公開問題／正答','https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/gakuryokukensa/mondai.html']]
  },
  private:{
    '桐光学園高等学校':{
      items:[
        {title:'桐光学園高等学校 2027年度版',publisher:'東京学参',years:'最近6年間＋DL版2年間',detail:'一般第1回の数学・英語・国語を中心に収録。出題傾向分析・詳しい解説・解答用紙ダウンロードに対応。',image:'https://www.gakusan.co.jp/wp/wp-content/uploads/2026/07/9784814137855_001.jpg',links:[['出版社の商品詳細・購入','https://www.gakusan.co.jp/桐光学園高等学校-2027年度版/']]},
        {title:'桐光学園高等学校 2027年度用 スーパー過去問',publisher:'声の教育社',years:'収録内容は出版社ページで確認',detail:'学校別のスーパー過去問。年度・収録回数・解答用紙等の詳細は出版社の最新商品情報で確認してください。',links:[['声の教育社・神奈川県高校過去問一覧','https://www.koenokyoikusha.co.jp/books/book_search?disp_switch=tile&limitnum=20&search_area=14&search_category=高校受験&search_word_c=過去問']]}
      ],
      officialLinks:[['桐光学園・入試過去問案内','https://www.toko.ed.jp/high/exam/past.html']]
    },
    '法政大学第二高等学校':{
      items:[
        {title:'法政大学第二高等学校 2027年度版',publisher:'東京学参',years:'最近5年間＋DL版2年間',detail:'2022〜2026年度の数学・英語・国語を収録。リスニング音声・解答用紙のダウンロードに対応。',links:[['出版社の商品詳細・購入','https://www.gakusan.co.jp/法政大学第二高等学校-2027年度版/']]},
        {title:'法政大学第二高等学校 2027年度用 スーパー過去問',publisher:'声の教育社',years:'収録内容は出版社ページで確認',detail:'学校別のスーパー過去問。商品情報・収録年度・販売状況は出版社一覧から確認してください。',links:[['声の教育社・神奈川県高校過去問一覧','https://www.koenokyoikusha.co.jp/books/book_search?disp_switch=tile&limitnum=20&search_area=14&search_category=高校受験&search_word_c=過去問']]}
      ],
      officialLinks:[['法政大学第二中・高等学校 公式サイト','https://www.hosei2.ed.jp/']]
    },
    '日本女子大学附属高等学校':{
      items:[{title:'日本女子大学附属高等学校 2027年度用 スーパー過去問',publisher:'声の教育社',years:'収録内容は出版社ページで確認',detail:'2027年度用の商品掲載を出版社で確認。収録年度・販売状況は商品ページでご確認ください。',links:[['声の教育社・学校別商品検索','https://www.koenokyoikusha.co.jp/books/book_search?search_school=日本女子大学附属高等学校']]}],
      officialLinks:[['日本女子大学附属高等学校 公式サイト','https://www.jwu.ac.jp/hsc/']]
    },
    '大西学園高等学校':{items:[],officialLinks:[['大西学園 公式サイト','https://www.ohnishigakuen.ac.jp/']]},
    'カリタス女子高等学校':{items:[],officialLinks:[['カリタス女子中学高等学校 公式サイト','https://www.caritas.ed.jp/']]},
    '洗足学園高等学校':{items:[],officialLinks:[['洗足学園中学高等学校 公式サイト','https://www.senzoku-gakuen.ed.jp/']]}
  }
};

/* 2027年度・学校別高校入試過去問カタログ。問題本文は転載せず、公式公開先・出版社案内へ誘導。 */
Object.assign(schoolPastExamCatalog.private,{
 '駒場学園高等学校':{
  items:[{title:'駒場学園高等学校 2027年度用 3年間スーパー過去問',image:'https://www.koenokyoikusha.co.jp/img/images/9784799688038.MAIN.jpg',publisher:'声の教育社',years:'過去3年分',detail:'2027年度用の学校別過去問題集として出版社の刊行情報を確認。収録年度・科目・解答解説の詳細は出版社の商品ページで確認してください。',links:[['声の教育社・学校別商品検索','https://www.koenokyoikusha.co.jp/books/book_search?search_word_c=駒場学園高等学校']] }],
  officialLinks:[['駒場学園高等学校・入試情報','https://www.komabagakuen.ac.jp/guide/']]
 },
 '自由ヶ丘学園高等学校':{
  items:[{title:'自由ケ丘高等学校 入学試験問題集 2027年春受験用',image:'https://kyoei-syuppan.net/_books_img/9784290194595.jpg',publisher:'教英出版',years:'過去5年分',detail:'2027年春受験用。実際の問題用紙・解答用紙に近いプリント形式。購入者向け付録あり。学校公式では過去1年分を説明会等で配布し、過去3年分の問題集を学校で販売する案内もあります。',links:[['教英出版・商品詳細','https://kyoei-syuppan.net/books-h/?isbn=978-4-290-19459-5'],['学校公式・入試問題と解答例','https://www.jiyugaoka-hs.ed.jp/exam']] }],
  officialLinks:[['自由ヶ丘学園・入試要項','https://www.jiyugaoka.ed.jp/exam/examination/'],['過去問の配布・販売案内（FAQ）','https://www.jiyugaoka.ed.jp/exam/faq/']]
 },
 '大阪桐蔭高等学校':{
  items:[{title:'大阪桐蔭高等学校 2027年度受験用',publisher:'英俊社',years:'過去5年分（2022〜2026年実施）',detail:'2027年度受験用。問題・解答用紙を実物に近い形式で収録。詳しい解説、英語長文の全訳、解答用紙（配点付き）、来年度の傾向と対策を掲載。国語は著作権上、一部年度・設問が非掲載。',links:[['英俊社・商品情報','https://www01.hanmoto.com/bd/isbn/9784815448677'],['出版社・正誤表','https://book.eisyun.jp/products/teisei/detail/616']] }],
  officialLinks:[['大阪桐蔭・高校入試情報','https://www.osakatoin.ed.jp/examination/senior/']]
 },
 '灘高等学校':{
  items:[{title:'灘高等学校 入学試験問題集 2027年春受験用',image:'https://kyoei-syuppan.net/_books_img/9784290193710.jpg',publisher:'教英出版',years:'過去6年分',detail:'2027年春受験用。実際の問題用紙・解答用紙に近いプリント形式。収録年度ごとの試験種別・科目の詳細は出版社の商品ページで確認してください。',links:[['教英出版・商品詳細','https://kyoei-syuppan.net/books-h/?isbn=978-4-290-19371-0']] }],
  officialLinks:[['灘高等学校・入学案内','https://www.nada.ac.jp/nyuugaku.html?id=chousasho']]
 },
 '橘学苑高等学校':{
  items:[],
  officialLinks:[['橘学苑・高校入試情報','https://www.tachibana.ac.jp/exam/'],['東京学参・高校別過去問検索','https://www.gakusan.co.jp/home/products/publications/'],['声の教育社・高校過去問検索','https://www.koenokyoikusha.co.jp/books/book_search?search_area=14&search_category=高校受験&search_word_c=橘学苑']]
 },
 '相模女子大学高等部':{
  items:[{title:'相模女子大学高等部 2027年度用 5年間スーパー過去問',publisher:'声の教育社',years:'過去5年分',detail:'2027年度用の高校受験向け学校別問題集。B5判。収録科目・年度別の詳細は出版社の商品情報で確認してください。',links:[['学参ドットコム・商品情報','https://www.gakusan.com/home/info.php?code=0000010401880'],['声の教育社・高校過去問検索','https://www.koenokyoikusha.co.jp/books/book_search?search_word_c=相模女子大学高等部']] }],
  officialLinks:[['相模女子大学高等部・入試情報','https://www.sagami-wu.ac.jp/chukou/examination/h_exam/']]
 },
 '聖セシリア女子高等学校':{
  items:[],
  officialLinks:[['学校公式・高校入試過去問題（2022〜2026年度・3科）','https://www.cecilia.ac.jp/senior_exam/summary_senior/']]
 },
 '横浜学園高等学校':{
  items:[],
  officialLinks:[['学校公式・過去入試問題（2024年度・国数英）','https://yokogaku.ed.jp/entry/exam.php'],['学校公式・入試案内','https://www.yokogaku.ed.jp/entry/apply.php']]
 },
 '英理女子学院高等学校':{
  items:[],
  officialLinks:[['学校公式・受験生向け情報','https://www.eiri.ed.jp/jyukensei_navi/'],['日本の学校・過去問アーカイブ（過年度分／第三者サイト）','https://school.js88.com/scl_h/22042290/kakoq']]
 },
 '日本大学藤沢高等学校':{
  items:[{title:'日本大学藤沢高等学校 2027年度版',image:'https://www.koenokyoikusha.co.jp/img/images/9784799688755.MAIN.jpg',publisher:'東京学参・声の教育社',years:'最近5年間＋DL版1年間',detail:'2022〜2026年度の一般入試・数学・英語・国語を中心に収録。年度により国語の一部大問は著作権上非掲載。傾向分析、解答解説、解答用紙ダウンロード等に対応。',links:[['東京学参・商品詳細','https://www.gakusan.co.jp/日本大学藤沢高等学校-2027/'],['学参ドットコム・商品情報','https://www.gakusan.com/home/info.php?code=0000010441800'],['声の教育社・書影／商品詳細','https://www.koenokyoikusha.co.jp/books/book-item/52703005']] }],
  officialLinks:[['日本大学藤沢・高校入試情報','https://www.fujisawa.hs.nihon-u.ac.jp/exam/outline_senior/']]
 },
 '桐蔭学園高等学校':{
  items:[{title:'桐蔭学園高等学校 2027年度版',image:'https://www.koenokyoikusha.co.jp/img/images/9784799688717.MAIN.jpg',publisher:'東京学参・声の教育社',years:'過去5年分＋DL版2年分',detail:'2027年度版の学校別過去問題集。収録科目・入試方式・年度別の詳細は出版社の商品情報で確認してください。',links:[['東京学参・高校別ダウンロード一覧','https://www.gakusan.co.jp/home/products/about_download/公立高校ダウンロード-2027/'],['声の教育社・書影／商品詳細','https://www.koenokyoikusha.co.jp/books/book-item/52703001']] }],
  officialLinks:[['桐蔭学園・過去の学力検査問題（2024〜2026年度・A方式）','https://toin.ac.jp/high/exam/dl/']]
 },
 '日本大学高等学校':{
  items:[{title:'日本大学高等学校 2027年度版',image:'https://www.koenokyoikusha.co.jp/img/images/9784799688748.MAIN.jpg',publisher:'東京学参・声の教育社',years:'過去7年分＋DL版2年分',detail:'2020〜2026年度の一般A日程・数学・英語・国語を収録。詳しい解説、出題傾向分析、解答用紙ダウンロードに対応。英語リスニング音声は非対応。',links:[['東京学参・商品詳細','https://www.gakusan.co.jp/日本大学高等学校-2027年度版/'],['声の教育社・書影／商品詳細','https://www.koenokyoikusha.co.jp/books/book-item/52703004']] }],
  officialLinks:[['日本大学高等学校・高校入試情報','https://www.yokohama.hs.nihon-u.ac.jp/senior/admission/']]
 },
 '森村学園高等部':{
  items:[],
  officialLinks:[['森村学園・高等部入試案内','https://www.morimura.ac.jp/jsh/admission/'],['森村学園・過去の入試問題（中等部のみ。高等部過去問とは別）','https://www.morimura.ac.jp/jsh/admission/past/']]
 } ,
 '麻布大学附属高等学校':{
  items:[{title:'麻布大学附属高等学校 2027年度版',image:'https://www.gakusan.co.jp/wp/wp-content/uploads/2026/07/9784814137800_001.jpg',publisher:'東京学参',years:'過去5年分（2022〜2026年度）',detail:'一般入試の国語・数学・英語を収録。出題傾向分析、解答解説、解答用紙ダウンロードに対応。英語リスニング音声は非対応。',links:[['東京学参・商品詳細','https://www.gakusan.co.jp/麻布大学附属高等学校-2027年度版/'],['学参ドットコム・商品情報','https://www2.gakusan.com/home/info.php?code=0000010427941']]}],
  officialLinks:[['麻布大学附属・2027年度募集要項','https://www.azabu-univ-high-school.jp/admission/exam/'],['学校公式・過去問題集の購入方法','https://www.azabu-univ-high-school.jp/topics/prospective/9114/']]
 }
});
const schoolNameForPastExam=String(school.name||'').replace(/[\s　]/g,'');
const schoolLocationForPastExam=[school.address,school.place,school.location,school.prefecture].filter(Boolean).join(' ');
const schoolTypeForPastExam=[school.type,school.establishment,school.schoolType,school.schoolKind,school.kind].filter(Boolean).join(' ');
const knownKawasakiPrivate=Object.keys(schoolPastExamCatalog.private).some(n=>schoolNameForPastExam.includes(n.replace('高等学校','')));
const pastExamIsKanagawaPublic=/^(神奈川県立|川崎市立|横浜市立|横須賀市立|県立|市立)/.test(schoolNameForPastExam)||(/神奈川県|神奈川/.test(schoolLocationForPastExam)&&/公立|県立|市立/.test(schoolTypeForPastExam));
const pastExamIsPrivate=/私立/.test(schoolTypeForPastExam)||knownKawasakiPrivate;
const pastExamIsKawasakiPrivate=(/川崎市/.test(schoolLocationForPastExam)&&/私立/.test(schoolTypeForPastExam))||knownKawasakiPrivate;
const privatePastExam=Object.entries(schoolPastExamCatalog.private).find(([n])=>schoolNameForPastExam.includes(n.replace('高等学校','')))?.[1];
const pastExamRecord=pastExamIsKanagawaPublic?schoolPastExamCatalog.publicKanagawa:(pastExamIsPrivate?(privatePastExam||{items:[],officialLinks:[]}):null);
const renderPastExamBook=item=>'<article class="school-past-book"><div class="school-past-cover'+(item.image?'':' is-placeholder')+'">'+(item.image?'<img src="'+esc(item.image)+'" alt="'+esc(item.title)+'の書影" loading="lazy" referrerpolicy="no-referrer" onerror="this.hidden=true;this.parentElement.classList.add(\'is-placeholder\')">':'')+'<span class="school-past-cover-fallback">PAST<br>EXAM<br><small>2027</small></span></div><div class="school-past-book-info"><span class="school-past-status">出版社掲載を確認</span><h3>'+esc(item.title)+'</h3><p>'+esc(item.publisher)+' ・ '+esc(item.years)+'</p><p>'+esc(item.detail)+'</p><div class="school-past-item-links">'+(item.links||[]).map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join('')+'</div></div></article>';
const pastExamOfficialLinkRows=[...(pastExamRecord?.officialLinks||[]),...(pastExamIsPrivate?[['東京学参・学校別過去問検索','https://www.gakusan.co.jp/home/products/publications/'],['声の教育社・学校別過去問検索','https://www.koenokyoikusha.co.jp/books/book_search?disp_switch=tile&limitnum=20&search_area=14&search_category=高校受験&search_word_c='+encodeURIComponent(school.name+' 過去問')]]:[])];
const pastExamOfficialLinks=pastExamOfficialLinkRows.map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join('');
const pastExamHtml=(pastExamIsKanagawaPublic||pastExamIsPrivate)?'<section id="school-past-exams" class="school-detail-card school-past-exams"><div class="school-past-kicker">PAST EXAM / OFFICIAL & BOOKSTORE</div><div class="school-past-heading"><div><div class="eyebrow">EXAM PREPARATION</div><h2>入試過去問・購入先</h2><p class="school-past-intro">学校・選抜方式に合った過去問を確認できます。出版社・学校公式の情報を優先して掲載しています。</p></div><span class="school-past-year">2027年度版</span></div>'+(pastExamIsKanagawaPublic?'<div class="school-past-subheading"><strong>神奈川県公立高校 共通選抜</strong><span>県内公立高校共通の問題集</span></div>':'')+(pastExamRecord?.items?.length?pastExamRecord.items.map(renderPastExamBook).join(''):'<div class="school-past-unconfirmed"><strong>'+esc(school.name)+'の学校別過去問データは順次追加中です</strong><p>現在、学校名で出版社の商品情報を探せるようにしています。該当商品が見つからない場合は、学校公式サイトの入試情報もご確認ください。商品名・年度・収録内容を確認できたものから、このページに個別登録していきます。</p></div>')+(pastExamOfficialLinks?'<div class="school-past-official"><div class="school-past-subheading"><strong>公式の過去問・入試情報</strong><span>無料公開・学校公式案内</span></div><div class="school-past-links">'+pastExamOfficialLinks+'</div></div>':'')+'<p class="school-research-note">価格・在庫・販売状況・収録年度は変更されます。購入前にリンク先で学校名・年度・課程・コースを確認してください。市販過去問の書影は出版社の商品画像を参照しています。県の公式公開問題は県教育委員会のページでご利用ください。</p></section>':'';
const specialExamSchoolNames=['横浜翠嵐','柏陽','湘南','厚木','川和','希望ケ丘','横浜平沼','光陵','横浜国際','横浜緑ケ丘','多摩','横須賀','鎌倉','茅ケ崎北陵','平塚江南','小田原','大和','相模原'];
const specialExamIsShared18=pastExamIsKanagawaPublic&&specialExamSchoolNames.some(n=>schoolNameForPastExam.includes(n));
const specialExamHtml=specialExamIsShared18?'<section id="school-special-exams" class="school-detail-card school-special-exams"><div class="school-past-kicker">SPECIAL EXAM / SELF-EXPRESSION</div><div class="school-special-heading"><div><div class="eyebrow">SPECIALIZED EXAMINATION</div><h2>特色検査の過去問</h2><p class="school-past-intro">この高校は、神奈川県の共通問題・共通選択問題を用いた自己表現検査の実施校です。通常の5教科の過去問とは分けて対策できます。</p></div><span class="school-special-year">令和9年度入試</span></div><div class="school-special-note"><strong>この学校の出題範囲を確認</strong><p>共通問題は対象校共通、共通選択問題は高校ごとに指定されます。問題番号・使用する設問は学校と年度によって異なるため、過去問を解く前に最新の実施要領を確認してください。</p></div><div class="school-special-resource-grid"><article class="school-special-resource"><span class="school-special-resource-tag">BOOK / PAST PAPERS</span><h3>神奈川県公立高校 特色検査 2026年度版</h3><p>東京学参。2020〜2025年度の自己表現検査（共通・共通選択）などを収録。問題・解答解説・解答用紙の案内は出版社ページで確認できます。</p><a href="https://www.gakusan.co.jp/神奈川県公立高校特色検査-2026/" target="_blank" rel="noopener noreferrer">出版社の商品情報・収録内容 ↗</a></article><article class="school-special-resource"><span class="school-special-resource-tag">OFFICIAL / QUESTIONS</span><h3>神奈川県教育委員会の特色検査情報</h3><p>実施校からのお知らせ、共通問題・共通選択問題の説明、年度ごとの案内を確認できます。</p><a href="https://www.pref.kanagawa.jp/docs/dc4/nyusen/kyotsu_tokusyoku/oshirase.html" target="_blank" rel="noopener noreferrer">特色検査実施校のお知らせ ↗</a></article><article class="school-special-resource"><span class="school-special-resource-tag">ANSWER SHEET / 2027</span><h3>マークシート方式の解答用紙イメージ</h3><p>令和9年度入試からの解答用紙方式を確認。すべてがマーク式ではなく、記述式も併用されます。</p><a href="https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/tokusyoku-marksheet.html" target="_blank" rel="noopener noreferrer">県公式・解答用紙イメージ ↗</a></article><article class="school-special-resource"><span class="school-special-resource-tag">SELECTION / 2027</span><h3>令和9年度の選考基準・特色検査概要</h3><p>検査の実施内容や選考比率など、受検する年度の公式資料を確認できます。</p><a href="https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/senko_kijun.html" target="_blank" rel="noopener noreferrer">県公式・選考基準と特色検査概要 ↗</a></article></div><p class="school-research-note">掲載リンクは出版社・神奈川県教育委員会の案内です。過去問の問題本文・解答画像は権利者の公開条件を確認せず転載せず、公式ページまたは出版社の案内先で閲覧してください。令和9年度の実施内容は変更・更新される場合があります。</p></section>':'';
const admissionHtml='<section id="school-admission" class="school-detail-card school-admission-card"><div class="eyebrow">ADMISSION / 2027</div><h2>入試方式・推薦・併願基準</h2><p>'+(ar?'対象年度：'+esc(ar.year)+' ／ '+esc(ar.status):'年度別の学校公式基準は未確認です。')+'</p>'+(ar?'<div class="school-topic-grid">'+(ar.items||[]).map(x=>'<article class="school-topic-card"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join('')+'</div>'+admissionTablesHtml+'<div class="school-research-links">'+(ar.sources||[]).map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join('')+'</div>':'<div class="notice">内申・欠席・加点の数値は推測で掲載しません。公立校は自治体の選考基準、私立校は当該年度の公式募集要項を確認して追加します。</div>')+'<details><summary>入試用語集（12語）</summary><div class="school-topic-grid">'+(Array.isArray(admissionGlossary)?admissionGlossary:[]).map(x=>'<article class="school-topic-card"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join('')+'</div></details><p class="school-research-note">年度・コース・入試区分で条件は変わります。必ず最新要項と中学校の進路担当の先生に確認してください。</p></section>';const editKeys=[['郵便番号','postal','公式アクセスページで確認'],['正式住所','address','番地まで記録'],['電話番号','phone','学校代表番号'],['FAX','fax','公式資料で確認'],['学校種別・課程','kind','公立／私立、全日制など'],['共学・男女区分','gender','共学・男子校・女子校など'],['偏差値の目安','deviation','コース別の目安'],['偏差値の出典・年度','deviationSource','模試名・年度・確認日'],['偏差値出典URL','deviationUrl','https://...'],['最寄り駅・アクセス','access','路線・駅・徒歩／バス時間'],['学校公式サイト','official','https://...'],['校章画像URL','emblem','学校公式サイト等に掲載された校章画像のURL（https://...）'],['地図URL','map','Googleマップ等'],['学科・コース','courses','学科・専攻・コース別の内容'],['選抜方式・入試科目','selection','公式募集要項で確認した内容'],['内申・選抜基準','criteria','年度・出典と一緒に記録'],['学費・奨学金','tuition','授業料・施設費・支援制度'],['ICT・iPad環境','ict','端末の種類・購入／貸与'],['通学・アクセス詳細','commute','所要時間・交通費'],['学校の特色・部活動','features','公式資料で確認した内容'],['確認した公式情報・URL','sources','URL・資料名・確認日'],['自分用メモ・質問','notes','説明会で聞きたいこと']];el.innerHTML='<div class="school-profile-page"><div class="school-page-kicker">FOLIO.EXAM / SCHOOL DATABASE</div><section class="school-detail-hero school-hero-redesign"><div class="school-hero-top"><span class="school-hero-label">SCHOOL PROFILE</span><span class="school-hero-status">'+(research?'調査データあり':'調査データ準備中')+'</span></div><div class="school-hero-photo-wrap">'+(photoUrl&&/^https:\/\//i.test(photoUrl)?'<img class="school-hero-photo" src="'+esc(photoUrl)+'" alt="'+esc(school.name)+'の校舎写真" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<div class=&quot;school-hero-photo-placeholder&quot;>写真を表示できませんでした。画像URLをご確認ください。</div>\'">':'<div class="school-hero-photo-placeholder">学校の写真はまだ登録されていません。<br>「学校データを編集・追加する」から画像URLを登録できます。</div>')+'</div>'+photoCreditHtml+'<div class="school-title-with-crest"><div class="school-crest-wrap'+(emblemUrl?' has-image':'')+'">'+(String(emblemUrl).startsWith('https://')?'<img class="school-crest-image" src="'+esc(emblemUrl)+'" alt="'+esc(school.name)+'の校章" loading="lazy" referrerpolicy="no-referrer" onerror="this.hidden=true;this.parentElement.classList.add(&quot;is-fallback&quot;)">':'')+'<span class="school-crest-fallback" aria-label="校章画像未登録">'+esc(emblemInitial)+'</span></div><h1>'+esc(school.name)+'</h1>'+emblemCreditHtml+'</div>'+auditHtml+'<div class="school-detail-meta"><span class="school-detail-chip">'+esc(school.type||'学校区分未設定')+'</span><span>'+esc(v.address||'所在地未登録')+'</span></div><div class="school-role-control" style="margin:12px 0;max-width:260px"><label for="schoolRoleSelect">志望状況</label><select id="schoolRoleSelect" aria-label="志望状況" onchange="setSchoolRole('+schoolIdArg+',this.value)"><option value="未設定" '+(!currentRole?'selected':'')+'>未設定</option><option value="第一志望" '+(currentRole==='第一志望'?'selected':'')+'>第一志望</option><option value="候補校" '+(currentRole==='候補校'?'selected':'')+'>候補校</option><option value="併願校" '+(currentRole==='併願校'?'selected':'')+'>併願校</option><option value="安全校" '+(currentRole==='安全校'?'selected':'')+'>安全校</option><option value="検討中" '+(currentRole==='検討中'?'selected':'')+'>検討中</option></select></div><div class="school-hero-actions"><button class="btn" onclick="setFirstChoice('+schoolIdArg+')">'+(school.firstChoice?'★ 第一志望に設定済み':'☆ 第一志望に設定')+'</button><button class="btn light" onclick="toggleCompare('+schoolIdArg+',!compareIds.some(id=>String(id)==='+JSON.stringify(String(school.id??school.schoolCode??school.name)).replace(/\"/g,'&quot;')+'))">'+(compareIds.includes(school.id)?'比較から外す':'比較に追加')+'</button><button class="btn light" type="button" onclick="downloadSchoolDossier()">資料をダウンロード ↓</button></div></section>'+'<nav class="school-detail-index" aria-label="学校情報の目次"><a href="#school-overview"><span>01</span>基本情報</a><a href="#school-admission"><span>02</span>入試情報</a>'+(pastExamHtml?'<a href="#school-past-exams"><span>03</span>過去問</a>':'')+(specialExamHtml?'<a href="#school-special-exams"><span>04</span>特色検査</a>':'')+'<a href="#school-research"><span>04</span>学校ガイド</a><a href="#school-sources"><span>05</span>情報の出典</a></nav>'+profileHtml+pastExamHtml+specialExamHtml+admissionHtml+kanagawaGuideHtml+'<div class="school-section-title"><div><div class="eyebrow">SCHOOL GUIDE</div><h2>学校を知る</h2></div><span>テーマ別ガイド</span></div>'+researchHtml+'<details class="school-edit-accordion"><summary><span><strong>学校データを編集・追加する</strong><small>住所・偏差値・入試情報・費用などを記録</small></span><span class="school-edit-plus">＋</span></summary><div class="school-detail-edit">'+editKeys.map(x=>field(x[0],x[1],x[2])).join('')+'<div class="school-detail-actions"><button class="btn" onclick="saveSchoolDetail()">この学校の情報を保存</button><button class="btn light" onclick="showPage(\'schools\')">高校一覧に戻る</button></div></div></details><p class="school-detail-empty school-local-note">個人で追加したメモはこのブラウザ内に保存されます。学校公式の確認済み情報とは区別してください。</p><div class="school-bottom-actions"><button class="btn light" onclick="showPage(\'schools\')">← 高校一覧に戻る</button></div></div>'}
function downloadSchoolDossier(){
 const school=getActiveSchoolDetail();
 if(!school){alert('学校情報を読み込めませんでした。');return}
 // Reserve the new tab immediately during the original click. Building the dossier first
 // can take long enough for Safari's transient user activation to expire.
 let printWindow=null;
 try{printWindow=window.open('about:blank','_blank')}catch(openError){console.warn('folio.exam popup blocked',openError)}
 if(!printWindow){alert('資料画面を開けませんでした。ブラウザのポップアップブロックを確認して、もう一度お試しください。');return}
 try{
 const d=(typeof schoolDetails!=='undefined'&&schoolDetails?(schoolDetails[String(school.id)]||schoolDetails[String(school.schoolCode||'')]):{})||{},schoolResearchMap=(typeof schoolResearch!=='undefined'&&schoolResearch&&typeof schoolResearch==='object')?schoolResearch:{},admissionResearchMap=(typeof admissionResearch!=='undefined'&&admissionResearch&&typeof admissionResearch==='object')?admissionResearch:{},researchCodeMap=(typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode&&typeof schoolResearchByCode==='object')?schoolResearchByCode:{},admissionCodeMap=(typeof admissionResearchByCode!=='undefined'&&admissionResearchByCode&&typeof admissionResearchByCode==='object')?admissionResearchByCode:{},research=researchCodeMap[school.schoolCode]||schoolResearchMap[schoolKey(school.name)]||{},p=research.profile||{},ar=admissionCodeMap[school.schoolCode]||admissionResearchMap[schoolKey(school.name)]||{};
 const val=(a,b)=>a||b||'未登録';
 const safeUrl=u=>{try{const x=new URL(u);return x.protocol==='https:'||x.protocol==='http:'?x.href:''}catch(e){return ''}};
 const escHtml=x=>esc(String(x??''));
 const factRows=[['学校名',school.name],['学校区分',school.type],['所在地',val(d.address,p.address||school.place)],['郵便番号',val(d.postal,p.postal)],['電話番号',val(d.phone,p.phone)],['FAX',d.fax],['男女区分',val(d.gender,p.gender)],['課程・学校種別',val(d.kind,p.kind)],['偏差値の目安',val(d.deviation,p.deviationLabel)],['偏差値の出典',val(d.deviationSource,p.deviationSource)],['アクセス',val(d.access,p.access)],['学科・コース',d.courses],['教育・学校の特色',d.features],['ICT・端末環境',d.ict],['学費・奨学金',d.tuition],['通学情報',d.commute]];
 const facts=factRows.filter(x=>x[1]).map(x=>'<tr><th>'+escHtml(x[0])+'</th><td>'+escHtml(x[1])+'</td></tr>').join('');
 const researchItems=(Array.isArray(research?.items)?research.items:[]).map(x=>'<article class="info"><h3>'+escHtml(x[0])+'</h3><p>'+escHtml(x[1])+'</p></article>').join('');
 const admissionItems=(Array.isArray(ar?.items)?ar.items:[]).map(x=>'<article class="info"><h3>'+escHtml(x[0])+'</h3><p>'+escHtml(x[1])+'</p></article>').join('');
 const admissionTablesPdf=(Array.isArray(ar?.tables)?ar.tables:[]).filter(t=>t&&typeof t==='object').map(t=>'<h3>'+escHtml(t.title)+'</h3><table><thead><tr>'+(Array.isArray(t.columns)?t.columns:[]).map(c=>'<th>'+escHtml(c)+'</th>').join('')+'</tr></thead><tbody>'+(Array.isArray(t.rows)?t.rows:[]).filter(Array.isArray).map(row=>'<tr>'+row.map(cell=>'<td>'+escHtml(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table>').join('');
 const localRows=[['選抜方式・入試科目',d.selection],['内申・選抜基準',d.criteria],['自分用メモ・質問',d.notes],['確認した公式情報',d.sources]].filter(x=>x[1]).map(x=>'<article class="info"><h3>'+escHtml(x[0])+'</h3><p>'+escHtml(x[1])+'</p></article>').join('');
 const sourceList=[];
 const addSource=(label,url)=>{const href=safeUrl(url);if(href&&!sourceList.some(x=>x.url===href))sourceList.push({label,url:href})};
 addSource('学校公式サイト',d.official||p.official||school.url);
 addSource('偏差値の出典',d.deviationUrl||p.deviationUrl);
 (Array.isArray(research?.links)?research.links:[]).forEach(x=>addSource(x[0],x[1]));
 (Array.isArray(ar?.sources)?ar.sources:[]).forEach(x=>addSource(x[0],x[1]));
 const sources=sourceList.map(x=>'<li><a href="'+escHtml(x.url)+'">'+escHtml(x.label)+'</a><br><small>'+escHtml(x.url)+'</small></li>').join('');
 const dossierEventSource=(typeof events!=='undefined'&&Array.isArray(events))?events:[];
 const matchedEvents=dossierEventSource.filter(x=>x&&x.schoolName===school.name).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const eventHtml=matchedEvents.length?matchedEvents.map(x=>'<article class="info"><h3>'+escHtml(x.event||x.title||'学校イベント')+'</h3><p>'+escHtml([x.date,x.time,x.category,x.venue,x.notes].filter(Boolean).join(' ／ '))+'</p>'+(safeUrl(x.url)?'<p><a href="'+escHtml(safeUrl(x.url))+'">イベント公式案内 ↗</a></p>':'')+'</article>').join(''):'<p class="muted">アプリ内に登録された説明会・イベント情報はありません。最新日程は学校公式サイトで確認してください。</p>';
 const generated=new Date().toLocaleDateString('ja-JP');
 const html='<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escHtml(school.name)+'｜folio.exam 入試・学校ガイド</title><style>:root{--ink:#17181b;--muted:#6c7078;--line:#e5e5e7;--blue:#17181b;--pale:#f0f0f1;--paper:#f6f6f7}*{box-sizing:border-box}html{print-color-adjust:exact;-webkit-print-color-adjust:exact}body{margin:0;background:var(--paper);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",Meiryo,sans-serif;line-height:1.72;font-size:13px}.sheet{width:min(100%,900px);max-width:100%;min-width:0;margin:28px auto;background:#fff;padding:clamp(22px,5vw,46px);box-shadow:0 12px 40px #17191f10;overflow-wrap:anywhere}.cover{padding:25px 27px 22px;border:0;border-radius:16px;margin-bottom:25px;background:#17181b;color:#fff}.brand{font-size:10px;letter-spacing:2.2px;font-weight:850;color:#fff}.cover-label{display:inline-block;margin-top:24px;padding:5px 10px;border-radius:5px;background:var(--pale);color:var(--blue);font-size:10px;font-weight:800;letter-spacing:1px}h1{font-size:clamp(25px,4vw,32px);line-height:1.35;letter-spacing:-.8px;margin:13px 0 9px;overflow-wrap:anywhere;word-break:normal}.subline{color:var(--muted);font-size:12px}.cover-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:23px}.cover-grid>*{min-width:0}.cover-stat{min-width:0;padding:13px 15px;background:#2a2b30;border:1px solid #414247;border-radius:10px}.cover-stat span{display:block;color:#c4c5c9;font-size:10px}.cover-stat strong{display:block;min-width:0;font-size:14px;line-height:1.65;margin-top:3px;overflow-wrap:anywhere;word-break:normal}.intro{padding:14px 16px;background:#f1f1f2;border-left:3px solid #17181b;border-radius:0 9px 9px 0;color:#50535a;font-size:11px;line-height:1.8;margin:20px 0 27px}h2{display:flex;flex-wrap:wrap;align-items:center;gap:10px;min-width:0;font-size:18px;overflow-wrap:anywhere;letter-spacing:-.3px;margin:31px 0 13px;padding-bottom:10px;border-bottom:1px solid var(--line);break-after:avoid}h2 .num{font-size:10px;letter-spacing:1px;color:#777b82;font-weight:850}table{width:100%;max-width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;font-size:11px;border:1px solid var(--line);border-radius:9px;overflow:hidden}th,td{text-align:left;padding:9px 11px;border-bottom:1px solid var(--line);vertical-align:top;overflow-wrap:anywhere}tr:last-child th,tr:last-child td{border-bottom:0}th{width:27%;background:#f1f1f2;color:#555960;font-weight:700}.info{min-width:0;padding:13px 15px;border:1px solid var(--line);border-radius:9px;margin:9px 0;break-inside:auto}.info h3{font-size:12px;margin:0 0 5px;color:#26344b}.info p{margin:0;white-space:pre-wrap;font-size:11px;line-height:1.75;color:#4d5869;overflow-wrap:anywhere;word-break:normal}.admission .info{border-left:3px solid #17181b;background:#f8f8f9}.muted,small{color:var(--muted);font-size:10px}ul{padding-left:18px}li{margin:9px 0;overflow-wrap:anywhere;font-size:10px}a{color:#17181b;overflow-wrap:anywhere;text-decoration-thickness:1px;text-underline-offset:2px}.notice{margin-top:24px;padding:14px 16px;background:#f3f3f4;border:1px solid var(--line);border-radius:11px;font-size:10px;line-height:1.8;color:#555960}.notice strong{color:var(--ink)}.footer{border-top:1px solid var(--line);margin-top:28px;padding-top:12px;display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:space-between;color:#8a93a2;font-size:9px;overflow-wrap:anywhere}.actions{max-width:900px;margin:14px auto;display:flex;gap:8px;justify-content:flex-end;align-items:center}.actions button{border:1px solid #202b40;background:#202b40;color:#fff;padding:11px 16px;border-radius:8px;font-weight:750}.actions button.secondary{background:#fff;color:#202b40}.actions span{margin-right:auto;color:#667085;font-size:11px}@media(max-width:640px){.sheet{width:100%;margin:0;padding:20px 14px;box-shadow:none}.cover{padding:22px 17px 18px;border-radius:13px}.cover-grid{grid-template-columns:1fr}.cover-stat{padding:11px 12px}h1{font-size:25px}.actions{padding:10px 14px;flex-wrap:wrap}.actions span{flex:1 1 100%}}@page{size:A4 portrait;margin:13mm}@media print{body{background:#fff;font-size:10.5px}.sheet{width:auto;max-width:none;margin:0;padding:0;box-shadow:none}.actions{display:none}.cover{padding:7mm 7mm 6mm;margin-bottom:7mm;break-inside:avoid-page}h1{font-size:27px}h2{margin-top:9mm;break-after:avoid-page}.info{break-inside:auto}.info h3{break-after:avoid-page}tr{break-inside:avoid-page}a{color:#17181b;text-decoration:none}.footer{break-inside:avoid-page}}</style></head><body><div class="actions"><span>A4縦・印刷画面からPDF保存。長文は自動で折り返します。</span><button onclick="downloadPdf()">PDFとして保存・印刷</button><button class="secondary" onclick="downloadHtmlFile()">資料ファイルを保存</button><button class="secondary" onclick="window.close()">閉じる</button></div><main class="sheet"><header class="cover"><div class="brand">FOLIO.EXAM　/　SCHOOL DOSSIER</div><div class="cover-label">HIGH SCHOOL ADMISSION GUIDE</div><h1>'+escHtml(school.name)+'</h1><div class="subline">'+escHtml(school.type||'学校区分未確認')+'　・　資料作成日 '+generated+'　・　個別学校レポート</div><div class="cover-grid"><div class="cover-stat"><span>所在地</span><strong>'+escHtml(val(d.address,p.address||school.place))+'</strong></div><div class="cover-stat"><span>偏差値の目安</span><strong>'+escHtml(val(d.deviation,p.deviationLabel))+'</strong></div></div></header><p class="intro">学校選び・入試準備に使うための保存用資料です。学校の基本情報、教育内容、推薦・併願基準、イベント、公式資料を一冊に整理しています。未確認項目は未登録として表示し、推測による補完はしていません。</p><h2><span class="num">01</span>学校プロフィール</h2><table>'+facts+'</table><h2><span class="num">02</span>教育内容・学校の特色</h2>'+(researchItems||'<p class="muted">詳細調査データは未登録です。</p>')+'<h2><span class="num">03</span>推薦・併願・一般入試ガイド</h2><p class="muted">'+(ar?'対象年度：'+escHtml(ar.year)+' ／ '+escHtml(ar.status):'学校別の年度情報は未登録です。')+'</p><div class="admission">'+(admissionItems||'<p class="muted">学校別の入試情報は未登録です。数値基準を推測で補っていません。</p>')+admissionTablesPdf+'</div><h2><span class="num">04</span>説明会・イベント日程</h2>'+eventHtml+'<h2><span class="num">05</span>個人メモ・確認事項</h2>'+(localRows||'<p class="muted">個別メモはありません。</p>')+'<h2><span class="num">06</span>公式資料・出典</h2>'+(sources?'<ul>'+sources+'</ul>':'<p class="muted">登録済みの公式リンクはありません。学校公式サイトから最新資料を確認してください。</p>')+'<div class="notice"><strong>必ずご確認ください</strong><br>推薦・併願優遇の基準は年度・コース・入試方式で異なります。内申の対象学期、加点、欠席条件、入試相談の要否は最新募集要項と中学校の先生に確認してください。偏差値や過年度合格者平均は合格最低点・合格保証ではありません。個人メモは学校公式情報ではありません。<br><br>folio.exam は学校・自治体の公式サービスではありません。</div><div class="footer"><span>FOLIO.EXAM / SCHOOL DOSSIER</span><span>Generated '+generated+'</span></div></main><script>function downloadPdf(){window.print()}function downloadHtmlFile(){const blob=new Blob(["\\ufeff",document.documentElement.outerHTML],{type:"text/html;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=(document.title||"folio.exam_学校資料")+".html";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}<\/script></body></html>'
 const fileBase=String(school.name||'school').replace(/[\\/:*?\"<>|]/g,'_').replace(/\s+/g,'_');
 const downloadHtml=()=>{const blob=new Blob(["\\ufeff",html],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='folio.exam_'+fileBase+'_学校資料.html';a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),120000)};
 // The tab was reserved at the beginning of this click; now populate it.
 try{
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
 }catch(error){
  try{printWindow.close()}catch(closeError){}
  alert('資料画面を表示できませんでした。ページを再読み込みして、もう一度お試しください。');
  console.error('folio.exam dossier export error',error);
 }
 }catch(buildError){
  console.error('folio.exam dossier build error',buildError);
  const safeErrorText=String((buildError&&buildError.name?buildError.name+': ':'')+(buildError&&buildError.message?buildError.message:buildError)).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  try{
   const safeName=String(school.name||'学校資料').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
   printWindow.document.open();
   printWindow.document.write('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+safeName+'｜folio.exam</title><body style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:28px;line-height:1.8;color:#17181b"><h1>'+safeName+'</h1><p>資料の詳細生成中にエラーが発生しました。</p><p style="padding:12px;background:#f1f1f2;border-radius:8px;overflow-wrap:anywhere"><strong>エラー情報：</strong>'+safeErrorText+'</p><p>この情報を開発側で確認して修正します。画面を閉じずにエラー情報をお知らせください。</p><button onclick="window.print()">印刷・PDF保存</button></body></html>');
   printWindow.document.close();
  }catch(fallbackError){console.error('folio.exam dossier fallback error',fallbackError)}
 }
}
function saveSchoolDetail(){const active=getActiveSchoolDetail();const id=String(active?.id??active?.schoolCode??'');if(!id)return;const keys=['postal','address','phone','fax','kind','gender','deviation','deviationSource','deviationUrl','access','official','map','courses','selection','criteria','tuition','ict','commute','features', 'sources','notes'];const d={...(schoolDetails[id]||schoolDetails[String(active?.schoolCode||'')]||{})};keys.forEach(k=>{const el=document.getElementById('sd_'+k);if(el)d[k]=el.value.trim()});schoolDetails[id]=d;if(active?.schoolCode)schoolDetails[String(active.schoolCode)]=d;save('schoolDetails',schoolDetails);schoolRenderCache.clear();compareDirectoryCache=null;renderSchools();renderCompare();alert('この学校の情報を保存しました。')}
function removeSchool(id){if(confirm('この学校を削除しますか？')){schools=schools.filter(s=>s.id!==id);save('schools',schools);render()}}
function renderGrades(){const term=document.getElementById('gradeTerm');if(term&&term.value!==gradeTerm)term.value=gradeTerm;document.getElementById('gradeInputs').innerHTML=allSubjects.map(s=>'<div class="field"><label>'+s+'</label><input type="number" min="1" max="5" id="g_'+s+'" value="'+(grades[s]??'')+'" placeholder="1〜5"></div>').join('');const vals=allSubjects.map(s=>Number(grades[s])).filter(Boolean);document.getElementById('gradeSummary').textContent=(gradeTerm?esc(gradeTerm)+' ・ ':'')+(vals.length?'入力済み '+vals.length+'/9教科 ・ 9教科合計 '+vals.reduce((a,b)=>a+b,0)+'点（未入力教科を含みません）':'評定を入力すると合計を表示します。')}
function saveGrades(){const next={};for(const s of allSubjects){const el=document.getElementById('g_'+s);const v=el?el.value:'';if(v!==''){if(!Number.isInteger(Number(v))||Number(v)<1||Number(v)>5){alert(s+'は1〜5の整数で入力してください。');return false}next[s]=Number(v)}}grades=next;gradeTerm=document.getElementById('gradeTerm')?.value.trim()||'';save('grades',grades);try{localStorage.setItem('folioExam_gradeTerm',gradeTerm)}catch(error){console.error('folio.exam: 学期ラベルの保存に失敗しました',error)}renderGrades();updateHome();alert('成績を保存しました。');return true}
function renderMocks(){
 const rows=document.getElementById('mockRows');if(!rows)return;
 const ordered=mocks.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(Number(b.id)||0)-(Number(a.id)||0));
 rows.innerHTML=ordered.length?ordered.map(m=>'<tr><td>'+esc(m.date||'—')+'</td><td>'+esc(m.name)+'</td>'+subjects.map(s=>'<td>'+esc(m.scores?.[s]??'—')+'</td>').join('')+'<td><strong>'+esc(m.total??'—')+'</strong></td><td>'+esc(m.dev||'—')+'</td><td><button class="btn light" onclick="removeMock('+Number(m.id)+')">削除</button></td></tr>').join(''):'<tr><td colspan="10" class="empty">まだ記録がありません。</td></tr>';
 const recent=document.getElementById('recentMocks');
 if(recent)recent.innerHTML=ordered.length?ordered.slice(0,3).map(m=>'<div class="item"><span>'+esc(m.name)+'<br><span class="muted">'+esc(m.date||'日付未入力')+'</span></span><strong>'+esc(m.total??'—')+'点</strong></div>').join(''):'<div class="empty">模試の結果を記録すると、ここに表示されます。</div>';
}
function addMock(){const name=document.getElementById('mockName').value.trim();if(!name)return alert('模試名を入力してください。');const scores={};for(const s of subjects){const el=document.getElementById('m_'+s);const v=el?el.value:'';if(v===''||!Number.isInteger(Number(v))||Number(v)<0||Number(v)>100){alert(s+'の点数は0〜100の整数で入力してください。');return false}scores[s]=Number(v)}const devRaw=document.getElementById('mockDev').value.trim();if(devRaw!==''&&(!Number.isFinite(Number(devRaw))||Number(devRaw)<0||Number(devRaw)>100)){alert('偏差値は0〜100の範囲で入力してください。');return false}const m={id:Date.now(),name,date:document.getElementById('mockDate').value,scores,total:Object.values(scores).reduce((a,b)=>a+b,0),dev:devRaw,memo:document.getElementById('mockMemo').value};mocks.push(m);save('mocks',mocks);document.getElementById('mockName').value='';document.getElementById('mockMemo').value='';render();return true}
function removeMock(id){if(confirm('この模試記録を削除しますか？')){mocks=mocks.filter(m=>m.id!==id);save('mocks',mocks);render()}}
function renderAnalysis(){
 const el=document.getElementById('subjectBars');if(!el)return;
 if(!mocks.length){el.innerHTML='<div class="empty">模試を記録すると、合計点の推移と教科別スコアを確認できます。</div>';return}
 const ordered=mocks.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||'')||(Number(a.id)||0)-(Number(b.id)||0));
 const valid=ordered.filter(m=>m.scores&&subjects.every(s=>Number.isFinite(Number(m.scores[s]))));
 if(!valid.length){el.innerHTML='<div class="empty">有効な5教科の得点データがありません。模試記録を確認してください。</div>';return}
 const latest=valid[valid.length-1],previous=valid.length>1?valid[valid.length-2]:null;
 const totals=valid.map(m=>Number(m.total)||subjects.reduce((n,s)=>n+Number(m.scores[s]||0),0));
 const latestTotal=totals[totals.length-1],average=totals.reduce((n,v)=>n+v,0)/totals.length,best=Math.max(...totals);
 const delta=previous?latestTotal-totals[totals.length-2]:null;
 const recent=valid.slice(-8),recentTotals=totals.slice(-8),chartW=620,chartH=230,left=42,right=18,top=22,bottom=192;
 const x=i=>recent.length<=1?(left+right+chartW-right)/2:left+i*(chartW-left-right)/Math.max(1,recent.length-1);
 const y=v=>bottom-(Math.max(0,Math.min(500,v))/500)*(bottom-top);
 const path=recentTotals.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
 const grid=[0,100,200,300,400,500].map(v=>'<g><line x1="'+left+'" y1="'+y(v)+'" x2="'+(chartW-right)+'" y2="'+y(v)+'" stroke="#e8e9eb" stroke-width="1"/><text x="'+(left-8)+'" y="'+(y(v)+3)+'" text-anchor="end" fill="#858991" font-size="9">'+v+'</text></g>').join('');
 const points=recent.map((m,i)=>'<circle cx="'+x(i).toFixed(1)+'" cy="'+y(recentTotals[i]).toFixed(1)+'" r="4.5" fill="#22242a" stroke="#fff" stroke-width="2"><title>'+esc(m.name)+'：'+recentTotals[i]+'点</title></circle>').join('');
 const dates=recent.map((m,i)=>'<text x="'+x(i).toFixed(1)+'" y="216" text-anchor="middle" fill="#777b84" font-size="9">'+esc((m.date||'日付未設定').slice(5).replace('-','/'))+'</text>').join('');
 const deltaText=delta===null?'比較データなし':(delta>0?'+':'')+delta+'点';
 const subjectRows=subjects.map(s=>{
  const score=Math.max(0,Math.min(100,Number(latest.scores[s])||0));
  const history=valid.length>1?'<small class="analysis-subject-delta">'+((Number(latest.scores[s])-(Number(previous.scores[s])||0))>0?'+':'')+(Number(latest.scores[s])-(Number(previous.scores[s])||0))+'点（前回比）</small>':'';
  return '<div class="barrow"><span>'+s+'</span><div class="bar"><i style="width:'+score+'%"></i></div><strong>'+score+'点</strong>'+history+'</div>';
 }).join('');
 const historyRows=valid.slice().reverse().slice(0,5).map(m=>{
  const total=Number(m.total)||subjects.reduce((n,s)=>n+Number(m.scores[s]||0),0);
  return '<div class="item"><span><strong>'+esc(m.name)+'</strong><br><span class="muted">'+esc(m.date||'日付未入力')+'</span></span><strong>'+total+' / 500点</strong></div>';
 }).join('');
 el.innerHTML=
  '<div class="grid analysis-kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-bottom:16px">'+
  '<div class="card"><div class="small">最新の合計</div><div class="metric">'+latestTotal+'<span class="small"> / 500</span></div></div>'+
  '<div class="card"><div class="small">前回との変化</div><div class="metric">'+deltaText+'</div></div>'+
  '<div class="card"><div class="small">記録平均との差</div><div class="metric">'+(latestTotal-average>=0?'+':'')+(latestTotal-average).toFixed(1)+'<span class="small"> 点</span></div></div></div>'+
  '<h3 class="section-title">5教科合計の推移</h3>'+
  (valid.length>1?'<div style="width:100%;overflow:hidden"><svg viewBox="0 0 '+chartW+' '+chartH+'" role="img" aria-label="模試の5教科合計点の推移" style="display:block;width:100%;height:auto;max-width:760px">'+grid+'<path d="'+path+'" fill="none" stroke="#25272d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+points+dates+'</svg></div><p class="small">直近'+recent.length+'件を表示。最高 '+best+'点 ／ 平均 '+average.toFixed(1)+'点</p>':'<div class="notice">模試を2件以上記録すると、ここに合計点の推移が表示されます。現在は1件の記録を表示しています。</div>')+
  '<h3 class="section-title" style="margin-top:22px">最新の教科別スコア</h3>'+
  subjectRows+'<p class="small">対象：'+esc(latest.name)+'（'+esc(latest.date||'日付未入力')+'）'+(previous?' ・ 教科別の前回比を表示':'')+'</p>'+
  '<h3 class="section-title" style="margin-top:22px">最近の模試記録</h3>'+
  '<div class="list">'+historyRows+'</div>';
}
function renderEventSchoolOptions(){
 const make=(id,placeholder)=>{const el=document.getElementById(id);if(!el)return;const selected=el.value;el.innerHTML='<option value="">'+placeholder+'</option>'+schools.slice().sort((a,b)=>a.name.localeCompare(b.name,'ja')).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');if([...el.options].some(o=>o.value===selected))el.value=selected};
 make('eventSchool','学校を選択（任意）');make('eventFilterSchool','すべての高校');
}
function addEvent(){
 const name=document.getElementById('eventName').value.trim(),date=document.getElementById('eventDate').value;
 if(!name||!date)return alert('イベント名と開催日を入力してください。');
 const schoolId=document.getElementById('eventSchool').value,school=schools.find(x=>String(x.id)===String(schoolId));
 const url=document.getElementById('eventUrl').value.trim();
 if(url&&!/^https?:\/\//i.test(url))return alert('公式案内URLは https:// または http:// から入力してください。');
 events.push({id:Date.now(),name,date,type:document.getElementById('eventType').value,schoolId:school?school.id:null,schoolName:school?school.name:'学校未指定',time:document.getElementById('eventTime').value||'',venue:document.getElementById('eventVenue').value.trim(),url,note:document.getElementById('eventNote').value.trim(),createdAt:new Date().toISOString()});
 save('events',events);
 ['eventName','eventDate','eventTime','eventVenue','eventUrl','eventNote'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=''});
 renderEvents();
}
let schoolCalendarView=new Date();
function shiftSchoolCalendarMonth(delta){
 schoolCalendarView=new Date(schoolCalendarView.getFullYear(),schoolCalendarView.getMonth()+Number(delta||0),1);
 renderSchoolEventCalendar();
}
function renderSchoolEventCalendar(){
 const root=document.getElementById('schoolEventCalendar');if(!root)return;
 const label=document.getElementById('schoolCalendarMonth'),year=schoolCalendarView.getFullYear(),month=schoolCalendarView.getMonth();
 if(label)label.textContent=year+'年'+(month+1)+'月';
 const firstDay=new Date(year,month,1).getDay(),daysInMonth=new Date(year,month+1,0).getDate();
 const monthPrefix=year+'-'+String(month+1).padStart(2,'0')+'-';
 const monthEvents=events.filter(e=>String(e.date||'').startsWith(monthPrefix)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
 const byDate=new Map();monthEvents.forEach(e=>{if(!byDate.has(e.date))byDate.set(e.date,[]);byDate.get(e.date).push(e)});
 const weekdays=['日','月','火','水','木','金','土'];
 let markup=weekdays.map(day=>'<div class="school-calendar-weekday">'+day+'</div>').join('');
 for(let i=0;i<firstDay;i++)markup+='<div class="school-calendar-cell is-empty" aria-hidden="true"></div>';
 const today=localDateISO();
 for(let day=1;day<=daysInMonth;day++){
  const date=monthPrefix+String(day).padStart(2,'0'),items=byDate.get(date)||[];
  const classes='school-calendar-cell'+(items.length?' has-events':'')+(date===today?' is-today':'');
  const eventMarkup=items.slice(0,2).map(e=>'<div class="school-calendar-event" title="'+esc((e.time?e.time+' ':'')+e.name)+'">'+(e.time?'<b>'+esc(e.time)+'</b> ':'')+esc(e.name)+'</div>').join('');
  const more=items.length>2?'<div class="school-calendar-more">+'+(items.length-2)+'件</div>':'';
  markup+='<div class="'+classes+'"><span class="school-calendar-day-number">'+day+'</span>'+eventMarkup+more+'</div>';
 }
 root.innerHTML=markup;
}
function renderEvents(){
 const el=document.getElementById('eventRows');if(!el)return;
 const from=document.getElementById('eventFilterFrom')?.value||'',to=document.getElementById('eventFilterTo')?.value||'',type=document.getElementById('eventFilterType')?.value||'',schoolId=document.getElementById('eventFilterSchool')?.value||'',query=(document.getElementById('eventFilterQuery')?.value||'').trim().toLocaleLowerCase('ja'),sort=document.getElementById('eventSort')?.value||'asc';
 const filtered=events.filter(e=>(!from||e.date>=from)&&(!to||e.date<=to)&&(!type||e.type===type)&&(!schoolId||String(e.schoolId||'')===schoolId)&&(!query||[e.name,e.schoolName,e.venue,e.note,e.type].some(v=>String(v||'').toLocaleLowerCase('ja').includes(query)))).sort((a,b)=>(a.date||'').localeCompare(b.date||'')*(sort==='desc'?-1:1)||String(a.time||'').localeCompare(String(b.time||'')));
 const count=document.getElementById('eventResultCount');if(count)count.textContent=filtered.length+'件';
 el.innerHTML=filtered.map(e=>'<div class="item"><span style="min-width:0;flex:1"><strong>'+esc(e.date)+' '+esc(e.time||'')+'｜'+esc(e.name)+'</strong>'+(e.autoGenerated?' <span class="tag">志望校連動</span>':'')+'<br><span class="muted">'+esc(e.schoolName||'学校未指定')+' ・ '+esc(e.type||'その他')+(e.venue?' ・ '+esc(e.venue):'')+(e.schoolRole?' ・ '+esc(e.schoolRole):'')+'</span>'+(e.note?'<br><span class="small">'+esc(e.note)+'</span>':'')+(e.url?'<br><a href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer">公式案内を確認 ↗</a>':'')+(e.autoGenerated?'<br><span class="small muted">志望校・候補校の登録に連動した予定です。学校の位置づけを未設定にすると非表示になります。</span>':'')+'</span>'+(e.autoGenerated?'':'<button class="btn light" onclick="removeEvent('+Number(e.id)+')">削除</button>')+'</div>').join('')||'<div class="empty">条件に合うイベントはありません。志望校・候補校を登録するか、イベントを手動登録してください。</div>';
 renderSchoolEventCalendar();
}
function removeEvent(id){if(confirm('このイベントを削除しますか？')){events=events.filter(e=>e.id!==id);save('events',events);renderEvents()}}
let examTargetDate=(()=>{try{return localStorage.getItem('folioExam_targetDate')||''}catch(error){return ''}})();
function setExamTargetDate(value){examTargetDate=value;try{localStorage.setItem('folioExam_targetDate',value)}catch(error){console.error('入試予定日の保存に失敗しました',error)}updateHome()}
function setFirstChoice(id){schools=schools.map(s=>({...s,firstChoice:sameSchoolIdentity(s,id),role:sameSchoolIdentity(s,id)?'第一志望':(s.role==='第一志望'?'併願校':s.role)}));syncShortlistSchoolEvents();save('schools',schools);renderSchools();renderPortfolio();updateHome();if(typeof activeSchoolDetailId!=='undefined'&&sameSchoolIdentity(getActiveSchoolDetail(),id))renderSchoolDetail()}
function setSchoolRole(id,role){const nextRole=role==='未設定'?'':role;schools=schools.map(s=>{if(sameSchoolIdentity(s,id))return {...s,role:nextRole,firstChoice:nextRole==='第一志望'};if(nextRole==='第一志望'&&(s.firstChoice||s.role==='第一志望'))return {...s,firstChoice:false,role:'併願校'};return s});syncShortlistSchoolEvents();save('schools',schools);renderSchools();renderPortfolio();updateHome();if(typeof activeSchoolDetailId!=='undefined'&&sameSchoolIdentity(getActiveSchoolDetail(),id))renderSchoolDetail();if(document.getElementById('page-schedule')?.classList.contains('active')){renderEventSchoolOptions();renderEvents()}}
function renderPortfolio(){const $=id=>document.getElementById(id);if(!$('portfolioSummary'))return;const first=schools.find(s=>s.firstChoice||s.role==='第一志望'),pending=applications.filter(a=>a.status!=='完了'),latest=mocks.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''))[0],gradeCount=allSubjects.filter(s=>grades[s]!==undefined&&grades[s]!==null&&grades[s]!=='').length;const kpis=[['登録高校',schools.length,'校'],['志望・候補・併願校',schools.filter(s=>s.firstChoice||['候補校','併願校','安全校'].includes(s.role)).length,'校'],['未完了手続き',pending.length,'件'],['内申入力',gradeCount,'/ 9教科']];$('portfolioSummary').innerHTML=kpis.map(x=>'<div class="portfolio-kpi"><span>'+x[0]+'</span><strong>'+x[1]+'</strong><small>'+x[2]+'</small></div>').join('');const ordered=schools.slice().sort((a,b)=>{const rank={'第一志望':0,'候補校':1,'併願校':2,'安全校':3,'検討中':4};return (rank[a.firstChoice?'第一志望':a.role||'検討中']??3)-(rank[b.firstChoice?'第一志望':b.role||'検討中']??3)||a.name.localeCompare(b.name,'ja')});$('portfolioSchools').innerHTML=ordered.length?ordered.slice(0,2).map(s=>{const role=s.firstChoice?'第一志望':s.role||'未設定';return '<div class="portfolio-school-row"><div><div class="portfolio-school-name">'+esc(s.name)+'</div><div class="portfolio-school-meta">'+esc(s.place||'所在地未確認')+' ・ '+esc(s.type||'区分未設定')+'</div></div><div class="portfolio-school-controls"><select aria-label="'+esc(s.name)+'の位置づけ" onchange="setSchoolRole('+s.id+',this.value)"><option value="未設定" '+(role==='未設定'?'selected':'')+'>未設定</option><option value="第一志望" '+(role==='第一志望'?'selected':'')+'>第一志望</option><option value="候補校" '+(role==='候補校'?'selected':'')+'>候補校</option><option value="併願校" '+(role==='併願校'?'selected':'')+'>併願校</option><option value="安全校" '+(role==='安全校'?'selected':'')+'>安全校</option><option value="検討中" '+(role==='検討中'?'selected':'')+'>検討中</option></select></div></div>'}).join('')+(ordered.length>2?'<div class="portfolio-more-note">ほか '+(ordered.length-2)+' 校は「学校一覧」から確認できます。</div>':''):'<div class="portfolio-empty">高校を登録すると、第一志望・併願校・安全校を整理できます。</div>';const appRows=pending.slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||''));$('portfolioApplications').innerHTML=appRows.length?appRows.slice(0,2).map(a=>'<div class="portfolio-data-row"><span>'+esc(a.date||'日程未設定')+'</span><b>'+esc(a.name)+' ・ '+esc(a.status||'未着手')+'</b></div>').join(''):'<div class="portfolio-empty">未完了の手続きはありません。手続き管理から登録できます。</div>';const score=latest?'<div class="portfolio-data-row"><span>最新模試</span><b>'+esc(latest.name)+' ・ '+Number(latest.total||0)+'点</b></div>':'<div class="portfolio-empty">模試を登録すると最新結果がここに表示されます。</div>';const g='<div class="portfolio-data-row"><span>内申入力</span><b>'+gradeCount+'/9教科</b></div>';const target='<div class="portfolio-data-row"><span>第一志望</span><b>'+(first?esc(first.name):'未設定')+'</b></div>';$('portfolioResults').innerHTML=target+g+score;const today=localDateISO(),dates=[...events.filter(e=>e.date&&e.date>=today).map(e=>({...e,kind:e.autoGenerated?'学校イベント':'予定'})),...applications.filter(a=>a.date&&a.date>=today&&a.status!=='完了').map(a=>({...a,kind:'手続き'}))].sort((a,b)=>a.date.localeCompare(b.date));$('portfolioDates').innerHTML=dates.length?dates.slice(0,2).map(e=>'<div class="portfolio-data-row"><span>'+esc(e.date)+'</span><b>'+esc(e.name)+' ・ '+(e.schoolName?esc(e.schoolName)+' ・ ':'')+e.kind+'</b></div>').join(''):'<div class="portfolio-empty">予定を登録すると、締切順にここへ表示します。</div>'}
function updateHome(){renderPortfolio();const $=id=>document.getElementById(id),first=schools.find(s=>s.firstChoice)||null,core=subjects.map(s=>grades[s]).filter(v=>v!==undefined&&v!==null&&v!=='');if($('homeGrade'))$('homeGrade').textContent=core.length===5?core.reduce((a,b)=>a+Number(b),0):'—';if($('homeMocks'))$('homeMocks').textContent=mocks.length;const pending=tasks.filter(t=>!t.done);if($('homeTaskCount'))$('homeTaskCount').textContent=pending.length;if($('homeAppCount'))$('homeAppCount').textContent=applications.filter(a=>a.status!=='完了').length;if($('homeFirstChoice'))$('homeFirstChoice').textContent='第一志望校：'+(first?first.name:'未設定');const defaultExamTargetDate=first&&String(first.place||first.address||'').startsWith('神奈川県')&&String(first.type||'').includes('公立')?'2027-02-16':'';const effectiveExamTargetDate=examTargetDate||defaultExamTargetDate;if($('examTargetDate')&&$('examTargetDate').value!==effectiveExamTargetDate)$('examTargetDate').value=effectiveExamTargetDate;if($('homeCountdown')&&$('homeCountdownDate')){if(effectiveExamTargetDate){const target=new Date(effectiveExamTargetDate+'T00:00:00'),now=new Date(),todayDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()),days=Math.ceil((target-todayDate)/86400000);$('homeCountdown').textContent=days>=0?'あと '+days+' 日':Math.abs(days)+' 日経過';$('homeCountdownDate').textContent=target.toLocaleDateString('ja-JP',{year:'numeric',month:'long',day:'numeric'})+(examTargetDate?'':'（神奈川県公立高校・共通選抜の予定日）')}else{$('homeCountdown').textContent='日程未設定';$('homeCountdownDate').textContent='入試予定日を設定すると表示します'}}const today=localDateISO(),rank={高:0,中:1,低:2},ordered=pending.slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')).sort((a,b)=>(rank[a.priority||'中']??1)-(rank[b.priority||'中']??1));if($('homeTodayTasks'))$('homeTodayTasks').innerHTML=ordered.length?ordered.slice(0,5).map(t=>'<div class="home-task-row"><span class="task-check" onclick="toggleTask('+t.id+',true)" role="button" tabindex="0">○</span><div class="home-task-copy"><strong>'+esc(t.name)+'</strong><small>'+esc(t.subject||'その他')+' ・ '+(t.date?esc(t.date):'期限未設定')+' ・ '+(Number(t.minutes)||30)+'分</small></div><span class="priority-pill p-'+(t.priority||'中')+'">'+(t.priority||'中')+'</span></div>').join(''):'<div class="empty">未完了タスクはありません。新しい学習計画を登録しましょう。</div>';const readiness=[['志望校の登録',schools.length>0,'schools'],['第一志望の設定',!!first,'schools'],['内申9教科の入力',allSubjects.every(s=>grades[s]),'grades'],['模試結果の記録',mocks.length>0,'mocks'],['出願準備の登録',applications.length>0,'applications'],['公式資料の登録',sources.length>0,'sources']],count=readiness.filter(x=>x[1]).length;if($('homeReadiness'))$('homeReadiness').innerHTML='<div class="readiness-summary"><strong>'+count+' / '+readiness.length+'</strong><span>準備項目を登録済み</span></div><div class="readiness-track"><i style="width:'+(count/readiness.length*100)+'%"></i></div>'+readiness.map(x=>'<button class="readiness-row" onclick="showPage(\''+x[2]+'\')"><span class="'+(x[1]?'ready-dot':'todo-dot')+'">'+(x[1]?'✓':'＋')+'</span>'+x[0]+'<span>'+(x[1]?'完了':'未登録')+'</span></button>').join('');const future=[...events.filter(e=>e.date>=today).map(e=>({...e,kind:'予定'})),...applications.filter(a=>a.date&&a.date>=today&&a.status!=='完了').map(a=>({...a,kind:'出願'}))].sort((a,b)=>a.date.localeCompare(b.date));if($('homeUpcoming'))$('homeUpcoming').innerHTML=future.length?future.slice(0,5).map(e=>'<div class="home-task-row"><span class="date-chip">'+esc(e.date.slice(5).replace('-','/'))+'</span><div class="home-task-copy"><strong>'+esc(e.name)+'</strong><small>'+(e.autoGenerated?'志望校連動 ・ '+esc(e.schoolName||''):e.kind)+'</small></div></div>').join(''):'<div class="empty">今後の予定はありません。</div>';if($('recentMocks'))$('recentMocks').innerHTML=mocks.length?mocks.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,3).map(m=>'<div class="item"><span>'+esc(m.name)+'<br><span class="muted">'+esc(m.date||'日付未設定')+'</span></span><strong>'+m.total+'点</strong></div>').join(''):'<div class="empty">模試を記録すると推移を確認できます。</div>'}
document.getElementById('gradeInputs').innerHTML=allSubjects.map(s=>'<div class="field"><label>'+s+'</label><input type="number" min="1" max="5" id="g_'+s+'" placeholder="1〜5"></div>').join('');
document.getElementById('mockInputs').innerHTML=subjects.map(s=>'<div class="field"><label>'+s+'（100点満点）</label><input type="number" min="0" max="100" id="m_'+s+'" placeholder="点数"></div>').join('');

function compareResearchFor(s){return (typeof schoolResearchByCode!=='undefined'&&schoolResearchByCode?schoolResearchByCode[s.schoolCode]:null)||schoolResearch[schoolKey(s.name)]||{}}
function compareValue(s,key){const d=schoolDetails[String(s.id)]||{},p=compareResearchFor(s).profile||{};const map={所在地:d.address||p.address||s.address||s.place,郵便番号:d.postal||p.postal||s.postal,学校区分:d.kind||p.kind||s.type,偏差値:d.deviation||p.deviationLabel||p.deviation,男女区分:d.gender||p.gender,アクセス:d.access||p.access,電話番号:d.phone||p.phone,公式サイト:d.official||p.official||s.url};return map[key]||''}

function compareResearchGroupsFor(s){
 const items=(compareResearchFor(s).items||[]).filter(x=>Array.isArray(x)&&x.length>1&&String(x[1]||'').trim());
 const groups=[
  {name:'学科・コース・学び',test:/学科|コース|専攻|教育課程|カリキュラム|授業|学び|学習|進路|進学|大学|資格|検定|探究|理数|ICT|英語|プログラム|特進|選抜クラス/},
  {name:'入試・募集',test:/入試|選抜|募集|推薦|併願|専願|内申|合格|試験|出願|倍率|受験|特待生|募集人員|日程/},
  {name:'学費・支援制度',test:/学費|費用|授業料|納入|施設費|入学金|受験料|奨学|減免|支援制度|学納金|教材費/},
  {name:'部活動',test:/部活|クラブ|運動部|文化部|同好会/},
  {name:'学校生活・行事',test:/行事|イベント|説明会|オープン|文化祭|体育祭|学校生活|制服|食堂|施設|通学|アクセス|所在地/},
  {name:'学校の特色・その他',test:/.*/}
 ];
 const result={};
 const classify=label=>groups.slice(0,-1).find(g=>g.test.test(label))?.name||groups[groups.length-1].name;
 groups.forEach(g=>{const matched=items.filter(x=>classify(String(x[0]||''))===g.name);if(matched.length)result[g.name]=matched.map(x=>'【'+String(x[0])+'】 '+String(x[1])).join('\n')});
 return result;
}function renderSchoolDatabaseDetails(code,name){
 const school=schools.find(item=>code&&(String(item.schoolCode||'')===String(code)||String(item.id)===String(code)))||(!code?schools.find(item=>item.name===name):null);
 if(!school)return '<p class="school-db-no-detail">学校データを確認できませんでした。</p>';
 const basicLabels=['所在地','郵便番号','学校区分','偏差値','男女区分','アクセス','電話番号'];
 const facts=basicLabels.map(label=>({label,value:compareValue(school,label)})).filter(item=>item.value);
 const groups=compareResearchGroupsFor(school);
 const order=['学科・コース・学び','入試・募集','学費・支援制度','部活動','学校生活・行事','学校の特色・その他'];
 const research=compareResearchFor(school),links=Array.isArray(research.links)?research.links.filter(item=>Array.isArray(item)&&item[1]&&/^https:\/\//i.test(String(item[1]))):[];
 const basic=facts.length?'<section class="school-db-detail-group"><h4>基本情報</h4><dl>'+facts.map(item=>'<div><dt>'+esc(item.label)+'</dt><dd>'+esc(String(item.value))+'</dd></div>').join('')+'</dl></section>':'';
 const sections=order.filter(group=>groups[group]).map(group=>'<section class="school-db-detail-group"><h4>'+esc(group)+'</h4><p>'+esc(groups[group])+'</p></section>').join('');
 const sources=links.length?'<section class="school-db-detail-group"><h4>公式・参考リンク</h4><ul class="school-db-source-list">'+links.map(item=>'<li><a href="'+esc(String(item[1]))+'" target="_blank" rel="noopener noreferrer">'+esc(String(item[0]||'情報を確認する'))+' ↗</a></li>').join('')+'</ul></section>':'';
 const checked=research.checkedAt?'<p class="school-db-checked">個別調査の確認日：'+esc(research.checkedAt)+'</p>':'';
 const actions='<div class="school-db-detail-actions"><button type="button" class="btn light" onclick="openSchoolDetailByCode(\''+esc(school.schoolCode||'')+'\',\''+esc(school.name||'').replace(/'/g,'&#39;')+'\')">学校詳細ページを開く</button><button type="button" class="btn compare-school-add" onclick="toggleCompareBySchoolCode(this)" data-school-code="'+esc(school.schoolCode||'')+'" data-school-name="'+esc(school.name||'')+'">'+(compareIds.some(id=>String(id)===String(school.id))?'比較から外す':'＋ 志望校比較に追加')+'</button></div>';
 const content=basic+sections+sources+checked;
 return (content||'<p class="school-db-no-detail">この学校の個別登録データはまだありません。未登録項目は公式サイトで確認してください。</p>')+actions;
}
function loadSchoolDatabaseDetails(details,code,name){
 if(!details||!details.open||details.dataset.loaded==='true')return;
 const body=details.querySelector('.school-db-expanded-body');
 if(!body)return;
 body.innerHTML=renderSchoolDatabaseDetails(code,name);
 details.dataset.loaded='true';
}

function getCompareDirectoryIndex(){
 if(compareDirectoryCache&&compareDirectoryCache.schools===schools&&compareDirectoryCache.details===schoolDetails&&compareDirectoryCache.length===schools.length)return compareDirectoryCache.rows;
 const collator=new Intl.Collator('ja');
 const norm=value=>(typeof normalizeSchoolSearchText==='function'?normalizeSchoolSearchText(value):String(value||'').normalize('NFKC').toLocaleLowerCase('ja').replace(/[　\\s]+/g,''));
 const rows=schools.filter(s=>s&&typeof s==='object'&&s.name).map(s=>{
  const detail=schoolDetails[String(s.id)]||{},research=compareResearchFor(s),items=(research.items||[]).filter(x=>Array.isArray(x));
  const searchable=[s.name,s.place,s.address,s.type,s.schoolCode,...Object.values(detail).filter(v=>v!=null&&typeof v!=='object'),...items.flatMap(x=>x.slice(0,2))].join(' ');
  return {school:s,searchText:norm(searchable),detailCount:Object.keys(detail).filter(k=>detail[k]!=null&&String(detail[k]).trim()).length+items.filter(x=>String(x[1]||'').trim()).length};
 }).sort((a,b)=>collator.compare(a.school.name,b.school.name));
 compareDirectoryCache={schools,details:schoolDetails,length:schools.length,rows};
 return rows;
}
function showMoreCompareSchools(){compareResultLimit+=60;renderCompare()}
function renderCompare(){
 const box=document.getElementById('compareChecks');if(!box)return;
 const q=(document.getElementById('compareSearch')?.value||'').trim(),type=document.getElementById('compareType')?.value||'';
 const norm=value=>(typeof normalizeSchoolSearchText==='function'?normalizeSchoolSearchText(value):String(value||'').normalize('NFKC').toLocaleLowerCase('ja').replace(/[　\\s]+/g,''));
 const tokens=q.split(/[\\s　]+/).map(token=>norm(token.replace(/高校$/,'').replace(/高等学校$/,'').replace(/高等部$/,''))).filter(Boolean);
 const filterKey=type+'|'+tokens.join('|');if(filterKey!==compareLastFilter){compareLastFilter=filterKey;compareResultLimit=60}
 const chosen=compareIds.map(id=>schools.find(s=>String(s.id)===String(id))).filter(Boolean);
 const directory=getCompareDirectoryIndex();
 const filtered=directory.filter(x=>(!type||String(x.school.type||'').includes(type))&&tokens.every(token=>x.searchText.includes(token)));
 const visible=filtered.slice(0,compareResultLimit);
 const resultMeta=document.getElementById('compareResultMeta');if(resultMeta)resultMeta.textContent='該当 '+filtered.length.toLocaleString('ja-JP')+' 校 ／ 登録 '+directory.length.toLocaleString('ja-JP')+' 校';
 const count=document.getElementById('compareCount');if(count)count.textContent=chosen.length+' / 4校';
 const summary=document.getElementById('compareSummary');if(summary)summary.innerHTML='<div><strong>'+chosen.length+'</strong><span>比較中</span></div><div><strong>'+Math.max(0,4-chosen.length)+'</strong><span>あと追加可能</span></div><div><strong>'+schools.length+'</strong><span>登録高校</span></div>';
 const selected=document.getElementById('compareSelected');if(selected)selected.innerHTML=chosen.length?chosen.map((s,i)=>{const id=esc(String(s.id));return '<span class="compare-chip"><b>'+(i+1)+'</b><span class="compare-chip-name">'+esc(s.name)+'</span>'+(i?'<button type="button" onclick="event.preventDefault();event.stopPropagation();moveCompare(this.dataset.compareId,-1)" data-compare-id="'+id+'" aria-label="'+esc(s.name)+'を前へ">↑</button>':'')+(i<chosen.length-1?'<button type="button" onclick="event.preventDefault();event.stopPropagation();moveCompare(this.dataset.compareId,1)" data-compare-id="'+id+'" aria-label="'+esc(s.name)+'を後ろへ">↓</button>':'')+'<button type="button" onclick="event.preventDefault();event.stopPropagation();changeCompareSchool(this.dataset.compareId)" data-compare-id="'+id+'" aria-label="'+esc(s.name)+'を変更">変更</button><button type="button" onclick="event.preventDefault();event.stopPropagation();toggleCompare(this.dataset.compareId,false)" data-compare-id="'+id+'" aria-label="'+esc(s.name)+'を解除">×</button></span>'}).join(''):'<span class="small">まだ学校が選択されていません。</span>';
 box.innerHTML=visible.map(entry=>{const s=entry.school,id=esc(String(s.id)),isChosen=compareIds.some(value=>String(value)===String(s.id));return '<label class="compare-option '+(isChosen?'is-selected':'')+'"><input type="checkbox" data-compare-id="'+id+'" onchange="toggleCompare(this.dataset.compareId,this.checked)" '+(isChosen?'checked':'')+'><span class="compare-option-copy"><strong>'+esc(s.name)+'</strong><small>'+esc(s.place||'所在地未登録')+' ・ '+esc(s.type||'区分未登録')+'</small></span>'+(isChosen?'<em>比較中</em>':'<span class="compare-add">＋ 追加</span>')+'</label>'}).join('')||'<div class="empty">条件に一致する学校はありません。</div>';
 if(filtered.length>compareResultLimit)box.insertAdjacentHTML('beforeend','<button type="button" class="btn light compare-more-button" onclick="showMoreCompareSchools()">さらに表示（'+Math.min(60,filtered.length-compareResultLimit)+'校／残り'+(filtered.length-compareResultLimit)+'校）</button>');
 const rows=['所在地','郵便番号','学校区分','偏差値','男女区分','アクセス','電話番号','公式サイト'];
 const head=document.getElementById('compareHead'),body=document.getElementById('compareBody');
 if(!chosen.length){head.innerHTML='';body.innerHTML='<tr><td class="empty">上の一覧から比較したい学校を追加してください。</td></tr>';return}
 head.innerHTML='<tr><th>比較項目</th>'+chosen.map((s,i)=>'<th><span class="compare-school-index">候補 '+(i+1)+'</span><strong>'+esc(s.name)+'</strong><button class="compare-remove" type="button" onclick="toggleCompare(this.dataset.compareId,false)" data-compare-id="'+esc(String(s.id))+'">比較から外す</button></th>').join('')+'</tr>';
 const researchGroups=['学科・コース・学び','入試・募集','学費・支援制度','部活動','学校生活・行事','学校の特色・その他'];
 const presentGroups=researchGroups.filter(g=>chosen.some(s=>compareResearchGroupsFor(s)[g]));
 const basicRows=rows.map(label=>'<tr><th>'+esc(label)+'</th>'+chosen.map(s=>{const v=compareValue(s,label);if(label==='公式サイト'&&v&&/^https:\/\//i.test(v))return '<td><a href="'+esc(v)+'" target="_blank" rel="noopener noreferrer">公式サイトを開く ↗</a></td>';return '<td>'+(v?esc(String(v)):'<span class="compare-missing">未登録</span>')+'</td>'}).join('')+'</tr>').join('');
 const dataStatus='<tr><th>個別調査情報</th>'+chosen.map(s=>{const groups=compareResearchGroupsFor(s),n=Object.keys(groups).length;return '<td>'+(n?'<strong>'+n+'分野</strong> 登録':'<span class="compare-missing">個別情報は未登録</span>')+'</td>'}).join('')+'</tr>';
 const researchRows=presentGroups.map(group=>'<tr><th>'+esc(group)+'</th>'+chosen.map(s=>{const v=compareResearchGroupsFor(s)[group];return '<td>'+(v?'<div style="white-space:pre-line">'+esc(v)+'</div>':'<span class="compare-missing">未登録</span>')+'</td>'}).join('')+'</tr>').join('');
 const homeStation=window.FolioExamCompareRoute?window.FolioExamCompareRoute.get():'';
  const routeRow='<tr><th>自宅からの通学ルート</th>'+chosen.map(s=>{const address=compareValue(s,'所在地');const destination=[s.name,address].filter(Boolean).join(' ');return '<td>'+(homeStation?'<button type="button" class="btn light compare-route-open" data-route-destination="'+esc(destination)+'" data-route-school="'+esc(s.name)+'">地図でルートを見る ↗</button>':'<span class="compare-missing">出発地を登録してください</span>')+'</td>'}).join('')+'</tr>';
  const admissionRow='<tr><th>2027年度・入試加点制度</th>'+chosen.map(s=>{const info=window.FolioExamCompareAdmissions&&window.FolioExamCompareAdmissions.find(s);return '<td>'+(info?'<div style="white-space:pre-line">'+esc(info.detail)+'</div><div class="small"><a href="'+esc(info.source)+'" target="_blank" rel="noopener noreferrer">'+esc(info.label)+' ↗</a></div>':'<span class="compare-missing">学校別の加点情報は未登録</span>')+'</td>'}).join('')+'</tr>';
  const correspondenceRow='<tr><th>通信制高校・独自紹介</th>'+chosen.map(s=>{const profileId=getCorrespondenceProfileIdForText(s.name);return '<td>'+(profileId?'<button type="button" class="btn light" onclick="openCorrespondenceProfile(\''+profileId+'\')">詳しい学校紹介を見る ↗</button>':'<span class="compare-missing">専用紹介ページ対象外／未登録</span>')+'</td>'}).join('')+'</tr>';
  body.innerHTML='<tr class="compare-group-row"><th colspan="'+(chosen.length+1)+'">基本情報</th></tr>'+basicRows+correspondenceRow+routeRow+admissionRow+dataStatus+(researchRows?'<tr class="compare-group-row"><th colspan="'+(chosen.length+1)+'">学校情報</th></tr>'+researchRows:'');
}
function bindCompareControls(){
 // Direct handlers on generated controls avoid lost delegated events.
 if(document.documentElement.dataset.compareControlsBound==='true')return;
 document.documentElement.dataset.compareControlsBound='true';
}
function toggleCompare(id,on){const key=String(id);if(on){if(compareIds.some(x=>String(x)===key))return;if(compareIds.length>=4){alert('比較できるのは最大4校です。先に選択中の学校を解除してください。');renderCompare();return}const school=schools.find(s=>String(s.id)===key);if(!school)return;compareIds.push(school.id)}else compareIds=compareIds.filter(x=>String(x)!==key);save('compareIds',compareIds);renderCompare();if(typeof activeSchoolDetailId!=='undefined'&&String(activeSchoolDetailId)===key)renderSchoolDetail()}
function toggleCompareBySchoolCode(button){
 const code=button?.dataset?.schoolCode||'',name=button?.dataset?.schoolName||'';
 const school=schools.find(item=>code&&String(item.schoolCode||'')===String(code))||schools.find(item=>String(item.name||'')===String(name));
 if(!school)return;
 toggleCompare(school.id,!compareIds.some(id=>String(id)===String(school.id)));
 renderSchools();
}
function clearCompare(){if(!compareIds.length)return;if(!confirm('比較中の学校をすべて解除しますか？'))return;compareIds=[];save('compareIds',compareIds);renderCompare()}
function selectVisibleCompare(){const q=(document.getElementById('compareSearch')?.value||'').trim(),type=document.getElementById('compareType')?.value||'',norm=value=>(typeof normalizeSchoolSearchText==='function'?normalizeSchoolSearchText(value):String(value||'').normalize('NFKC').toLocaleLowerCase('ja').replace(/[　\\s]+/g,'')),tokens=q.split(/[\\s　]+/).map(token=>norm(token.replace(/高校$/,'').replace(/高等学校$/,'').replace(/高等部$/,''))).filter(Boolean),visible=getCompareDirectoryIndex().filter(x=>(!type||String(x.school.type||'').includes(type))&&tokens.every(token=>x.searchText.includes(token)));for(const entry of visible){const s=entry.school;if(compareIds.length>=4)break;if(!compareIds.some(id=>String(id)===String(s.id)))compareIds.push(s.id)}save('compareIds',compareIds);renderCompare();if(visible.length>4)showExamToast('最大4校まで追加しました。残りは検索条件を絞ってください。')}
function exportComparePdf(){
 const chosen=schools.filter(s=>compareIds.includes(s.id));
 if(!chosen.length)return alert('先に比較する学校を選択してください。');
 const popup=window.open('','_blank');
 if(!popup)return alert('PDF出力画面を開けませんでした。ブラウザのポップアップ設定をご確認ください。');
 const table=document.querySelector('.compare-table')?.outerHTML||'';
 const names=chosen.map(s=>esc(s.name)).join(' ／ ');
 const date=new Date().toLocaleDateString('ja-JP');
 popup.document.open();
 popup.document.write('<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>高校比較表｜folio.exam</title><style>@page{size:A4 landscape;margin:12mm}*{box-sizing:border-box}body{font-family:-apple-system,BlinkMacSystemFont,"Noto Sans JP",sans-serif;color:#17181b;margin:0;font-size:10px}h1{font-size:20px;margin:0 0 5px}.meta{color:#666;margin:0 0 14px;font-size:10px;overflow-wrap:anywhere}.tablewrap{width:100%;max-width:100%;overflow:visible}table{border-collapse:collapse;width:100%;max-width:100%;table-layout:fixed}th,td{min-width:0;border:1px solid #d9dadd;padding:7px;vertical-align:top;text-align:left;line-height:1.55;overflow-wrap:anywhere;word-break:normal;white-space:pre-wrap}thead th{background:#f0f1f2}thead th:first-child,tbody th:not([colspan]){width:15%;background:#f6f6f7}thead strong{font-size:11px}.compare-school-index,.compare-remove{display:none}.compare-group-row th{background:#e9eaec!important;font-size:11px;padding:6px 8px}a{color:#17181b;text-decoration:none}.compare-missing{color:#999}.foot{margin-top:10px;color:#666;font-size:9px}.print-actions{margin:0 0 12px}@media print{.print-actions{display:none}thead{display:table-header-group}tr{break-inside:avoid-page}body{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style></head><body><div class="print-actions"><button onclick="window.print()">印刷／PDFとして保存</button></div><h1>志望校 比較表</h1><p class="meta">比較対象：'+names+'<br>作成日：'+date+'　｜　未登録の項目はアプリ上で確認できる情報がないことを示します。</p><div class="tablewrap">'+table+'</div><p class="foot">※偏差値・学費・入試基準は年度・コースにより異なります。最新の公式資料をご確認ください。｜ folio.exam</p><script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script></body></html>');
 popup.document.close();
}
function exportComparePdf(){
 const chosen=compareIds.map(id=>schools.find(s=>String(s.id)===String(id))).filter(Boolean);
 if(!chosen.length)return alert('先に比較する学校を選択してください。');
 const popup=window.open('','_blank');
 if(!popup)return alert('冊子作成画面を開けませんでした。ブラウザのポップアップ設定をご確認ください。');
 const date=new Date().toLocaleDateString('ja-JP');
 const groups=[['基本情報',['所在地','郵便番号','学校区分','偏差値','男女区分','アクセス','電話番号','公式サイト']],['学科・コース・学び'],['入試・募集'],['学費・支援制度'],['部活動'],['学校生活・行事'],['学校の特色・その他']];
  const h=value=>esc(String(value??''));
  const tableRows=groups.map(g=>{const isBasic=g[0]==='基本情報';const rows=isBasic?g[1].map(label=>'<tr><th>'+h(label)+'</th>'+chosen.map(s=>'<td>'+(compareValue(s,label)?h(compareValue(s,label)):'<span class="missing">未登録</span>')+'</td>').join('')+'</tr>').join(''):chosen.some(s=>compareResearchGroupsFor(s)[g[0]])?'<tr><th>'+h(g[0])+'</th>'+chosen.map(s=>{const v=compareResearchGroupsFor(s)[g[0]];return '<td>'+(v?h(v):'<span class="missing">未登録</span>')+'</td>'}).join('')+'</tr>':'';return rows?'<tr class="group"><th colspan="'+(chosen.length+1)+'">'+h(g[0])+'</th></tr>'+rows:''}).join('');
  const comparison='<section class="landscape page"><div class="running">FIRIO. / folio.exam　—　志望校比較</div><h1>志望校 比較一覧</h1><p class="muted">作成日：'+h(date)+'　｜　候補 '+chosen.length+' 校</p><table class="matrix"><thead><tr><th>比較項目</th>'+chosen.map((s,i)=>'<th><small>候補 '+(i+1)+'</small><strong>'+h(s.name)+'</strong></th>').join('')+'</tr></thead><tbody>'+tableRows+'</tbody></table><p class="footnote">「未登録」は情報が存在しない、または比較用データに未収録であることを示します。数値や制度は年度・学科・コースにより異なります。</p></section>';
 const profiles=chosen.map((s,i)=>{const research=compareResearchFor(s),p=research.profile||{},items=(research.items||[]).filter(x=>Array.isArray(x)&&x.length>1),clubs=getSchoolClubLists(s);const facts=[['所在地',p.address||s.address||s.place],['郵便番号',p.postal],['学校種別',p.kind||s.type],['課程・学科',p.course],['偏差値目安',p.deviationLabel||p.deviation],['アクセス',p.access],['電話番号',p.phone],['公式サイト',p.official||s.url],['確認日',research.checkedAt]];return '<section class="page profile"><div class="running">FIRIO. / folio.exam　—　高校別プロフィール</div><div class="profile-no">CANDIDATE 0'+(i+1)+'</div><h1>'+h(s.name)+'</h1><p class="muted">'+h(s.place||'')+'　'+h(s.type||'')+'</p><h2>基本情報</h2><dl>'+facts.filter(x=>x[1]).map(x=>'<div><dt>'+h(x[0])+'</dt><dd>'+h(x[1])+'</dd></div>').join('')+'</dl>'+(items.length?'<h2>学校情報・特色</h2><div class="info-items">'+items.map(x=>'<article><h3>'+h(x[0])+'</h3><p>'+h(x[1])+'</p></article>').join('')+'</div>':'<p class="muted">個別調査情報は未登録です。</p>')+((clubs.sports||clubs.culture)?'<h2>部活動</h2><div class="info-items">'+(clubs.sports?'<article><h3>運動部</h3><p>'+h(clubs.sports)+'</p></article>':'')+(clubs.culture?'<article><h3>文化部</h3><p>'+h(clubs.culture)+'</p></article>':'')+'</div>':'')+'<p class="source-note">掲載情報の確認日：'+h(research.checkedAt||'未確認')+'。募集要項・入試情報は必ず最新の学校・自治体公式資料でご確認ください。</p></section>'}).join('');
 const notes='<section class="page notes"><div class="running">FIRIO. / folio.exam　—　検討メモ</div><h1>志望校 検討ノート</h1><p class="muted">比較した日：'+h(date)+'</p><h2>自分が大切にしたい条件</h2>'+['学び・コース','通学・立地','学校生活・部活動','費用・通学負担','入試方式・受験準備','見学で確認したいこと'].map(x=>'<div class="note-block"><h3>'+h(x)+'</h3><div class="writing-lines"></div></div>').join('')+'<h2>候補校ごとの印象・次に確認すること</h2>'+chosen.map(s=>'<div class="note-school"><strong>'+h(s.name)+'</strong><div class="writing-lines short"></div></div>').join('')+'</section>';
 popup.document.open();
 popup.document.write('<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>志望校比較冊子｜folio.exam</title><style>*{box-sizing:border-box}body{margin:0;color:#191a1d;font-family:-apple-system,BlinkMacSystemFont,"Yu Gothic",sans-serif;font-size:10pt;line-height:1.65}.toolbar{position:sticky;top:0;background:#fff;border-bottom:1px solid #ddd;padding:12px 18px;display:flex;gap:10px;align-items:center;z-index:5}.toolbar button{border:1px solid #222;background:#17181b;color:#fff;border-radius:8px;padding:10px 16px;font:inherit}.toolbar span{font-size:12px;color:#666}.page{padding:18mm 17mm;min-height:270mm;page-break-after:always;break-after:page;position:relative}.page:last-child{page-break-after:auto;break-after:auto}.cover{display:flex;flex-direction:column;justify-content:space-between;background:#f7f7f5}.brand{font-size:11px;letter-spacing:.16em;font-weight:800}.cover h1{font-size:34pt;line-height:1.3;letter-spacing:-.04em;margin:0}.cover .subtitle{font-size:13pt;color:#666}.cover .candidate{border-top:1px solid #bbb;padding-top:14px}.cover .candidate div{padding:7px 0;border-bottom:1px solid #ddd;font-size:12pt}.cover .date{font-size:10pt;color:#666}.running{font-size:8pt;color:#888;border-bottom:1px solid #ddd;padding-bottom:7px;margin-bottom:18px;letter-spacing:.06em}h1{font-size:22pt;line-height:1.3;margin:0 0 7px;letter-spacing:-.03em}h2{font-size:13pt;margin:22px 0 10px;border-bottom:1px solid #bbb;padding-bottom:6px}h3{font-size:10pt;margin:0 0 5px}.muted,.footnote,.source-note{font-size:8.5pt;color:#666}.matrix{width:100%;border-collapse:collapse;table-layout:fixed;font-size:8pt}.matrix th,.matrix td{border:1px solid #d6d7d9;padding:7px;vertical-align:top;overflow-wrap:anywhere;white-space:pre-wrap}.matrix thead th{background:#f0f1f2}.matrix thead th:first-child{width:16%}.matrix thead strong{display:block;font-size:9pt}.matrix thead small{display:block;color:#777}.matrix tbody th:first-child{width:16%;background:#f7f7f7;text-align:left}.matrix .group th{background:#e9eaec;text-align:left;font-size:9pt}.missing{color:#aaa}.profile-no{font-size:9pt;letter-spacing:.16em;color:#777;margin:25px 0 8px}.profile dl{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.profile dl div{display:grid;grid-template-columns:88px 1fr;border-bottom:1px solid #e5e5e5;padding:8px 0;gap:8px}.profile dt{color:#777;font-size:8.5pt}.profile dd{margin:0;overflow-wrap:anywhere}.info-items{display:grid;grid-template-columns:1fr 1fr;gap:10px}.info-items article{border:1px solid #e1e1e1;border-radius:7px;padding:10px;break-inside:avoid}.info-items p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.source-note{margin-top:18px;border-top:1px solid #ddd;padding-top:9px}.notes .note-block{margin:13px 0 18px}.writing-lines{height:46px;background:repeating-linear-gradient(to bottom,transparent 0,transparent 21px,#ddd 22px)}.writing-lines.short{height:34px}.note-school{margin:14px 0}.landscape{page:landscapePage}@page{size:A4 portrait;margin:0}@page landscapePage{size:A4 landscape;margin:0}@media screen{body{background:#eee}.page{background:white;max-width:210mm;margin:18px auto;box-shadow:0 2px 14px #0001}.landscape{max-width:297mm}.toolbar{position:sticky}}@media print{.toolbar{display:none}.page{margin:0;box-shadow:none}.page{page-break-after:always}.cover{background:#f7f7f5;print-color-adjust:exact;-webkit-print-color-adjust:exact}.matrix thead,.matrix .group{print-color-adjust:exact;-webkit-print-color-adjust:exact}.profile dl,.info-items article,.note-school{break-inside:avoid}}</style></head><body><div class="toolbar"><button onclick="window.print()">印刷する／PDFに保存</button><span>A4・表紙＋比較一覧＋高校別紹介＋検討ノート</span></div><section class="page cover"><div class="brand">FIRIO.　/　folio.exam</div><div><p class="subtitle">SCHOOL SELECTION BOOKLET</p><h1>志望校<br>比較・検討ノート</h1><p class="subtitle">学校選びのための比較資料</p></div><div class="candidate"><p>比較する高校</p>'+chosen.map((s,i)=>'<div><small>0'+(i+1)+'</small>　'+h(s.name)+'</div>').join('')+'<p class="date">作成日　'+h(date)+'</p></div></section>'+comparison+profiles+notes+'<script>window.onload=()=>setTimeout(()=>window.print(),500)<\/script></body></html>');
 popup.document.close();
}
function changeCompareSchool(id){
 toggleCompare(id,false);
 const search=document.getElementById('compareSearch');
 if(search){search.focus();search.scrollIntoView({behavior:'smooth',block:'center'});}
 showExamToast('変更する高校を下の一覧から選択してください。');
}
function moveCompare(id,direction){const index=compareIds.findIndex(x=>String(x)===String(id));if(index<0)return;const target=index+direction;if(target<0||target>=compareIds.length)return;const next=[...compareIds];[next[index],next[target]]=[next[target],next[index]];compareIds=next;save('compareIds',compareIds);renderCompare()}
function exportCompareCsv(){const chosen=compareIds.map(id=>schools.find(s=>String(s.id)===String(id))).filter(Boolean);if(!chosen.length)return alert('先に比較する学校を選択してください。');const labels=['学校名','所在地','郵便番号','学校区分','偏差値','男女区分','アクセス','電話番号','公式サイト'];const rows=[labels,...chosen.map(s=>[s.name,...labels.slice(1).map(k=>compareValue(s,k))])];const csv='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v||'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='folio-exam-school-comparison.csv';a.click();URL.revokeObjectURL(url)}
function addTask(){const name=document.getElementById('taskName').value.trim(),minutes=Number(document.getElementById('taskMinutes').value)||30;if(!name)return alert('タスク名を入力してください。');if(!Number.isFinite(minutes)||minutes<5||minutes>600)return alert('目安時間は5〜600分で入力してください。');tasks.push({id:Date.now(),name,subject:document.getElementById('taskSubject').value,date:document.getElementById('taskDate').value,minutes,priority:document.getElementById('taskPriority')?.value||'中',done:false,createdAt:new Date().toISOString()});save('tasks',tasks);document.getElementById('taskName').value='';renderTasks();updateHome()}
function applyTaskTemplate(subject,name,minutes,priority){const n=document.getElementById('taskName'),s=document.getElementById('taskSubject'),m=document.getElementById('taskMinutes'),p=document.getElementById('taskPriority');if(n)n.value=name;if(s)s.value=subject;if(m)m.value=minutes;if(p)p.value=priority;if(n)n.focus();showExamToast('学習メニューを入力欄にセットしました。期限を確認して追加してください。')}
function renderTasks(){const el=document.getElementById('taskRows');if(!el)return;const q=(document.getElementById('taskSearch')?.value||'').toLowerCase(),filter=document.getElementById('taskFilter')?.value||'all',today=localDateISO(),pending=tasks.filter(t=>!t.done),done=tasks.filter(t=>t.done),overdue=pending.filter(t=>t.date&&t.date<today),summary=document.getElementById('taskSummary');if(summary)summary.textContent='全'+tasks.length+'件 ・ 未完了 '+pending.length+'件 ・ 完了 '+done.length+'件 ・ 期限超過 '+overdue.length+'件';const stats=document.getElementById('taskStats');if(stats){const mins=pending.reduce((n,t)=>n+(Number(t.minutes)||30),0),doneMins=done.reduce((n,t)=>n+(Number(t.minutes)||30),0),todayDone=done.filter(t=>(t.completedAt||'').slice(0,10)===today).length;stats.innerHTML='<div><strong>'+pending.length+'</strong><small>残りタスク</small></div><div><strong>'+Math.round(mins/60*10)/10+'h</strong><small>残り学習目安</small></div><div><strong>'+Math.round(doneMins/60*10)/10+'h</strong><small>完了した学習目安</small></div><div><strong>'+todayDone+'</strong><small>今日の完了数</small></div>'}const rank={高:0,中:1,低:2},filtered=tasks.filter(t=>(filter==='all'||(filter==='open'&&!t.done)||(filter==='done'&&t.done)||(filter==='overdue'&&!t.done&&t.date&&t.date<today))&&(!q||(t.name+' '+(t.subject||'')).toLowerCase().includes(q))).sort((a,b)=>(Number(a.done)-Number(b.done))||((rank[a.priority||'中']??1)-(rank[b.priority||'中']??1))||((a.date||'9999').localeCompare(b.date||'9999')));el.innerHTML=filtered.map(t=>'<div class="task-row '+(t.done?'is-done':'')+'"><label class="task-complete"><input type="checkbox" '+(t.done?'checked':'')+' onchange="toggleTask('+t.id+',this.checked)"><span></span></label><div class="task-row-copy"><strong>'+esc(t.name)+'</strong><small>'+esc(t.subject||'その他')+' ・ '+esc(t.date||'期限未設定')+' ・ '+(Number(t.minutes)||30)+'分</small></div><span class="priority-pill p-'+(t.priority||'中')+'">'+(t.priority||'中')+'</span>'+(t.date&&t.date<today&&!t.done?'<span class="overdue-pill">期限超過</span>':'')+'<button class="btn light task-delete" onclick="duplicateTask('+t.id+')">複製</button><button class="btn light task-delete" onclick="removeTask('+t.id+')">削除</button></div>').join('')||'<div class="empty">条件に一致するタスクはありません。</div>'}
function toggleTask(id,on){const t=tasks.find(x=>x.id===id);if(t){t.done=on;t.completedAt=on?new Date().toISOString():null;save('tasks',tasks);renderTasks();updateHome()}}
function duplicateTask(id){const t=tasks.find(x=>x.id===id);if(!t)return;tasks.push({...t,id:Date.now()+Math.floor(Math.random()*1000),done:false,completedAt:null,createdAt:new Date().toISOString()});save('tasks',tasks);renderTasks();updateHome();showExamToast('タスクを複製しました。')}
function removeTask(id){if(confirm('このタスクを削除しますか？')){tasks=tasks.filter(x=>x.id!==id);save('tasks',tasks);renderTasks();updateHome()}}
function addApplication(){const name=document.getElementById('appName').value.trim(),date=document.getElementById('appDate').value;if(!name)return alert('手続き名を入力してください。');applications.push({id:Date.now(),name,date,status:document.getElementById('appStatus').value});save('applications',applications);document.getElementById('appName').value='';renderApplications();updateHome()}
function renderApplications(){const el=document.getElementById('applicationRows');if(!el)return;el.innerHTML=applications.slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')).map(a=>'<div class="item"><span><strong>'+esc(a.name)+'</strong><br><span class="muted">'+esc(a.date||'締切未設定')+'</span></span><span><select aria-label="進捗変更" onchange="changeApplication('+a.id+',this.value)">'+['未着手','準備中','確認待ち','完了'].map(s=>'<option '+(a.status===s?'selected':'')+'>'+s+'</option>').join('')+'</select> <button class="btn light" onclick="removeApplication('+a.id+')">削除</button></span></div>').join('')||'<div class="empty">手続きはまだ登録されていません。</div>'}
function changeApplication(id,status){const a=applications.find(x=>x.id===id);if(a){a.status=status;save('applications',applications);updateHome()}}
function removeApplication(id){if(confirm('この手続きを削除しますか？')){applications=applications.filter(x=>x.id!==id);save('applications',applications);renderApplications();updateHome()}}
function exportData(){const focusSessions=Object.fromEntries(Object.keys(localStorage).filter(key=>/^folioExam_focusSessions_\d{4}-\d{2}-\d{2}$/.test(key)).map(key=>[key.slice('folioExam_focusSessions_'.length),Number(localStorage.getItem(key))||0]));const data={format:'folio.exam-backup',version:6,exportedAt:new Date().toISOString(),targetDate:examTargetDate,gradeTerm,schools,schoolDetails,mocks,grades,events,tasks,applications,compareIds,preps,papers,documents,sources,favoriteSchools:(()=>{try{const value=JSON.parse(localStorage.getItem('folioExam_favoriteSchools_v1')||'[]');return Array.isArray(value)?value:[]}catch(error){return[]}})(),applicationDraftRaw:localStorage.getItem('folioExam_simDraft'),focusSessions};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='folio-exam-backup-'+localDateISO()+'.json';a.click();URL.revokeObjectURL(url)}
async function importData(){
 const file=document.getElementById('importFile')?.files?.[0];
 if(!file)return alert('JSONファイルを選択してください。');
 try{
  const d=JSON.parse(await file.text());
  if(!d||d.format!=='folio.exam-backup'||!Array.isArray(d.schools)||!Array.isArray(d.mocks))throw new Error('backup format mismatch');
  const arrayFields=['events','tasks','applications','compareIds','preps','papers','documents','sources'];
  for(const key of arrayFields){if(d[key]!==undefined&&!Array.isArray(d[key]))throw new Error('invalid '+key)}
  for(const key of ['grades','schoolDetails']){
   if(d[key]!==undefined&&(!d[key]||typeof d[key]!=='object'||Array.isArray(d[key])))throw new Error('invalid '+key);
  }
  if(d.targetDate!==undefined&&typeof d.targetDate!=='string')throw new Error('invalid targetDate');
  if(d.favoriteSchools!==undefined&&!Array.isArray(d.favoriteSchools))throw new Error('invalid favoriteSchools');
  if(d.applicationDraftRaw!==undefined&&d.applicationDraftRaw!==null&&typeof d.applicationDraftRaw!=='string')throw new Error('invalid applicationDraftRaw');
  if(d.focusSessions!==undefined){if(!d.focusSessions||typeof d.focusSessions!=='object'||Array.isArray(d.focusSessions))throw new Error('invalid focusSessions');for(const [date,count] of Object.entries(d.focusSessions)){if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isInteger(count)||count<0)throw new Error('invalid focusSessions entry')}}
  if(!confirm('現在の記録をバックアップ内容で置き換えます。続けますか？'))return;

  const next={
   schools:d.schools,schoolDetails:d.schoolDetails||{},mocks:d.mocks,grades:d.grades||{},
   events:d.events||[],tasks:d.tasks||[],applications:d.applications||[],compareIds:d.compareIds||[],
   preps:d.preps||[],papers:d.papers||[],documents:d.documents||[],sources:d.sources||[]
  };
  const targetDate=d.targetDate||'';
  const nextGradeTerm=typeof d.gradeTerm==='string'?d.gradeTerm:'';
  const entries=Object.entries(next).map(([key,value])=>['folioExam_'+key,JSON.stringify(value)]);
  entries.push(['folioExam_targetDate',targetDate],['folioExam_gradeTerm',nextGradeTerm]);
  const operations=entries.map(([key,value])=>({key,value}));
  if(d.applicationDraftRaw!==undefined)operations.push({key:'folioExam_simDraft',value:d.applicationDraftRaw});
  if(d.favoriteSchools!==undefined)operations.push({key:'folioExam_favoriteSchools_v1',value:JSON.stringify(d.favoriteSchools)});
  if(d.focusSessions!==undefined){const prefix='folioExam_focusSessions_';const existing=Object.keys(localStorage).filter(key=>/^folioExam_focusSessions_\d{4}-\d{2}-\d{2}$/.test(key));const incoming=new Set(Object.keys(d.focusSessions).map(date=>prefix+date));existing.forEach(key=>{if(!incoming.has(key))operations.push({key,value:null})});Object.entries(d.focusSessions).forEach(([date,count])=>operations.push({key:prefix+date,value:String(count)}));}
  const previous=operations.map(({key})=>[key,localStorage.getItem(key)]);
  try{
   for(const {key,value} of operations){if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value)}
  }catch(storageError){
   previous.forEach(([key,value])=>{try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch(rollbackError){}});
   throw storageError;
  }

  schools=next.schools;schoolDetails=next.schoolDetails;mocks=next.mocks;grades=next.grades;
  events=next.events;tasks=next.tasks;applications=next.applications;compareIds=next.compareIds;
  preps=next.preps;papers=next.papers;documents=next.documents;sources=next.sources;examTargetDate=targetDate;gradeTerm=nextGradeTerm;
  if(d.favoriteSchools!==undefined&&window.FolioExamShortlist)window.FolioExamShortlist.replaceAll(d.favoriteSchools);
  render();
  alert('バックアップを復元しました。');
 }catch(error){
  console.error('folio.exam: backup restore failed',error);
  alert('読み込めませんでした。ファイル形式・データ内容・保存容量を確認してください。元の記録は可能な限り維持します。');
 }
}


function addSource(){const title=document.getElementById('sourceTitle').value.trim(),url=document.getElementById('sourceUrl').value.trim();if(!title)return alert('情報タイトルを入力してください。');if(url&&!/^https:\/\//i.test(url))return alert('URLはhttps://から入力してください。');sources.push({id:Date.now(),title,owner:document.getElementById('sourceOwner').value.trim(),year:document.getElementById('sourceYear').value.trim(),type:document.getElementById('sourceType').value,url,checked:document.getElementById('sourceChecked').value,note:document.getElementById('sourceNote').value.trim()});save('sources',sources);['sourceTitle','sourceOwner','sourceYear','sourceUrl','sourceChecked','sourceNote'].forEach(id=>document.getElementById(id).value='');renderSources();updateHome()}
function renderSources(){const el=document.getElementById('sourceRows');if(!el)return;el.innerHTML=sources.slice().sort((a,b)=>(b.checked||'').localeCompare(a.checked||'')).map(s=>'<div class="item source-row"><span><strong>'+esc(s.title)+'</strong><br><span class="muted">'+esc(s.owner||'対象未設定')+' ・ '+esc(s.year||'年度未設定')+' ・ '+esc(s.type)+'</span><br><span class="small">確認日：'+esc(s.checked||'未記録')+'<br>'+esc(s.note||'要点メモなし')+'</span>'+(s.url?'<br><a href="'+esc(s.url)+'" target="_blank" rel="noopener">公式資料を開く ↗</a>':'')+'</span><button class="btn light" onclick="removeSource('+s.id+')">削除</button></div>').join('')||'<div class="empty">公式情報がまだ登録されていません。</div>'}
function removeSource(id){if(confirm('この出典記録を削除しますか？')){sources=sources.filter(s=>s.id!==id);save('sources',sources);renderSources();updateHome()}}
function saveApplicationDraft(){const ids=['simName','simId','simSchool','simCourse','simType','simJhs','simYear'];const draft={};ids.forEach(id=>draft[id]=document.getElementById(id).value);draft.checks=['simPhoto','simFee','simDocs'].map(id=>document.getElementById(id).checked);try{localStorage.setItem('folioExam_simDraft',JSON.stringify(draft));alert('この端末に練習用下書きを保存しました。')}catch(error){console.error('folio.exam: application draft save failed',error);alert('このブラウザでは下書きを保存できませんでした。空き容量とプライベートブラウズ設定を確認してください。')}}
function loadApplicationDraft(){try{const d=JSON.parse(localStorage.getItem('folioExam_simDraft')||'null');if(!d)return alert('保存済みの練習用下書きはありません。');['simName','simId','simSchool','simCourse','simType','simJhs','simYear'].forEach(id=>{if(d[id]!==undefined)document.getElementById(id).value=d[id]});['simPhoto','simFee','simDocs'].forEach((id,i)=>document.getElementById(id).checked=!!(d.checks&&d.checks[i]));alert('練習用下書きを読み込みました。')}catch(e){alert('下書きを読み込めませんでした。')}}
function renderSimulatorSchools(){const el=document.getElementById('simSchool');if(!el)return;el.innerHTML='<option value="">学校を選択（任意）</option>'+schools.map(s=>'<option>'+esc(s.name)+'</option>').join('')}
function reviewSimulation(){const fields=[['志願者名（架空）','simName'],['志願者ID（架空）','simId'],['志願先高校','simSchool'],['課程・学科','simCourse'],['中学校名（架空）','simJhs']];const missing=fields.filter(x=>!document.getElementById(x[1]).value.trim());const checks=[['顔写真',document.getElementById('simPhoto').checked],['検定料',document.getElementById('simFee').checked],['必要書類',document.getElementById('simDocs').checked]];const unchecked=checks.filter(x=>!x[1]);const out=document.getElementById('simReview');out.innerHTML='<h2 class="section-title">入力確認レポート</h2><p><strong>'+(missing.length?'未入力項目があります':'基本項目は入力済みです')+'</strong></p>'+(missing.length?'<p class="small">未入力：'+missing.map(x=>x[0]).join('、')+'</p>':'')+(unchecked.length?'<p class="small">確認が必要：'+unchecked.map(x=>x[0]).join('、')+'</p>':'<p class="small">準備チェックはすべて完了しています。</p>')+'<div class="notice">練習用の確認結果です。実際の出願要件・締切・提出方法は、必ず在籍中学校と志願先の公式案内で確認してください。この画面からデータは送信されません。</div>'}
function savePrep(){const question=document.getElementById('prepQuestion').value.trim(),answer=document.getElementById('prepAnswer').value.trim();if(!question||!answer)return alert('質問・テーマと回答案を入力してください。');preps.push({id:Date.now(),kind:document.getElementById('prepKind').value,question,answer,note:document.getElementById('prepNote').value.trim(),date:localDateISO()});save('preps',preps);document.getElementById('prepQuestion').value='';document.getElementById('prepAnswer').value='';document.getElementById('prepNote').value='';renderPrep()}
function renderPrep(){const el=document.getElementById('prepRows');if(!el)return;el.innerHTML=preps.slice().reverse().map(p=>'<div class="item"><span><strong>'+esc(p.kind)+'：'+esc(p.question)+'</strong><br><span class="muted">'+esc(p.date)+'</span><p>'+esc(p.answer).replace(/\n/g,'<br>')+'</p><span class="muted">振り返り：'+esc(p.note||'未記入')+'</span></span><button class="btn light" onclick="removePrep('+p.id+')">削除</button></div>').join('')||'<div class="empty">練習記録はありません。</div>'}
function removePrep(id){if(confirm('この練習記録を削除しますか？')){preps=preps.filter(x=>x.id!==id);save('preps',preps);renderPrep()}}
function addPaper(){const source=document.getElementById('paperSource').value.trim(),scoreRaw=document.getElementById('paperScore').value,maxRaw=document.getElementById('paperMax').value,minutesRaw=document.getElementById('paperMinutes').value,score=Number(scoreRaw),max=Number(maxRaw),minutes=minutesRaw===''?null:Number(minutesRaw);if(!source||scoreRaw===''||maxRaw===''||!Number.isInteger(score)||!Number.isInteger(max)||max<1||score<0||score>max)return alert('学校・模試名、得点、満点を整数で正しく入力してください。');if(minutes!==null&&(!Number.isInteger(minutes)||minutes<1||minutes>600))return alert('所要時間は1〜600分の整数で入力してください。');papers.push({id:Date.now(),source,year:document.getElementById('paperYear').value,subject:document.getElementById('paperSubject').value,score,max,minutes,unit:document.getElementById('paperUnit').value.trim(),cause:document.getElementById('paperCause').value,date:localDateISO()});save('papers',papers);renderPapers();return true}
function renderPapers(){const el=document.getElementById('paperRows');if(!el)return;el.innerHTML=papers.slice().reverse().map(p=>'<div class="item"><span><strong>'+esc(p.source)+' ・ '+esc(p.subject)+' '+p.score+'/'+p.max+'点（'+Math.round(p.score/p.max*100)+'%）</strong><br><span class="muted">'+esc(p.year||'年度未入力')+' ・ '+esc(p.unit||'単元未入力')+' ・ '+(p.minutes||'—')+'分</span><br><span class="muted">振り返り：'+esc(p.cause)+'</span></span><button class="btn light" onclick="removePaper('+p.id+')">削除</button></div>').join('')||'<div class="empty">演習記録はありません。</div>'}
function removePaper(id){if(confirm('演習記録を削除しますか？')){papers=papers.filter(x=>x.id!==id);save('papers',papers);renderPapers()}}
function addDocument(){const name=document.getElementById('docName').value.trim();if(!name)return alert('項目名を入力してください。');documents.push({id:Date.now(),name,school:document.getElementById('docSchool').value.trim(),date:document.getElementById('docDate').value,done:false});save('documents',documents);document.getElementById('docName').value='';renderDocuments()}
function renderDocuments(){const el=document.getElementById('documentRows');if(!el)return;el.innerHTML=documents.slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')).map(d=>'<div class="item"><span><label><input type="checkbox" '+(d.done?'checked':'')+' onchange="toggleDocument('+d.id+',this.checked)"> <strong>'+esc(d.name)+'</strong></label><br><span class="muted">'+esc(d.school||'対象校未設定')+' ・ '+esc(d.date||'期限未設定')+'</span></span><button class="btn light" onclick="removeDocument('+d.id+')">削除</button></div>').join('')||'<div class="empty">チェック項目はありません。</div>'}
function toggleDocument(id,on){const d=documents.find(x=>x.id===id);if(d){d.done=on;save('documents',documents);renderDocuments()}}
function removeDocument(id){if(confirm('チェック項目を削除しますか？')){documents=documents.filter(x=>x.id!==id);save('documents',documents);renderDocuments()}}

/* Fast startup: populate only the home dashboard. Other pages render when opened. */
updateHome();
function arrangeUnifiedSchoolSearch(){
 const directory=document.querySelector('.school-directory-panel');
 const filters=directory?.querySelector('.school-filter-grid');
 const schoolRows=document.getElementById('schoolRows');
 const campus=document.getElementById('correspondenceCampusDirectory');
 const clubs=document.querySelector('.club-finder-panel');
 if(directory&&filters&&schoolRows){
  if(campus)directory.insertBefore(campus,schoolRows);
  if(clubs)directory.insertBefore(clubs,schoolRows);
 }
}
arrangeUnifiedSchoolSearch();

let focusDuration=25,focusRemaining=1500,focusInterval=null,focusRunning=false;
let focusSessions=(()=>{try{return Number(localStorage.getItem('folioExam_focusSessions_'+localDateISO())||0)||0}catch(error){return 0}})();
const dailyNotes=['今日の一歩が、明日の自信になる。','完璧じゃなくていい。昨日より一つ進もう。','積み重ねた時間は、ちゃんと力になる。','迷ったら、まず5分だけ始めてみよう。','比べるのは誰かじゃなく、昨日の自分。','小さく進めば、大きな景色が見えてくる。'];
function paintFocus(){const el=document.getElementById('focusClock');if(el)el.textContent=String(Math.floor(focusRemaining/60)).padStart(2,'0')+':'+String(focusRemaining%60).padStart(2,'0');const c=document.getElementById('focusCaption');if(c)c.textContent=focusRunning?'集中タイム中。通知を閉じていこう。':focusRemaining===0?'セッション完了！よく集中できました。':'まずは'+focusDuration+'分、ひとつに集中。';const b=document.getElementById('focusStart');if(b)b.textContent=focusRunning?'一時停止':'スタート';const s=document.getElementById('focusSessions');if(s)s.textContent=focusSessions}
function setFocusDuration(n,button){if(focusInterval){clearInterval(focusInterval);focusInterval=null}focusRunning=false;focusDuration=n;focusRemaining=n*60;document.querySelectorAll('.focus-preset').forEach(x=>x.classList.toggle('active',x===button));paintFocus()}
function toggleFocus(){if(focusRunning){clearInterval(focusInterval);focusInterval=null;focusRunning=false;paintFocus();return}if(focusRemaining<=0)focusRemaining=focusDuration*60;focusRunning=true;focusInterval=setInterval(()=>{focusRemaining--;if(focusRemaining<=0){focusRemaining=0;clearInterval(focusInterval);focusInterval=null;focusRunning=false;focusSessions++;try{localStorage.setItem('folioExam_focusSessions_'+localDateISO(),String(focusSessions))}catch(storageError){console.warn('集中回数の保存に失敗しました',storageError)}showExamToast('集中セッション完了！おつかれさま')}paintFocus()},1000);paintFocus()}
function resetFocus(){if(focusInterval)clearInterval(focusInterval);focusInterval=null;focusRunning=false;focusRemaining=focusDuration*60;paintFocus()}
function pickNextTask(){const pending=tasks.filter(t=>!t.done).sort((a,b)=>(({高:0,中:1,低:2}[a.priority||'中'])-({高:0,中:1,低:2}[b.priority||'中']))||(a.date||'9999').localeCompare(b.date||'9999'));const target=pending[Math.floor(Math.random()*Math.min(pending.length,Math.max(1,Math.min(3,pending.length))))];const el=document.getElementById('missionSuggestion');if(!el)return;if(!target){el.textContent='未完了タスクはゼロ！次の目標を登録してみよう。';el.dataset.taskId='';return}el.innerHTML='<strong>'+esc(target.name)+'</strong><br><span>'+esc(target.subject||'その他')+' ・ '+(target.minutes||30)+'分 ・ 優先度 '+(target.priority||'中')+'</span>';el.dataset.taskId=String(target.id);el.style.color='#37334f';const button=document.querySelector('.mission-pick button');if(button)button.innerHTML='このタスクを開く <span>↗</span>'}
function openPickedTask(){const el=document.getElementById('missionSuggestion'),id=el?.dataset.taskId;if(!id){pickNextTask();return}showPage('tasks');const t=tasks.find(x=>String(x.id)===id);const q=document.getElementById('taskSearch');if(q&&t){q.value=t.name;renderTasks()}}
function showExamToast(message){let t=document.getElementById('examToast');if(!t){t=document.createElement('div');t.id='examToast';t.className='exam-toast';document.body.appendChild(t)}t.textContent=message;t.classList.add('show');clearTimeout(window.__examToastTimer);window.__examToastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
const commandPages=[['home','⌂','ホーム','今日の状況・受験ラボ'],['schools','▤','高校を探す','高校データベース'],['compare','⇄','志望校比較','候補校を並べる'],['admission','∑','入試シミュレーター','選考方式・得点比率'],['grades','▧','内申・成績','9教科の評定'],['mocks','◫','模試記録','点数・偏差値'],['analysis','⌁','学力分析','教科別の得点推移'],['papers','▤','過去問分析','演習の記録'],['tasks','✓','学習タスク','勉強の計画と進捗'],['applications','▣','出願管理','出願準備・締切'],['simulator','▣','オンライン出願練習','架空情報で入力確認'],['documents','✓','書類チェック','必要書類の整理'],['schedule','▦','受験カレンダー','試験・説明会・締切'],['interview','✎','面接・作文','回答案・自己PR'],['sources','◎','公式情報・出典','募集要項・公式資料'],['data','≡','データ管理','バックアップ・復元'],['action:task','＋','タスクをすぐ追加','学習タスクの入力欄へ移動'],['action:focus','◷','集中タイマーを開く','ホームの集中セッションへ移動'],['action:backup','⇩','バックアップを書き出す','この端末の記録をJSON保存']];
let commandFiltered=commandPages,commandIndex=0;
function renderCommandResults(){const el=document.getElementById('commandResults');if(!el)return;el.innerHTML=commandFiltered.map((p,i)=>'<button class="command-item '+(i===commandIndex?'selected':'')+'" onclick="runCommand(\''+p[0]+'\')"><span class="command-icon">'+p[1]+'</span><span><strong>'+p[2]+'</strong><small>'+p[3]+'</small></span></button>').join('')||'<div class="empty">一致する機能がありません。別の言葉で検索してみてね。</div>'}
function filterCommands(q){const v=q.trim().toLowerCase();commandFiltered=commandPages.filter(p=>p.slice(1).join(' ').toLowerCase().includes(v));commandIndex=0;renderCommandResults()}
function openCommand(){document.getElementById('commandBackdrop').classList.add('open');document.getElementById('commandModal').classList.add('open');document.getElementById('commandInput').value='';filterCommands('');setTimeout(()=>document.getElementById('commandInput').focus(),30)}
function closeCommand(){document.getElementById('commandBackdrop').classList.remove('open');document.getElementById('commandModal').classList.remove('open')}
function runCommand(name){closeCommand();if(name==='action:backup'){exportData();showExamToast('バックアップの書き出しを開始しました');return}if(name==='action:focus'){showPage('home');setTimeout(()=>document.getElementById('focusStart')?.scrollIntoView({behavior:'smooth',block:'center'}),80);return}if(name==='action:task'){showPage('tasks');setTimeout(()=>document.getElementById('taskName')?.focus({preventScroll:true}),80);return}showPage(name)}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCommand()}if(e.key==='Escape'){closeCommand();closeMobileMore();closeLogin();closePolicy()}if(document.getElementById('commandModal')?.classList.contains('open')){if(e.key==='ArrowDown'){e.preventDefault();commandIndex=Math.min(commandIndex+1,commandFiltered.length-1);renderCommandResults()}if(e.key==='ArrowUp'){e.preventDefault();commandIndex=Math.max(0,commandIndex-1);renderCommandResults()}if(e.key==='Enter'&&commandFiltered[commandIndex])runCommand(commandFiltered[commandIndex][0])}});
function logoutHighSchoolMode(){
 if(!window.confirm('高校モードを終了して、folio.examのトップ画面へ戻りますか？\\n\\n保存済みの成績・志望校・模試・学習記録などは削除されません。'))return;
 closeLogin();closePolicy();closeCommand();closeMobileMore();
 if(typeof window.returnToExamLanding==='function'){window.returnToExamLanding();return;}
 window.location.href=window.location.pathname+window.location.search+'#top';
}
function openLogin(){closePolicy();document.getElementById("loginBackdrop").classList.add("open");document.getElementById("loginDialog").classList.add("open")}function closeLogin(){document.getElementById("loginBackdrop").classList.remove("open");document.getElementById("loginDialog").classList.remove("open")}function openPolicy(kind){closeLogin();const data={privacy:["プライバシーポリシー","<p>入力した高校候補、成績、模試、タスク、予定は現在、利用中のブラウザのlocalStorageに保存されます。サーバー送信・端末間同期は未実装です。</p><h3>個人情報</h3><p>氏名・住所・受験番号・パスワードなど特定につながる情報や秘密情報は入力しないでください。出願練習は架空情報を使用してください。</p><h3>未成年の利用</h3><p>進路や出願に関する重要な判断は、保護者や学校の先生と確認してください。</p><h3>データ管理</h3><p>ブラウザデータの削除や端末変更で記録が失われる場合があります。必要に応じてバックアップしてください。</p>"],terms:["利用ポリシー","<p>本サービスは高校入試の情報整理・学習支援を目的とする補助ツールです。</p><h3>情報の正確性</h3><p>学校情報、募集要項、選抜基準、日程、費用は必ず自治体・学校の最新公式資料で確認してください。</p><h3>合否・出願</h3><p>計算や分析は参考情報であり、合格を保証しません。実際の出願送信・決済は行いません。</p><h3>禁止事項</h3><p>他人の個人情報の入力、なりすまし、不正利用を禁止します。</p>"],safety:["安全・免責事項","<p>folio.examは学校・教育委員会・出願システムの公式サービスではありません。</p><h3>公式情報を優先</h3><p>出願条件、期限、必要書類、費用は必ず公式案内で確認してください。</p><h3>データ保護</h3><p>共有端末では利用後のデータ管理に注意し、バックアップを他人と共有しないでください。認証・クラウド同期は未実装です。</p><h3>免責</h3><p>本サービスは公式機関に代わる判断や保証を行いません。</p>"]}[kind]||["ポリシー","<p>内容を確認してください。</p>"];document.getElementById("policyTitle").textContent=data[0];document.getElementById("policyContent").innerHTML=data[1];document.getElementById("policyBackdrop").classList.add("open");document.getElementById("policyDialog").classList.add("open")}function closePolicy(){document.getElementById("policyBackdrop").classList.remove("open");document.getElementById("policyDialog").classList.remove("open")}function runSchoolSearchNow(){
 clearTimeout(schoolSearchTimer);
 schoolSearchTimer=null;
 schoolResultLimit=24;
 renderSchools();
}
function bindSchoolSearchControls(){
 // All search actions are handled by one delegated listener below. Keeping
 // this initializer limited to input availability avoids duplicate handlers.
 const input=document.getElementById('schoolSearch');
 if(input){input.disabled=false;input.readOnly=false;input.tabIndex=0}
}
/* Reliable delegated search controls: keep working after mode/page re-renders. */
(function bindSchoolSearchDelegates(){
 if(window.__folioSchoolSearchDelegatesBound)return;
 window.__folioSchoolSearchDelegatesBound=true;
 const isSchoolPage=()=>!!document.getElementById('page-schools');
 document.addEventListener('input',event=>{
  const target=event.target;
  if(target&&target.id==='schoolSearch'&&isSchoolPage())scheduleSchoolSearch();
 },true);
 document.addEventListener('change',event=>{
  const target=event.target;
  if(target&&['prefectureFilter','schoolFilter','schoolCategoryFilter','schoolModeFilter','clubFinderType','schoolSort'].includes(target.id)&&isSchoolPage()){
   scheduleSchoolSearch();
  }
 },true);
 document.addEventListener('keydown',event=>{
  const target=event.target;
  if(target&&target.id==='schoolSearch'&&event.key==='Enter'){
   event.preventDefault();runSchoolSearchNow();
  }else if(target&&target.id==='schoolSearch'&&event.key==='Escape'&&target.value){
   target.value='';runSchoolSearchNow();
  }
 },true);
 document.addEventListener('click',event=>{
  const target=event.target;
  const submit=target&&target.closest&&target.closest('#schoolSearchSubmit');
  const clear=target&&target.closest&&target.closest('#schoolSearchClear');
  const chip=target&&target.closest&&target.closest('#schoolSearchSuggestions [data-school-query]');
  if(submit){event.preventDefault();runSchoolSearchNow()}
  else if(clear){
   event.preventDefault();
   const input=document.getElementById('schoolSearch');
   if(input)input.value='';
   runSchoolSearchNow();
   input?.focus();
  }else if(chip){
   const input=document.getElementById('schoolSearch');
   if(input){input.value=chip.dataset.schoolQuery||'';runSchoolSearchNow()}
  }
 },true);
})();
function initExamLab(){const q=document.getElementById('dailyQuote');if(q)q.textContent=dailyNotes[Math.floor((Date.now()/86400000)%dailyNotes.length)];paintFocus();renderCommandResults();bindSchoolSearchControls();bindCompareControls()}
initExamLab();

