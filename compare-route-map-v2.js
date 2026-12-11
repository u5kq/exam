/* folio.exam — multimodal school commute routes */
(function(){
  const api=window.FolioExamCompareRoute;
  if(!api)return;
  const modes={transit:"電車・バス",driving:"自動車",bicycling:"自転車",walking:"徒歩"};
  function currentMode(){return document.getElementById("compareTravelMode")?.value||"transit";}
  function routeUrl(origin,destination,mode){
    return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&travelmode="+encodeURIComponent(mode||"transit");
  }
  function embedUrl(origin,destination,mode,key){
    return "https://www.google.com/maps/embed/v1/directions?key="+encodeURIComponent(key)+"&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&mode="+encodeURIComponent(mode||"transit");
  }
  function showRoute(destination,school){
    const origin=api.get();
    if(!origin){const status=document.getElementById("compareHomeStatus");if(status)status.textContent="先に出発地を登録してください。";document.getElementById("compareHomeStation")?.focus();return;}
    const mode=currentMode(),url=routeUrl(origin,destination,mode);
    const panel=document.getElementById("compareRouteMapPanel"),frame=document.getElementById("compareRouteMapFrame"),title=document.getElementById("compareRouteMapTitle"),meta=document.getElementById("compareRouteMapMeta"),external=document.getElementById("compareRouteExternal");
    if(!panel||!frame)return;
    if(title)title.textContent=(school||destination)+" への通学ルート";
    if(meta)meta.textContent=origin+" → "+destination+" ／ "+modes[mode];
    const key=String(window.FOLIO_GOOGLE_MAPS_EMBED_KEY||"").trim();
    const notice=document.getElementById("compareRouteMapNotice");
    if(key){
      frame.src=embedUrl(origin,destination,mode,key);
      frame.hidden=false;
      if(notice)notice.hidden=true;
    }else{
      frame.removeAttribute("src");
      frame.hidden=true;
      if(notice){notice.hidden=false;notice.textContent="Googleマップの埋め込み表示にはMaps Embed APIキーの設定が必要です。下のボタンから同じ条件の経路をGoogleマップで開けます。";}
    }
    if(external)external.href=url;
    panel.hidden=false;
    panel.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  }
  document.addEventListener("click",function(event){
    const button=event.target.closest?.(".compare-route-open");
    if(!button)return;
    showRoute(button.dataset.routeDestination||"",button.dataset.routeSchool||"");
  });
  document.addEventListener("change",function(event){
    if(event.target?.id!=="compareTravelMode")return;
    const panel=document.getElementById("compareRouteMapPanel");
    const frame=document.getElementById("compareRouteMapFrame");
    const external=document.getElementById("compareRouteExternal");
    if(!panel||panel.hidden||!frame?.dataset.destination)return;
    showRoute(frame.dataset.destination,frame.dataset.school||"");
  });
  document.addEventListener("click",function(event){
    const button=event.target.closest?.(".compare-route-open");
    if(!button)return;
    const frame=document.getElementById("compareRouteMapFrame");
    if(frame){frame.dataset.destination=button.dataset.routeDestination||"";frame.dataset.school=button.dataset.routeSchool||"";}
  },true);
  const save=document.getElementById("compareSaveHome"),clear=document.getElementById("compareClearHome");
  if(save)save.textContent="出発地を保存";
  if(clear)clear.addEventListener("click",function(){const panel=document.getElementById("compareRouteMapPanel");if(panel)panel.hidden=true;});
  const style=document.createElement("style");
  style.textContent=".compare-route-map-panel[hidden]{display:none!important}.compare-route-map-frame{position:relative;width:100%;height:clamp(300px,48vw,540px);overflow:hidden;border:1px solid #e5e5e7;border-radius:13px;background:#f1f2f3}.compare-route-map-frame iframe{width:100%;height:100%;border:0}.compare-route-open{white-space:nowrap;min-height:38px;padding:8px 10px;font-size:11px}@media(max-width:620px){.compare-route-map-frame{height:360px}.compare-route-map-panel .compare-panel-head{align-items:flex-start;flex-direction:column}.compare-route-map-panel .compare-panel-head .btn{width:100%;text-align:center}}";
  document.head.appendChild(style);
})();