(()=>{'use strict';
window.openUniversityMode=()=>{try{mount();return true}catch(error){console.error('[folio.exam] university mode failed to open',error);try{if(typeof root!=='undefined'&&root){root.remove();root=null}}catch(cleanupError){}document.body.style.overflow='';const gate=document.getElementById('examAuthGate');if(gate)gate.style.visibility='';let panel=document.getElementById('folioUniversityError');if(!panel){panel=document.createElement('section');panel.id='folioUniversityError';panel.setAttribute('role','alert');panel.style.cssText='position:fixed;z-index:100000;inset:18px;display:grid;place-content:center;gap:14px;padding:28px;background:#fff;color:#17191f;border:1px solid #ddd;border-radius:18px;font:14px/1.8 -apple-system,BlinkMacSystemFont,sans-serif;text-align:center;box-shadow:0 12px 50px #0002';panel.innerHTML='<strong style="font-size:20px">大学モードを起動できませんでした</strong><span>準備中ページではなく、起動エラーが発生しています。ページを再読み込みしてもう一度お試しください。</span><button type="button" style="justify-self:center;padding:11px 22px;border:0;border-radius:999px;background:#17191f;color:#fff;font-weight:700" onclick="location.reload()">再読み込み</button>';document.body.append(panel)}return false}};
const D=[["北海道大学","北海道","国立","総合大学","https://www.hokudai.ac.jp/"],["東北大学","宮城県","国立","総合大学","https://www.tohoku.ac.jp/"],["筑波大学","茨城県","国立","総合大学","https://www.tsukuba.ac.jp/"],["東京大学","東京都","国立","総合大学","https://www.u-tokyo.ac.jp/"],["東京科学大学","東京都","国立","理工・医歯","https://www.isct.ac.jp/"],["一橋大学","東京都","国立","社会科学","https://www.hit-u.ac.jp/"],["横浜国立大学","神奈川県","国立","総合大学","https://www.ynu.ac.jp/"],["名古屋大学","愛知県","国立","総合大学","https://www.nagoya-u.ac.jp/"],["京都大学","京都府","国立","総合大学","https://www.kyoto-u.ac.jp/"],["大阪大学","大阪府","国立","総合大学","https://www.osaka-u.ac.jp/"],["九州大学","福岡県","国立","総合大学","https://www.kyushu-u.ac.jp/"],["東京都立大学","東京都","公立","総合大学","https://www.tmu.ac.jp/"],["早稲田大学","東京都","私立","総合大学","https://www.waseda.jp/"],["慶應義塾大学","東京都・神奈川県","私立","総合大学","https://www.keio.ac.jp/"],["上智大学","東京都","私立","総合大学","https://www.sophia.ac.jp/"],["明治大学","東京都","私立","総合大学","https://www.meiji.ac.jp/"],["中央大学","東京都","私立","総合大学","https://www.chuo-u.ac.jp/"],["青山学院大学","東京都・神奈川県","私立","総合大学","https://www.aoyama.ac.jp/"],["立教大学","東京都・埼玉県","私立","総合大学","https://www.rikkyo.ac.jp/"],["法政大学","東京都","私立","総合大学","https://www.hosei.ac.jp/"],["日本大学","東京都・千葉県・神奈川県ほか","私立","総合大学","https://www.nihon-u.ac.jp/","日東駒専"],["東洋大学","東京都・埼玉県・群馬県","私立","総合大学","https://www.toyo.ac.jp/","日東駒専"],["駒澤大学","東京都","私立","総合大学","https://www.komazawa-u.ac.jp/","日東駒専"],["専修大学","東京都・神奈川県","私立","総合大学","https://www.senshu-u.ac.jp/","日東駒専"],["成蹊大学","東京都","私立","総合大学","https://www.seikei.ac.jp/university/","成成明学獨國武"],["成城大学","東京都","私立","総合大学","https://www.seijo.ac.jp/","成成明学獨國武"],["明治学院大学","東京都・神奈川県","私立","総合大学","https://www.meijigakuin.ac.jp/","成成明学獨國武"],["獨協大学","埼玉県","私立","総合大学","https://www.dokkyo.ac.jp/","成成明学獨國武"],["國學院大學","東京都・神奈川県","私立","総合大学","https://www.kokugakuin.ac.jp/","成成明学獨國武"],["武蔵大学","東京都","私立","総合大学","https://www.musashi.ac.jp/","成成明学獨國武"],["関西大学","大阪府","私立","総合大学","https://www.kansai-u.ac.jp/","関関同立"],["関西学院大学","兵庫県","私立","総合大学","https://www.kwansei.ac.jp/","関関同立"],["同志社大学","京都府","私立","総合大学","https://www.doshisha.ac.jp/","関関同立"],["立命館大学","京都府・滋賀県・大阪府","私立","総合大学","https://www.ritsumei.ac.jp/","関関同立"],["芝浦工業大学","東京都・埼玉県","私立","理工系","https://www.shibaura-it.ac.jp/","理工系"],["東京電機大学","東京都・埼玉県","私立","理工系","https://www.dendai.ac.jp/","理工系"],["東京都市大学","東京都・神奈川県","私立","理工系","https://www.tcu.ac.jp/","理工系"],["工学院大学","東京都","私立","理工系","https://www.kogakuin.ac.jp/","理工系"]];

const F={
"東京大学":{url:"https://www.u-tokyo.ac.jp/ja/schools-orgs/faculties/faculty.html",items:[["法学部","法律・政治"],["医学部","医療・生命科学"],["工学部","工学"],["文学部","人文科学"],["理学部","自然科学"],["農学部","農・生命科学"],["経済学部","経済・経営"],["教養学部","総合・教養"],["教育学部","教育"],["薬学部","薬学・生命科学"]]},
"早稲田大学":{url:"https://www.waseda.jp/top/academics",items:[["政治経済学部","政治・経済"],["法学部","法律"],["文化構想学部","文化・表象"],["文学部","人文科学"],["教育学部","教育"],["商学部","商・経営"],["基幹理工学部","理工"],["創造理工学部","理工・建築"],["先進理工学部","理工・生命科学"],["社会科学部","社会科学"],["人間科学部","人間科学"],["スポーツ科学部","スポーツ科学"],["国際教養学部","国際・教養"]]},
"慶應義塾大学":{url:"https://www.keio.ac.jp/ja/academics/",items:[["文学部","人文科学"],["経済学部","経済"],["法学部","法律・政治"],["商学部","商・経営"],["医学部","医療・生命科学"],["理工学部","理工"],["総合政策学部","政策・社会"],["環境情報学部","情報・環境"],["看護医療学部","看護・医療"],["薬学部","薬学"]]}
};

const MEDIA={
"北海道大学":{crest:"https://www.hokudai.ac.jp/bureau/info-j/image/symbolmark.gif",photo:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Ginkgo_tree-lined_avenue_in_Hokkaido_University_01.jpg/1280px-Ginkgo_tree-lined_avenue_in_Hokkaido_University_01.jpg",photoTitle:"札幌キャンパス・イチョウ並木",credit:"ノボホショコロトソ / Wikimedia Commons / CC BY 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Ginkgo_tree-lined_avenue_in_Hokkaido_University_01.jpg",logoSource:"北海道大学公式シンボルマーク",logoUrl:"https://www.hokudai.ac.jp/introduction/information/symbol/"},
"東北大学":{crest:"https://www.tohoku.ac.jp/japanese/profile/about/03/about0301/logo_e_n.png",logoSource:"東北大学公式ロゴマーク",logoUrl:"https://www.tohoku.ac.jp/japanese/profile/about/03/about0301/"},
"慶應義塾大学":{crest:"https://imagedelivery.net/B3aR18lLMvcGgAp8NIV2xQ/b2ac5726-f806-4e8a-7653-1e269101ac00/public",logoSource:"慶應義塾大学公式ペンマーク",logoUrl:"https://www.keio.ac.jp/en/about/public-relations/logo/symbol/"}
};

const CAMPUS_MEDIA={
"北海道大学":{photo:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Ginkgo_tree-lined_avenue_in_Hokkaido_University_01.jpg/1280px-Ginkgo_tree-lined_avenue_in_Hokkaido_University_01.jpg",photoTitle:"札幌キャンパス・イチョウ並木",credit:"Wikimedia Commons",creditUrl:"https://commons.wikimedia.org/wiki/File:Ginkgo_tree-lined_avenue_in_Hokkaido_University_01.jpg"},
"東北大学":{photoTitle:"青葉山キャンパス",credit:"東北大学公式キャンパス案内",creditUrl:"https://www.tohoku.ac.jp/japanese/profile/campus/01/aobayama/"},
"東京大学":{photo:"https://www.u-tokyo.ac.jp/content/100116096.png",photoTitle:"本郷キャンパス",credit:"東京大学公式サイト",creditUrl:"https://www.u-tokyo.ac.jp/ja/society/facilities/b07_11.html"},
"東京科学大学":{photo:"https://www.isct.ac.jp/cms/contents/data/1/2740/a4baafa47cbd84f2317b93df22c53d1b.webp",photoTitle:"大岡山キャンパス",credit:"東京科学大学公式サイト",creditUrl:"https://www.isct.ac.jp/ja/news/fsuf97vhpicx"},
"慶應義塾大学":{photo:"https://www-keio.wsrvs.keio.ac.jp/en/assets/images/about/campus/hiyoshi/modal/pic_08.jpg",photoTitle:"日吉キャンパス",credit:"慶應義塾大学公式サイト",creditUrl:"https://www.keio.ac.jp/en/maps/visit/"}
};
const SITE_ICON={
"北海道大学":"https://www.hokudai.ac.jp/favicon.ico","東北大学":"https://www.tohoku.ac.jp/favicon.ico","筑波大学":"https://www.tsukuba.ac.jp/favicon.ico","東京大学":"https://www.u-tokyo.ac.jp/favicon.ico","東京科学大学":"https://www.isct.ac.jp/favicon.ico","一橋大学":"https://www.hit-u.ac.jp/favicon.ico","横浜国立大学":"https://www.ynu.ac.jp/favicon.ico","名古屋大学":"https://www.nagoya-u.ac.jp/favicon.ico","京都大学":"https://www.kyoto-u.ac.jp/favicon.ico","大阪大学":"https://www.osaka-u.ac.jp/favicon.ico","九州大学":"https://www.kyushu-u.ac.jp/favicon.ico","東京都立大学":"https://www.tmu.ac.jp/favicon.ico","早稲田大学":"https://www.waseda.jp/favicon.ico","慶應義塾大学":"https://www.keio.ac.jp/favicon.ico","上智大学":"https://www.sophia.ac.jp/favicon.ico","明治大学":"https://www.meiji.ac.jp/favicon.ico","中央大学":"https://www.chuo-u.ac.jp/favicon.ico","青山学院大学":"https://www.aoyama.ac.jp/favicon.ico","立教大学":"https://www.rikkyo.ac.jp/favicon.ico","法政大学":"https://www.hosei.ac.jp/favicon.ico"
};
const initials=n=>n.replace(/大学|義塾/g,'').slice(0,2);
function officialIcon(name){const x=D.find(v=>v[0]===name);if(!x)return '';try{return SITE_ICON[name]||new URL(x[4]).origin+'/favicon.ico'}catch(e){return ''}}
function crestNode(name){const m=MEDIA[name]||{},frame=el('div','uni-crest-frame');const src=m.crest||officialIcon(name);const isOfficialEmblem=!!m.crest;frame.title=isOfficialEmblem?(m.logoSource||name+' 公式シンボル'):(name+' 公式サイトアイコン（校章・大学章とは異なる場合があります）');if(src){const img=el('img','uni-crest');img.src=src;img.alt=isOfficialEmblem?name+' 公式シンボル':name+' 公式サイトアイコン（校章ではありません）';img.loading='lazy';img.onerror=()=>{img.remove();frame.append(el('span','uni-crest-fallback',initials(name)))};frame.append(img)}else frame.append(el('span','uni-crest-fallback',initials(name)));return frame}
const CAMPUS_ALIASES={
"北海道大学":"Hokkaido University","東北大学":"Tohoku University","筑波大学":"University of Tsukuba","東京大学":"University of Tokyo","東京科学大学":"Institute of Science Tokyo","一橋大学":"Hitotsubashi University","横浜国立大学":"Yokohama National University","名古屋大学":"Nagoya University","京都大学":"Kyoto University","大阪大学":"Osaka University","九州大学":"Kyushu University","東京都立大学":"Tokyo Metropolitan University","早稲田大学":"Waseda University","慶應義塾大学":"Keio University","上智大学":"Sophia University","明治大学":"Meiji University","中央大学":"Chuo University","青山学院大学":"Aoyama Gakuin University","立教大学":"Rikkyo University","法政大学":"Hosei University","日本大学":"Nihon University","東洋大学":"Toyo University","駒澤大学":"Komazawa University","専修大学":"Senshu University","成蹊大学":"Seikei University","成城大学":"Seijo University","明治学院大学":"Meiji Gakuin University","獨協大学":"Dokkyo University","國學院大學":"Kokugakuin University","武蔵大学":"Musashi University","関西大学":"Kansai University","関西学院大学":"Kwansei Gakuin University","同志社大学":"Doshisha University","立命館大学":"Ritsumeikan University","芝浦工業大学":"Shibaura Institute of Technology","東京電機大学":"Tokyo Denki University","東京都市大学":"Tokyo City University","工学院大学":"Kogakuin University"};
function commonsCampusPhoto(name,wrap,caption){
if(wrap.dataset.commonsRequested)return;wrap.dataset.commonsRequested='1';
const alias=CAMPUS_ALIASES[name]||name;
const searches=[name+' university campus',alias+' campus'];
const endpoint=q=>'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(q)+'&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600&format=json&origin=*';
Promise.all(searches.map(q=>fetch(endpoint(q)).then(r=>{if(!r.ok)throw new Error('commons');return r.json()}).catch(()=>({query:{pages:{}}})))).then(results=>{
if(!wrap.isConnected)return;
const pages=results.flatMap(data=>Object.values(data.query?.pages||{}));
const terms=[name.toLowerCase(),alias.toLowerCase()];
const ranked=pages.map(p=>({p,ii:p.imageinfo?.[0]})).filter(x=>x.ii?.thumburl&&x.ii?.descriptionurl).map(x=>{
const meta=x.ii.extmetadata||{},desc=(meta.ImageDescription?.value||'').replace(/<[^>]*>/g,' ').toLowerCase(),title=x.p.title.toLowerCase(),matched=terms.some(t=>t.length>3&&(title.includes(t)||desc.includes(t)));
const campus=/campus|university|univ|大学|キャンパス|校舎|構内/i.test(title+' '+desc);
return {...x,matched,campus,score:(terms.some(t=>t.length>3&&title.includes(t))?10:0)+(terms.some(t=>t.length>3&&desc.includes(t))?6:0)+(campus?3:0)};
}).filter(x=>x.matched&&x.campus).sort((a,b)=>b.score-a.score);
const hit=ranked[0];
if(!hit){wrap.classList.add('media-placeholder');if(caption)caption.textContent='確認できるキャンパス写真は未登録です · 大学公式サイトへ';return}
const img=el('img','uni-campus-photo');img.src=hit.ii.thumburl;img.alt=name+' キャンパス写真（Wikimedia Commons）';img.loading='lazy';img.onerror=()=>{img.remove();wrap.classList.add('media-placeholder');if(caption)caption.textContent='写真を表示できません · 出典ページを確認'};
const old=wrap.querySelector('.uni-campus-photo');if(old)old.remove();wrap.prepend(img);wrap.classList.remove('media-placeholder');
const meta=hit.ii.extmetadata||{},artist=meta.Artist?.value?.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()||'作者情報は掲載元を参照',license=meta.LicenseShortName?.value||'ライセンス情報は掲載元を参照';
const link=wrap.querySelector('.uni-photo-caption a');if(link){link.href=hit.ii.descriptionurl;link.textContent='写真出典・撮影者・'+license+' ↗';link.title=artist+' / '+license}
if(caption)caption.textContent='Wikimedia Commons · '+license;
}).catch(()=>{if(wrap.isConnected&&caption)caption.textContent='写真の取得に失敗しました · 大学公式サイトをご確認ください'});
}
function mediaNode(name,mode){const m={...(CAMPUS_MEDIA[name]||{}),...(MEDIA[name]||{})},wrap=el('div',mode==='card'?'school-media uni-card-visual':'uni-detail-visual');
if(m.photo){const img=el('img','uni-campus-photo');img.src=m.photo;img.alt=name+' '+(m.photoTitle||'キャンパス写真');img.loading='lazy';img.onerror=()=>{img.remove();wrap.classList.add('media-placeholder');commonsCampusPhoto(name,wrap,null)};wrap.append(img)}
else{wrap.classList.add('media-placeholder');wrap.append(el('span','media-placeholder-label','CAMPUS PHOTO'))}
const shade=el('div','uni-visual-shade');const identity=el('div','uni-visual-identity');identity.append(crestNode(name));const title=el('div','uni-visual-title');title.append(el('b','',name),el('span','',D.find(x=>x[0]===name)?.[1]||''));identity.append(title);shade.append(identity);wrap.append(shade);
if(mode==='detail'){const cap=el('div','uni-photo-caption');cap.append(el('span','',m.photoTitle||'キャンパス写真を検索中'));const a=el('a','','写真・シンボルの出典 ↗');a.href=m.creditUrl||m.logoUrl||D.find(x=>x[0]===name)?.[4]||'#';a.target='_blank';a.rel='noopener noreferrer';cap.append(a);wrap.append(cap);if(!m.photo)commonsCampusPhoto(name,wrap,cap.querySelector('span'))}
return wrap}

Object.assign(F,{
"北海道大学":{url:"https://www.hokudai.ac.jp/introduction/dept/",items:"文学部|人文科学;教育学部|教育;法学部|法律・政治;経済学部|経済・経営;理学部|自然科学;医学部|医学・保健;歯学部|歯学;薬学部|薬学;工学部|工学;農学部|農学・生命科学;獣医学部|獣医学;水産学部|水産科学"},
"東北大学":{url:"https://www.tohoku.ac.jp/japanese/academics/",items:"文学部|人文科学;教育学部|教育;法学部|法律;経済学部|経済・経営;理学部|自然科学;医学部|医学・保健;歯学部|歯学;薬学部|薬学・創薬;工学部|工学;農学部|農学・生命科学"},
"筑波大学":{url:"https://www.tsukuba.ac.jp/education/organization-ug-list/",items:"人文・文化学群|人文・文化;社会・国際学群|社会・国際;人間学群|教育・心理;生命環境学群|生命・環境;理工学群|理学・工学;情報学群|情報科学;医学群|医学・看護;体育専門学群|体育・スポーツ;芸術専門学群|芸術・デザイン;総合学域群|総合選抜・分野選択"},
"東京大学":{url:"https://www.u-tokyo.ac.jp/ja/schools-orgs/faculties/faculty.html",items:"法学部|法律・政治;医学部|医学・健康科学;工学部|工学;文学部|人文科学;理学部|自然科学;農学部|農学・生命科学;経済学部|経済;教養学部|総合・教養;教育学部|教育;薬学部|薬学・生命科学"},
"東京科学大学":{url:"https://www.isct.ac.jp/ja/011/education/relationship",items:"理学院|理学;工学院|工学;物質理工学院|材料・化学;情報理工学院|情報科学;生命理工学院|生命科学;環境・社会理工学院|環境・社会・建築;医学部|医学・保健;歯学部|歯学"},
"一橋大学":{url:"https://www.hit-u.ac.jp/academics/",items:"商学部|商学・経営;経済学部|経済;法学部|法律・政治;社会学部|社会科学;ソーシャル・データサイエンス学部|データサイエンス・社会課題"},
"横浜国立大学":{url:"https://www.ynu.ac.jp/education/",items:"教育学部|教育;経済学部|経済;経営学部|経営・会計;理工学部|理学・工学;都市科学部|都市・建築・環境"},
"名古屋大学":{url:"https://www.nagoya-u.ac.jp/sch-list/",items:"文学部|人文科学;教育学部|教育;法学部|法律・政治;経済学部|経済;情報学部|情報科学;理学部|自然科学;医学部|医学・保健;工学部|工学;農学部|農学・生命科学"},
"京都大学":{url:"https://www.kyoto-u.ac.jp/ja/international/students1/study1/undergraduate/facultieslist",items:"総合人間学部|総合・人間科学;文学部|人文科学;教育学部|教育;法学部|法律;経済学部|経済・経営;理学部|自然科学;医学部|医学・健康科学;薬学部|薬学;工学部|工学;農学部|農学・生命科学"},
"大阪大学":{url:"https://www.osaka-u.ac.jp/ja/academics/faculty",items:"文学部|人文科学;人間科学部|人間科学;外国語学部|外国語・国際;法学部|法律・政治;経済学部|経済;理学部|自然科学;医学部|医学・保健;歯学部|歯学;薬学部|薬学;工学部|工学;基礎工学部|基礎科学・工学"},
"九州大学":{url:"https://www.kyushu-u.ac.jp/f/62301/guidebook_2026.pdf",items:"共創学部|学際・国際;文学部|人文科学;教育学部|教育;法学部|法律;経済学部|経済;理学部|自然科学;医学部|医学・保健;歯学部|歯学;薬学部|薬学;工学部|工学;芸術工学部|デザイン・芸術工学;農学部|農学・生命科学"},
"東京都立大学":{url:"https://www.tmu.ac.jp/academics/",items:"人文社会学部|人文・社会;法学部|法律・政治;経済経営学部|経済・経営;理学部|自然科学;都市環境学部|都市・環境;システムデザイン学部|システム・デザイン;健康福祉学部|医療・福祉"},
"早稲田大学":{url:"https://www.waseda.jp/top/academics",items:"政治経済学部|政治・経済;法学部|法律;文化構想学部|文化・表象;文学部|人文科学;教育学部|教育;商学部|商・経営;基幹理工学部|理工;創造理工学部|理工・建築;先進理工学部|理工・生命科学;社会科学部|社会科学;人間科学部|人間科学;スポーツ科学部|スポーツ科学;国際教養学部|国際・教養"},
"慶應義塾大学":{url:"https://www.keio.ac.jp/ja/academics/",items:"文学部|人文科学;経済学部|経済;法学部|法律・政治;商学部|商・経営;医学部|医学・生命科学;理工学部|理工;総合政策学部|政策・社会;環境情報学部|情報・環境;看護医療学部|看護・医療;薬学部|薬学"},
"上智大学":{url:"https://www.sophia.ac.jp/jpn/academics/ug/",items:"神学部|神学;文学部|人文科学;総合人間科学部|人間・教育・心理・福祉;法学部|法律・政治;経済学部|経済・経営;外国語学部|外国語・地域研究;総合グローバル学部|国際・地域研究;国際教養学部|リベラルアーツ;理工学部|理工"},
"明治大学":{url:"https://www.meiji.ac.jp/koho/faculty/index.html",items:"法学部|法律;商学部|商・ビジネス;政治経済学部|政治・経済;文学部|人文科学;理工学部|理工;農学部|農学・生命科学;経営学部|経営;情報コミュニケーション学部|情報・社会;国際日本学部|国際・日本文化;総合数理学部|数理・情報"},
"中央大学":{url:"https://www.chuo-u.ac.jp/academics/faculties/",items:"法学部|法律・政治;経済学部|経済;商学部|商・経営;基幹理工学部|理工;社会理工学部|社会・理工;先進理工学部|先端理工;文学部|人文科学;総合政策学部|政策;国際経営学部|国際経営;国際情報学部|情報・国際"},
"青山学院大学":{url:"https://www.aoyama.ac.jp/outline/campus/",items:"文学部|人文科学;教育人間科学部|教育・心理;経済学部|経済;法学部|法律;経営学部|経営;国際政治経済学部|国際・政治・経済;総合文化政策学部|文化・政策;理工学部|理工;社会情報学部|社会・情報;地球社会共生学部|国際・地域;コミュニティ人間科学部|地域・人間科学"},
"立教大学":{url:"https://www.rikkyo.ac.jp/undergraduate/",items:"文学部|人文科学;異文化コミュニケーション学部|言語・異文化;経済学部|経済;経営学部|経営;理学部|自然科学;環境学部|環境;社会学部|社会;法学部|法律・政治;観光学部|観光・地域;コミュニティ福祉学部|福祉・地域;現代心理学部|心理・映像;スポーツウエルネス学部|スポーツ・健康"},
"法政大学":{url:"https://www.hosei.ac.jp/kyoiku/gakubu/",items:"法学部|法律・政治;文学部|人文科学;経営学部|経営;国際文化学部|国際・文化;人間環境学部|環境・社会;キャリアデザイン学部|キャリア・教育;デザイン工学部|デザイン・建築;グローバル教養学部（GIS）|国際・教養;経済学部|経済;社会学部|社会;現代福祉学部|福祉;スポーツ健康学部|スポーツ・健康;情報科学部|情報科学;理工学部|理工;生命科学部|生命科学"}
});
Object.assign(F,{"日本大学":{"url":"https://www.nihon-u.ac.jp/academics/","items":[["法学部","法律・政治"],["文理学部","人文・社会・自然科学"],["経済学部","経済"],["商学部","商・経営"],["芸術学部","芸術・デザイン"],["国際関係学部","国際・地域"],["危機管理学部","危機管理"],["スポーツ科学部","スポーツ科学"],["理工学部","理工"],["生産工学部","生産・工学"],["工学部","工学"],["医学部","医学"],["歯学部","歯学"],["松戸歯学部","歯学"],["生物資源科学部","生物・農・獣医"],["薬学部","薬学"]]},"東洋大学":{"url":"https://www.toyo.ac.jp/academics/","items":[["文学部","人文科学"],["経済学部","経済"],["経営学部","経営"],["法学部","法律"],["社会学部","社会"],["国際学部","国際"],["国際観光学部","観光"],["情報連携学部","情報・データ"],["福祉社会デザイン学部","福祉・社会"],["健康スポーツ科学部","健康・スポーツ"],["理工学部","理工"],["総合情報学部","情報"],["生命科学部","生命科学"],["食環境科学部","食・環境科学"]]},"駒澤大学":{"url":"https://www.komazawa-u.ac.jp/academics/","items":[["仏教学部","仏教・宗教"],["文学部","人文科学"],["経済学部","経済"],["法学部","法律"],["経営学部","経営"],["医療健康科学部","医療・健康"],["グローバル・メディア・スタディーズ学部","国際・メディア"]]},"専修大学":{"url":"https://www.senshu-u.ac.jp/education/","items":[["経済学部","経済"],["法学部","法律・政治"],["経営学部","経営"],["商学部","商・会計"],["文学部","人文科学"],["ネットワーク情報学部","情報・データ"],["人間科学部","心理・社会"],["国際コミュニケーション学部","国際・言語"]]},"成蹊大学":{"url":"https://www.seikei.ac.jp/university/education/","items":[["経済学部","経済"],["経営学部","経営"],["法学部","法律・政治"],["文学部","人文科学"],["理工学部","理工・データサイエンス"]]},"成城大学":{"url":"https://www.seijo.ac.jp/education/","items":[["経済学部","経済"],["文芸学部","文学・芸術"],["法学部","法律"],["社会イノベーション学部","社会・政策・心理"]]},"明治学院大学":{"url":"https://www.meijigakuin.ac.jp/academics/","items":[["文学部","人文科学"],["経済学部","経済・経営"],["社会学部","社会"],["法学部","法律・政治"],["国際学部","国際"],["心理学部","心理"],["情報数理学部","情報・数理"]]},"獨協大学":{"url":"https://www.dokkyo.ac.jp/academics/","items":[["外国語学部","外国語・言語文化"],["国際教養学部","国際・教養"],["経済学部","経済・経営"],["法学部","法律・政治"]]},"國學院大學":{"url":"https://www.kokugakuin.ac.jp/education/faculty","items":[["文学部","人文科学"],["神道文化学部","神道・宗教文化"],["法学部","法律"],["経済学部","経済"],["人間開発学部","教育・健康"],["観光まちづくり学部","観光・地域"]]},"武蔵大学":{"url":"https://www.musashi.ac.jp/academics/","items":[["人文学部","人文科学"],["経済学部","経済"],["社会学部","社会"],["国際教養学部","国際・教養"]]},"関西大学":{"url":"https://www.kansai-u.ac.jp/ja/academics/","items":[["法学部","法律・政治"],["文学部","人文科学"],["経済学部","経済"],["商学部","商・経営"],["社会学部","社会"],["政策創造学部","政策"],["外国語学部","外国語"],["人間健康学部","健康・福祉"],["総合情報学部","情報"],["社会安全学部","安全・防災"],["ビジネスデータサイエンス学部","ビジネス・データ"],["システム理工学部","理工"],["環境都市工学部","環境・都市・工学"],["化学生命工学部","化学・生命工学"]]},"関西学院大学":{"url":"https://www.kwansei.ac.jp/academics/","items":[["神学部","神学"],["文学部","人文科学"],["社会学部","社会"],["法学部","法律・政治"],["経済学部","経済"],["商学部","商・経営"],["人間福祉学部","福祉"],["国際学部","国際"],["教育学部","教育"],["総合政策学部","政策"],["理学部","自然科学"],["工学部","工学"],["生命環境学部","生命・環境"],["建築学部","建築"]]},"同志社大学":{"url":"https://www.doshisha.ac.jp/academics/undergrad/index.html","items":[["神学部","神学"],["文学部","人文科学"],["社会学部","社会"],["法学部","法律・政治"],["経済学部","経済"],["商学部","商・経営"],["政策学部","政策"],["文化情報学部","文化・情報"],["理工学部","理工"],["生命医科学部","生命・医療"],["スポーツ健康科学部","スポーツ・健康"],["心理学部","心理"],["グローバル・コミュニケーション学部","国際・言語"],["グローバル地域文化学部","国際・地域"]]},"立命館大学":{"url":"https://www.ritsumei.ac.jp/academics/","items":[["法学部","法律・政治"],["産業社会学部","社会"],["国際関係学部","国際"],["文学部","人文科学"],["経営学部","経営"],["政策科学部","政策"],["総合心理学部","心理"],["映像学部","映像・表現"],["経済学部","経済"],["スポーツ健康科学部","スポーツ・健康"],["食マネジメント学部","食・経営"],["理工学部","理工"],["情報理工学部","情報"],["生命科学部","生命科学"],["薬学部","薬学"],["グローバル教養学部","国際・教養"]]},"芝浦工業大学":{"url":"https://www.shibaura-it.ac.jp/faculty/","items":[["工学部","工学"],["システム理工学部","システム・理工"],["デザイン工学部","デザイン・工学"],["建築学部","建築"]]},"東京電機大学":{"url":"https://www.dendai.ac.jp/about/undergraduate/","items":[["システムデザイン工学部","システム・デザイン"],["未来科学部","建築・情報・ロボット"],["工学部","工学"],["理工学部","理工"],["工学部第二部","夜間・工学"]]},"東京都市大学":{"url":"https://www.tcu.ac.jp/academics/","items":[["理工学部","理工"],["建築都市デザイン学部","建築・都市"],["情報工学部","情報"],["環境学部","環境"],["メディア情報学部","メディア・情報"],["デザイン・データ科学部","デザイン・データ"],["都市生活学部","都市・生活"],["人間科学部","人間科学"]]},"工学院大学":{"url":"https://www.kogakuin.ac.jp/faculty/","items":[["先進工学部","先端工学"],["工学部","工学"],["建築学部","建築"],["情報学部","情報"]]}});
Object.values(F).forEach(v=>v.items=typeof v.items==="string"?v.items.split(";").map(x=>x.split("|")):v.items);
const PROFILE={
"北海道大学":{campus:"札幌キャンパス（札幌市）／函館キャンパス（函館市）",feature:"文系から理・工・農・獣医・水産まで12学部を擁する総合研究大学。",admission:"https://www.hokudai.ac.jp/admission/faculty/"},
"東北大学":{campus:"川内・青葉山・星陵・片平キャンパス（仙台市）",feature:"人文社会・理工・医歯薬・農学を備える総合大学。研究第一・門戸開放・実学尊重を理念に掲げる。",admission:"https://www.tnc.tohoku.ac.jp/"},
"筑波大学":{campus:"筑波キャンパス（つくば市）を中心に、東京キャンパス等を設置。",feature:"教育組織を「学群・学類」と呼び、分野横断型の教育・研究を展開。",admission:"https://ac.tsukuba.ac.jp/"},
"東京大学":{campus:"本郷・駒場・柏キャンパス（東京都・千葉県）",feature:"前期課程で幅広い教養を学び、後期課程で各学部の専門教育へ進む教育体系。",admission:"https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/"},
"東京科学大学":{campus:"大岡山・すずかけ台・田町・湯島・国府台など（東京都・神奈川県）",feature:"理工学系と医歯学系の教育研究を統合した大学。学士課程の教育組織は学院・学部等で構成。",admission:"https://www.isct.ac.jp/ja/admissions"},
"一橋大学":{campus:"国立キャンパス（国立市）を中心に、千代田・小平地区にも施設。",feature:"社会科学を中心とする教育研究に強みを持ち、データサイエンス領域も展開。",admission:"https://www.hit-u.ac.jp/admission/"},
"横浜国立大学":{campus:"常盤台キャンパス（横浜市保土ケ谷区）",feature:"教育・経済・経営・理工・都市科学の5学部を擁する総合大学。",admission:"https://www.ynu.ac.jp/exam/"},
"名古屋大学":{campus:"東山・鶴舞・大幸キャンパス（名古屋市）",feature:"情報学を含む9学部で幅広い専門教育を行う研究総合大学。",admission:"https://www.nagoya-u.ac.jp/admissions/"},
"京都大学":{campus:"吉田・宇治・桂キャンパス（京都府）",feature:"自由の学風を掲げ、基礎研究から応用研究まで多様な分野を探究する総合大学。",admission:"https://www.kyoto-u.ac.jp/ja/admissions"},
"大阪大学":{campus:"豊中・吹田・箕面キャンパス（大阪府）",feature:"人文社会・外国語・理工・医歯薬など11学部を持ち、学際的な教育研究を推進。",admission:"https://www.osaka-u.ac.jp/ja/admissions"},
"九州大学":{campus:"伊都・病院・筑紫・大橋など（福岡県）",feature:"共創・人文社会・理工・医歯薬・芸術工学・農学まで12学部を擁する総合大学。",admission:"https://www.kyushu-u.ac.jp/ja/admission/"},
"東京都立大学":{campus:"南大沢・日野・荒川キャンパス（東京都）",feature:"大都市東京の課題を教育研究のテーマとし、人文社会から理工・健康福祉まで7学部を展開。",admission:"https://www.tmu.ac.jp/entrance.html"},
"早稲田大学":{campus:"早稲田・戸山・西早稲田・所沢など（東京都・埼玉県）",feature:"多様な学問分野と国際的な教育環境を持つ私立総合大学。13学部を設置。",admission:"https://www.waseda.jp/inst/admission/"},
"慶應義塾大学":{campus:"三田・日吉・矢上・信濃町・芝共立・湘南藤沢など（東京都・神奈川県）",feature:"実学の精神を掲げ、人文社会・経済・法・理工・医療・情報など10学部を展開。",admission:"https://www.keio.ac.jp/ja/admissions/"},
"上智大学":{campus:"四谷キャンパス（東京都千代田区）を中心に展開。",feature:"外国語・国際系を含む幅広い学部が四谷キャンパスに集まり、多文化・多言語環境で学ぶ。",admission:"https://www.sophia.ac.jp/jpn/admissions/"},
"明治大学":{campus:"駿河台・和泉・生田・中野キャンパス（東京都・神奈川県）",feature:"法律・商・政治経済・人文・理工・農・情報など10学部を設置。",admission:"https://www.meiji.ac.jp/exam/"},
"中央大学":{campus:"多摩・後楽園・茗荷谷・市ケ谷・市ケ谷田町など（東京都）",feature:"法学・経済・商学に加え、理工・政策・国際・情報分野を備える総合大学。",admission:"https://www.chuo-u.ac.jp/admission/"},
"青山学院大学":{campus:"青山キャンパス（東京都渋谷区）／相模原キャンパス（神奈川県相模原市）",feature:"青山と相模原の2キャンパスで、人文社会・国際・理工・情報など多様な学びを展開。",admission:"https://www.aoyama.ac.jp/admission/undergraduate/examination/"},
"立教大学":{campus:"池袋キャンパス（東京都豊島区）／新座キャンパス（埼玉県新座市）",feature:"リベラルアーツ教育と国際性を重視し、12学部で人文社会・自然科学・環境・健康を学べる。",admission:"https://www.rikkyo.ac.jp/admissions/"},
"法政大学":{campus:"市ケ谷・多摩・小金井キャンパス（東京都）",feature:"15学部を3キャンパスに配置し、人文社会・政策・デザイン・情報・理工・生命科学まで幅広く学べる。",admission:"https://nyushi.hosei.ac.jp/"}
};

D.push(
["日本大学","東京都・千葉県・神奈川県・静岡県・福島県","私立","総合大学","https://www.nihon-u.ac.jp/","日東駒専"],
["東洋大学","東京都・埼玉県","私立","総合大学","https://www.toyo.ac.jp/","日東駒専"],
["駒澤大学","東京都","私立","総合大学","https://www.komazawa-u.ac.jp/","日東駒専"],
["専修大学","東京都・神奈川県","私立","総合大学","https://www.senshu-u.ac.jp/","日東駒専"],
["成蹊大学","東京都","私立","総合大学","https://www.seikei.ac.jp/university/","成成明学獨國武"],
["成城大学","東京都","私立","総合大学","https://www.seijo.ac.jp/","成成明学獨國武"],
["明治学院大学","東京都・神奈川県","私立","総合大学","https://www.meijigakuin.ac.jp/","成成明学獨國武"],
["獨協大学","埼玉県","私立","総合大学","https://www.dokkyo.ac.jp/","成成明学獨國武"],
["國學院大學","東京都・神奈川県","私立","総合大学","https://www.kokugakuin.ac.jp/","成成明学獨國武"],
["武蔵大学","東京都","私立","総合大学","https://www.musashi.ac.jp/","成成明学獨國武"],
["関西大学","大阪府","私立","総合大学","https://www.kansai-u.ac.jp/","関関同立"],
["関西学院大学","兵庫県","私立","総合大学","https://www.kwansei.ac.jp/","関関同立"],
["同志社大学","京都府","私立","総合大学","https://www.doshisha.ac.jp/","関関同立"],
["立命館大学","京都府・滋賀県・大阪府","私立","総合大学","https://www.ritsumei.ac.jp/","関関同立"],
["芝浦工業大学","東京都・埼玉県","私立","理工系","https://www.shibaura-it.ac.jp/","理工系"],
["東京電機大学","東京都・埼玉県","私立","理工系","https://www.dendai.ac.jp/","理工系"],
["東京都市大学","東京都・神奈川県","私立","理工・総合","https://www.tcu.ac.jp/","理工系"],
["工学院大学","東京都","私立","理工系","https://www.kogakuin.ac.jp/","理工系"]
);
const uniqueUniversityRows=D.filter((row,index)=>D.findIndex(item=>item[0]===row[0])===index);
D.splice(0,D.length,...uniqueUniversityRows);
Object.assign(F,{
"日本大学":{url:"https://www.nihon-u.ac.jp/academics/",items:"法学部|法律・政治;文理学部|人文・社会・自然科学;経済学部|経済;商学部|商・経営;芸術学部|芸術・表現;国際関係学部|国際;危機管理学部|危機管理;スポーツ科学部|スポーツ科学;理工学部|理学・工学;生産工学部|生産・工学;工学部|工学;医学部|医学;歯学部|歯学;松戸歯学部|歯学;生物資源科学部|生命・生物資源;薬学部|薬学"},
"東洋大学":{url:"https://www.toyo.ac.jp/academics/",items:"文学部|人文科学;経済学部|経済;経営学部|経営;法学部|法律;社会学部|社会;国際学部|国際;国際観光学部|観光;情報連携学部|情報;福祉社会デザイン学部|福祉・社会;健康スポーツ科学部|健康・スポーツ;理工学部|理工;総合情報学部|情報;生命科学部|生命科学;食環境科学部|食・環境"},
"駒澤大学":{url:"https://www.komazawa-u.ac.jp/academics/",items:"仏教学部|仏教・宗教;文学部|人文科学;経済学部|経済;法学部|法律;経営学部|経営;医療健康科学部|医療・健康;グローバル・メディア・スタディーズ学部|国際・メディア"},
"専修大学":{url:"https://www.senshu-u.ac.jp/education/",items:"経済学部|経済;法学部|法律・政治;経営学部|経営;商学部|商・会計;文学部|人文科学;人間科学部|心理・社会;国際コミュニケーション学部|国際・言語;ネットワーク情報学部|情報"},
"成蹊大学":{url:"https://www.seikei.ac.jp/university/education/",items:"経済学部|経済;経営学部|経営;法学部|法律・政治;文学部|人文科学;国際共創学部|国際・環境;理工学部|理工"},
"成城大学":{url:"https://www.seijo.ac.jp/education/",items:"経済学部|経済・経営;文芸学部|文学・芸術・文化;法学部|法律;社会イノベーション学部|政策・心理・社会"},
"明治学院大学":{url:"https://www.meijigakuin.ac.jp/academics/",items:"文学部|人文科学;経済学部|経済・経営;社会学部|社会;法学部|法律・政治;国際学部|国際;心理学部|心理・教育;情報数理学部|情報・数理"},
"獨協大学":{url:"https://www.dokkyo.ac.jp/academics/",items:"外国語学部|外国語・言語文化;国際教養学部|国際・教養;経済学部|経済・経営;法学部|法律・政治"},
"國學院大學":{url:"https://www.kokugakuin.ac.jp/education",items:"文学部|人文・歴史;神道文化学部|神道・宗教文化;法学部|法律;経済学部|経済・経営;人間開発学部|教育・健康;観光まちづくり学部|観光・地域"},
"武蔵大学":{url:"https://www.musashi.ac.jp/education/",items:"経済学部|経済・経営;人文学部|人文・文化;社会学部|社会;国際教養学部|国際・教養"},
"関西大学":{url:"https://www.kansai-u.ac.jp/ja/academics/",items:"法学部|法律・政治;文学部|人文科学;経済学部|経済;商学部|商・経営;社会学部|社会;政策創造学部|政策;外国語学部|外国語;人間健康学部|健康・福祉;総合情報学部|情報;社会安全学部|安全・防災;ビジネスデータサイエンス学部|データサイエンス;システム理工学部|理工;環境都市工学部|環境・都市工学;化学生命工学部|化学・生命"},
"関西学院大学":{url:"https://www.kwansei.ac.jp/academics/undergraduate.html",items:"神学部|神学;文学部|人文科学;社会学部|社会;法学部|法律・政治;経済学部|経済;商学部|商・経営;人間福祉学部|福祉;国際学部|国際;教育学部|教育;総合政策学部|政策;理学部|自然科学;工学部|工学;生命環境学部|生命・環境;建築学部|建築"},
"同志社大学":{url:"https://www.doshisha.ac.jp/academics/undergraduate.html",items:"神学部|神学;文学部|人文科学;社会学部|社会;法学部|法律・政治;経済学部|経済;商学部|商・経営;政策学部|政策;文化情報学部|文化・情報;理工学部|理工;生命医科学部|生命・医療;スポーツ健康科学部|スポーツ・健康;心理学部|心理;グローバル・コミュニケーション学部|国際・言語;グローバル地域文化学部|国際・地域"},
"立命館大学":{url:"https://www.ritsumei.ac.jp/academics/",items:"法学部|法律;産業社会学部|社会;国際関係学部|国際;文学部|人文科学;映像学部|映像・表現;経営学部|経営;政策科学部|政策;総合心理学部|心理;グローバル教養学部|国際・教養;経済学部|経済;スポーツ健康科学部|スポーツ・健康;食マネジメント学部|食・経営;理工学部|理工;情報理工学部|情報;生命科学部|生命科学;薬学部|薬学"},
"芝浦工業大学":{url:"https://www.shibaura-it.ac.jp/faculty/",items:"工学部|工学;システム理工学部|システム・理工;デザイン工学部|デザイン・工学;建築学部|建築"},
"東京電機大学":{url:"https://www.dendai.ac.jp/academics/",items:"システムデザイン工学部|システム・デザイン;未来科学部|情報・建築;工学部|工学;理工学部|理工"},
"東京都市大学":{url:"https://www.tcu.ac.jp/academics/",items:"理工学部|理工;建築都市デザイン学部|建築・都市;情報工学部|情報;環境学部|環境;メディア情報学部|メディア・情報;デザイン・データ科学部|デザイン・データ;都市生活学部|都市・生活;人間科学部|人間科学"},
"工学院大学":{url:"https://www.kogakuin.ac.jp/faculty/",items:"先進工学部|先端工学;工学部|工学;建築学部|建築;情報学部|情報"}
});
Object.keys(F).filter(n=>!D.some(x=>x[0]===n)).forEach(()=>{});
Object.values(F).forEach(v=>v.items=typeof v.items==="string"?v.items.split(";").map(x=>x.split("|")):v.items);
Object.assign(PROFILE,{
"日本大学":{feature:"16学部を擁し、人文社会・芸術・国際・スポーツ・理工・医歯薬・生物資源まで多様な専門分野を展開。学部ごとにキャンパスや学びの特色が大きく異なる。",campus:"学部ごとに東京都・千葉県・神奈川県・静岡県・福島県などに分散。志望学部の所在地・通学キャンパスを必ず確認。",admission:"https://www.nihon-u.ac.jp/admission/"},
"東洋大学":{feature:"人文社会・国際・観光・情報・福祉・健康・理工・生命・食環境など14学部を展開。専門教育に加え、分野横断やデータサイエンス教育にも取り組む。",campus:"白山・赤羽台・川越・朝霞・板倉など。学部・学科によりキャンパスが異なるため最新の学部別案内を確認。",admission:"https://www.toyo.ac.jp/nyushi/"},
"駒澤大学":{feature:"仏教学部から人文社会・経済・法・経営、医療健康、グローバル・メディアまで7学部を展開。仏教の伝統を背景に、幅広い教養と専門性を学ぶ。",campus:"駒沢キャンパス（東京都世田谷区）を中心に学ぶ。",admission:"https://www.komazawa-u.ac.jp/admission/"},
"専修大学":{feature:"経済・法・経営・商・文学・人間科学・国際コミュニケーション・ネットワーク情報の8学部を持つ総合大学。社会科学と実践的な学びに幅広く対応。",campus:"神田キャンパス（東京都千代田区）／生田キャンパス（神奈川県川崎市）。学部ごとの配置を確認。",admission:"https://www.senshu-u.ac.jp/admission/"},
"成蹊大学":{feature:"経済・経営・法・文・国際共創・理工の6学部を擁し、少人数教育や全学共通の教養教育を通じて専門と幅広い視野を育てる。",campus:"吉祥寺キャンパス（東京都武蔵野市）。",admission:"https://www.seikei.ac.jp/university/admissions/"},
"成城大学":{feature:"経済・文芸・法・社会イノベーションの4学部を設置。人文・社会科学を中心に、少人数教育を通じて専門性を深める。",campus:"東京都世田谷区のキャンパスに学部を集約。",admission:"https://www.seijo.ac.jp/admission/"},
"明治学院大学":{feature:"文学・経済・社会・法・国際・心理・情報数理の分野を展開。キリスト教主義教育を基盤に、人間理解と国際的な視野を育てる。",campus:"白金キャンパス（東京都港区）／横浜キャンパス（神奈川県横浜市）。学部・年次で異なる。",admission:"https://www.meijigakuin.ac.jp/admission/"},
"獨協大学":{feature:"外国語・国際教養・経済・法の4学部を設置。外国語教育や国際交流に力を入れ、言語・文化・社会を横断して学べる。",campus:"埼玉県草加市のキャンパス。",admission:"https://www.dokkyo.ac.jp/admissions/"},
"國學院大學":{feature:"文学・神道文化・法・経済・人間開発・観光まちづくりの分野を展開。日本の文化・歴史への深い学びと現代社会の課題を結びつける。",campus:"渋谷キャンパス（東京都渋谷区）／たまプラーザキャンパス（神奈川県横浜市）。",admission:"https://www.kokugakuin.ac.jp/admissions"},
"武蔵大学":{feature:"経済・人文・社会・国際教養の4学部を設置。少人数のゼミ教育を特色とし、対話・調査・発表を通じて学びを深める。",campus:"江古田キャンパス（東京都練馬区）。",admission:"https://www.musashi.ac.jp/admissions/"},
"関西大学":{feature:"法・文・経済・商・社会から政策・外国語・情報・安全・データサイエンス・理工系まで多彩な学部を展開。",campus:"千里山・高槻・高槻ミューズ・堺キャンパス（大阪府）。学部別配置を確認。",admission:"https://www.nyusi.kansai-u.ac.jp/"},
"関西学院大学":{feature:"人文社会・国際・教育・政策に加え、理学・工学・生命環境・建築まで14学部を展開。幅広い教養と専門性、国際的な学びを重視。",campus:"西宮上ケ原・西宮聖和・神戸三田キャンパス（兵庫県）など。学部別配置を確認。",admission:"https://www.kwansei.ac.jp/admissions/"},
"同志社大学":{feature:"人文社会・政策・文化情報・理工・生命医科学・心理・国際系など多彩な学部を展開。良心教育を基礎に、専門性と幅広い教養を育てる。",campus:"今出川・京田辺キャンパス（京都府）。学部ごとに所属キャンパスが異なる。",admission:"https://www.doshisha.ac.jp/admissions/"},
"立命館大学":{feature:"人文社会・国際・映像・心理・政策・経営・スポーツ・食・理工・情報・生命・薬学まで幅広い学部を展開。",campus:"衣笠（京都市）・びわこくさつ（滋賀県草津市）・大阪いばらき（大阪府茨木市）など。学部別配置を確認。",admission:"https://www.ritsumei.ac.jp/admission/"},
"芝浦工業大学":{feature:"工学・システム理工・デザイン工・建築の4学部を持つ理工系大学。工学的な専門性と実践的な課題解決力を育てる。",campus:"豊洲（東京都江東区）／大宮（埼玉県さいたま市）。学部・年次で異なる。",admission:"https://www.shibaura-it.ac.jp/admission/"},
"東京電機大学":{feature:"システムデザイン工・未来科学・工・理工の4学部を展開。ものづくり・情報・電気電子・建築など技術分野を実践的に学ぶ。",campus:"東京千住キャンパス（東京都足立区）／埼玉鳩山キャンパス（埼玉県鳩山町）。",admission:"https://www.dendai.ac.jp/admission/"},
"東京都市大学":{feature:"理工・建築都市デザイン・情報工・環境・メディア情報・デザインデータ科学・都市生活・人間科学などを展開。",campus:"世田谷・横浜・等々力など。学部再編やキャンパス変更があるため最新の公式案内を確認。",admission:"https://www.tcu.ac.jp/examinee/"},
"工学院大学":{feature:"先進工・工・建築・情報の4学部を持つ理工系大学。科学技術・ものづくり・建築・情報の専門教育を展開。",campus:"新宿キャンパス（東京都新宿区）／八王子キャンパス（東京都八王子市）。",admission:"https://www.kogakuin.ac.jp/admissions/"}
});

const K={fav:'folio.univ.fav.v1',cmp:'folio.univ.compare.v1',score:'folio.univ.scores.v1',mock:'folio.univ.mocks.v1',plan:'folio.univ.schedule.v1',paper:'folio.univ.papers.v1',notes:'folio.univ.notes.v1',facultyNotes:'folio.univ.facultyNotes.v1'};
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}},readObj=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let root=null,tab='home',q='',pref='all',kind='all',marchOnly=false,groupFilter='',groupSelect='all',fieldFilter='all',statusFilter='all';const MARCH_NAMES=['明治大学','青山学院大学','立教大学','中央大学','法政大学'];
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
const btn=(label,attr,value)=>{const b=el('button','action',label);if(typeof attr==='string'){if(value!==undefined)b.dataset[attr]=String(value)}else if(attr&&typeof attr==='object'){Object.entries(attr).forEach(([k,v])=>b.dataset[k]=String(v))}return b};
const safeDate=v=>v?new Date(v+'T00:00:00').toLocaleDateString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit'}):'日付未設定';
function mount(){if(root)return;root=el('div');root.id='folioUniversityPortal';root.setAttribute('aria-label','folio.exam 大学モード');
root.innerHTML=`<header class="top"><div class="brand">folio<span>.</span>exam <small>/ UNIVERSITY</small><i>VER.7.9 UNIVERSITY DETAIL DEEP GUIDE</i></div><button class="back" data-back>← モード選択</button></header>
<main class="wrap">
<section class="hero"><div class="hero-status"><span class="status-dot"></span> 先行公開中 <small>正式リリース 2026.12.12</small></div><div class="kicker">UNIVERSITY ADMISSIONS / 2027</div><h1>進路を探す。<br>未来を組み立てる。</h1><p>大学選びから受験準備、記録、出願スケジュールまで。自分の進路を一つの場所で整理。</p><div class="hero-meta"><span>UNIVERSITY DATABASE</span><span>MY CANDIDATES</span><span>EXAM PLANNER</span><span>STUDY LOG</span></div></section>
<nav class="tabs"><button class="tab active" data-tab="home"><span class="tab-icon" aria-hidden="true">⌂</span><span>ホーム</span></button><button class="tab" data-tab="search"><span class="tab-icon" aria-hidden="true">⌕</span><span>大学を探す</span></button><button class="tab" data-tab="compare"><span class="tab-icon" aria-hidden="true">☆</span><span>志望校</span></button><button class="tab" data-tab="research"><span class="tab-icon" aria-hidden="true">▤</span><span>研究ノート</span></button><button class="tab" data-tab="scores"><span class="tab-icon" aria-hidden="true">▤</span><span>共通テスト</span></button><button class="tab" data-tab="mocks"><span class="tab-icon" aria-hidden="true">▥</span><span>模試記録</span></button><button class="tab" data-tab="schedule"><span class="tab-icon" aria-hidden="true">▦</span><span>出願カレンダー</span></button><button class="tab" data-tab="papers"><span class="tab-icon" aria-hidden="true">▧</span><span>過去問管理</span></button><button class="tab" data-tab="about"><span class="tab-icon" aria-hidden="true">ⓘ</span><span>このモードについて</span></button></nav>
<section class="panel" data-view="home"><div class="section-head"><div><div class="eyebrow">YOUR ADMISSIONS HUB</div><h2>受験準備ダッシュボード</h2><p class="muted">候補校・得点・予定をまとめて確認できます。</p></div><span class="release-chip">VER.7.9 UNIVERSITY DETAIL DEEP GUIDE</span></div><div class="dash-stats" id="udashStats"></div><div class="dash-grid"><div class="dash-card"><div class="eyebrow">MY UNIVERSITY LIST</div><h3>志望校リスト</h3><div id="udashSchools"></div><button class="text-link" data-go="compare">志望校を確認 →</button></div><div class="dash-card"><div class="eyebrow">UPCOMING</div><h3>直近の予定</h3><div id="udashEvents"></div><button class="text-link" data-go="schedule">予定を管理 →</button></div><div class="dash-card"><div class="eyebrow">COMMON TEST</div><h3>共通テスト得点</h3><div id="udashScore"></div><button class="text-link" data-go="scores">得点を記録 →</button></div><div class="dash-card"><div class="eyebrow">STUDY LOG</div><h3>過去問の取り組み</h3><div id="udashPapers"></div><button class="text-link" data-go="papers">記録を追加 →</button></div></div></section>
<section class="panel hidden" data-view="search"><div class="section-head"><div><div class="eyebrow">UNIVERSITY DIRECTORY</div><h2>大学データベース</h2><p class="muted">大学名・地域・設置区分・分野から検索できます。</p></div><span class="release-chip">掲載校 <b id="ucount">38</b></span></div><div class="filters"><div class="wide"><label>大学名・地域・分野</label><input id="uq" type="search" placeholder="例：横浜、理工、東京大学"></div><div><label>地域</label><select id="up"><option value="all">すべて</option><option>北海道</option><option>宮城県</option><option>茨城県</option><option>東京都</option><option>神奈川県</option><option>愛知県</option><option>京都府</option><option>大阪府</option><option>福岡県</option><option>埼玉県</option><option>群馬県</option><option>兵庫県</option><option>滋賀県</option><option>千葉県</option><option>福島県</option></select></div><div><label>設置区分</label><select id="uk"><option value="all">すべて</option><option>国立</option><option>公立</option><option>私立</option></select></div><button class="action" data-reset>リセット</button></div><div class="quick-filters" aria-label="クイック検索"><button type="button" class="quick-filter" data-march>MARCH 5校</button><button type="button" class="quick-filter" data-group="日東駒専">日東駒専</button><button type="button" class="quick-filter" data-group="成成明学獨國武">成成明学獨國武</button><button type="button" class="quick-filter" data-group="関関同立">関関同立</button><button type="button" class="quick-filter" data-group="理工系">理工系大学</button><button type="button" class="quick-filter" data-filter="理工">理工系</button><button type="button" class="quick-filter" data-filter="国際">国際系</button><button type="button" class="quick-filter" data-filter="医">医療系</button><button type="button" class="quick-filter" data-filter="all">すべて表示</button></div><div class="advanced-filters" aria-label="詳細な検索条件">
<div class="advanced-heading"><div><span class="eyebrow">REFINE YOUR SEARCH</span><b>条件を追加して絞り込む</b></div><span class="advanced-hint">複数条件の組み合わせに対応</span></div>
<div class="advanced-grid">
<div><label for="ugroup">大学グループ</label><select id="ugroup"><option value="all">指定なし</option><option value="日東駒専">日東駒専</option><option value="成成明学獨國武">成成明学獨國武</option><option value="関関同立">関関同立</option><option value="理工系">理工系大学</option></select></div>
<div><label for="ufield">学部・学問分野</label><select id="ufield"><option value="all">すべての分野</option><option value="humanities">文学・外国語・文化</option><option value="law">法学・政治</option><option value="economics">経済・経営・商学</option><option value="social">社会・心理・福祉</option><option value="international">国際・地域</option><option value="education">教育・保育</option><option value="science">理学・工学・建築</option><option value="information">情報・データサイエンス</option><option value="medical">医学・歯学・薬学・看護</option><option value="life">生命・農学・環境</option><option value="arts">芸術・表現・デザイン</option><option value="sports">スポーツ・健康</option></select></div>
<div><label for="ustatus">登録状況</label><select id="ustatus"><option value="all">すべて</option><option value="fav">お気に入り登録済み</option><option value="cmp">比較候補に登録済み</option><option value="unregistered">未登録のみ</option></select></div>
</div>
<div class="filter-tools"><span id="uactiveFilters" class="active-filter-summary">条件指定なし</span><button type="button" class="filter-clear" data-reset>条件をすべてクリア</button></div>
</div><div class="count" id="uresultCount" aria-live="polite"></div><div class="results" id="uresults"></div></section>
<section class="panel hidden" data-view="compare"><div class="eyebrow">MY CANDIDATES</div><h2>志望校リスト</h2><p class="muted">お気に入り・比較候補をまとめて管理。比較候補は最大6校です。</p><div id="ucompare"></div></section>
<section class="panel hidden" data-view="scores"><div class="eyebrow">COMMON TEST TRACKER</div><h2>共通テスト 得点記録</h2><p class="muted">自己採点や模試の得点を入力。入力内容はこの端末に保存されます。</p><div class="scores" id="uscores"></div><div class="score-total" id="utotal">合計 0 / 1100</div><button class="primary" data-save-score>得点を保存</button><p class="muted" id="ustatus"></p></section>
<section class="panel hidden" data-view="mocks"><div class="eyebrow">MOCK EXAM JOURNAL</div><h2>模試記録</h2><p class="muted">模試名・実施日・得点・振り返りを記録できます。</p><form class="entry-form" id="mockForm"><label>模試名<input name="name" required placeholder="例：全国模試 第1回"></label><label>実施日<input name="date" type="date"></label><label>得点<input name="score" type="number" min="0" max="1000" placeholder="総合得点"></label><label>振り返り<textarea name="note" rows="2" placeholder="できたこと・次に確認したいこと"></textarea></label><button class="primary" type="submit">模試記録を追加</button></form><div id="umockList" class="record-list"></div></section>
<section class="panel hidden" data-view="schedule"><div class="eyebrow">APPLICATION CALENDAR</div><h2>出願・受験スケジュール</h2><p class="muted">出願開始・締切、試験日、合格発表などを自分で登録できます。</p><form class="entry-form schedule-form" id="planForm"><label>予定名<input name="name" required placeholder="例：○○大学 出願締切"></label><label>日付<input name="date" type="date" required></label><label>大学名<input name="school" placeholder="大学名（任意）"></label><label>区分<select name="type"><option>出願</option><option>試験</option><option>合格発表</option><option>手続き</option><option>その他</option></select></label><button class="primary" type="submit">予定を追加</button></form><div id="uplanList" class="record-list"></div></section>
<section class="panel hidden" data-view="papers"><div class="eyebrow">PAST PAPER LOG</div><h2>過去問・演習管理</h2><p class="muted">大学・学部、年度、科目、得点、解き直し状況を記録します。</p><form class="entry-form paper-form" id="paperForm"><label>大学・学部<input name="school" required placeholder="例：○○大学 経済学部"></label><label>年度<input name="year" type="number" min="1990" max="2100" placeholder="2026"></label><label>科目<input name="subject" required placeholder="英語・数学など"></label><label>得点<input name="score" type="text" placeholder="例：72 / 100"></label><label>状況<select name="status"><option>未復習</option><option>解き直し予定</option><option>復習済み</option></select></label><button class="primary" type="submit">演習記録を追加</button></form><div id="upaperList" class="record-list"></div></section>
<section class="panel hidden" data-view="research"><div class="eyebrow">MY UNIVERSITY RESEARCH</div><h2>大学研究ノート</h2><p class="muted">お気に入り・比較候補の大学を一覧にして、調べたことや気になる点をまとめて保存できます。</p><div class="research-summary" id="uresearch"></div></section><section class="panel hidden" data-view="about"><div class="eyebrow">ABOUT UNIVERSITY MODE</div><h2>大学モードについて</h2><div class="about-grid"><div><h3>正式リリース</h3><p>2026年12月12日</p></div><div><h3>大学データベース</h3><p>38校を掲載。38校分の学部・学群・学院等の一覧を登録。学科・専攻単位の全件網羅を意味するものではありません。</p></div><div><h3>データの見方</h3><p>公式情報・予備校の難易度予想・出版社の過去問情報を区別。年度・入試方式・出典を確認して利用してください。</p></div><div><h3>保存方式</h3><p>志望校・得点・模試・予定・過去問記録は利用中のブラウザ内に保存。クラウド同期は未対応。</p></div><div><h3>情報の確認</h3><p>学部・学科、入試方式、募集要項、科目・配点、日程、学費は年度により変わります。必ず各大学の最新公式情報を確認してください。</p></div></div><p class="foot">本モードは大学受験準備を支援するツールです。掲載校数や情報範囲は今後も段階的に拡充します。大学データベースは全国すべての大学を網羅したものではありません。</p></section>
<p class="foot">folio.exam UNIVERSITY · 正式リリース 2026.12.12 · 情報は各大学の公式サイトで必ずご確認ください。</p></main><div class="detail hidden" id="udetail"></div>`;
document.body.append(root);const gate=document.getElementById('examAuthGate');if(gate)gate.style.visibility='hidden';document.body.style.overflow='hidden';render()}

const FIELD_RULES={
humanities:/文学|人文|外国語|言語|文化|哲学|歴史|文芸|日本語/,
law:/法学|法律|政治|行政|公共政策/,
economics:/経済|経営|商学|会計|金融|ビジネス/,
social:/社会|心理|福祉|人間科学|コミュニティ|社会学/,
international:/国際|地域|グローバル|観光|異文化/,
education:/教育|教員|保育|児童|発達/,
science:/理工|工学|理学|建築|機械|電気|化学|物理|数学|デザイン工学/,
information:/情報|データ|AI|人工知能|ネットワーク|メディア情報/,
medical:/医学|医療|看護|薬学|歯学|保健|リハビリ/,
life:/生命|農学|生物|環境|水産|獣医|食環境/,
arts:/芸術|美術|音楽|映像|表現|デザイン/,
sports:/スポーツ|健康|体育|運動/
};
function list(){
const fav=read(K.fav),cmp=read(K.cmp);
return D.filter(x=>{
const p=PROFILE[x[0]]||{},g=(typeof MARCH_GUIDE!=='undefined'&&MARCH_GUIDE[x[0]])||{},items=F[x[0]]?.items||[];
const faculty=items.map(a=>a.join(' ')).join(' ');
const searchable=[...x,faculty,p.feature||'',p.campus||'',g.intro||'',g.campuses||'',g.focus||''].join(' ').toLowerCase();
const fieldText=[faculty,x[3],p.feature||''].join(' ');
const fieldMatch=fieldFilter==='all'||(FIELD_RULES[fieldFilter]||/$a/).test(fieldText);
const statusMatch=statusFilter==='all'||(statusFilter==='fav'&&fav.includes(x[0]))||(statusFilter==='cmp'&&cmp.includes(x[0]))||(statusFilter==='unregistered'&&!fav.includes(x[0])&&!cmp.includes(x[0]));
return(!marchOnly||MARCH_NAMES.includes(x[0]))&&(!groupFilter||x[5]===groupFilter)&&(groupSelect==='all'||x[5]===groupSelect)&&(!q||searchable.includes(q.toLowerCase()))&&(pref==='all'||x[1].includes(pref))&&(kind==='all'||x[2]===kind)&&fieldMatch&&statusMatch
})
}
function show(t){tab=t;render();const active=root.querySelector('[data-view="'+t+'"]');if(active){active.classList.remove('view-enter');void active.offsetWidth;active.classList.add('view-enter')}root.querySelector('.wrap').scrollTo?.({top:0,behavior:'smooth'})}
function render(){root.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));root.querySelectorAll('[data-view]').forEach(v=>v.classList.toggle('hidden',v.dataset.view!==tab));({home,dummy:()=>{},search:results,compare,research,scores,mocks,schedule,papers}[tab]||(()=>{}))()}
function results(){const box=root.querySelector('#uresults'),rows=list(),f=read(K.fav),c=read(K.cmp);root.querySelector('#ucount').textContent=D.length;const active=[];if(q)active.push('キーワード：'+q);if(pref!=='all')active.push(pref);if(kind!=='all')active.push(kind);if(marchOnly)active.push('MARCH');if(groupFilter)active.push(groupFilter);if(groupSelect!=='all')active.push(groupSelect);if(fieldFilter!=='all')active.push(({humanities:'文学・外国語・文化',law:'法学・政治',economics:'経済・経営・商学',social:'社会・心理・福祉',international:'国際・地域',education:'教育・保育',science:'理学・工学・建築',information:'情報・データサイエンス',medical:'医療・生命',life:'生命・農学・環境',arts:'芸術・表現',sports:'スポーツ・健康'})[fieldFilter]);if(statusFilter!=='all')active.push(({fav:'お気に入り',cmp:'比較候補',unregistered:'未登録'})[statusFilter]);root.querySelector('#uactiveFilters').textContent=active.length?'適用中：'+active.join(' ／ '):'条件指定なし';root.querySelector('#uresultCount').textContent=rows.length+'校が見つかりました ／ 掲載 '+D.length+'校';box.replaceChildren();if(!rows.length){const empty=el('div','empty','該当する大学がありません。');empty.append(el('p','muted','検索語や地域・設置区分を変更してみてください。'));empty.append(btn('検索条件をリセット',{reset:'1'}));box.append(empty);return}rows.forEach(x=>{const card=el('article','school'),chip=el('span','chip',x[2]+' · '+x[1]);card.append(mediaNode(x[0],'card'),chip,el('p','',x[3]));const profile=PROFILE[x[0]];if(profile){card.append(el('p','school-profile-brief',profile.campus||''));}const actions=el('div','actions');actions.append(btn('大学情報','detail',x[0]),btn(f.includes(x[0])?'★ 保存済み':'☆ お気に入り','fav',x[0]),btn(c.includes(x[0])?'比較から解除':'+ 比較','compare',x[0]));card.append(actions);box.append(card)})}
function home(){const fav=read(K.fav),cmp=read(K.cmp),scores=read(K.score),m=read(K.mock),p=read(K.plan).sort((a,b)=>(a.date||'').localeCompare(b.date||'')),papers=read(K.paper);const stats=[['志望校',fav.length+' 校'],['比較候補',cmp.length+' 校'],['模試記録',m.length+' 件'],['過去問記録',papers.length+' 件']];const st=root.querySelector('#udashStats');st.replaceChildren();stats.forEach(([a,b])=>{const x=el('div','stat-card');x.append(el('span','',a),el('b','',b));st.append(x)});const schools=root.querySelector('#udashSchools');schools.replaceChildren();const names=[...new Set([...fav,...cmp])];if(!names.length)schools.append(el('p','muted','大学データベースから候補を追加しましょう。'));names.slice(0,5).forEach(n=>schools.append(el('div','mini-row',n)));const events=root.querySelector('#udashEvents');events.replaceChildren();const upcoming=p.filter(x=>!x.date||x.date>=new Date().toISOString().slice(0,10)).slice(0,3);if(!upcoming.length)events.append(el('p','muted','登録された予定はありません。'));upcoming.forEach(x=>events.append(el('div','mini-row',safeDate(x.date)+'　'+x.name)));const total=Object.values(scores).reduce((a,v)=>a+(Number(v)||0),0);root.querySelector('#udashScore').textContent=Object.keys(scores).length?total+' / 1100 点':'得点はまだ記録されていません';root.querySelector('#udashPapers').textContent=papers.length?papers.length+'件の演習記録':'演習記録はまだありません'}
function research(){const box=root.querySelector('#uresearch');if(!box)return;box.replaceChildren();const fav=read(K.fav),cmp=read(K.cmp),ids=[...new Set([...cmp,...fav])],rows=ids.map(n=>D.find(x=>x[0]===n)).filter(Boolean);const top=el('div','research-topline');top.append(el('div','research-count',rows.length+' 校を研究ノートに表示'),btn('大学データベースへ','go','search'));box.append(top);if(!rows.length){box.append(el('div','empty','まずは大学データベースから気になる大学をお気に入り、または比較候補に追加しましょう。'));return}rows.forEach(x=>{const p=PROFILE[x[0]]||{},card=el('article','research-card');const head=el('div','research-card-head');head.append(el('span','eyebrow',cmp.includes(x[0])?'COMPARISON CANDIDATE':'FAVORITE UNIVERSITY'),el('h3','',x[0]),el('p','muted',x[1]+' · '+x[2]));const actions=el('div','research-actions');actions.append(btn('詳細を見る','detail',x[0]));actions.append(btn(cmp.includes(x[0])?'比較から外す':'比較に追加','compare',x[0]));head.append(actions);card.append(head);const facts=el('div','research-facts');[['大学の特色',p.feature||'公式情報を確認'],['キャンパス',p.campus||'公式情報を確認'],['学部情報',F[x[0]]?F[x[0]].items.length+'組織を掲載':'学部一覧は公式ページで確認']].forEach(([k,v])=>{const cell=el('div','research-fact');cell.append(el('span','eyebrow',k),el('p','',v));facts.append(cell)});card.append(facts);const note=el('textarea','research-note');note.placeholder='調べたこと、気になる学部、入試科目、オープンキャンパス、質問したいこと…';note.value=readObj(K.notes)[x[0]]||'';note.dataset.note=x[0];card.append(el('label','','自分用メモ'),note);box.append(card)})}
function compare(){const box=root.querySelector('#ucompare'),fav=read(K.fav),cmp=read(K.cmp),ids=[...new Set([...fav,...cmp])],rows=ids.map(n=>D.find(x=>x[0]===n)).filter(Boolean);box.replaceChildren();if(!rows.length){box.append(el('div','empty','まだ志望校が登録されていません。'),btn('大学を探す',{go:'search'}));return}const summary=el('div','candidate-summary');summary.append(el('b','',fav.length+' 校をお気に入り'),el('b','',cmp.length+' / 6 校を比較候補に登録'));box.append(summary);const grid=el('div','candidate-grid');rows.forEach(x=>{const card=el('article','candidate-card'),head=el('div','candidate-card-head');head.append(el('span','candidate-kind',cmp.includes(x[0])?'比較候補':'お気に入り'),el('span','candidate-location',x[1]));card.append(head,el('h3','',x[0]),el('p','candidate-desc',x[3]));const actions=el('div','candidate-actions');actions.append(btn('詳細を見る →','detail',x[0]),btn(fav.includes(x[0])?'★ 保存解除':'☆ お気に入り','fav',x[0]),btn(cmp.includes(x[0])?'比較から外す':'+ 比較に追加','compare',x[0]));card.append(actions);grid.append(card)});box.append(grid);const chosen=rows.filter(x=>cmp.includes(x[0]));if(chosen.length){const wrap=el('section','compare-matrix-wrap');wrap.append(el('div','eyebrow','SIDE-BY-SIDE COMPARISON'),el('h3','','比較候補の基本情報'));const scroll=el('div','compare-table-scroll'),table=el('table','compare-table');const thead=el('thead'),hr=el('tr');['比較項目',...chosen.map(x=>x[0])].forEach(v=>hr.append(el('th','',v)));thead.append(hr);table.append(thead);const body=el('tbody');const rowsData=[['設置区分',x=>x[2]],['所在地',x=>x[1]],['大学の種類',x=>x[3]],['主なキャンパス',x=>(PROFILE[x[0]]||{}).campus||'公式情報を確認'],['学部データ',x=>F[x[0]]?F[x[0]].items.length+'組織を掲載':'詳細データ準備中'],['公式入試情報',x=>(PROFILE[x[0]]||{}).admission||x[4]]];rowsData.forEach(([label,get])=>{const tr=el('tr');tr.append(el('th','',label));chosen.forEach(x=>{const td=el('td');const v=get(x);if(label==='公式入試情報'){const a=el('a','','公式ページ ↗');a.href=v;a.target='_blank';a.rel='noopener noreferrer';td.append(a)}else td.textContent=v;tr.append(td)});body.append(tr)});table.append(body);scroll.append(table);wrap.append(scroll,el('p','muted','偏差値・入試科目・学費は年度・方式で異なるため、確認済みの同一条件データがそろうまで比較値として推測表示しません。'));box.append(wrap)}}
const subjects=[['国語',200],['数学',200],['英語',200],['理科',200],['地理歴史・公民',200],['情報',100]];
function scores(){const saved=read(K.score),box=root.querySelector('#uscores');box.replaceChildren();subjects.forEach(([n,max])=>{const w=el('div','score'),lab=el('label','',n+'（'+max+'点満点）'),i=el('input');i.type='number';i.min='0';i.max=String(max);i.step='1';i.inputMode='numeric';i.value=saved[n]??'';i.placeholder='0〜'+max;i.dataset.score=n;i.dataset.max=max;w.append(lab,i);box.append(w)});total()}
function total(){const v=[...root.querySelectorAll('[data-score]')].map(i=>Math.min(Number(i.dataset.max)||0,Math.max(0,Number(i.value)||0)));root.querySelector('#utotal').textContent='合計 '+v.reduce((a,b)=>a+b,0)+' / 1100 点'}
function records(key,id,empty,format){const box=root.querySelector(id);box.replaceChildren();const rows=read(key);if(!rows.length){box.append(el('div','empty',empty));return}rows.slice().reverse().forEach((x,ri)=>{const card=el('article','record-card'),body=el('div','record-main');body.append(el('b','',format(x)),el('p','muted',x.note||x.school||x.subject||''));card.append(body,btn('削除','deleteRecord',key+':'+(rows.length-1-ri)));box.append(card)})}
function mocks(){records(K.mock,'#umockList','模試記録はまだありません。',x=>(x.name||'模試')+'　'+safeDate(x.date)+'　'+(x.score?x.score+'点':''))}
function schedule(){records(K.plan,'#uplanList','予定はまだ登録されていません。',x=>safeDate(x.date)+'　'+(x.type||'予定')+'｜'+x.name)}
function papers(){records(K.paper,'#upaperList','過去問の記録はまだありません。',x=>(x.school||'')+'　'+(x.year||'年度未設定')+'　'+(x.subject||'')+'　'+(x.status||''))}
function detail(name){const x=D.find(v=>v[0]===name);if(!x)return;/* VER.7.5.2 — initialize index before any detail reads */
PROFILE["明治大学"].tuition="https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf";
PROFILE["日本大学"].academics2027="https://www.nihon-u.ac.jp/admission_info/guideline/digital_pamphlet/";
const UNIVERSITY_DATA_INDEX=Object.create(null);
try{
 D.forEach(row=>{
  const name=row[0],faculty=F[name],existing=PROFILE[name]||{},items=faculty?.items||[];
  const fields=[...new Set(items.map(item=>item[1]).filter(Boolean))],facultyNames=items.map(item=>item[0]);
  const generatedFeature=items.length?name+"は、"+facultyNames.slice(0,5).join("・")+(facultyNames.length>5?"など":"")+"を含む学部・学群等を設置。登録された組織情報を入口に、各分野の教育・研究内容を確認できます。学科・専攻・コースの最新構成は公式案内を参照してください。":name+"の学部・学群等の個別データは確認中です。";
  PROFILE[name]={...existing,feature:existing.feature||generatedFeature,campus:existing.campus||"学部別のキャンパス所在地・通学年次は、大学公式のキャンパス案内で確認してください。",admission:existing.admission||row[4]};
  UNIVERSITY_DATA_INDEX[name]={name,prefecture:row[1],establishment:row[2],category:row[3],officialHome:row[4],academics:faculty?.url||row[4],admission:PROFILE[name].admission,facultyCount:items.length,facultyNames,fieldCategories:fields,profileSourceStatus:existing.feature?"profile-description-registered":"generated-from-registered-faculty-data",campusSourceStatus:existing.campus?"campus-description-registered":"official-campus-page-required",tuitionSourceStatus:existing.tuition?"tuition-source-registered":"official-tuition-data-required",careerSourceStatus:existing.career?"career-description-registered":"official-career-data-required"};
 });
 D.forEach(row=>{
  const name=row[0],entry=UNIVERSITY_DATA_INDEX[name],profile=PROFILE[name]||{};let host="";
  try{host=new URL(row[4]).hostname.replace(/^www\\./,'')}catch(e){}
  const onSite=terms=>facultySearchUrl('site:'+host+' '+name+' '+terms);
  entry.sources={academics:entry.academics,academics2027:profile.academics2027||entry.academics,admissions:(profile.admission&&profile.admission!==row[4])?profile.admission:onSite('2027年度 入試要項 募集要項'),campus:onSite('キャンパス 学部 所在地'),tuition:profile.tuition||onSite('2027年度 学費 授業料 奨学金'),career:onSite('進路 就職状況 学部別'),departments:onSite('学科 専攻 コース 学部'),pastQuestions:onSite('入試問題 過去問 学部'),history:row[4],portrait:'https://jpcup.niad.ac.jp/',deviation:'https://www.keinet.ne.jp/exam/ranking/'};
  entry.coverage={facultyDirectory:'registered',departments:'not-verified',campusByFaculty:['明治大学','青山学院大学','立教大学','中央大学','法政大学'].includes(name)?'partial':'not-verified',tuition2027:profile.tuition?'official-2027-document-linked':'not-verified',academics2027:profile.academics2027?'official-2027-brochure-linked':'official-current-page-linked',admission2027:(profile.admission&&profile.admission!==row[4])?'official-page-linked':'not-verified',deviation2027:'external-reference-required',careerByFaculty:'not-verified',pastQuestionsByFaculty:'not-verified',history:'official-source-linked'};
 });
}catch(dataIndexError){console.error('[folio.exam] university data index initialization failed',dataIndexError)}
/* VER.7.6 — verified university facts and department catalogues */
const verifiedSources={
 "北海道大学":{departments:"https://www.hokudai.ac.jp/jimuk/reiki/reiki_honbun/u010RG00000415.html",faculties:"https://www.hokudai.ac.jp/introduction/dept/",tuition:"https://www.hokudai.ac.jp/gakusei/campus-life/certificates/tuition.html",admissions:"https://www.hokudai.ac.jp/admission/",campus:"https://www.hokudai.ac.jp/introduction/campus/"},
 "東北大学":{departments:"https://www.tohoku.ac.jp/japanese/profile/about/05/about0505/",faculties:"https://www.tohoku.ac.jp/japanese/academics/",tuition:"https://www.tohoku.ac.jp/japanese/studentinfo/studentlife/04/studentlife0401/",admissions:"https://www.tohoku.ac.jp/japanese/admission/",campus:"https://www.tohoku.ac.jp/japanese/profile/campus/"}
};
const verifiedDepartments={
 "北海道大学":{asOf:"大学公式・組織規則（2026年4月1日施行分を含む）",items:{
 "文学部":["人文科学科"],"教育学部":["教育学科"],"法学部":["法学課程"],"経済学部":["経済学科","経営学科"],"理学部":["数学科","物理学科","化学科","生物科学科","地球惑星科学科"],"医学部":["医学科","保健学科"],"歯学部":["歯学科"],"薬学部":["薬科学科","薬学科"],"工学部":["応用理工系学科","情報エレクトロニクス学科","機械知能工学科","環境社会工学科"],"農学部":["生物資源科学科","応用生命科学科","生物機能化学科","森林科学科","畜産科学科","生物環境工学科","農業経済学科"],"獣医学部":["共同獣医学課程"],"水産学部":["海洋生物科学科","海洋資源科学科","増殖生命科学科","資源機能化学科"]}},
 "東北大学":{asOf:"大学公式・大学概要（2025年5月31日現在）",items:{
 "文学部":["人文社会学科"],"教育学部":["教育科学科"],"法学部":["法学科"],"経済学部":["経済学科","経営学科"],"理学部":["数学科","物理学科","宇宙地球物理学科","化学科","地圏環境科学科","地球惑星物質科学科","生物学科"],"医学部":["医学科","保健学科"],"歯学部":["歯学科"],"薬学部":["薬学科","創薬科学科"],"工学部":["機械知能・航空工学科","電気情報物理工学科","化学・バイオ工学科","材料科学総合学科","建築・社会環境工学科"],"農学部":["生物生産科学科","応用生物化学科"]}}
};
Object.entries(verifiedDepartments).forEach(([university,record])=>{const faculty=F[university];if(!faculty)return;faculty.dataAsOf=record.asOf;faculty.sourceUrl=verifiedSources[university].departments;faculty.items=faculty.items.map(item=>record.items[item[0]]?[item[0],item[1],record.items[item[0]]]:item)});
Object.entries(verifiedSources).forEach(([university,sources])=>{const entry=UNIVERSITY_DATA_INDEX[university];if(!entry)return;Object.assign(entry.sources,sources);entry.coverage.departments='registered';entry.coverage.tuition2027='current-official-2026-fees';entry.coverage.admission2027='official-current-admissions-page';entry.coverage.campusByFaculty='official-campus-overview-linked'});
PROFILE["北海道大学"].tuition=verifiedSources["北海道大学"].tuition;
PROFILE["北海道大学"].tuitionNote="2026年度公表額：学部授業料 年額535,800円、入学料282,000円、検定料17,000円。次年度の金額は最新資料で再確認。";
PROFILE["東北大学"].tuition=verifiedSources["東北大学"].tuition;
PROFILE["東北大学"].tuitionNote="2026年度公表額：学部授業料 年額535,800円、入学料282,000円、検定料17,000円。2027年度入学の外国人留学生は授業料改定の対象となるため、対象区分を公式発表で確認。";
const box=root.querySelector('#udetail');box.replaceChildren();const c=el('article','detail-card university-profile v3-detail');const hero=el('header','uni-detail-hero');const top=el('div','uni-detail-topline');top.append(el('span','uni-detail-kicker','UNIVERSITY PROFILE / FOLIO.EXAM'),btn('閉じる ×','close','1'));hero.append(top,mediaNode(x[0],'detail'));const actions=el('div','uni-detail-actions');const official=el('a','uni-official-link','公式サイトを訪問 ↗');official.href=x[4];official.target='_blank';official.rel='noopener noreferrer';actions.append(official,btn(read(K.fav).includes(x[0])?'★ お気に入り済み':'☆ お気に入り','fav',x[0]),btn(read(K.cmp).includes(x[0])?'比較候補から解除':'＋ 比較候補に追加','compare',x[0]),btn('印刷 / PDF保存','print','detail'));hero.append(actions);c.append(hero);
const detailNav=el('nav','uni-detail-nav');detailNav.setAttribute('aria-label','大学詳細ページ内メニュー');[['overview','概要'],['quality','掲載情報'],['guide','大学紹介'],['identity','理念・歴史'],['deep','総合ガイド'],['faculty','学部・学科'],['papers','過去問'],['notes','メモ']].forEach(([id,label])=>{const b=el('button','',label);b.type='button';b.dataset.detailJump=id;detailNav.append(b)});c.append(detailNav);
const reading=el('div','uni-reading-progress');reading.setAttribute('aria-label','詳細ページの読み進み状況');reading.append(el('span',''));c.append(reading);
const updateReading=()=>{const scroller=c.scrollHeight>c.clientHeight+4?c:box;const max=scroller.scrollHeight-scroller.clientHeight;const pct=max>0?Math.min(100,Math.max(0,scroller.scrollTop/max*100)):0;reading.firstElementChild.style.width=pct+'%';};
c.addEventListener('scroll',updateReading,{passive:true});box.addEventListener('scroll',updateReading,{passive:true});
const profile=PROFILE[x[0]]||{};
const summary=el('section','uni-detail-section');summary.id='udetail-overview';summary.append(el('div','eyebrow','AT A GLANCE'),el('h3','','大学プロフィール'));
const facts=el('div','uni-fact-grid');
[['設置区分',x[2]],['所在地',x[1]],['学部・学群等',F[x[0]]?F[x[0]].items.length+'組織':'公式情報を確認'],['データ登録','38校共通フォーマット']].forEach(([k,v])=>{const f=el('div','uni-fact');f.append(el('span','',k),el('b','',v));facts.append(f)});summary.append(facts);
summary.append(el('p','uni-profile-description',profile.feature||'大学の教育・研究内容は公式情報をご確認ください。'));
const campus=el('div','uni-campus-fact');campus.append(el('span','eyebrow','CAMPUS GUIDE'),el('p','',profile.campus||'キャンパス情報は大学公式サイトでご確認ください。'));summary.append(campus);
/* VER.7.8 — visual learning map generated from each university's registered faculty structure */
const learning=el('section','uni-learning-map');
const learningHead=el('div','uni-learning-map-head');
learningHead.append(el('span','eyebrow','LEARNING LANDSCAPE'),el('h4','','この大学で広がる学び'));
learning.append(learningHead);
const learningItems=F[x[0]]?.items||[];
const groupedLearning=new Map();
learningItems.forEach(item=>{const field=item[1]||'その他';if(!groupedLearning.has(field))groupedLearning.set(field,[]);groupedLearning.get(field).push(item)});
const learningGrid=el('div','uni-learning-grid');
groupedLearning.forEach((items,field)=>{
 const tile=el('article','uni-learning-tile');
 const tileHead=el('div','uni-learning-tile-head');
 tileHead.append(el('span','uni-learning-count',String(items.length).padStart(2,'0')),el('b','',field));
 tile.append(tileHead);
 const names=el('div','uni-learning-names');
 items.forEach(item=>{
  const chip=el('span','uni-learning-chip',item[0]);names.append(chip);
 });
 tile.append(names);
 const registeredDepartments=items.flatMap(item=>Array.isArray(item[2])?item[2].map(dep=>({faculty:item[0],name:dep})):[]);
 if(registeredDepartments.length){
  const depWrap=el('div','uni-learning-departments');
  depWrap.append(el('span','uni-learning-subtitle','登録済み学科'));
  registeredDepartments.forEach(dep=>depWrap.append(el('span','uni-learning-department',dep.faculty+' · '+dep.name)));
  tile.append(depWrap);
 }
 learningGrid.append(tile);
});
learning.append(learningGrid);
const learningFoot=el('p','uni-learning-foot',learningItems.some(item=>Array.isArray(item[2]))?'学部・学科名は大学公式資料で確認できた範囲を掲載。その他の学科・専攻・コースは各学部の詳細・公式案内で確認してください。':'ここでは登録済みの学部・学群等と学問領域を整理しています。学科・専攻・コースの全件一覧を意味するものではありません。最新の組織構成は大学公式の学部案内で確認してください。');
learning.append(learningFoot);
summary.append(learning);
const quick=el('div','uni-official-links');[['学部・学科','academics'],['入試・募集要項','admission'],[profile.tuition?'学費・奨学金':'大学公式サイト',profile.tuition?'tuition':'home']].forEach(([label,key])=>{const a=el('a','uni-source-link',label+' ↗');a.href=key==='academics'?(F[x[0]]?.url||x[4]):key==='admission'?(profile.admission||x[4]):(profile.tuition||x[4]);a.target='_blank';a.rel='noopener noreferrer';quick.append(a)});summary.append(quick);
const sourceLinks=el('div','uni-official-links');
[['大学公式サイト',x[4]],['学部・学科の公式情報',F[x[0]]?.url||x[4]],['入試・募集要項',profile.admission||x[4]],['大学ポートレート','https://jpcup.niad.ac.jp/']].forEach(([label,url])=>{const a=el('a','uni-source-link',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';sourceLinks.append(a)});
summary.append(el('div','uni-source-heading','公式情報・掲載データの確認先'),sourceLinks);
summary.append(el('p','uni-data-note','38校すべてに大学基本情報・学部／学群等の一覧・大学公式サイト・学部案内へのリンクを連携済みです。この大学には'+(F[x[0]]?F[x[0]].items.length+'組織を登録しています':'学部一覧の個別登録は準備中です')+'。ただし、学科・専攻・コースの全件、学部別キャンパス配置、年度別の学費・偏差値・進路統計まで全校分が検証済みという意味ではありません。確認できない数値や組織名は推測で補わず、大学公式の最新資料を確認する設計です。入試科目・配点・学費・日程は年度で変わるため、出願前に必ず最新の募集要項をご確認ください。'));const quality=el('section','uni-detail-section uni-data-quality');quality.id='udetail-quality';quality.append(el('div','eyebrow','DATA COVERAGE / SOURCE GUIDE'),el('h3','','掲載データと確認先'));const qgrid=el('div','uni-data-quality-grid');
const coverage=UNIVERSITY_DATA_INDEX[x[0]]?.coverage||{};
const coveragePanel=el('div','uni-coverage-panel');
coveragePanel.append(el('span','eyebrow','DATA COMPLETENESS'),el('p','uni-coverage-lead','登録状況を明示し、未検証の情報を確定データとして扱わないようにしています。'));
const coverageGrid=el('div','uni-coverage-grid');
[['学部・学群・学院',coverage.facultyDirectory],['学科・専攻・コース',coverage.departments],['学部別キャンパス',coverage.campusByFaculty],['2027年度学費',coverage.tuition2027],['2027年度入試',coverage.admission2027],['学部別進路',coverage.careerByFaculty],['学部別過去問',coverage.pastQuestionsByFaculty]].forEach(([label,status])=>{
 const item=el('div','uni-coverage-item');const done=status==='registered'||status==='official-2027-document-linked'||status==='official-page-linked';
 item.append(el('span','',label),el('b',done?'is-linked':'is-pending',done?'公式資料・登録あり':(status==='partial'?'一部登録':'要確認')));coverageGrid.append(item);
});
coveragePanel.append(coverageGrid);quality.append(coveragePanel);[['大学基本情報','設置区分・所在地・公式サイト',x[4]],['学部・学群・学院',F[x[0]]?'掲載 '+F[x[0]].items.length+' 組織':'個別一覧は準備中',F[x[0]]?.url||x[4]],['学科・専攻・コース','公式の組織一覧・専攻案内',UNIVERSITY_DATA_INDEX[x[0]]?.sources.departments||x[4]],['2027年度入試','募集区分・科目・配点・日程',UNIVERSITY_DATA_INDEX[x[0]]?.sources.admissions||x[4]],['2027年度学費・奨学金',x[0]==='明治大学'?'2027年度一般選抜要項・学費等一覧（公式PDF）':'学部別の授業料・納付金・支援制度',UNIVERSITY_DATA_INDEX[x[0]]?.sources.tuition||x[4]],
 ['2027年度学部パンフレット',x[0]==='日本大学'?'各学部の2027年度公式デジタルパンフレット': '大学公式の学部案内',UNIVERSITY_DATA_INDEX[x[0]]?.sources.academics2027||UNIVERSITY_DATA_INDEX[x[0]]?.academics||x[4]],['学部別キャンパス','所在地・学年別配置',UNIVERSITY_DATA_INDEX[x[0]]?.sources.campus||x[4]],['偏差値・難易度','予備校公表の年度別資料','https://www.keinet.ne.jp/exam/ranking/'],['進路・就職','大学・学部別の公開情報',UNIVERSITY_DATA_INDEX[x[0]]?.sources.career||'https://jpcup.niad.ac.jp/'],['学部別過去問','大学公式の公開問題・入試案内',UNIVERSITY_DATA_INDEX[x[0]]?.sources.pastQuestions||x[4]],['教育情報・学修成果','大学ポートレートの公開情報','https://jpcup.niad.ac.jp/']].forEach(([a,b,url])=>{const card=el('a','uni-data-quality-card');card.href=url;card.target='_blank';card.rel='noopener noreferrer';card.append(el('b','',a+' ↗'),el('span','',b));qgrid.append(card)});quality.append(qgrid,el('p','uni-data-note','学部・学群・学院の一覧と、学科・専攻・コース、学部別キャンパス、2027年度学費・奨学金、入試科目・配点、進路・就職、過去問は別々に確認が必要です。未検証項目を登録済みと表示せず、大学公式ページまたは公的情報への調査入口を設けています。偏差値は大学公式値ではなく、掲載元・年度・方式により異なる目安です。'));c.append(summary,quality);

const guide=el('section','uni-detail-section uni-written-guide');guide.id='udetail-guide';
guide.append(el('div','eyebrow','UNIVERSITY GUIDE / READ THE PROFILE'),el('h3','','この大学を文章で知る'));
const guideLead=el('p','uni-guide-lead',profile.feature||x[0]+'の教育・研究内容や大学の特色を、公式情報をもとに確認していきましょう。');
guide.append(guideLead);
const guideGrid=el('div','uni-guide-grid');
const addGuide=(eyebrow,title,body,linkLabel,url)=>{
 const card=el('article','uni-guide-card');
 card.append(el('span','eyebrow',eyebrow),el('h4','',title),el('p','',body));
 if(linkLabel&&url){const a=el('a','uni-guide-link',linkLabel+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';card.append(a)}
 guideGrid.append(card);
};
const facultyItems=(F[x[0]]?.items||[]);
const facultyNames=facultyItems.map(v=>v[0]).filter(Boolean);
const facultyFields=[...new Set(facultyItems.map(v=>v[1]).filter(Boolean))];
const facultyText=facultyNames.length
 ? x[0]+'には、'+facultyNames.join('、')+'などの学部・学群等があります。'+(facultyFields.length?'学びの領域は'+facultyFields.join('、')+'などに広がっています。':'')+'ここに掲載しているのは登録済みの組織情報です。学科・専攻・コースや最新の組織改編については、公式の学部案内で確認してください。'
 : x[0]+'の学部・学群等の詳細一覧は現在準備中です。大学の学びは学部・学科によって内容や取得できる資格、卒業後の進路が異なるため、公式の学部案内で最新の組織とカリキュラムを確認してください。';
const admissionText=x[2]==='国立'
 ? '国立大学の学部入試では、大学入学共通テストと各大学が実施する個別学力検査等を組み合わせる方式が広く用いられます。ただし、教科・科目、配点、二次試験の内容、推薦・総合型選抜の実施状況は大学・学部・年度で異なります。志望学部の最新の募集要項で、必要科目と配点を必ず確認しましょう。'
 : x[2]==='公立'
 ? '公立大学の入試は、大学・学部によって共通テストと個別試験の組み合わせ、推薦型・総合型選抜などの実施状況が異なります。地域枠や特別な募集区分が設けられる場合もあるため、志望学部の最新募集要項で出願資格・科目・配点・日程を確認しましょう。'
 : '私立大学では、一般選抜のほか、大学独自の複数方式、大学入学共通テスト利用方式、総合型選抜、学校推薦型選抜などが設けられることがあります。方式ごとに必要科目・配点・検定料・併願条件が異なるため、学部別の最新募集要項を比較して、自分に合う受験方式を確認しましょう。';
const tuitionText=profile.tuitionNote?profile.tuitionNote+' 初年度納付金には学部・学科別の実習費・諸会費等が加わる場合があります。奨学金・授業料減免の条件も公式案内で確認してください。':'学費は学部・学科、実験や実習の有無、入学年度によって異なります。初年度納付金だけでなく、2年次以降の授業料、施設設備費、実習費、教材費なども確認してください。奨学金・授業料減免・分納制度の対象や申請時期も、大学の公式案内で確認してください。';
const careerText='卒業後の進路を考えるときは、大学全体の就職率だけでなく、志望学部・学科の主な進路、業界別の就職状況、大学院進学、取得を目指せる資格、キャリア支援の内容まで見ると、学びと将来像を結びつけやすくなります。数値を比較する場合は、対象年度・集計方法・学部別か大学全体かをそろえて確認しましょう。';
const campusText=profile.campus||'キャンパスの所在地や学部ごとの配置は、大学公式のキャンパス案内で確認してください。';
addGuide('01 / ACADEMICS','学部・学科と学びの内容',facultyText,'学部・学科の公式案内',F[x[0]]?.url||x[4]);
addGuide('02 / CAMPUS','キャンパス・学習環境',campusText,'キャンパス・アクセス',x[4]);
addGuide('03 / ADMISSIONS','入試方式・受験準備',admissionText,'入試・募集要項を確認',profile.admission||x[4]);
addGuide('04 / COST','学費・奨学金',tuitionText,'学費・奨学金の公式案内',profile.tuition||x[4]);
addGuide('05 / CAREER','卒業後の進路・資格',careerText,'進路・キャリア情報',x[4]);
addGuide('06 / HOW TO CHOOSE','志望校として比較したいポイント','大学名や偏差値だけで決めず、学びたい分野があるか、授業や実習の内容が自分の関心に合うか、通学時間やキャンパス環境は現実的か、入試科目と配点が自分の得意分野に合うかを一つずつ確認しましょう。オープンキャンパスや模擬授業、在学生向けの学修情報も参考になります。','大学公式サイト',x[4]);
guide.append(guideGrid);
/* VER.7.9 — detailed academic field explainer, generated only from registered faculty fields */
const fieldExplain={
 '人文科学':'言語・文学・歴史・哲学・文化など、人間が生み出してきた思想や表現、社会の記録を読み解く領域です。文献講読、史資料の分析、語学、作品研究、討論、論文作成などを通じて、物事を多角的に解釈し、根拠を示して説明する力を養います。',
 '人文・文化':'言語・文学・歴史・思想・文化表現などを横断し、人間の営みや文化の成り立ちを考える領域です。文献や史資料の読解、フィールド調査、語学、作品分析などを組み合わせて学びます。',
 '教育':'教育の仕組み、学習・発達、学校や地域の教育課題を扱う領域です。教育学・心理学の理論に加え、授業づくり、教材研究、観察・実習などを通じて、学びを支える方法を考えます。教員免許や資格の取得条件は学科・課程ごとに確認が必要です。',
 '法律・政治':'法律の解釈・適用、政治制度、行政、社会のルールや公共課題を扱う領域です。条文・判例・政策資料の読解、事例研究、討論、模擬裁判や政策分析などを通じて、論理的に問題を整理する力を養います。',
 '法律':'法律の基本原理や制度、判例、現代社会の法的課題を学ぶ領域です。条文・判例の読解や事例分析を重ね、複数の立場から問題を検討する力を身につけます。',
 '経済・経営':'経済活動や企業・組織の運営、会計、金融、マーケティングなどを扱う領域です。理論学習に加えて、統計・データ分析、企業事例、調査、グループワークなどを通じて社会や組織の動きを分析します。',
 '経済':'市場・物価・雇用・金融・財政・国際経済など、社会の資源配分や経済活動を分析する領域です。経済理論、統計、データ分析、政策評価などを学びます。',
 '経営・会計':'企業や組織の戦略、会計、マーケティング、人材・組織、経営情報などを扱います。企業事例や財務情報の分析、企画立案、演習などを通じて組織運営を考えます。',
 '社会科学':'社会の制度・集団・人間関係・政策・地域課題などを、複数の学問的方法から分析する領域です。調査設計、統計、インタビュー、資料分析、フィールドワークなどを組み合わせます。',
 '社会・国際':'社会の構造や地域課題、国際関係、異文化間の課題を幅広く扱う領域です。社会調査、統計、語学、現地調査、国際比較などを通じて複雑な課題を考えます。',
 '自然科学':'数学・物理・化学・生物・地球科学など、自然現象の仕組みを理論と観察・実験から解明する領域です。基礎科目、実験、データ解析、研究室での探究を段階的に深めます。',
 '理学・工学':'自然現象の原理を探究する理学と、その知識を技術や社会課題の解決に応用する工学にまたがる領域です。数学・物理・化学などの基礎、実験・演習、設計・開発型の学修を組み合わせます。',
 '工学':'機械・電気電子・材料・化学・建築・土木など、科学技術を社会で使える形にする領域です。数学や自然科学を基礎に、実験、設計、プログラミング、製作、チーム型課題などを行います。',
 '情報科学':'情報の表現・処理・通信、ソフトウェア、データ、人工知能などを扱う領域です。プログラミング、アルゴリズム、数学、データ解析、システム設計などを学び、実装と検証を重ねます。',
 '医学・保健':'人体の仕組み、疾病の予防・診断・治療、健康支援などを扱う領域です。基礎医学・専門科目・演習・実習などを通じて学びます。医師・看護師等の資格や実習要件は学科・課程で異なります。',
 '歯学':'口腔の構造・機能、疾病の予防・診断・治療を学ぶ専門領域です。基礎医学、歯科専門科目、模型実習や臨床実習など、段階的な学修が組まれます。',
 '薬学・創薬':'医薬品の性質・作用・安全性、薬物治療、創薬や生命科学を扱う領域です。化学・生物・薬理などの基礎に加え、実験や実務実習を行う課程があります。薬剤師国家試験の受験資格は課程により異なります。',
 '薬学':'医薬品の創製・品質・作用・適正使用などを学ぶ領域です。薬学科と薬科学系課程では修業年限や資格要件が異なるため、大学の課程説明を確認します。',
 '生命・環境':'生物の仕組み、生態系、環境変化、資源や食料などを扱う領域です。実験・観察・野外調査・データ解析などを通じ、生命と環境の関係を多面的に学びます。',
 '農学・生命科学':'植物・動物・微生物・食料生産・生命現象などを研究する領域です。実験、栽培・飼育、フィールドワーク、分析、研究室での卒業研究などが学びの柱になります。',
 '獣医学':'動物の疾病の診断・治療・予防に加え、人と動物、食品衛生、公衆衛生などを扱う専門領域です。基礎獣医学、臨床実習、動物病院等での実習を含む長期の専門教育が行われます。',
 '水産科学':'水圏の生物・環境、水産資源、養殖、食品・流通などを扱う領域です。実験・実習、海や河川での調査、資源管理や食品科学などを学びます。',
 '芸術・デザイン':'美術・デザイン・表現・制作などを、技術と理論の両面から学ぶ領域です。作品制作、講評、演習、歴史・理論研究、ポートフォリオ制作などを通じて表現力と構想力を磨きます。',
 '体育・スポーツ':'身体運動・スポーツ科学・健康・指導法・競技文化などを扱う領域です。実技、運動生理・心理・社会学、測定・分析、指導実習などを組み合わせます。',
 '国際・地域':'国際関係や地域社会、文化・言語、観光・交流などを複眼的に学ぶ領域です。語学、地域研究、国際比較、調査・実習などを通じて異なる背景を持つ人々や社会を理解します。',
 '総合・教養':'特定の専門分野に早期に限定せず、複数領域の基礎を学びながら関心を深める領域です。少人数演習、横断型科目、探究・研究などを通じて専門分野を選びます。',
 '総合選抜・分野選択':'入学時点で専門を固定せず、複数の学問領域を学んだうえで所属先や専門を選ぶ仕組みです。選択時期・要件・進級条件は大学の制度ごとに確認が必要です。',
 'データサイエンス・社会課題':'統計・数学・情報技術を用いて、社会や企業の課題をデータから分析する領域です。プログラミング、統計モデリング、データ可視化、実社会の課題を扱う演習などを行います。',
 '都市・建築・環境':'都市・建築・交通・防災・環境など、人々が暮らす空間や地域の仕組みを扱います。設計演習、測量・調査、環境分析、政策・計画づくりなどを組み合わせます。',
 '医学・看護':'医学・看護学・保健医療など、人の健康と医療を扱う領域です。基礎科学、専門科目、演習、医療現場での実習などを通じて学びます。学科ごとに取得できる資格と実習要件が異なります。',
 '人文・社会':'人間の思想・文化・歴史と、社会制度・経済・人間関係などを横断的に考える領域です。文献・資料の読解、社会調査、データ分析、討論など多様な方法を用います。',
 '教育・心理':'人の発達・学習・心理と教育のあり方を学ぶ領域です。心理学・教育学の理論、調査・実験、学校や地域での観察・実習などを通じて理解を深めます。',
 '理学・自然科学':'数学・物理・化学・生物などの基礎科学を中心に、自然界の原理や現象を解明する領域です。講義、実験、演習、研究室での探究を通じて専門性を高めます。',
 '生命科学':'細胞・遺伝子・生物個体・生態系など、生命現象を分子から環境まで幅広く研究する領域です。実験技術、データ解析、研究倫理などを学びます。',
 '法学・政治':'法制度や政治・行政の仕組み、公共政策や国際関係を扱う領域です。法令・判例・政策文書の分析や討論を通じて、社会課題への解決策を考えます。',
 '経済・社会':'経済活動と社会構造の関係を、理論・統計・調査などから分析する領域です。地域・企業・国際社会など、複数のスケールで課題を捉えます。',
 '情報・工学':'情報技術と工学的な設計・開発を組み合わせる領域です。プログラミング、回路・システム、データ処理、設計演習や実験などを行います。',
 '建築・デザイン':'建築・都市空間・プロダクト・視覚表現などを、機能性・安全性・文化・環境の観点から考えます。設計スタジオ、模型・制作、構造・環境の基礎、作品講評などを学びます。',
 '人間科学':'人間の行動・心理・身体・社会環境などを学際的に扱う領域です。心理・社会・健康など複数の方法を用いて、人や生活に関わる課題を研究します。',
 '国際・外国語':'外国語運用能力と、言語圏・地域・国際社会への理解を深める領域です。語学演習、文化・地域研究、翻訳・通訳、留学や実践型学修などを組み合わせます。',
 '経営・商学':'企業活動、会計、流通、マーケティング、金融、組織運営などを学ぶ領域です。企業事例、財務分析、データ、企画・プレゼンテーションなどを扱います。'
};
const fieldDetail=el('section','uni-field-detail-section');
fieldDetail.append(el('div','eyebrow','ACADEMIC FIELDS / IN-DEPTH'),el('h4','','登録学部の学問領域を詳しく読む'));
fieldDetail.append(el('p','uni-field-detail-intro','以下はこの大学の登録済み学部・学群に付与した分野ラベルをもとに、学問領域の内容と代表的な学び方を解説したものです。大学固有の授業科目や研究室一覧ではありません。'));
const fieldDetailGrid=el('div','uni-field-detail-grid');
facultyFields.forEach((field,index)=>{
 const card=el('article','uni-field-detail-card');
 card.append(el('span','uni-field-detail-index',String(index+1).padStart(2,'0')),el('h5','',field));
 card.append(el('p','',fieldExplain[field]||'この領域では、基礎理論・専門科目・演習・実習・研究などを通じて専門性を深めます。具体的な授業科目や研究内容は、所属学部・学科の最新カリキュラムとシラバスで確認してください。'));
 const related=facultyItems.filter(item=>item[1]===field).map(item=>item[0]);
 card.append(el('div','uni-field-related','関連する登録組織：'+related.join('・')));
 fieldDetailGrid.append(card);
});
fieldDetail.append(fieldDetailGrid);
const fieldMethod=el('div','uni-field-method');
fieldMethod.append(el('b','','入学後の学びを具体的に調べるポイント'),el('p','','①1年次の基礎科目、②2年次以降の専門科目、③ゼミ・研究室への配属時期、④実験・実習・フィールドワークの有無、⑤卒業研究・卒業制作、⑥取得可能な資格と必要条件、⑦学部・学科ごとのキャンパス配置を確認しましょう。科目名だけでなく、シラバスの到達目標・授業計画・評価方法まで見ると、学びの実態を比較できます。'));
fieldDetail.append(fieldMethod);
guide.append(fieldDetail);
const guideNote=el('p','uni-data-note','この文章は登録済みの大学プロフィール・学部データと、大学選びで確認すべき一般的な観点を整理したものです。入試科目・学費・就職実績など、年度や学部で変わる具体的な数値は推測で補っていません。出願前には必ず最新の公式資料を確認してください。');
guide.append(guideNote);
c.append(guide);

// UNIVERSITY IDENTITY / HISTORY / LEADERSHIP
const identity=el('section','uni-detail-section uni-identity-section');identity.id='udetail-identity';
identity.append(el('div','eyebrow','UNIVERSITY IDENTITY / HISTORY'),el('h3','','大学をもっと深く知る'));
identity.append(el('p','uni-identity-intro','学部・入試情報だけでなく、大学が生まれた背景や大切にしている価値観、現在の大学運営、学生文化まで調べられます。各カードは大学公式サイト内の情報を探すための入口です。検索結果の内容・掲載年度・役職名は、必ず大学公式ページで確認してください。'));
const identityGrid=el('div','uni-identity-grid');
const host=(()=>{try{return new URL(x[4]).hostname.replace(/^www\\./,'')}catch(e){return ''}})();
const officialSearch=(terms)=>'https://www.google.com/search?q='+encodeURIComponent('site:'+host+' '+x[0]+' '+terms);
const identityLinks=[
['創設者・創立の経緯','創設者の人物像、創立の背景、大学の歴史',officialSearch('創設者 創立者 創立の経緯 歴史')],
['建学の精神・教育理念','建学の精神、教育理念、大学の使命',officialSearch('建学の精神 教育理念 大学の使命')],
['教育方針・3つのポリシー','ディプロマ・カリキュラム・アドミッションポリシー',officialSearch('教育方針 3つのポリシー ディプロマ カリキュラム アドミッション')],
['学長・総長からのメッセージ','現職の学長・総長の紹介とメッセージ',officialSearch('学長 総長 メッセージ プロフィール')],
['校歌・大学歌','校歌・大学歌の有無、歌詞・音源・制定の由来',officialSearch('校歌 大学歌 学歌 音源')],
['創設者の写真・肖像','公式掲載の肖像写真・記念資料・撮影情報',officialSearch('創設者 肖像 写真 記念館')],
['公式動画・大学紹介','大学公式の紹介映像、歴史・教育・キャンパス動画',officialSearch('大学紹介 公式動画 歴史 創設者')],
['沿革・年表','創立から現在までの主な出来事・大学の変遷',officialSearch('沿革 年表 創立')]];
identityLinks.forEach(([label,desc,url])=>{const a=el('a','uni-identity-card');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('b','',label+' ↗'),el('span','',desc),el('small','','大学公式サイト内を検索'));identityGrid.append(a)});
identity.append(identityGrid);
const identityFooter=el('div','uni-identity-notice');
identityFooter.append(el('b','','掲載・公開状況について'),el('p','','創設者の写真や公式動画、校歌の音源は、大学によって公開状況・利用条件が異なります。校歌の歌詞や音源は著作権等に配慮し、ページ内へ無断転載せず、大学が公開する公式ページへのリンクで案内します。学長・総長の氏名や任期は更新されるため、最新の公式情報を参照してください。'));
identity.append(identityFooter);
c.append(identity);

const storyProfiles={
"明治大学":{
 founder:"岸本辰雄・宮城浩蔵・矢代操",
 founderNote:"1881年、明治法律学校を創立した3人",
 founderImage:"https://www.meiji.ac.jp/koho/information/history/6t5h7p000000mgnz-img/ph_meiji.jpg",
 founderImageAlt:"明治大学の創立者・岸本辰雄、宮城浩蔵、矢代操の肖像写真",
 founderSource:"https://www.meiji.ac.jp/koho/information/history/index.html",
 about:"https://www.meiji.ac.jp/koho/about/index.html",
 leader:"https://www.meiji.ac.jp/gakucho/profile/ueno_masao.html",
 song:"https://www.meiji.ac.jp/koho/about/meiji/index.html",
 video:"https://www.meiji.ac.jp/koho/about/meiji/index.html",
 description:"創立者3人による明治法律学校の創立から続く歴史、建学の精神、校歌、学長室の情報を公式サイトで確認できます。"
},
"東洋大学":{
 founder:"井上円了",
 founderNote:"1887年、哲学館を創立",
 founderImage:"https://www.toyo.ac.jp/assets/about/enryo02-1.jpg",
 founderImageAlt:"東洋大学創立者・井上円了の肖像写真",
 founderSource:"https://www.toyo.ac.jp/about/founder/about/",
 about:"https://www.toyo.ac.jp/about/introducing/",
 leader:"https://www.toyo.ac.jp/about/president_vicepresidents/president_message/",
 song:"https://www.toyo.ac.jp/about/introducing/",
 video:"https://www.toyo.ac.jp/about/founder/about/",
 description:"哲学館の創立者・井上円了の思想と、建学の精神「諸学の基礎は哲学にあり」などを公式資料で紹介しています。"
},
"立教大学":{
 founder:"ウィリアムズ主教",
 founderNote:"1874年に築地で立教学校を創設",
 founderSource:"https://www.rikkyo.ac.jp/about/introduction/",
 about:"https://www.rikkyo.ac.jp/about/introduction/",
 leader:"https://www.rikkyo.ac.jp/about/",
 song:"https://www.rikkyo.ac.jp/about/introduction/",
 video:"https://www.rikkyo.ac.jp/about/introduction/movie/",
 videoId:"0CbiCGVqx-k",
 description:"創立者と建学の精神、校歌・応援歌、大学紹介やキャンパス紹介の公式動画をまとめて確認できます。"
},
"日本大学":{
 founder:"山田顕義",
 founderNote:"1889年、日本法律学校を創立",
 about:"https://www.nihon-u.ac.jp/about/",
 leader:"https://www.nihon-u.ac.jp/about/message/",
 song:"https://www.nihon-u.ac.jp/about/",
 description:"学祖・山田顕義の志を受け継ぐ大学の沿革、理事長・学長メッセージなどを公式サイトで確認できます。"
},
"早稲田大学":{
 founder:"大隈重信",
 founderNote:"1882年、東京専門学校を創立",
 founderSource:"https://www.waseda.jp/top/about/work/history",
 about:"https://www.waseda.jp/top/about/work",
 leader:"https://www.waseda.jp/top/about/work/message",
 leaderName:"第18代総長・本間敬之",
 song:"https://www.waseda.jp/top/about/work",
 video:"https://www.waseda.jp/top/news/112765",
 description:"創立者・大隈重信と1882年の創立から続く歴史、三大教旨、校歌、現職総長のメッセージ、公式の歴史動画を確認できます。"
},
"中央大学":{
 founder:"増島六一郎をはじめとする18人の創立者",
 founderNote:"1885年、英吉利法律学校を創立",
 founderSource:"https://www.chuo-u.ac.jp/aboutus/history/",
 about:"https://www.chuo-u.ac.jp/aboutus/",
 leader:"https://www.chuo-u.ac.jp/connect/aboutus/president.html",
 leaderName:"学長・河合久",
 song:"https://www.chuo-u.ac.jp/aboutus/efforts/museum/internet_exhibition/140th/chapter03/material19/",
 description:"18人の創立者による英吉利法律学校の創立、建学の精神「實地應用ノ素ヲ養フ」、現職学長のメッセージ、校歌の歴史を公式資料で確認できます。"
},
"上智大学":{
 founder:"聖フランシスコ・ザビエルの構想と3人のイエズス会神父",
 founderNote:"1913年、イエズス会を設立母体として開学。準備に携わった3人はヨゼフ・ダールマン、アンリ・ブシェー、ジェームズ・ロックリフ",
 founderSource:"https://www.sophia.ac.jp/jpn/aboutsophia/sophia_spirit/historical_record/",
 about:"https://www.sophia.ac.jp/jpn/aboutsophia/sophia_spirit/sophia-idea/",
 leader:"https://www.sophia.ac.jp/jpn/aboutsophia/message/",
 song:"https://www.sophia.ac.jp/jpn/aboutsophia/sophiavi/",
 video:"https://www.youtube.com/watch?v=UkVOeI0P0XA",
 videoId:"UkVOeI0P0XA",
 description:"ザビエルの構想から3人のイエズス会神父による創立へ至る歴史、建学の理念「叡智が世界をつなぐ」、校歌、大学公式の説明動画を紹介します。"
},
"青山学院大学":{
 founder:"青山学院の源流となった3つの学校の創立者たち",
 founderNote:"1874年の女子小学校（ドーラ・E・スクーンメーカー）、1878年の耕教学舎（ジュリアス・ソーパー）、1879年の美會神学校（ロバート・S・マクレイ）が源流",
 founderSource:"https://www.aoyama.ac.jp/outline/history/",
 about:"https://www.aoyama.ac.jp/outline/",
 leader:"https://www.aoyama.ac.jp/outline/",
 leaderName:"学長・稲積宏誠（役職員情報：2026年4月1日現在）",
 song:"https://www.aoyamagakuin.jp/history/chronology",
 video:"https://www.aoyama.ac.jp/admission/welcome/hub/movies/specialmovie/",
 description:"青山学院の源流となった3つの学校と宣教師たちの歴史、教育方針、現職学長の情報、大学紹介ムービーを公式資料から確認できます。"
},
"法政大学":{
 founder:"金丸鉄・伊藤修・薩埵正邦ら",
 founderNote:"1880年、東京法学社を設立。自由と進歩の学風につながる歴史",
 founderSource:"https://www.hosei.ac.jp/hosei/daigakugaiyo/daigaku_shi/episode/soritsu/",
 about:"https://www.hosei.ac.jp/hosei/daigakugaiyo/daigaku_shi/",
 leader:"https://www.hosei.ac.jp/hosei/daigakugaiyo/daigaku_shi/rekidai/",
 leaderName:"第21代総長・Diana Khor（ダイアナ・コー、2025年3月～）",
 song:"https://www.hosei.ac.jp/hosei/daigakugaiyo/symbol/koka/",
 video:"https://www.hosei.ac.jp/hosei/daigakugaiyo/daigaku_shi/",
 description:"東京法学社の設立者、1880年からの沿革、「自由と進歩」の学風、現職総長、校歌の由来・音源を公式資料で確認できます。"
},
"駒澤大学":{
 founder:"曹洞宗の教育機関「旃檀林」を源流とする",
 founderNote:"近代的な大学としては1882年に開校。学林の歴史は420年以上にさかのぼる",
 founderSource:"https://www.komazawa-u.ac.jp/about/",
 about:"https://www.komazawa-u.ac.jp/about/",
 leader:"https://www.komazawa-u.ac.jp/hojin/message/president.html",
 song:"https://www.komazawa-u.ac.jp/about/overview/school-song.html",
 video:"https://www.komazawa-u.ac.jp/topics/2016/0518-3943.html",
 description:"曹洞宗の学林を源流とする歴史、建学の理念「行学一如」、総長メッセージ、大学公式の校歌音源と大学紹介動画を案内します。"
},
"専修大学":{
 founder:"相馬永胤・田尻稲次郎・目賀田種太郎・駒井重格",
 founderNote:"1880年、経済学と法律学を日本語で学べる専修学校を創立",
 founderSource:"https://www.senshu-u.ac.jp/history/founder.html",
 about:"https://www.senshu-u.ac.jp/history/",
 leader:"https://www.senshu-u.ac.jp/about/introduction/",
 leaderName:"学長・馬塲杉夫（任期：2025年9月～2028年8月）",
 song:"https://www.senshu-u.ac.jp/news/nid00012021.html",
 video:"https://www.senshu-u.ac.jp/about/introduction/",
 videoId:"mXyqprW0JUk",
 description:"4人の創立者と1880年の専修学校開学、日本語による経済学・法律学教育の先駆けとなった歴史、現職学長、校歌の誕生秘話を紹介します。"
}
};

Object.keys(UNIVERSITY_DATA_INDEX).forEach(name=>{
 if(!storyProfiles[name])storyProfiles[name]={founder:"大学の沿革・建学の精神",founderNote:"創立者名・創立年・建学の精神は、大学公式の沿革資料で確認してください。",founderSource:UNIVERSITY_DATA_INDEX[name].officialHome,about:UNIVERSITY_DATA_INDEX[name].officialHome,description:name+"の創立者・沿革・建学の精神について、個別の記述は未登録です。誤った情報を掲載しないため、大学公式サイトを一次資料として確認できるようにしています。"};
});
Object.keys(UNIVERSITY_DATA_INDEX).forEach(name=>{
 UNIVERSITY_DATA_INDEX[name].sources.history=storyProfiles[name]?.founderSource||storyProfiles[name]?.about||UNIVERSITY_DATA_INDEX[name].officialHome;
 UNIVERSITY_DATA_INDEX[name].coverage.history=storyProfiles[name]?.founderNote?'partially-registered':'official-source-linked';
});
const story=storyProfiles[x[0]];
/* VER.7.8 — verified media policy: use university-published video IDs only; campus images retain visible source credits */
/* VER.6.1 — rich in-page university discovery */
/* Source-backed 2027 reference links: verified official publication pages */
if(x[0]==='明治大学'){
 PROFILE[x[0]].tuition='https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf';
 PROFILE[x[0]].tuitionNote='2027年度一般選抜要項・学費等一覧（大学公式PDF）';
}
if(x[0]==='日本大学'){
 PROFILE[x[0]].academics2027='https://www.nihon-u.ac.jp/admission_info/guideline/digital_pamphlet/';
 PROFILE[x[0]].academics2027Note='2027年度各学部デジタルパンフレット（大学公式）';
}
const discovery=el('div','uni-discovery-story');
const discoveryHead=el('div','uni-discovery-heading');
discoveryHead.append(el('span','eyebrow','DISCOVER THIS UNIVERSITY'),el('h4','','この大学の歩み・人物・魅力'));
discovery.append(discoveryHead);
const discoveryGrid=el('div','uni-discovery-grid');
if(story){
 const storyCard=el('article','uni-discovery-copy');
 storyCard.append(el('span','uni-discovery-label','HISTORY & PHILOSOPHY'),el('h5','',story.founder||'大学の成り立ち'));
 storyCard.append(el('p','',story.description||'大学の歴史や教育理念を公式資料から確認できます。'));
 if(story.founderNote)storyCard.append(el('p','uni-discovery-detail',story.founderNote));
 const source=el('a','uni-discovery-source','創立者・沿革の公式資料を読む ↗');source.href=story.founderSource||story.about||x[4];source.target='_blank';source.rel='noopener noreferrer';storyCard.append(source);
 discoveryGrid.append(storyCard);
 if(story.founderImage){
  const figure=el('figure','uni-discovery-figure');
  const img=el('img','uni-discovery-image');img.src=story.founderImage;img.alt=story.founderImageAlt||story.founder||x[0]+'の歴史資料';img.loading='lazy';img.referrerPolicy='strict-origin-when-cross-origin';
  img.onerror=()=>{figure.classList.add('is-unavailable');img.remove();figure.append(el('div','uni-discovery-image-fallback','公式画像を読み込めませんでした'))};
  figure.append(img,el('figcaption','',story.founder+' · '+(story.founderNote||'大学の歴史資料')));
  const credit=el('a','uni-discovery-source','画像・情報の公式出典 ↗');credit.href=story.founderSource||story.about||x[4];credit.target='_blank';credit.rel='noopener noreferrer';figure.append(credit);discoveryGrid.append(figure);
 }
}else{
 const storyCard=el('article','uni-discovery-copy');
 storyCard.append(el('span','uni-discovery-label','UNIVERSITY STORY'),el('h5','',x[0]+'の歴史と教育'));
 storyCard.append(el('p','','大学の成り立ち、建学の精神、教育方針、学長メッセージ、校歌、キャンパスの特色を公式資料から確認できます。個別に確認できていない人物名・年号・映像は推測で掲載していません。'));
 const source=el('a','uni-discovery-source','大学公式サイトを見る ↗');source.href=x[4];source.target='_blank';source.rel='noopener noreferrer';storyCard.append(source);discoveryGrid.append(storyCard);
}
discovery.append(discoveryGrid);
if(story&&story.videoId){
 const videoPanel=el('section','uni-discovery-video-panel');
 videoPanel.append(el('span','uni-discovery-label','OFFICIAL YOUTUBE'),el('h5','','大学公式動画をこのページで見る'));
 const frame=el('iframe','uni-discovery-video');
 frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(story.videoId);
 frame.title=x[0]+'の公式紹介動画';frame.loading='lazy';frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;
 videoPanel.append(frame);
 const videoSource=el('a','uni-discovery-source','YouTubeで公式動画を開く ↗');videoSource.href=story.video||('https://www.youtube.com/watch?v='+encodeURIComponent(story.videoId));videoSource.target='_blank';videoSource.rel='noopener noreferrer';videoPanel.append(videoSource);
 discovery.append(videoPanel);
}else{
 const videoPanel=el('section','uni-discovery-video-panel uni-discovery-video-empty');
 videoPanel.append(el('span','uni-discovery-label','OFFICIAL VIDEO'),el('h5','','大学紹介・キャンパス動画'));
 videoPanel.append(el('p','','動画IDと公式チャンネルを確認できた大学から、YouTube動画をこのページ内に埋め込みます。未確認の動画は誤掲載を避けるため、現時点では表示していません。'));
 const videoSource=el('a','uni-discovery-source','大学公式動画を探す ↗');videoSource.href=story?.video||('https://www.youtube.com/results?search_query='+encodeURIComponent(x[0]+' 公式 大学紹介'));videoSource.target='_blank';videoSource.rel='noopener noreferrer';videoPanel.append(videoSource);discovery.append(videoPanel);
}
const discoveryLinks=el('div','uni-discovery-links');
[['建学の精神・教育理念',story?.about||x[4]],['学長・総長メッセージ',story?.leader||x[4]],['校歌・大学歌',story?.song||x[4]],['大学公式動画',story?.video||('https://www.youtube.com/results?search_query='+encodeURIComponent(x[0]+' 公式 大学紹介'))]].forEach(([label,url])=>{const a=el('a','uni-discovery-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗';discoveryLinks.append(a)});
discovery.append(discoveryLinks);
identity.append(discovery);

const mediaSection=el('section','uni-detail-section uni-official-media');mediaSection.id='udetail-media';
mediaSection.append(el('div','eyebrow','OFFICIAL STORY & MEDIA'),el('h3','','大学の歴史・人物・公式メディア'));
if(story){
 const intro=el('p','uni-identity-intro',story.description);mediaSection.append(intro);
 const featureGrid=el('div','uni-story-feature-grid');
 if(story.founderImage){
  const figure=el('figure','uni-founder-figure');
  const img=el('img','uni-founder-image');img.src=story.founderImage;img.alt=story.founderImageAlt||story.founder;img.loading='lazy';img.referrerPolicy='strict-origin-when-cross-origin';
  img.onerror=()=>{figure.classList.add('uni-image-unavailable');img.remove();figure.append(el('div','uni-image-fallback','公式写真を読み込めませんでした'))};
  figure.append(img,el('figcaption','',story.founder+' · '+story.founderNote));
  const source=el('a','uni-media-source','写真・人物紹介の公式出典 ↗');source.href=story.founderSource;source.target='_blank';source.rel='noopener noreferrer';figure.append(source);featureGrid.append(figure);
 }else{
  const founder=el('article','uni-story-text-card');founder.append(el('span','eyebrow','FOUNDER'),el('h4','',story.founder),el('p','',story.founderNote));const a=el('a','uni-media-source','創立者・歴史の公式資料 ↗');a.href=story.founderSource||story.about;a.target='_blank';a.rel='noopener noreferrer';founder.append(a);featureGrid.append(founder);
 }
 if(story.videoId){
  const video=el('div','uni-official-video');
  const iframe=el('iframe','uni-video-frame');iframe.src='https://www.youtube-nocookie.com/embed/'+story.videoId;iframe.title=x[0]+' 公式大学紹介動画';iframe.loading='lazy';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;
  video.append(iframe);const caption=el('div','uni-video-caption');caption.append(el('b','', '大学紹介・キャンパス動画'),el('a','uni-media-source','公式動画一覧・出典 ↗'));caption.querySelector('a').href=story.video;caption.querySelector('a').target='_blank';caption.querySelector('a').rel='noopener noreferrer';video.append(caption);featureGrid.append(video);
 }else{
  const video=el('article','uni-story-text-card');video.append(el('span','eyebrow','OFFICIAL VIDEO'),el('h4','','大学紹介・歴史映像'),el('p','','大学公式サイトで公開されている動画・映像コンテンツを確認できます。'));const a=el('a','uni-media-source','公式動画・紹介ページ ↗');a.href=story.video||story.about;a.target='_blank';a.rel='noopener noreferrer';video.append(a);featureGrid.append(video);
 }
 mediaSection.append(featureGrid);
 const resources=el('div','uni-official-resource-grid');
 [['大学の理念・沿革',story.about],['学長・総長紹介',story.leader],['校歌・大学歌',story.song],['公式動画',story.video||story.about]].forEach(([label,url])=>{if(!url)return;const a=el('a','uni-official-resource');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('b','',label+' ↗'),el('span','',label==='学長・総長紹介'&&story.leaderName?'現職として公式ページに掲載：'+story.leaderName:'大学公式サイトで確認'));resources.append(a)});
 mediaSection.append(resources);
}else{
 mediaSection.append(el('p','uni-identity-intro','この大学の創立者・学長・校歌・動画などの公式資料は、現在個別確認中です。未確認の写真や動画を推測で表示せず、公式資料の確認後に順次追加します。'));
 const searchLinks=[
 ['創立者・沿革','創立者・創立の経緯・歴史',officialSearch('創立者 創立の経緯 沿革')],
 ['学長・総長','現職の学長・総長のプロフィール',officialSearch('学長 総長 プロフィール')],
 ['校歌・大学歌','校歌・大学歌・音源',officialSearch('校歌 大学歌')],
 ['大学公式動画','大学紹介・キャンパス動画',officialSearch('大学紹介 動画')]
 ];
 const resources=el('div','uni-official-resource-grid');searchLinks.forEach(([label,desc,url])=>{const a=el('a','uni-official-resource');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('b','',label+' ↗'),el('span','',desc));resources.append(a)});mediaSection.append(resources);
}
mediaSection.append(el('p','uni-data-note','写真・映像・音源は大学公式の公開資料を優先しています。画像の権利・利用条件は各大学の案内に従い、校歌の歌詞や音源は無断転載しません。学長等の役職・氏名は変更されるため、掲載情報の基準日と公式ページを必ず確認してください。'));
c.append(mediaSection);

/* VER.5.9 — comprehensive university information center */
const deep=el('section','uni-detail-section uni-deep-dive');deep.id='udetail-deep';
deep.append(el('div','eyebrow','UNIVERSITY INTELLIGENCE / COMPLETE GUIDE'),el('h3','','大学を理解するための総合データ'));
deep.append(el('p','uni-deep-lead','大学選びに必要な情報を、教育・入試・費用・環境・進路の順に整理しました。大学ごとに公開状況が異なるため、確認できる事実と公式資料で確認すべき項目を分けて掲載しています。'));
const deepGrid=el('div','uni-deep-grid');
const deepCard=(no,title,summary,checklist,url,label)=>{
 const card=el('article','uni-deep-card');
 card.append(el('span','uni-deep-no',no),el('h4','',title),el('p','',summary));
 const ul=el('ul','');checklist.forEach(v=>ul.append(el('li','',v)));card.append(ul);
 if(url){const a=el('a','uni-deep-link',label||'大学公式資料を確認 ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';card.append(a)}
 deepGrid.append(card);
};
const hostDeep=(()=>{try{return new URL(x[4]).hostname.replace(/^www\./,'')}catch(e){return ''}})();
const officialDeep=(words)=>'https://www.google.com/search?q='+encodeURIComponent('site:'+hostDeep+' '+x[0]+' '+words);
const portrait='https://jpcup.niad.ac.jp/';
const fCount=facultyItems.length;
const fieldSummary=facultyFields.length?facultyFields.join('・'):'学部・学群ごとの専門分野';
deepCard('01','大学の理念・教育方針',
 profile.feature||x[0]+'の教育理念・特色は大学公式の案内で確認できます。',
 ['建学の精神・大学の使命','ディプロマ・ポリシー（卒業認定・学位授与方針）','カリキュラム・ポリシー（教育課程編成方針）','アドミッション・ポリシー（入学者受入方針）'],
 officialDeep('建学の精神 教育理念 3つのポリシー'),'理念・3つのポリシーを確認 ↗');
deepCard('02','学部・学科・専攻',
 fCount?('現在、学部・学群等を'+fCount+'組織登録。登録済みの学びの領域は'+fieldSummary+'などです。'): '学部・学群の個別登録は準備中です。大学公式の学士課程一覧を基準に確認してください。',
 ['学部・学科・専攻・コースの正式名称','学べる専門分野と学位','学科ごとの定員・募集単位','学年ごとの所属キャンパス'],
 F[x[0]]?.url||officialDeep('学部 学科 学士課程'),'学部・学科の公式一覧 ↗');
deepCard('03','授業・カリキュラム・研究',
 '学部名だけで判断せず、4年間の授業構成や研究テーマまで確認すると、入学後の学びを具体的にイメージできます。',
 ['必修・選択科目と履修モデル','ゼミ・研究室・卒業研究のテーマ','実験・実習・フィールドワークの内容','シラバス・授業時間割・学修成果'],
 officialDeep('カリキュラム シラバス 研究室 卒業研究'),'授業・研究内容を確認 ↗');
deepCard('04','入試方式・出願条件',
 '入試科目・配点・出願条件は、学部・学科・方式・年度によって異なります。最新の募集要項を基準にしてください。',
 ['一般選抜・共通テスト利用方式','総合型選抜・学校推薦型選抜','教科・科目・配点・試験日程','出願資格・併願条件・検定料'],
 profile.admission||x[4],'最新の入試情報・募集要項 ↗');
deepCard('05','偏差値・入試難易度・過去問',
 '偏差値や共通テスト得点率は大学公式の合格保証値ではなく、予備校・模試会社による年度・方式別の目安です。',
 ['掲載元・年度・入試方式をそろえて比較','学部・学科・日程別のボーダーライン','大学が公開する過去の入試問題','赤本など市販過去問題集の収録年度'],
 'https://www.keinet.ne.jp/exam/ranking/','河合塾の入試難易予想 ↗');
deepCard('06','学費・奨学金・経済支援',
 '初年度納付金だけでなく、卒業までの総額や学部独自の実習費、通学・住居費も含めて検討します。',
 ['入学金・授業料・施設設備費','実験・実習・教材・諸会費','給付型・貸与型奨学金と授業料減免','分納・延納・家計急変時の支援'],
 profile.tuition||officialDeep('学費 授業料 奨学金 学生納付金'),'学費・奨学金の公式情報 ↗');
deepCard('07','キャンパス・通学環境',
 profile.campus||'キャンパスの所在地・アクセス・学部配置は大学公式の案内で確認してください。',
 ['学部・学科ごとのキャンパスと通学年次','最寄り駅・バス・通学アクセス','図書館・実験施設・学習スペース','学生寮・周辺環境・バリアフリー'],
 officialDeep('キャンパス アクセス 学生寮 施設'),'キャンパス・施設案内 ↗');
deepCard('08','資格・免許・学びの支援',
 '資格取得の可否は学科・履修条件・実習・国家試験受験資格などで異なります。取得可能と目指せる資格を区別して確認します。',
 ['教員免許・学芸員などの課程','国家資格・受験資格・実習要件','語学・学修・レポート作成支援','障害学生支援・健康相談・修学相談'],
 officialDeep('取得できる資格 教職課程 学修支援 学生支援'),'資格・学生支援を確認 ↗');
deepCard('09','留学・国際交流',
 '留学制度は、協定校・派遣期間・語学要件・費用負担・単位認定の条件まで確認します。',
 ['交換留学・短期研修・海外実習','協定校と募集人数','奨学金・渡航費・現地費用','留学中の単位認定・卒業時期への影響'],
 officialDeep('国際交流 留学 協定校 海外研修'),'留学・国際交流の公式案内 ↗');
deepCard('10','学生生活・課外活動',
 '授業以外の時間の過ごし方も、大学生活の満足度や学びの広がりに関わります。',
 ['サークル・部活動・学生自治','学園祭・大学行事・ボランティア','学生相談・健康管理・食堂・購買','アルバイト・住居・生活サポート'],
 officialDeep('学生生活 課外活動 サークル 学生寮'),'学生生活の公式案内 ↗');
deepCard('11','就職・進路・卒業後',
 '大学全体の就職率だけでなく、学部別の進路や大学院進学、就職者数の集計対象を確認します。',
 ['学部・学科別の就職先・業界','大学院進学・資格試験・公務員','キャリアセンター・インターンシップ','就職率の分母・集計年度・進路未決定者'],
 officialDeep('就職実績 進路状況 キャリア支援 卒業生'),'進路・キャリア情報 ↗');
deepCard('12','大学の規模・公開データ',
 '学生数・入学者数・教職員数・卒業後の進路など、大学の公表データを確認できます。年度と集計方法を必ず併記して読みます。',
 ['入学者数・在籍学生数・収容定員','教員数・教員組織・研究者情報','卒業者数・進学者数・就職者数','自己点検・認証評価・財務等の公開情報'],
 portrait,'大学ポートレートで公開データを確認 ↗');
deep.append(deepGrid);
/* VER.7.9 — detailed evaluation checklist for a real university comparison */
const decision=el('section','uni-decision-guide');
decision.append(el('div','eyebrow','BEFORE YOU APPLY / DEEP CHECKLIST'),el('h4','','志望校を決める前の詳細チェック'));
const decisionRows=[
 ['学びの一致','学科名だけでなく、必修科目・専門科目・ゼミ・研究テーマが自分の関心に合うか'],
 ['入試の相性','必要教科・科目、配点、共通テスト利用割合、記述・面接・小論文の有無'],
 ['学修環境','授業規模、少人数教育、実験・実習設備、図書館、学修支援'],
 ['通学と生活','学年ごとのキャンパス、通学時間、交通費、学生寮・住居費'],
 ['費用全体','入学金・授業料だけでなく、施設費・実習費・教材費・通学費を含む総額'],
 ['資格と進路','資格取得の条件、実習要件、大学院進学、学部別の卒業後の進路'],
 ['支援と制度','奨学金、授業料減免、留学、障害学生支援、相談体制'],
 ['情報の鮮度','資料の年度、改組・新設予定、募集人員や入試科目の変更の有無']
];
const decisionGrid=el('div','uni-decision-grid');
decisionRows.forEach(([title,desc],i)=>{const item=el('article','uni-decision-item');item.append(el('span','uni-decision-number',String(i+1).padStart(2,'0')),el('b','',title),el('p','',desc));decisionGrid.append(item)});
decision.append(decisionGrid);
const decisionNote=el('p','uni-decision-note','このチェックリストは比較の観点です。実際の制度・科目・費用・資格要件は大学・学部・年度ごとに異なります。必ず最新の公式募集要項・カリキュラム・学費資料で確認してください。');
decision.append(decisionNote);
deep.append(decision);
const sourceNote=el('div','uni-deep-source-note');
sourceNote.append(el('b','','データの読み方'),el('p','','このページの大学名・設置区分・所在地・登録済み学部数は folio.exam の登録データを表示しています。各大学の詳細な数値や制度は、大学公式サイト・大学ポートレート等で最新年度の資料を確認してください。検索リンクは公式ドメイン内の資料を探す入口であり、検索結果自体を確定情報として扱わないでください。'));
deep.append(sourceNote);
c.append(deep);

const data=F[x[0]],section=el('section','uni-detail-section faculty-section');section.id='udetail-faculty';const head=el('div','faculty-section-head');head.append(el('div','eyebrow','FACULTY DIRECTORY'),el('h3','',data?'学部・学群・学院から、学びを探す':'学部情報を準備中'));section.append(head,el('p','muted',data?'掲載組織を選択すると、分野・公式情報・自分用メモを確認できます。':'この大学の学部一覧は現在準備中です。大学公式サイトで最新の学部・学科情報をご確認ください。'));
if(data){const grid=el('div','faculty-grid');data.items.forEach(([n,field],i)=>{const card=el('article','faculty-card v3-faculty-card');card.append(el('span','faculty-index',String(i+1).padStart(2,'0')),el('span','faculty-field',field),el('b','',n),el('span','faculty-open','学部詳細へ　↗'));const b=el('button','faculty-hit','');b.type='button';b.setAttribute('aria-label',x[0]+' '+n+'の詳細を開く');b.dataset.faculty=n;b.dataset.university=x[0];card.append(b);grid.append(card)});section.append(grid)}c.append(section);
const books=el('section','uni-detail-section uni-redbook-section');books.id='udetail-papers';books.append(el('div','eyebrow','PAST EXAM / RED BOOK'),el('h3','','赤本・大学入試の過去問'),el('p','uni-redbook-intro','大学名で刊行状況・対象学部・収載年度を確認できます。掲載・販売状況は学部や方式によって異なるため、購入前に必ず書籍詳細を確認してください。'));
const bookGrid=el('div','uni-redbook-grid');
[['赤本を検索する','https://akahon.net/book','教学社の公式書籍検索。検索欄に「'+x[0]+'」を入力'],['オンライン過去問','https://akahon.net/university/pastexam','公開対象大学の問題・解答用紙を確認'],['大学公式の入試情報',profile.admission||x[4],'募集要項・入試科目・配点・過去の入試情報']];
bookGrid.append(...[['赤本を検索する','https://akahon.net/book','教学社の公式書籍検索。検索欄に「'+x[0]+'」を入力'],['オンライン過去問','https://akahon.net/university/pastexam','公開対象大学の問題・解答用紙を確認'],['大学公式の入試情報',profile.admission||x[4],'募集要項・入試科目・配点・過去の入試情報']].map(([label,url,desc])=>{const a=el('a','uni-redbook-card');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('b','',label+' ↗'),el('span','',desc));return a}));
books.append(bookGrid,el('p','uni-data-note','赤本の掲載大学・年度・学部・収載年数は固定ではありません。赤本オンラインで大学名を検索し、該当する刊行物があるか確認してください。過去問本文の転載は行わず、公式提供元へのリンクのみ掲載しています。'));c.append(books);
const noteSection=el('section','uni-detail-section uni-note-section');noteSection.id='udetail-notes';noteSection.append(el('div','eyebrow','MY NOTES'),el('h3','','この大学についてのメモ'));const notes=readObj(K.notes),ta=el('textarea','note-area');ta.placeholder='気になる学部、入試方式、オープンキャンパス、調べたいことなど';ta.value=notes[x[0]]||'';ta.dataset.note=x[0];noteSection.append(ta);c.append(noteSection);
c.append(el('p','foot','大学概要・学部情報は掲載範囲に限りがあります。学科・専攻・入試方式・募集要項・学費などは、必ず大学の最新公式情報をご確認ください。'));box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',x[0]+' 大学詳細');box.append(c);box.classList.remove('hidden');box.classList.remove('detail-enter');void box.offsetWidth;box.classList.add('detail-enter')}
Object.assign(PROFILE,{"日本大学":{"feature":"16学部を擁し、人文・社会・芸術・理工・医歯薬・生物資源まで多様な専門分野を学べる総合大学。","campus":"学部ごとにキャンパスが分かれ、東京都・千葉県・神奈川県・福島県などに教育拠点。","admission":"https://www.nihon-u.ac.jp/admission/"},"東洋大学":{"feature":"人文・社会・国際・情報・健康・理工・生命・食環境まで14学部を展開する総合大学。","campus":"白山・赤羽台・川越・朝霞など。学部によって所属キャンパスが異なる。","admission":"https://www.toyo.ac.jp/nyushi/"},"駒澤大学":{"feature":"仏教の伝統を基盤に、人文・社会・経済・法・経営・医療健康・メディアを学べる大学。","campus":"主に駒沢キャンパス。","admission":"https://www.komazawa-u.ac.jp/admission/"},"専修大学":{"feature":"経済・法・経営・商・文学・情報・人間科学・国際コミュニケーションを学べる総合大学。","campus":"神田キャンパス・生田キャンパス。学部ごとの配置を公式案内で確認。","admission":"https://www.senshu-u.ac.jp/admission/"},"成蹊大学":{"feature":"経済・経営・法・文・理工をワンキャンパスで学ぶ総合大学。","campus":"東京都武蔵野市の吉祥寺キャンパス。","admission":"https://www.seikei.ac.jp/university/admissions/"},"成城大学":{"feature":"経済・文芸・法・社会イノベーションの4学部を擁し、少人数教育を特色とする大学。","campus":"東京都世田谷区の成城キャンパス。","admission":"https://www.seijo.ac.jp/admissions/"},"明治学院大学":{"feature":"文学・経済・社会・法・国際・心理・情報数理の領域を展開し、キリスト教主義教育を基盤とする大学。","campus":"白金キャンパス・横浜キャンパス。","admission":"https://www.meijigakuin.ac.jp/admission/"},"獨協大学":{"feature":"外国語・国際教養・経済・法を中心に、語学と国際理解を重視する大学。","campus":"埼玉県草加市のキャンパス。","admission":"https://www.dokkyo.ac.jp/admissions/"},"國學院大學":{"feature":"神道・日本文化研究の伝統を持ち、文学・法・経済・人間開発・観光まちづくりを学べる大学。","campus":"渋谷キャンパス・たまプラーザキャンパス。","admission":"https://www.kokugakuin.ac.jp/admission"},"武蔵大学":{"feature":"人文・経済・社会・国際教養の4学部を擁し、少人数のゼミ教育を特色とする大学。","campus":"東京都練馬区の江古田キャンパス。","admission":"https://www.musashi.ac.jp/admissions/"},"関西大学":{"feature":"法・文・経済・商・社会から政策・情報・安全・理工・生命まで幅広い学部を展開。","campus":"千里山を中心に、高槻・高槻ミューズ・堺など複数キャンパス。","admission":"https://www.nyusi.kansai-u.ac.jp/"},"関西学院大学":{"feature":"人文・社会・国際・教育・政策に加え、理・工・生命環境・建築などを備える総合大学。","campus":"西宮上ケ原・西宮聖和・神戸三田など。","admission":"https://www.kwansei.ac.jp/admissions/"},"同志社大学":{"feature":"キリスト教主義を建学の精神とし、人文・社会・政策・理工・生命医科学・国際系まで幅広く学べる。","campus":"今出川・京田辺キャンパス。","admission":"https://www.doshisha.ac.jp/admissions/"},"立命館大学":{"feature":"人文・社会・国際・政策・心理・映像・スポーツ・食・理工・情報・生命・薬学など多彩な学びを展開。","campus":"衣笠・びわこ・くさつ・大阪いばらきキャンパス。","admission":"https://www.ritsumei.ac.jp/admission/"},"芝浦工業大学":{"feature":"工学・システム理工・デザイン工・建築を中心に、実践的な技術者・デザイナーを育成。","campus":"豊洲・大宮キャンパス。","admission":"https://www.shibaura-it.ac.jp/admissions/"},"東京電機大学":{"feature":"工学・理工・未来科学・システムデザイン工学を中心に、実学を重視した教育を展開。","campus":"東京千住・埼玉鳩山キャンパス。","admission":"https://www.dendai.ac.jp/admission/"},"東京都市大学":{"feature":"理工・建築都市・情報・環境・メディア・都市生活・人間科学など、都市と技術を横断する学び。","campus":"世田谷・横浜キャンパス。","admission":"https://www.tcu.ac.jp/admissions/"},"工学院大学":{"feature":"先進工・工・建築・情報の4学部を擁し、工学・建築・情報分野の専門教育を行う。","campus":"新宿・八王子キャンパス。","admission":"https://www.kogakuin.ac.jp/admissions/"}});
const MARCH_GUIDE={
"明治大学":{intro:"「個を強くする大学」を掲げ、幅広い教養と専門性を育てる総合大学。法律・政治経済・商・経営などの社会科学から、文学・国際日本・情報、理工・農・総合数理まで学問領域が広い。",campuses:"駿河台（主に文系学部の上級年次）／和泉（主に文系学部の初年次）／生田（理工・農）／中野（国際日本・総合数理）",focus:"専門分野を深めるだけでなく、他分野との接点をつくりやすい学部構成。学年や学部によって通学キャンパスが変わる場合があるため、学部別の案内を確認。",url:"https://www.meiji.ac.jp/koho/faculty/index.html"},
"青山学院大学":{intro:"青山・相模原の2キャンパスを軸に、人文・社会・国際・理工・情報・地域系まで幅広い教育を行う総合大学。学部ごとに専門性を深めながら、教養や他者との協働も重視する。",campuses:"青山キャンパス（文・教育人間科学・経済・法・経営・国際政治経済・総合文化政策）／相模原キャンパス（理工・社会情報・地球社会共生・コミュニティ人間科学）",focus:"都心型の青山と、研究・実習環境を備える相模原で学びの環境が異なる。志望学部の4年間のキャンパス配置を確認。",url:"https://www.aoyama.ac.jp/"},
"立教大学":{intro:"リベラルアーツ教育と国際性を特色とし、人文・社会・自然科学に加えて環境、観光、福祉、心理、スポーツ・ウェルネスまで学びを展開する総合大学。",campuses:"池袋キャンパス（主に文系学部・理学部など）／新座キャンパス（観光・コミュニティ福祉・現代心理・スポーツウエルネスなど）",focus:"学部の専門教育と、幅広い教養・外国語・異文化理解を組み合わせて学ぶ。学部・学科によるキャンパス配置を事前に確認。",url:"https://www.rikkyo.ac.jp/undergraduate/"},
"中央大学":{intro:"法学をはじめ、経済・商・文学・政策・国際・情報・理工系までを備える総合大学。専門知識を社会課題や実務に結びつける学びを展開する。",campuses:"多摩（文・経済・商・総合政策・国際経営など）／茗荷谷（法）／後楽園（理工系）／市ヶ谷田町（国際情報）ほか。学部・学科により配置が異なる。",focus:"都心キャンパスと多摩キャンパスに学びの場が分かれる。2026年度以降の学部再編・名称・キャンパス情報は最新の公式案内を確認。",url:"https://www.chuo-u.ac.jp/academics/faculties/"},
"法政大学":{intro:"「自由と進歩」の理念のもと、人文・社会・国際・福祉・スポーツ・デザイン・情報・理工・生命科学まで多彩な学部を展開する総合大学。",campuses:"市ケ谷（法・文・経営・国際文化・人間環境・キャリアデザイン・デザイン工・GISなど）／多摩（経済・社会・現代福祉・スポーツ健康）／小金井（情報科学・理工・生命科学）",focus:"3キャンパスに学部が分かれ、都心型・郊外型・理工系の研究環境に特色がある。学部・学科ごとの所在地と通学年次を確認。",url:"https://www.hosei.ac.jp/kyoiku/gakubu/"}
};
Object.assign(PROFILE,Object.fromEntries(Object.entries(MARCH_GUIDE).map(([n,g])=>[n,{...(PROFILE[n]||{}),feature:g.intro,campus:g.campuses,admission:({明治大学:"https://www.meiji.ac.jp/exam/",青山学院大学:"https://www.aoyama.ac.jp/admission/undergraduate/examination/",立教大学:"https://www.rikkyo.ac.jp/admissions/",中央大学:"https://www.chuo-u.ac.jp/admission/",法政大学:"https://nyushi.hosei.ac.jp/"})[n]}])));
function facultyLearning(university,name,field){
const f=(field||"").toLowerCase(),n=name;
const rules=[
[/法|法律/,"憲法・民法・刑法などの法分野や、社会のルールを支える制度、紛争の予防・解決について学ぶ。法的な考え方を身につけ、判例や具体的な事例を通じて論理的に考える力を養う。","法律・行政・企業法務・公共分野など"],
[/政治|経済/,"政治制度、政策、経済の仕組み、企業や市場、地域・国際社会の動きを多角的に学ぶ。統計や資料を読み解き、社会の課題を分析する力を育てる。","行政・金融・企業・調査・政策関連など"],
[/商|経営/,"企業活動、会計、マーケティング、組織運営、流通やビジネスの仕組みを学ぶ。データや事例を使って、組織や市場の課題を考える。","企業・会計・マーケティング・起業・公共分野など"],
[/文|人文|歴史|心理|社会|異文化|国際|文化|観光|福祉|教育|キャリア|スポーツ/,"人間・文化・社会の成り立ちや変化を、資料・調査・実践を通じて探究する。専門領域に応じて、言語、歴史、心理、社会調査、教育、地域、国際関係などの視点を深める。","教育・文化・出版・観光・福祉・行政・一般企業など"],
[/理工|情報|数理|科学|生命|農|デザイン工/,"数学・自然科学・情報・工学などの基礎を学び、実験・演習・設計・プログラミング等を通して専門的な課題解決力を養う。学科によって研究対象や実験内容は大きく異なる。","技術・研究開発・IT・製造・建築・環境・大学院進学など"],
[/地球|環境|コミュニティ|人間環境/,"地域や環境、暮らしと社会の関係を学び、現地調査やデータ分析、政策・実践の視点から課題解決を考える。","地域・環境・行政・NPO・企業・教育など"],
[/総合政策|政策|国際情報|社会情報/,"社会課題を複数の学問領域から捉え、政策・情報・データ・コミュニケーション等を組み合わせて解決策を考える。","政策・情報・企業・行政・調査・国際関連など"]
];
let selected=rules.find(r=>r[0].test(n+" "+f));
if(!selected)selected=[null,"学部名が示す専門領域を中心に、基礎科目から専門科目へ段階的に学ぶ。講義・演習・実験・実習・ゼミなどの形式は学科や履修モデルによって異なるため、公式カリキュラムで確認する。","専門分野に関連する企業・団体・行政・研究機関・大学院など"];
return {study:selected[1],career:selected[2]};
}
function facultyCampus(university,name){
const groups={
"明治大学":[["駿河台","法学部","商学部","政治経済学部","文学部","経営学部"],["和泉","法学部","商学部","政治経済学部","文学部","経営学部","情報コミュニケーション学部"],["生田","理工学部","農学部"],["中野","国際日本学部","総合数理学部"]],
"青山学院大学":[["青山","文学部","教育人間科学部","経済学部","法学部","経営学部","国際政治経済学部","総合文化政策学部"],["相模原","理工学部","社会情報学部","地球社会共生学部","コミュニティ人間科学部"]],
"立教大学":[["池袋","文学部","異文化コミュニケーション学部","経済学部","経営学部","理学部","社会学部","法学部"],["新座","観光学部","コミュニティ福祉学部","現代心理学部","スポーツウエルネス学部","環境学部"]],
"中央大学":[["茗荷谷","法学部"],["後楽園","基幹理工学部","社会理工学部","先進理工学部"],["市ヶ谷田町","国際情報学部"],["多摩","経済学部","商学部","文学部","総合政策学部","国際経営学部"]],
"法政大学":[["市ケ谷","法学部","文学部","経営学部","国際文化学部","人間環境学部","キャリアデザイン学部","デザイン工学部","グローバル教養学部（GIS）"],["多摩","経済学部","社会学部","現代福祉学部","スポーツ健康学部"],["小金井","情報科学部","理工学部","生命科学部"]]
};
const group=(groups[university]||[]).find(g=>g.slice(1).includes(name));
return group?group[0]+"キャンパス（学部別の年次・学科配置は公式案内を確認）":"学部公式案内で確認";
}
function facultySearchUrl(query){return 'https://www.google.com/search?q='+encodeURIComponent(query)}
function classifyDepartment(university,faculty,department){
 const n=String(department||''),f=String(faculty||'');
 const rules=[
  [/医学|医療|看護|保健|臨床|放射線|検査|リハビリ|口腔|歯学|薬学|薬科学/,'医療・保健系','人の健康や病気の予防・診断・治療、医薬品、看護・検査などを学ぶ分野'],
  [/獣医|畜産|動物|水産|海洋生物|森林|農|生物資源|園芸|応用生命|生命科学|生物科学|生物学|バイオ/,'農学・生命科学系','生物・生命の仕組みや、食料・動植物・環境・資源への応用を学ぶ分野'],
  [/機械|航空|宇宙工|電気|電子|情報工|土木|建築|材料|応用化学|化学工|システム工|環境工|社会工|デザイン工|工学/,'工学系','科学や数学の知識を使い、機械・建物・情報システム・社会基盤などを設計・開発する分野'],
  [/数学|物理|化学|地球|地圏|地学|天文|宇宙地球|理学|自然科学/,'理学系','自然界の法則や物質・生命・地球を観察・実験・数理的手法で探究する分野'],
  [/経済|経営|商学|会計|金融|マーケティング/,'経済・経営系','企業や市場、お金の流れ、経営・会計・政策など社会経済の仕組みを学ぶ分野'],
  [/法学|法律|政治|公共政策/,'法・政治系','法律や政治制度、行政、公共政策と社会のルールを学ぶ分野'],
  [/社会|福祉|コミュニティ|観光|メディア|新聞|文化情報/,'社会・地域系','人と社会の関係、地域、福祉、観光、メディアなどの課題を調査・分析する分野'],
  [/文学|人文|哲学|史学|歴史|国文|日本文化|外国語|英語|言語|中国語|ドイツ|文化/,'人文・言語文化系','言語・文学・歴史・哲学・文化など、人間の思想や表現を探究する分野'],
  [/心理|人間科学|行動科学|認知/,'心理・人間科学系','心や行動、人間関係、発達などを心理学・関連分野から探究する分野'],
  [/教育|教員|学校|教育科学/,'教育系','学びや発達、教育制度・方法を研究し、教育の現場や支援に生かす分野'],
  [/芸術|美術|音楽|映画|写真|演劇|デザイン|造形|表現/,'芸術・デザイン系','作品制作や表現の理論・技術を通じて、美術・音楽・映像・デザインなどを学ぶ分野'],
  [/スポーツ|体育|健康|ウエルネス/,'スポーツ・健康系','身体活動や競技、健康づくり、スポーツ文化・指導法などを学ぶ分野'],
  [/国際|グローバル|地域研究|総合政策|総合人間|総合科学|教養|環境学|情報科学|情報コミュニケーション/,'国際・総合・情報系','複数の学問を横断し、国際社会・情報・環境など複合的な課題を扱う分野']
 ];
 for(const [re,label,description] of rules)if(re.test(n)||(!n&&re.test(f)))return {label,description};
 if(/文学部|人文学部/.test(f))return {label:'人文・言語文化系',description:'言語・文学・歴史・哲学・文化など、人間の思想や表現を探究する分野'};
 if(/法学部/.test(f))return {label:'法・政治系',description:'法律や政治制度、行政、公共政策と社会のルールを学ぶ分野'};
 if(/経済学部|経営学部|商学部/.test(f))return {label:'経済・経営系',description:'企業や市場、お金の流れ、経営・会計・政策など社会経済の仕組みを学ぶ分野'};
 if(/理学部/.test(f))return {label:'理学系',description:'自然界の法則や物質・生命・地球を観察・実験・数理的手法で探究する分野'};
 if(/工学部|理工学部/.test(f))return {label:'工学系',description:'科学や数学の知識を使い、技術や社会基盤を設計・開発する分野'};
 if(/農学部|水産学部|獣医学部/.test(f))return {label:'農学・生命科学系',description:'生物・生命の仕組みや、食料・動植物・環境・資源への応用を学ぶ分野'};
 return {label:'総合・学際系',description:'複数の学問分野を組み合わせて幅広いテーマを探究する分野。具体的な専門領域は大学公式のカリキュラムで確認'};
}
function facultyDetail(university,name){
const x=D.find(v=>v[0]===university),data=F[university],item=data?.items.find(v=>v[0]===name),profile=PROFILE[university]||{};if(!x||!item)return;
const box=root.querySelector('#udetail');box.replaceChildren();
const c=el('article','detail-card faculty-profile faculty-profile-v41');
const backBtn=btn('← '+university+' の学部一覧','facultyBack',university);
const closeBtn=btn('閉じる ×','close','1');closeBtn.className='action faculty-close';
const printBtn=btn('印刷 / PDF保存','print','faculty');printBtn.className='action faculty-print';const toolbar=el('div','faculty-detail-toolbar');toolbar.append(backBtn,printBtn,closeBtn);c.append(toolbar,el('div','kicker','FACULTY PROFILE / FOLIO.EXAM'),el('span','faculty-field',item[1]),el('h2','',item[0]),el('p','muted',university+' · 学部・組織ガイド'));
const learning=facultyLearning(university,name,item[1]);
const campus=facultyCampus(university,name);
const hero=el('div','faculty-summary-v41');hero.append(el('span','eyebrow','FIELD OVERVIEW'),el('p','',learning.study));c.append(hero);
const info=el('div','faculty-info-grid faculty-info-grid-v41');
[['学びの分野',item[1]],['主なキャンパス',campus],['学科・専攻・コース',Array.isArray(item[2])&&item[2].length?item[2].join('・'):'学科・専攻・コースの個別データは未登録。公式学部案内で確認してください'],['授業・研究のイメージ','講義・演習・実験・実習・ゼミなど。具体的な構成は学科・年度により異なる'],['卒業後の進路の例',learning.career],['入試・募集要項','選抜方式・科目・配点・日程は入試年度の公式要項を確認']].forEach(([a,b])=>{const cell=el('div','faculty-info');cell.append(el('span','eyebrow',a),el('p','',b));info.append(cell)});c.append(info);
const subunits=Array.isArray(item[2])?item[2]:[];
const departmentSection=el('section','faculty-next-v41 faculty-department-catalog');
departmentSection.append(el('span','eyebrow','DEPARTMENTS / MAJORS / COURSES'),el('h3','','学科・専攻・コース'));
if(data.dataAsOf)departmentSection.append(el('p','faculty-exam-note','出典・基準日：'+data.dataAsOf+'。組織改編により変更される場合があります。'));
if(subunits.length){
 const list=el('ul','faculty-department-type-list');
  subunits.forEach(v=>{
   const deptName=typeof v==='string'?v:(v.name||'');
   const kind=classifyDepartment(university,name,deptName);
   const li=el('li','faculty-department-type-item');
   const head=el('div','faculty-department-type-head');
   head.append(el('strong','',deptName),el('span','faculty-department-type-badge',kind.label));
   li.append(head,el('p','faculty-department-type-description',kind.description));
   list.append(li);
  });
  departmentSection.append(list);
  departmentSection.append(el('p','faculty-exam-note','学問系統は学科名・学部名をもとにした進路検討用の目安です。学際的な学科は複数分野にまたがる場合があり、実際の授業・専攻内容は公式カリキュラムで確認してください。'));
}else{
 departmentSection.append(el('p','faculty-exam-intro','この学部の学科・専攻・コースは、まだ個別の検証済みデータとして登録されていません。名称や組織改編を誤掲載しないため、大学公式の最新学部案内を一次資料として確認してください。'));
}
const deptLink=el('a','faculty-official-primary','公式の学科・専攻・コース案内を確認 ↗');deptLink.href=data.url;deptLink.target='_blank';deptLink.rel='noopener noreferrer';departmentSection.append(deptLink);
c.append(departmentSection);
const examSection=el('section','faculty-next-v41 faculty-exam-v49');
examSection.append(el('span','eyebrow','FACULTY ADMISSIONS DATA'),el('h3','','学部別の偏差値・過去問'));
examSection.append(el('p','faculty-exam-intro','学部・学科・入試方式ごとに確認できる情報へ直接アクセスできます。偏差値は大学公式の数値ではなく、予備校・模試会社が年度や方式ごとに公表する目安です。'));
const examGrid=el('div','faculty-exam-grid');
const host=(()=>{try{return new URL(data.url).hostname.replace(/^www\./,'')}catch(e){return new URL(x[4]).hostname.replace(/^www\./,'')}})();
const linksToCheck=[
['偏差値の目安','外部の最新資料を確認','偏差値 '+university+' '+name+' 2027 河合塾 ベネッセ 駿台'],
['大学公式の過去問','学部・学科・入試方式別の公開状況','site:'+host+' '+name+' 過去問 入試問題'],
['赤本・市販過去問題集','対象学部・年度・収録方式を確認','赤本 '+university+' '+name+' 学部 過去問題']
];
linksToCheck.forEach(([label,desc,query])=>{const a=el('a','faculty-exam-card');a.href=facultySearchUrl(query);a.target='_blank';a.rel='noopener noreferrer';a.append(el('b','',label+' ↗'),el('span','',desc));examGrid.append(a)});
examSection.append(examGrid);const portrait=el('a','faculty-exam-card');portrait.href='https://jpcup.niad.ac.jp/';portrait.target='_blank';portrait.rel='noopener noreferrer';portrait.append(el('b','','大学ポートレート ↗'),el('span','','学部の教育内容・入試・学費・進路などの公開情報を確認'));examGrid.append(portrait);
examSection.append(el('p','faculty-exam-note','偏差値は掲載元・年度・入試方式・学科で異なります。数値を比較するときは同じ掲載元・同じ年度・同じ方式にそろえてください。過去問は著作権に配慮し、問題本文を転載せず大学・出版社の公開ページへ案内します。公開がない場合もあります。'));
c.append(examSection);
const expanded=el('section','faculty-next-v41 faculty-data-expansion');expanded.append(el('span','eyebrow','FACULTY DATA / RESEARCH LINKS'),el('h3','','学部・学科をさらに詳しく調べる'));const expandedGrid=el('div','faculty-expanded-grid');const researchLinks=[['学科・専攻・コース','大学公式の学科構成・コース案内',facultySearchUrl('site:'+host+' '+name+' 学科 専攻 コース 公式')],['カリキュラム・授業','授業科目・履修モデル・シラバス',facultySearchUrl('site:'+host+' '+name+' カリキュラム シラバス')],['入試科目・配点','2027年度の募集要項・選抜方式',profile.admission||x[4]],['偏差値・共通テスト','河合塾の2027年度入試難易予想資料','https://www.keinet.ne.jp/exam/ranking/'],['資格・免許','取得可能な資格・教員免許・国家資格',facultySearchUrl('site:'+host+' '+name+' 取得資格 免許')],['就職・進路','学部・学科別の進路・就職状況',facultySearchUrl('site:'+host+' '+name+' 就職 進路 データ')],['学費・奨学金','授業料・初年度納付金・奨学金',facultySearchUrl('site:'+host+' '+name+' 学費 奨学金')],['過去問・赤本','大学公開問題・出版社の収録年度','https://akahon.net/book'],['教育情報・学修成果','大学ポートレートの公開情報','https://jpcup.niad.ac.jp/']];researchLinks.forEach(([a,b,url])=>{const card=el('a','faculty-expanded-card');card.href=url;card.target='_blank';card.rel='noopener noreferrer';card.append(el('b','',a+' ↗'),el('span','',b));expandedGrid.append(card)});expanded.append(expandedGrid,el('p','faculty-exam-note','検索リンクは調査の入口です。検索結果に表示された情報をそのまま確定情報として扱わず、大学公式の最新資料で内容・年度・対象学部を確認してください。河合塾のボーダーラインは合格可能性50％の目安であり、教育内容や大学の価値を示す指標ではありません。'));c.append(expanded);
const tip=el('section','faculty-next-v41');tip.append(el('h3','','志望校研究でチェックしたいこと'),el('ul','',''));const ul=tip.querySelector('ul');
['学科・専攻ごとの必修科目と選択科目','1・2年次と3・4年次で学ぶ内容の変化','ゼミ・研究室、実験・実習、留学や資格支援の有無','卒業研究・卒業論文のテーマ例','入試方式ごとの受験科目・配点・出願条件'].forEach(v=>ul.append(el('li','',v)));c.append(tip);
const links=el('div','faculty-official-actions');const official=el('a','faculty-official-primary','大学公式の学部・学科情報を確認 ↗');official.href=data.url;official.target='_blank';official.rel='noopener noreferrer';links.append(official);
const guideLink=el('a','faculty-official-secondary','大学公式トップ ↗');guideLink.href=x[4];guideLink.target='_blank';guideLink.rel='noopener noreferrer';links.append(guideLink);c.append(links);
const notes=readObj(K.facultyNotes),key=university+'::'+name,ta=el('textarea','note-area');ta.placeholder='気になる学科・学びたい内容・入試科目・オープンキャンパスなど';ta.value=notes[key]||'';ta.dataset.facultyNote=key;c.append(el('label','','この学部についての自分用メモ'),ta);
c.append(el('p','foot','このページは学部選びのための概要ガイドです。学科・専攻・カリキュラム・取得資格・就職実績・入試情報は、学部・年度で異なります。最新の公式情報を必ず確認してください。'));
box.append(c);box.classList.remove('hidden');box.classList.remove('detail-enter');void box.offsetWidth;box.classList.add('detail-enter');
}
function back(){root.remove();root=null;document.body.style.overflow='';const gate=document.getElementById('examAuthGate');if(gate)gate.style.visibility=''}
document.addEventListener('click',e=>{const target=e.target instanceof Element?e.target:null;if(!target)return;const b=target.closest('#folioUniversityPortal button');if(!b)return;if(b.hasAttribute('data-back')){back();return}if(b.dataset.tab){show(b.dataset.tab);return}if(b.dataset.go){show(b.dataset.go);return}if(b.hasAttribute('data-reset')){q='';pref=kind='all';marchOnly=false;groupFilter='';groupSelect='all';fieldFilter='all';statusFilter='all';root.querySelector('#uq').value='';root.querySelector('#up').value=root.querySelector('#uk').value='all';root.querySelector('#ugroup').value=root.querySelector('#ufield').value=root.querySelector('#ustatus').value='all';results();return}if(b.hasAttribute('data-march')){q='';pref=kind='all';marchOnly=true;groupFilter='';groupSelect='all';fieldFilter='all';statusFilter='all';root.querySelector('#uq').value='';root.querySelector('#up').value=root.querySelector('#uk').value='all';root.querySelector('#ugroup').value=root.querySelector('#ufield').value=root.querySelector('#ustatus').value='all';results();return}if(b.dataset.group){q='';pref=kind='all';marchOnly=false;groupFilter=b.dataset.group;groupSelect='all';fieldFilter='all';statusFilter='all';root.querySelector('#uq').value='';root.querySelector('#up').value=root.querySelector('#uk').value='all';root.querySelector('#ugroup').value=root.querySelector('#ufield').value=root.querySelector('#ustatus').value='all';results();return}if(b.dataset.filter){marchOnly=false;groupFilter='';groupSelect='all';fieldFilter='all';statusFilter='all';q=b.dataset.filter==='all'?'':b.dataset.filter;root.querySelector('#uq').value=q;root.querySelector('#ugroup').value=root.querySelector('#ufield').value=root.querySelector('#ustatus').value='all';results();return}if(b.dataset.detail){try{detail(b.dataset.detail)}catch(error){console.error('[folio.exam] university detail render failed',error);const panel=root.querySelector('#udetail');if(panel){panel.replaceChildren();const fallback=el('article','detail-card university-profile');fallback.append(el('h2','',b.dataset.detail+' の大学情報'),el('p','', '詳細情報の読み込み中にエラーが発生しました。大学の公式情報は下のリンクから確認できます。'));const diagnostic=el('p','uni-error-diagnostic','診断情報：'+(error&&error.name?error.name:'Error')+' / '+(error&&error.message?error.message:'詳細不明'));diagnostic.style.cssText='margin:8px 0;padding:9px 11px;border-radius:8px;background:#f1f2f4;color:#555;font:12px/1.6 ui-monospace,monospace;overflow-wrap:anywhere';fallback.append(diagnostic);const school=D.find(v=>v[0]===b.dataset.detail);if(school){const link=el('a','','大学公式サイトを開く ↗');link.href=school[4];link.target='_blank';link.rel='noopener noreferrer';fallback.append(link)}fallback.append(btn('閉じる ×','close','1'));panel.append(fallback);panel.classList.remove('hidden')}}return}if(b.dataset.print){window.print();return}if(b.dataset.faculty){try{facultyDetail(b.dataset.university,b.dataset.faculty)}catch(error){console.error('[folio.exam] faculty detail render failed',error);const panel=root.querySelector('#udetail');if(panel){panel.replaceChildren(el('article','detail-card faculty-profile',b.dataset.faculty+' の詳細を読み込めませんでした。'));panel.classList.remove('hidden')}}return}if(b.dataset.facultyBack){detail(b.dataset.facultyBack);return}if(b.dataset.fav){const a=read(K.fav),v=b.dataset.fav;save(K.fav,a.includes(v)?a.filter(x=>x!==v):[...a,v]);results();compare();home();const opened=root.querySelector('#udetail');if(opened&&!opened.classList.contains('hidden'))detail(v);return}if(b.dataset.compare){const a=read(K.cmp),v=b.dataset.compare;if(!a.includes(v)&&a.length>=6){const status=root.querySelector('#uresultCount');if(status)status.textContent='比較候補は最大6校です。先に候補を整理してください。';return}save(K.cmp,a.includes(v)?a.filter(x=>x!==v):[...a,v]);results();compare();home();const opened=root.querySelector('#udetail');if(opened&&!opened.classList.contains('hidden'))detail(v);return}if(b.dataset.unfav||b.dataset.uncmp){const k=b.dataset.unfav?K.fav:K.cmp,v=b.dataset.unfav||b.dataset.uncmp;save(k,read(k).filter(x=>x!==v));compare();home();results();return}if(b.hasAttribute('data-save-score')){const o={};root.querySelectorAll('[data-score]').forEach(i=>o[i.dataset.score]=i.value===''?'':Math.min(Number(i.dataset.max)||0,Math.max(0,Number(i.value)||0)));save(K.score,o);root.querySelector('#ustatus').textContent='得点をこの端末に保存しました。';home();return}if(b.dataset.deleteRecord){const [key,index]=b.dataset.deleteRecord.split(':');const a=read(key);a.splice(Number(index),1);save(key,a);({[K.mock]:mocks,[K.plan]:schedule,[K.paper]:papers}[key]||(()=>{}))();return}if(b.dataset.detailJump){const target=root.querySelector('#udetail-'+b.dataset.detailJump);if(target)target.scrollIntoView({behavior:'smooth',block:'start'});root.querySelectorAll('.uni-detail-nav button').forEach(x=>x.classList.toggle('active',x===b));return}if(b.dataset.close)root.querySelector('#udetail').classList.add('hidden')},true);
document.addEventListener('submit',e=>{if(!root||!root.contains(e.target))return;e.preventDefault();const f=e.target,fd=new FormData(f),v=Object.fromEntries(fd.entries());if(f.id==='mockForm'){const a=read(K.mock);a.push(v);save(K.mock,a);f.reset();mocks()}if(f.id==='planForm'){const a=read(K.plan);a.push(v);save(K.plan,a);f.reset();schedule();home()}if(f.id==='paperForm'){const a=read(K.paper);a.push(v);save(K.paper,a);f.reset();papers();home()}});
document.addEventListener('input',e=>{if(e.target.id==='uq'){q=e.target.value;marchOnly=false;groupFilter='';results()}if(e.target.hasAttribute('data-score')){const max=Number(e.target.dataset.max)||0;if(Number(e.target.value)>max)e.target.value=String(max);if(Number(e.target.value)<0)e.target.value='0';total()}if(e.target.dataset.note){const n=read(K.notes);n[e.target.dataset.note]=e.target.value;save(K.notes,n)}if(e.target.dataset.facultyNote){const n=read(K.facultyNotes);n[e.target.dataset.facultyNote]=e.target.value;save(K.facultyNotes,n)}});
document.addEventListener('change',e=>{if(e.target.id==='up'){pref=e.target.value;marchOnly=false;groupFilter='';results()}if(e.target.id==='uk'){kind=e.target.value;marchOnly=false;groupFilter='';results()}if(e.target.id==='ugroup'){groupSelect=e.target.value;groupFilter='';marchOnly=false;results()}if(e.target.id==='ufield'){fieldFilter=e.target.value;results()}if(e.target.id==='ustatus'){statusFilter=e.target.value;results()}});
window.addEventListener('keydown',e=>{if(!root)return;if((e.key==='k'&&(e.metaKey||e.ctrlKey))||e.key==='/'){const active=document.activeElement;if(active&&/INPUT|TEXTAREA|SELECT/.test(active.tagName))return;const search=root.querySelector('#uq');if(search){e.preventDefault();show('search');search.focus();search.select()}return}if(e.key==='Escape'){const d=root.querySelector('#udetail');if(d&&!d.classList.contains('hidden'))d.classList.add('hidden');else back()}});
})();