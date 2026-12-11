/* folio.exam / 2027 admissions advantage reference data
 * Figures are school-/course-/exam-type-specific. Unverified items are explicitly marked.
 */
(function(){
  const records = [
    {match:["川崎市立高津高校","高津高校"],name:"川崎市立高津高校",detail:"公立高校のため、私立高校型の内申加点制度はありません。2027年度は第1次選考が評定:学力検査=5:5、第2次選考が学力検査:主体的態度=6:4。特色検査なし。",source:"https://www.koukou-db.com/kanagawa/schools/D114213020055/",label:"2027年度選考基準"},
    {match:["自由ヶ丘学園","自由が丘学園"],name:"自由ヶ丘学園高校",detail:"2027年度：推薦1は9科+3または5科+1まで。一般併願優遇は9科+1まで（5科加点なし）。コース別の基準はPGS 5科25/9科45、PGA 23/42、PGT 22/39、PGI 20/36、アドバンス19/34、アカデミック18/32。加点の適用条件・対象項目は募集要項と中学校の入試相談で要確認。",source:"https://www.studyh.jp/kanto/school/C13P054/exam/",label:"2027年度入試情報"},
    {match:["駒場学園"],name:"駒場学園高校",detail:"2027年度：英検準2級以上で5科評定+1（3科には適用しない）。アカデミックコースは英検2級以上で+1。進学コースのみ地区優遇あり（世田谷区立中+2、目黒・杉並・渋谷・狛江・調布・三鷹市立中+1）。英検との併用上限は+2。地区優遇は対象中学校が限定される。",source:"https://school-data.tokyo/komabagakuen/nyushi.html",label:"2027年度入試情報"},
    {match:["大森学園"],name:"大森学園高校",detail:"2027年度：特選は英検・漢検・数検の2級以上+2、準2級+1（1項目）。選抜・総進は準2級以上+2、3級+1（項目数・対象教科はコース/推薦・併願区分で異なる）。工業科は3級以上+2などの項目制。精勤・部活動継続・体験行事等も対象となる区分あり。正式な上限・対象教科は令和9年度募集要項と入試相談用紙で確認。",source:"https://www.omori-gakuen.ed.jp/ad-admission",label:"学校公式・令和9年度募集要項"},
    {match:["大西学園"],name:"大西学園高校",detail:"2027年度：内申点への一般的な加点制度は公開資料で確認できていません。一方、入試得点率が国・数・英それぞれ70%以上、かつ中3の遅刻・欠席合計3日以内を満たす場合、入学金・施設費・授業料1年分の免除対象となる特待制度が案内されています。これは入試加点ではなく入学時優遇です。兄弟姉妹在学中等の入学金・施設費半額制度も案内されています。必ず最新要項と学校相談で確認。",source:"https://cheers-school.com/kanagawa-scholarship-highschool/",label:"2027年度特待制度の参考情報（学校公式要項で要確認）"},
    {match:["日本大学荏原","日体大荏原","日本体育大学荏原"],name:"日本体育大学荏原高校",detail:"2027年度：A分類から1つ、B分類から1つ選択。A=英検/漢検/数検3級各+1、漢検/数検準2級以上各+2（検定加点は最大5点）。中学校長が認める部活・生徒会・文化活動等の功績は+1（アカデミックコースは対象外）。B=保護者/兄姉の卒業・在籍+1、または中3で本校主催説明会等に本人参加+1。コース別対象条件あり。",source:"https://nittai-ebara.jp/examinee/examination/application_requirements",label:"学校公式・令和9年度募集要項"},
    {match:["麻布大学附属","麻布大附属"],name:"麻布大学附属高校",detail:"2027年度：英検・漢検・数検のいずれか準2級以上で内申+1（該当項目が複数でも1項目のみ）。英検2級以上は+2。併願優遇B方式はコース別の内申基準・9科の最低評定・欠席条件等があるため、加点だけで出願可否を判断しない。オープン方式は対象外。",source:"https://www.azabu-univ-high-school.jp/topics/prospective/8718/",label:"学校公式・令和9年度募集要項"}
  ];
  function normalize(v){return String(v||"").replace(/[ヶケが]/g,"").replace(/高等学校|高等部|高校/g,"").replace(/[\s　]/g,"").toLowerCase();}
  function find(s){
    const n=normalize(s&&s.name);
    return records.find(r=>r.match.some(m=>n.includes(normalize(m))||normalize(m).includes(n)))||null;
  }
  window.FolioExamCompareAdmissions={records,find};
  window.FolioExamCompareRoute={
    key:"folioExam.homeStation.v1",
    get(){try{return localStorage.getItem(this.key)||""}catch(e){return ""}},
    save(value){try{localStorage.setItem(this.key,String(value||"").trim());return true}catch(e){return false}},
    url(origin,destination,mode){
      return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&travelmode="+encodeURIComponent(mode||"transit");
    }
  };
})();
document.addEventListener("DOMContentLoaded",function(){
  const input=document.getElementById("compareHomeStation");
  const save=document.getElementById("compareSaveHome");
  const clear=document.getElementById("compareClearHome");
  const status=document.getElementById("compareHomeStatus");
  const api=window.FolioExamCompareRoute;
  if(!input||!api)return;
  const current=api.get();
  if(current){input.value=current;if(status)status.textContent="登録済み："+current+" ／ 比較表から交通手段を選んで各高校への経路を確認できます。";}
  if(save)save.addEventListener("click",function(){
    const value=input.value.trim();
    if(!value){if(status)status.textContent="自宅住所・最寄り駅・バス停などを入力してください。";input.focus();return;}
    if(api.save(value)){if(status)status.textContent="出発地を保存しました："+value+" ／ 比較表から各高校への経路を確認できます。";if(typeof window.renderCompare==="function")window.renderCompare();}
    else if(status)status.textContent="保存できませんでした。このブラウザの保存設定を確認してください。";
  });
  if(clear)clear.addEventListener("click",function(){
    api.save("");input.value="";if(status)status.textContent="出発地の登録を解除しました。";if(typeof window.renderCompare==="function")window.renderCompare();
  });
});
