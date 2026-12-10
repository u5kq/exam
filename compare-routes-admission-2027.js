/* folio.exam — reliable home-to-school public-transit route links
 * The origin is a user-entered station/bus stop, not a precise home address.
 * Google Maps calculates current public-transit options, transfers and ETAs.
 */
(function(){
 'use strict';
 const KEY='folioExam.homeStation.v2';
 const LEGACY_KEY='folioExam.homeStation.v1';
 const MAX_LENGTH=100;
 function storageGet(){
  try{return (localStorage.getItem(KEY)||localStorage.getItem(LEGACY_KEY)||'').trim()}catch(error){return ''}
 }
 function storageSet(value){
  try{
   if(value){localStorage.setItem(KEY,value);localStorage.setItem(LEGACY_KEY,value)}
   else{localStorage.removeItem(KEY);localStorage.removeItem(LEGACY_KEY)}
   return true;
  }catch(error){return false}
 }
 function clean(value){return String(value||'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,MAX_LENGTH)}
 function directionsUrl(origin,destination){
  const from=clean(origin),to=clean(destination);
  if(!from||!to)return '';
  const params=new URLSearchParams({api:'1',origin:from,destination:to,travelmode:'transit',hl:'ja',gl:'jp'});
  return 'https://www.google.com/maps/dir/?'+params.toString();
 }
 function schoolDestination(name,address){
  const school=clean(name),location=clean(address);
  return [school,location].filter(Boolean).join(' ');
 }
 const api={
  key:KEY,
  get:storageGet,
  save(value){const cleaned=clean(value);if(value&& !cleaned)return false;return storageSet(cleaned)},
  url:directionsUrl,
  destination:schoolDestination
 };
 window.FolioExamCompareRoute=api;
 function init(){
  const input=document.getElementById('compareHomeStation');
  const save=document.getElementById('compareSaveHome');
  const clear=document.getElementById('compareClearHome');
  const status=document.getElementById('compareHomeStatus');
  if(!input||!save||!clear||input.dataset.routeBound==='true')return;
  input.dataset.routeBound='true';
  const updateStatus=(message)=>{
   if(status)status.textContent=message;
  };
  const current=api.get();
  if(current){
   input.value=current;
   updateStatus('登録済み：'+current+'。比較表の各高校から、公共交通の経路・乗換・所要時間を確認できます。');
  }
  const persist=()=>{
   const value=clean(input.value);
   if(!value){updateStatus('最寄り駅・バス停を入力してください。');input.focus();return}
   if(!api.save(value)){updateStatus('保存できませんでした。ブラウザのサイトデータ保存設定をご確認ください。');return}
   input.value=value;
   updateStatus('保存しました：'+value+'。比較表を更新しました。各高校の「経路・所要時間を見る」から最新の公共交通ルートを確認できます。');
   if(typeof window.renderCompare==='function')window.renderCompare();
  };
  save.addEventListener('click',persist);
  input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();persist()}});
  clear.addEventListener('click',()=>{
   if(!api.save('')){updateStatus('登録を解除できませんでした。ブラウザの保存設定をご確認ください。');return}
   input.value='';
   updateStatus('最寄り駅の登録を解除しました。');
   if(typeof window.renderCompare==='function')window.renderCompare();
  });
  window.addEventListener('storage',event=>{
   if(event.key===KEY||event.key===LEGACY_KEY){
    input.value=api.get();
    updateStatus(input.value?'別のタブで登録内容が更新されました：'+input.value:'別のタブで登録が解除されました。');
    if(typeof window.renderCompare==='function')window.renderCompare();
   }
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();
