(()=>{'use strict';
const D=[["北海道大学","北海道","国立","総合大学","https://www.hokudai.ac.jp/"],["東北大学","宮城県","国立","総合大学","https://www.tohoku.ac.jp/"],["筑波大学","茨城県","国立","総合大学","https://www.tsukuba.ac.jp/"],["東京大学","東京都","国立","総合大学","https://www.u-tokyo.ac.jp/"],["東京科学大学","東京都","国立","理工・医歯","https://www.isct.ac.jp/"],["一橋大学","東京都","国立","社会科学","https://www.hit-u.ac.jp/"],["横浜国立大学","神奈川県","国立","総合大学","https://www.ynu.ac.jp/"],["名古屋大学","愛知県","国立","総合大学","https://www.nagoya-u.ac.jp/"],["京都大学","京都府","国立","総合大学","https://www.kyoto-u.ac.jp/"],["大阪大学","大阪府","国立","総合大学","https://www.osaka-u.ac.jp/"],["九州大学","福岡県","国立","総合大学","https://www.kyushu-u.ac.jp/"],["東京都立大学","東京都","公立","総合大学","https://www.tmu.ac.jp/"],["早稲田大学","東京都","私立","総合大学","https://www.waseda.jp/"],["慶應義塾大学","東京都・神奈川県","私立","総合大学","https://www.keio.ac.jp/"],["上智大学","東京都","私立","総合大学","https://www.sophia.ac.jp/"],["明治大学","東京都","私立","総合大学","https://www.meiji.ac.jp/"],["中央大学","東京都","私立","総合大学","https://www.chuo-u.ac.jp/"],["青山学院大学","東京都・神奈川県","私立","総合大学","https://www.aoyama.ac.jp/"],["立教大学","東京都・埼玉県","私立","総合大学","https://www.rikkyo.ac.jp/"],["法政大学","東京都","私立","総合大学","https://www.hosei.ac.jp/"]];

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
function crestNode(name){const m=MEDIA[name]||{},frame=el('div','uni-crest-frame');const src=m.crest||SITE_ICON[name];if(src){const img=el('img','uni-crest');img.src=src;img.alt=name+' 公式サイトアイコン';img.loading='lazy';img.onerror=()=>{img.remove();frame.append(el('span','uni-crest-fallback',initials(name)))};frame.append(img)}else frame.append(el('span','uni-crest-fallback',initials(name)));return frame}
function mediaNode(name,mode){const m={...(CAMPUS_MEDIA[name]||{}),...(MEDIA[name]||{})},wrap=el('div',mode==='card'?'school-media uni-card-visual':'uni-detail-visual');
if(m.photo&&mode!=='detail'||m.photo&&mode==='detail'){const img=el('img','uni-campus-photo');img.src=m.photo;img.alt=name+' '+(m.photoTitle||'キャンパス写真');img.loading='lazy';img.onerror=()=>{img.remove();wrap.classList.add('media-placeholder');if(!wrap.querySelector('.media-placeholder-label'))wrap.append(el('span','media-placeholder-label','キャンパス写真を準備中'))};wrap.append(img)}
else{wrap.classList.add('media-placeholder');wrap.append(el('span','media-placeholder-label','CAMPUS VIEW'))}
const shade=el('div','uni-visual-shade');const identity=el('div','uni-visual-identity');identity.append(crestNode(name));const title=el('div','uni-visual-title');title.append(el('b','',name),el('span','',D.find(x=>x[0]===name)?.[1]||''));identity.append(title);shade.append(identity);wrap.append(shade);
if(mode==='detail'){const cap=el('div','uni-photo-caption');cap.append(el('span','',m.photoTitle||'キャンパス写真'));const a=el('a','','写真・シンボルの出典 ↗');a.href=m.creditUrl||m.logoUrl||D.find(x=>x[0]===name)?.[4]||'#';a.target='_blank';a.rel='noopener noreferrer';cap.append(a);wrap.append(cap)}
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
let root=null,tab='home',q='',pref='all',kind='all',marchOnly=false,groupFilter='';const MARCH_NAMES=['明治大学','青山学院大学','立教大学','中央大学','法政大学'];
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
const btn=(label,attr,value)=>{const b=el('button','action',label);if(typeof attr==='string'){if(value!==undefined)b.dataset[attr]=String(value)}else if(attr&&typeof attr==='object'){Object.entries(attr).forEach(([k,v])=>b.dataset[k]=String(v))}return b};
const safeDate=v=>v?new Date(v+'T00:00:00').toLocaleDateString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit'}):'日付未設定';
function mount(){if(root)return;root=el('div');root.id='folioUniversityPortal';root.setAttribute('aria-label','folio.exam 大学モード');
root.innerHTML=`<header class="top"><div class="brand">folio<span>.</span>exam <small>/ UNIVERSITY</small><i>VER.4.2 PREVIEW</i></div><button class="back" data-back>← モード選択</button></header>
<main class="wrap">
<section class="hero"><div class="hero-status"><span class="status-dot"></span> 先行公開中 <small>正式リリース 2026.12.12</small></div><div class="kicker">UNIVERSITY ADMISSIONS / 2027</div><h1>進路を探す。<br>未来を組み立てる。</h1><p>大学選びから受験準備、記録、出願スケジュールまで。自分の進路を一つの場所で整理。</p><div class="hero-meta"><span>UNIVERSITY DATABASE</span><span>MY CANDIDATES</span><span>EXAM PLANNER</span><span>STUDY LOG</span></div></section>
<nav class="tabs"><button class="tab active" data-tab="home"><span class="tab-icon" aria-hidden="true">⌂</span><span>ホーム</span></button><button class="tab" data-tab="search"><span class="tab-icon" aria-hidden="true">⌕</span><span>大学を探す</span></button><button class="tab" data-tab="compare"><span class="tab-icon" aria-hidden="true">☆</span><span>志望校</span></button><button class="tab" data-tab="scores"><span class="tab-icon" aria-hidden="true">▤</span><span>共通テスト</span></button><button class="tab" data-tab="mocks"><span class="tab-icon" aria-hidden="true">▥</span><span>模試記録</span></button><button class="tab" data-tab="schedule"><span class="tab-icon" aria-hidden="true">▦</span><span>出願カレンダー</span></button><button class="tab" data-tab="papers"><span class="tab-icon" aria-hidden="true">▧</span><span>過去問管理</span></button><button class="tab" data-tab="about"><span class="tab-icon" aria-hidden="true">ⓘ</span><span>このモードについて</span></button></nav>
<section class="panel" data-view="home"><div class="section-head"><div><div class="eyebrow">YOUR ADMISSIONS HUB</div><h2>受験準備ダッシュボード</h2><p class="muted">候補校・得点・予定をまとめて確認できます。</p></div><span class="release-chip">VER.4.2 PREVIEW</span></div><div class="dash-stats" id="udashStats"></div><div class="dash-grid"><div class="dash-card"><div class="eyebrow">MY UNIVERSITY LIST</div><h3>志望校リスト</h3><div id="udashSchools"></div><button class="text-link" data-go="compare">志望校を確認 →</button></div><div class="dash-card"><div class="eyebrow">UPCOMING</div><h3>直近の予定</h3><div id="udashEvents"></div><button class="text-link" data-go="schedule">予定を管理 →</button></div><div class="dash-card"><div class="eyebrow">COMMON TEST</div><h3>共通テスト得点</h3><div id="udashScore"></div><button class="text-link" data-go="scores">得点を記録 →</button></div><div class="dash-card"><div class="eyebrow">STUDY LOG</div><h3>過去問の取り組み</h3><div id="udashPapers"></div><button class="text-link" data-go="papers">記録を追加 →</button></div></div></section>
<section class="panel hidden" data-view="search"><div class="section-head"><div><div class="eyebrow">UNIVERSITY DIRECTORY</div><h2>大学データベース</h2><p class="muted">大学名・地域・設置区分・分野から検索できます。</p></div><span class="release-chip">掲載校 <b id="ucount">38</b></span></div><div class="filters"><div class="wide"><label>大学名・地域・分野</label><input id="uq" type="search" placeholder="例：横浜、理工、東京大学"></div><div><label>地域</label><select id="up"><option value="all">すべて</option><option>北海道</option><option>宮城県</option><option>茨城県</option><option>東京都</option><option>神奈川県</option><option>愛知県</option><option>京都府</option><option>大阪府</option><option>福岡県</option></select></div><div><label>設置区分</label><select id="uk"><option value="all">すべて</option><option>国立</option><option>公立</option><option>私立</option></select></div><button class="action" data-reset>リセット</button></div><div class="quick-filters" aria-label="クイック検索"><button type="button" class="quick-filter" data-march>MARCH 5校</button><button type="button" class="quick-filter" data-group="日東駒専">日東駒専</button><button type="button" class="quick-filter" data-group="成成明学獨國武">成成明学獨國武</button><button type="button" class="quick-filter" data-group="関関同立">関関同立</button><button type="button" class="quick-filter" data-group="理工系">理工系大学</button><button type="button" class="quick-filter" data-filter="理工">理工系</button><button type="button" class="quick-filter" data-filter="国際">国際系</button><button type="button" class="quick-filter" data-filter="医">医療系</button><button type="button" class="quick-filter" data-filter="all">すべて表示</button></div><div class="count" id="uresultCount" aria-live="polite"></div><div class="results" id="uresults"></div></section>
<section class="panel hidden" data-view="compare"><div class="eyebrow">MY CANDIDATES</div><h2>志望校リスト</h2><p class="muted">お気に入り・比較候補をまとめて管理。比較候補は最大6校です。</p><div id="ucompare"></div></section>
<section class="panel hidden" data-view="scores"><div class="eyebrow">COMMON TEST TRACKER</div><h2>共通テスト 得点記録</h2><p class="muted">自己採点や模試の得点を入力。入力内容はこの端末に保存されます。</p><div class="scores" id="uscores"></div><div class="score-total" id="utotal">合計 0 / 1100</div><button class="primary" data-save-score>得点を保存</button><p class="muted" id="ustatus"></p></section>
<section class="panel hidden" data-view="mocks"><div class="eyebrow">MOCK EXAM JOURNAL</div><h2>模試記録</h2><p class="muted">模試名・実施日・得点・振り返りを記録できます。</p><form class="entry-form" id="mockForm"><label>模試名<input name="name" required placeholder="例：全国模試 第1回"></label><label>実施日<input name="date" type="date"></label><label>得点<input name="score" type="number" min="0" max="1000" placeholder="総合得点"></label><label>振り返り<textarea name="note" rows="2" placeholder="できたこと・次に確認したいこと"></textarea></label><button class="primary" type="submit">模試記録を追加</button></form><div id="umockList" class="record-list"></div></section>
<section class="panel hidden" data-view="schedule"><div class="eyebrow">APPLICATION CALENDAR</div><h2>出願・受験スケジュール</h2><p class="muted">出願開始・締切、試験日、合格発表などを自分で登録できます。</p><form class="entry-form schedule-form" id="planForm"><label>予定名<input name="name" required placeholder="例：○○大学 出願締切"></label><label>日付<input name="date" type="date" required></label><label>大学名<input name="school" placeholder="大学名（任意）"></label><label>区分<select name="type"><option>出願</option><option>試験</option><option>合格発表</option><option>手続き</option><option>その他</option></select></label><button class="primary" type="submit">予定を追加</button></form><div id="uplanList" class="record-list"></div></section>
<section class="panel hidden" data-view="papers"><div class="eyebrow">PAST PAPER LOG</div><h2>過去問・演習管理</h2><p class="muted">大学・学部、年度、科目、得点、解き直し状況を記録します。</p><form class="entry-form paper-form" id="paperForm"><label>大学・学部<input name="school" required placeholder="例：○○大学 経済学部"></label><label>年度<input name="year" type="number" min="1990" max="2100" placeholder="2026"></label><label>科目<input name="subject" required placeholder="英語・数学など"></label><label>得点<input name="score" type="text" placeholder="例：72 / 100"></label><label>状況<select name="status"><option>未復習</option><option>解き直し予定</option><option>復習済み</option></select></label><button class="primary" type="submit">演習記録を追加</button></form><div id="upaperList" class="record-list"></div></section>
<section class="panel hidden" data-view="about"><div class="eyebrow">ABOUT UNIVERSITY MODE</div><h2>大学モードについて</h2><div class="about-grid"><div><h3>正式リリース</h3><p>2026年12月12日</p></div><div><h3>現在の大学データ</h3><p>掲載38校。大学公式サイトへのリンクを掲載。</p></div><div><h3>保存方式</h3><p>志望校・得点・模試・予定・過去問記録は利用中のブラウザ内に保存。クラウド同期は未対応。</p></div><div><h3>情報の確認</h3><p>学部・学科、入試方式、募集要項、科目・配点、日程、学費は年度により変わります。必ず各大学の最新公式情報を確認してください。</p></div></div><p class="foot">本モードは大学受験準備を支援するツールです。掲載校数や情報範囲は今後も段階的に拡充します。大学データベースは全国すべての大学を網羅したものではありません。</p></section>
<p class="foot">folio.exam UNIVERSITY · 正式リリース 2026.12.12 · 情報は各大学の公式サイトで必ずご確認ください。</p></main><div class="detail hidden" id="udetail"></div>`;
document.body.append(root);const gate=document.getElementById('examAuthGate');if(gate)gate.style.visibility='hidden';document.body.style.overflow='hidden';render()}
function list(){return D.filter(x=>{const p=PROFILE[x[0]]||{},g=(typeof MARCH_GUIDE!=='undefined'&&MARCH_GUIDE[x[0]])||{},faculty=(F[x[0]]?.items||[]).map(a=>a.join(' ')).join(' '),searchable=[...x,faculty,p.feature||'',p.campus||'',g.intro||'',g.campuses||'',g.focus||''].join(' ').toLowerCase();return(!marchOnly||MARCH_NAMES.includes(x[0]))&&(!groupFilter||x[5]===groupFilter)&&(!q||searchable.includes(q.toLowerCase()))&&(pref==='all'||x[1].includes(pref))&&(kind==='all'||x[2]===kind)})}
function show(t){tab=t;render();const active=root.querySelector('[data-view="'+t+'"]');if(active){active.classList.remove('view-enter');void active.offsetWidth;active.classList.add('view-enter')}root.querySelector('.wrap').scrollTo?.({top:0,behavior:'smooth'})}
function render(){root.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));root.querySelectorAll('[data-view]').forEach(v=>v.classList.toggle('hidden',v.dataset.view!==tab));({home,dummy:()=>{},search:results,compare,scores,mocks,schedule,papers}[tab]||(()=>{}))()}
function results(){const box=root.querySelector('#uresults'),rows=list(),f=read(K.fav),c=read(K.cmp);root.querySelector('#ucount').textContent=D.length;root.querySelector('#uresultCount').textContent=(marchOnly?'MARCH · ':groupFilter?groupFilter+' · ':'')+rows.length+'校を表示 / 掲載 '+D.length+'校';box.replaceChildren();if(!rows.length){const empty=el('div','empty','該当する大学がありません。');empty.append(el('p','muted','検索語や地域・設置区分を変更してみてください。'));empty.append(btn('検索条件をリセット',{reset:'1'}));box.append(empty);return}rows.forEach(x=>{const card=el('article','school'),chip=el('span','chip',x[2]+' · '+x[1]);card.append(mediaNode(x[0],'card'),chip,el('p','',x[3]));const profile=PROFILE[x[0]];if(profile){card.append(el('p','school-profile-brief',profile.campus||''));}const actions=el('div','actions');actions.append(btn('大学情報','detail',x[0]),btn(f.includes(x[0])?'★ 保存済み':'☆ お気に入り','fav',x[0]),btn(c.includes(x[0])?'比較から解除':'+ 比較','compare',x[0]));card.append(actions);box.append(card)})}
function home(){const fav=read(K.fav),cmp=read(K.cmp),scores=read(K.score),m=read(K.mock),p=read(K.plan).sort((a,b)=>(a.date||'').localeCompare(b.date||'')),papers=read(K.paper);const stats=[['志望校',fav.length+' 校'],['比較候補',cmp.length+' 校'],['模試記録',m.length+' 件'],['過去問記録',papers.length+' 件']];const st=root.querySelector('#udashStats');st.replaceChildren();stats.forEach(([a,b])=>{const x=el('div','stat-card');x.append(el('span','',a),el('b','',b));st.append(x)});const schools=root.querySelector('#udashSchools');schools.replaceChildren();const names=[...new Set([...fav,...cmp])];if(!names.length)schools.append(el('p','muted','大学データベースから候補を追加しましょう。'));names.slice(0,5).forEach(n=>schools.append(el('div','mini-row',n)));const events=root.querySelector('#udashEvents');events.replaceChildren();const upcoming=p.filter(x=>!x.date||x.date>=new Date().toISOString().slice(0,10)).slice(0,3);if(!upcoming.length)events.append(el('p','muted','登録された予定はありません。'));upcoming.forEach(x=>events.append(el('div','mini-row',safeDate(x.date)+'　'+x.name)));const total=Object.values(scores).reduce((a,v)=>a+(Number(v)||0),0);root.querySelector('#udashScore').textContent=Object.keys(scores).length?total+' / 1100 点':'得点はまだ記録されていません';root.querySelector('#udashPapers').textContent=papers.length?papers.length+'件の演習記録':'演習記録はまだありません'}
function compare(){const box=root.querySelector('#ucompare'),fav=read(K.fav),cmp=read(K.cmp),ids=[...new Set([...fav,...cmp])],rows=ids.map(n=>D.find(x=>x[0]===n)).filter(Boolean);box.replaceChildren();if(!rows.length){box.append(el('div','empty','まだ志望校が登録されていません。'),btn('大学を探す',{go:'search'}));return}const summary=el('div','candidate-summary');summary.append(el('b','',fav.length+' 校をお気に入り'),el('b','',cmp.length+' / 6 校を比較候補に登録'));box.append(summary);const grid=el('div','candidate-grid');rows.forEach(x=>{const card=el('article','candidate-card'),head=el('div','candidate-card-head');head.append(el('span','candidate-kind',cmp.includes(x[0])?'比較候補':'お気に入り'),el('span','candidate-location',x[1]));card.append(head,el('h3','',x[0]),el('p','candidate-desc',x[3]));const actions=el('div','candidate-actions');actions.append(btn('詳細を見る →','detail',x[0]),btn(fav.includes(x[0])?'★ 保存解除':'☆ お気に入り','fav',x[0]),btn(cmp.includes(x[0])?'比較から外す':'+ 比較に追加','compare',x[0]));card.append(actions);grid.append(card)});box.append(grid)}
const subjects=[['国語',200],['数学',200],['英語',200],['理科',200],['地理歴史・公民',200],['情報',100]];
function scores(){const saved=read(K.score),box=root.querySelector('#uscores');box.replaceChildren();subjects.forEach(([n,max])=>{const w=el('div','score'),lab=el('label','',n+'（'+max+'点満点）'),i=el('input');i.type='number';i.min='0';i.max=String(max);i.step='1';i.inputMode='numeric';i.value=saved[n]??'';i.placeholder='0〜'+max;i.dataset.score=n;i.dataset.max=max;w.append(lab,i);box.append(w)});total()}
function total(){const v=[...root.querySelectorAll('[data-score]')].map(i=>Math.min(Number(i.dataset.max)||0,Math.max(0,Number(i.value)||0)));root.querySelector('#utotal').textContent='合計 '+v.reduce((a,b)=>a+b,0)+' / 1100 点'}
function records(key,id,empty,format){const box=root.querySelector(id);box.replaceChildren();const rows=read(key);if(!rows.length){box.append(el('div','empty',empty));return}rows.slice().reverse().forEach((x,ri)=>{const card=el('article','record-card'),body=el('div','record-main');body.append(el('b','',format(x)),el('p','muted',x.note||x.school||x.subject||''));card.append(body,btn('削除','delete-record',key+':'+(rows.length-1-ri)));box.append(card)})}
function mocks(){records(K.mock,'#umockList','模試記録はまだありません。',x=>(x.name||'模試')+'　'+safeDate(x.date)+'　'+(x.score?x.score+'点':''))}
function schedule(){records(K.plan,'#uplanList','予定はまだ登録されていません。',x=>safeDate(x.date)+'　'+(x.type||'予定')+'｜'+x.name)}
function papers(){records(K.paper,'#upaperList','過去問の記録はまだありません。',x=>(x.school||'')+'　'+(x.year||'年度未設定')+'　'+(x.subject||'')+'　'+(x.status||''))}
function detail(name){const x=D.find(v=>v[0]===name);if(!x)return;const box=root.querySelector('#udetail');box.replaceChildren();const c=el('article','detail-card university-profile v3-detail');const hero=el('header','uni-detail-hero');const top=el('div','uni-detail-topline');top.append(el('span','uni-detail-kicker','UNIVERSITY PROFILE / FOLIO.EXAM'),btn('閉じる ×','close','1'));hero.append(top,mediaNode(x[0],'detail'));const actions=el('div','uni-detail-actions');const official=el('a','uni-official-link','公式サイトを訪問 ↗');official.href=x[4];official.target='_blank';official.rel='noopener noreferrer';actions.append(official,btn(read(K.fav).includes(x[0])?'★ お気に入り済み':'☆ お気に入り','fav',x[0]),btn(read(K.cmp).includes(x[0])?'比較候補から解除':'＋ 比較候補に追加','compare',x[0]));hero.append(actions);c.append(hero);
const profile=PROFILE[x[0]]||{};
const summary=el('section','uni-detail-section');summary.append(el('div','eyebrow','AT A GLANCE'),el('h3','','大学プロフィール'));
const facts=el('div','uni-fact-grid');
[['設置区分',x[2]],['所在地',x[1]],['学部・学群等',F[x[0]]?F[x[0]].items.length+'組織':'公式情報を確認'],['情報確認','2026年12月']].forEach(([k,v])=>{const f=el('div','uni-fact');f.append(el('span','',k),el('b','',v));facts.append(f)});summary.append(facts);
summary.append(el('p','uni-profile-description',profile.feature||'大学の教育・研究内容は公式情報をご確認ください。'));
const campus=el('div','uni-campus-fact');campus.append(el('span','eyebrow','CAMPUS GUIDE'),el('p','',profile.campus||'キャンパス情報は大学公式サイトでご確認ください。'));summary.append(campus);
const quick=el('div','uni-official-links');[['学部・学科','academics'],['入試・募集要項','admission'],[profile.tuition?'学費・奨学金':'大学公式サイト',profile.tuition?'tuition':'home']].forEach(([label,key])=>{const a=el('a','uni-source-link',label+' ↗');a.href=key==='academics'?(F[x[0]]?.url||x[4]):key==='admission'?(profile.admission||x[4]):(profile.tuition||x[4]);a.target='_blank';a.rel='noopener noreferrer';quick.append(a)});summary.append(quick);
summary.append(el('p','uni-data-note','学部等の名称は大学公式の学士課程情報をもとに掲載。キャンパス・特色は概要表示です。募集要項・学費・配点・日程は年度で変わるため、各公式ページで最新情報をご確認ください。'));c.append(summary);
const data=F[x[0]],section=el('section','uni-detail-section faculty-section');const head=el('div','faculty-section-head');head.append(el('div','eyebrow','FACULTY DIRECTORY'),el('h3','',data?'学部・学群・学院から、学びを探す':'学部情報を準備中'));section.append(head,el('p','muted',data?'掲載組織を選択すると、分野・公式情報・自分用メモを確認できます。':'この大学の学部一覧は現在準備中です。大学公式サイトで最新の学部・学科情報をご確認ください。'));
if(data){const grid=el('div','faculty-grid');data.items.forEach(([n,field],i)=>{const card=el('article','faculty-card v3-faculty-card');card.append(el('span','faculty-index',String(i+1).padStart(2,'0')),el('span','faculty-field',field),el('b','',n),el('span','faculty-open','学部詳細へ　↗'));const b=el('button','faculty-hit','');b.type='button';b.setAttribute('aria-label',x[0]+' '+n+'の詳細を開く');b.dataset.faculty=n;b.dataset.university=x[0];card.append(b);grid.append(card)});section.append(grid)}c.append(section);
const noteSection=el('section','uni-detail-section uni-note-section');noteSection.append(el('div','eyebrow','MY NOTES'),el('h3','','この大学についてのメモ'));const notes=readObj(K.notes),ta=el('textarea','note-area');ta.placeholder='気になる学部、入試方式、オープンキャンパス、調べたいことなど';ta.value=notes[x[0]]||'';ta.dataset.note=x[0];noteSection.append(ta);c.append(noteSection);
c.append(el('p','foot','大学概要・学部情報は掲載範囲に限りがあります。学科・専攻・入試方式・募集要項・学費などは、必ず大学の最新公式情報をご確認ください。'));box.append(c);box.classList.remove('hidden');box.classList.remove('detail-enter');void box.offsetWidth;box.classList.add('detail-enter')}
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
function facultyDetail(university,name){
const x=D.find(v=>v[0]===university),data=F[university],item=data?.items.find(v=>v[0]===name);if(!x||!item)return;
const box=root.querySelector('#udetail');box.replaceChildren();
const c=el('article','detail-card faculty-profile faculty-profile-v41');
const backBtn=btn('← '+university+' の学部一覧','faculty-back',university);
c.append(backBtn,el('div','kicker','FACULTY PROFILE / FOLIO.EXAM'),el('span','faculty-field',item[1]),el('h2','',item[0]),el('p','muted',university+' · 学部・組織ガイド'));
const guide=MARCH_GUIDE[university],learning=facultyLearning(university,name,item[1]);
const campus=facultyCampus(university,name);
const hero=el('div','faculty-summary-v41');hero.append(el('span','eyebrow','FIELD OVERVIEW'),el('p','',learning.study));c.append(hero);
const info=el('div','faculty-info-grid faculty-info-grid-v41');
[['学びの分野',item[1]],['主なキャンパス',campus],['学科・専攻・コース','学科・専攻の最新一覧は大学公式ページで確認'],['授業・研究のイメージ','講義・演習・実験・実習・ゼミなど。具体的な構成は学科・年度により異なる'],['卒業後の進路の例',learning.career],['入試・募集要項','選抜方式・科目・配点・日程は入試年度の公式要項を確認']].forEach(([a,b])=>{const cell=el('div','faculty-info');cell.append(el('span','eyebrow',a),el('p','',b));info.append(cell)});c.append(info);
const tip=el('section','faculty-next-v41');tip.append(el('h3','','志望校研究でチェックしたいこと'),el('ul','',''));const ul=tip.querySelector('ul');
['学科・専攻ごとの必修科目と選択科目','1・2年次と3・4年次で学ぶ内容の変化','ゼミ・研究室、実験・実習、留学や資格支援の有無','卒業研究・卒業論文のテーマ例','入試方式ごとの受験科目・配点・出願条件'].forEach(v=>ul.append(el('li','',v)));c.append(tip);
const links=el('div','faculty-official-actions');const official=el('a','faculty-official-primary','大学公式の学部・学科情報を確認 ↗');official.href=data.url;official.target='_blank';official.rel='noopener noreferrer';links.append(official);
const guideLink=el('a','faculty-official-secondary','大学公式トップ ↗');guideLink.href=x[4];guideLink.target='_blank';guideLink.rel='noopener noreferrer';links.append(guideLink);c.append(links);
const notes=readObj(K.facultyNotes),key=university+'::'+name,ta=el('textarea','note-area');ta.placeholder='気になる学科・学びたい内容・入試科目・オープンキャンパスなど';ta.value=notes[key]||'';ta.dataset.facultyNote=key;c.append(el('label','','この学部についての自分用メモ'),ta);
c.append(el('p','foot','このページは学部選びのための概要ガイドです。学科・専攻・カリキュラム・取得資格・就職実績・入試情報は、学部・年度で異なります。最新の公式情報を必ず確認してください。'));
box.append(c);box.classList.remove('hidden');box.classList.remove('detail-enter');void box.offsetWidth;box.classList.add('detail-enter');
}
function back(){root.remove();root=null;document.body.style.overflow='';const gate=document.getElementById('examAuthGate');if(gate)gate.style.visibility=''}
document.addEventListener('click',e=>{const mode=e.target.closest('#examAuthGate [data-mode="university"]');if(mode){e.preventDefault();e.stopImmediatePropagation();mount();return}const b=e.target.closest('#folioUniversityPortal button');if(!b)return;if(b.hasAttribute('data-back')){back();return}if(b.dataset.tab){show(b.dataset.tab);return}if(b.dataset.go){show(b.dataset.go);return}if(b.hasAttribute('data-reset')){q='';pref=kind='all';marchOnly=false;groupFilter='';root.querySelector('#uq').value='';root.querySelector('#up').value=root.querySelector('#uk').value='all';results();return}if(b.hasAttribute('data-march')){q='';pref=kind='all';marchOnly=true;groupFilter='';root.querySelector('#uq').value='';root.querySelector('#up').value=root.querySelector('#uk').value='all';results();return}if(b.dataset.group){q='';pref=kind='all';marchOnly=false;groupFilter=b.dataset.group;root.querySelector('#uq').value='';root.querySelector('#up').value=root.querySelector('#uk').value='all';results();return}if(b.dataset.filter){marchOnly=false;groupFilter='';q=b.dataset.filter==='all'?'':b.dataset.filter;root.querySelector('#uq').value=q;results();return}if(b.dataset.detail){detail(b.dataset.detail);return}if(b.dataset.faculty){facultyDetail(b.dataset.university,b.dataset.faculty);return}if(b.dataset.facultyBack){detail(b.dataset.facultyBack);return}if(b.dataset.fav){const a=read(K.fav),v=b.dataset.fav;save(K.fav,a.includes(v)?a.filter(x=>x!==v):[...a,v]);results();compare();home();const opened=root.querySelector('#udetail');if(opened&&!opened.classList.contains('hidden'))detail(v);return}if(b.dataset.compare){const a=read(K.cmp),v=b.dataset.compare;if(!a.includes(v)&&a.length>=6){const status=root.querySelector('#uresultCount');if(status)status.textContent='比較候補は最大6校です。先に候補を整理してください。';return}save(K.cmp,a.includes(v)?a.filter(x=>x!==v):[...a,v]);results();compare();home();const opened=root.querySelector('#udetail');if(opened&&!opened.classList.contains('hidden'))detail(v);return}if(b.dataset.unfav||b.dataset.uncmp){const k=b.dataset.unfav?K.fav:K.cmp,v=b.dataset.unfav||b.dataset.uncmp;save(k,read(k).filter(x=>x!==v));compare();home();results();return}if(b.hasAttribute('data-save-score')){const o={};root.querySelectorAll('[data-score]').forEach(i=>o[i.dataset.score]=i.value===''?'':Math.min(Number(i.dataset.max)||0,Math.max(0,Number(i.value)||0)));save(K.score,o);root.querySelector('#ustatus').textContent='得点をこの端末に保存しました。';home();return}if(b.dataset.deleteRecord){const [key,index]=b.dataset.deleteRecord.split(':');const a=read(key);a.splice(Number(index),1);save(key,a);({[K.mock]:mocks,[K.plan]:schedule,[K.paper]:papers}[key]||(()=>{}))();return}if(b.dataset.close)root.querySelector('#udetail').classList.add('hidden')},true);
document.addEventListener('submit',e=>{if(!root||!root.contains(e.target))return;e.preventDefault();const f=e.target,fd=new FormData(f),v=Object.fromEntries(fd.entries());if(f.id==='mockForm'){const a=read(K.mock);a.push(v);save(K.mock,a);f.reset();mocks()}if(f.id==='planForm'){const a=read(K.plan);a.push(v);save(K.plan,a);f.reset();schedule();home()}if(f.id==='paperForm'){const a=read(K.paper);a.push(v);save(K.paper,a);f.reset();papers();home()}});
document.addEventListener('input',e=>{if(e.target.id==='uq'){q=e.target.value;marchOnly=false;groupFilter='';results()}if(e.target.hasAttribute('data-score')){const max=Number(e.target.dataset.max)||0;if(Number(e.target.value)>max)e.target.value=String(max);if(Number(e.target.value)<0)e.target.value='0';total()}if(e.target.dataset.note){const n=read(K.notes);n[e.target.dataset.note]=e.target.value;save(K.notes,n)}if(e.target.dataset.facultyNote){const n=read(K.facultyNotes);n[e.target.dataset.facultyNote]=e.target.value;save(K.facultyNotes,n)}});
document.addEventListener('change',e=>{if(e.target.id==='up'){pref=e.target.value;marchOnly=false;groupFilter='';results()}if(e.target.id==='uk'){kind=e.target.value;marchOnly=false;groupFilter='';results()}});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&root){const d=root.querySelector('#udetail');if(d&&!d.classList.contains('hidden'))d.classList.add('hidden');else back()}});
})();