/* folio.exam — simple no-key Google Maps commute route viewer */
(function(){
  const api=window.FolioExamCompareRoute;
  if(!api)return;
  const modes={transit:"電車・バス",driving:"自動車",bicycling:"自転車",walking:"徒歩"};
  const flags={transit:"r",driving:"d",bicycling:"b",walking:"w"};
  function currentMode(){return document.getElementById("compareTravelMode")?.value||"transit";}
  function routeUrl(origin,destination,mode){
    return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&travelmode="+encodeURIComponent(mode||"transit");
  }
  // Lightweight legacy directions embed. No Maps API key or server is required.
  // Google Maps may change or restrict this embed; the direct directions link is the reliable fallback.
  function embedUrl(origin,destination,mode){
    return "https://www.google.com/maps?output=embed&saddr="+encodeURIComponent(origin)+"&daddr="+encodeURIComponent(destination)+"&dirflg="+(flags[mode]||"r");
  }
  function showRoute(destination,school){
    const origin=api.get();
    if(!origin){
      const status=document.getElementById("compareHomeStatus");
      if(status)status.textContent="先に出発地を登録してください。";
      document.getElementById("compareHomeStation")?.focus();
      return;
    }
    const mode=currentMode(),url=routeUrl(origin,destination,mode);
    const panel=document.getElementById("compareRouteMapPanel");
    const frame=document.getElementById("compareRouteMapFrame");
    const title=document.getElementById("compareRouteMapTitle");
    const meta=document.getElementById("compareRouteMapMeta");
    const external=document.getElementById("compareRouteExternal");
    const notice=document.getElementById("compareRouteMapNotice");
    if(!panel||!frame)return;
    if(title)title.textContent=(school||destination)+" への通学ルート";
    if(meta)meta.textContent=origin+" → "+destination+" ／ "+(modes[mode]||modes.transit);
    frame.src=embedUrl(origin,destination,mode);
    frame.hidden=false;
    if(notice)notice.textContent="地図が表示されない場合や、乗換・時刻・運賃を詳しく確認する場合は「Googleマップで詳しく見る」を押してください。";
    if(external){external.href=url;external.textContent="Googleマップで詳しく見る ↗";}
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
    const frame=document.getElementById("compareRouteMapFrame");
    const panel=document.getElementById("compareRouteMapPanel");
    if(!panel||panel.hidden||!frame?.dataset.destination)return;
    showRoute(frame.dataset.destination,frame.dataset.school||"");
  });
  // Capture the selected school before the route button's normal click handler.
  document.addEventListener("click",function(event){
    const button=event.target.closest?.(".compare-route-open");
    if(!button)return;
    const frame=document.getElementById("compareRouteMapFrame");
    if(frame){frame.dataset.destination=button.dataset.routeDestination||"";frame.dataset.school=button.dataset.routeSchool||"";}
  },true);
  const save=document.getElementById("compareSaveHome");
  const clear=document.getElementById("compareClearHome");
  if(save)save.textContent="出発地を保存";
  if(clear)clear.addEventListener("click",function(){
    const panel=document.getElementById("compareRouteMapPanel");
    if(panel)panel.hidden=true;
  });
  const style=document.createElement("style");
  style.textContent=".compare-route-map-panel[hidden]{display:none!important}.compare-route-map-frame{position:relative;width:100%;height:clamp(300px,48vw,540px);overflow:hidden;border:1px solid #e5e5e7;border-radius:13px;background:#f1f2f3}.compare-route-map-frame iframe{width:100%;height:100%;border:0}.compare-route-open{white-space:nowrap;min-height:38px;padding:8px 10px;font-size:11px}@media(max-width:620px){.compare-route-map-frame{height:360px}.compare-route-map-panel .compare-panel-head{align-items:flex-start;flex-direction:column}.compare-route-map-panel .compare-panel-head .btn{width:100%;text-align:center}}";
  document.head.appendChild(style);
})();