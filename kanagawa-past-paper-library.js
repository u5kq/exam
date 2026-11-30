/* folio.exam — Kanagawa official past-paper library
   Inspired by useful discovery patterns, independently implemented.
   Only links to official public sources; no exam-paper reproduction.
*/
(function(){
  'use strict';
  const PAGE_URL='https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/gakuryokukensa/mondai.html';
  const GUIDE_URL='https://school-data.tokyo/guide/';
  function mount(){
    const page=document.getElementById('page-papers');
    if(!page || document.getElementById('kanagawaPaperLibrary')) return;
    const panel=document.createElement('section');
    panel.className='panel kanagawa-paper-library';
    panel.id='kanagawaPaperLibrary';
    panel.innerHTML=`
      <div class="paper-library-head">
        <div><div class="eyebrow">OFFICIAL QUESTION ARCHIVE</div><h2 class="section-title">神奈川県 公立高校入試・公式過去問</h2>
        <p class="small">神奈川県教育委員会が公開する問題・正答への入口です。年度を選んで公式ページで確認できます。</p></div>
        <span class="paper-source-mark">OFFICIAL</span>
      </div>
      <div class="paper-year-grid" role="group" aria-label="過去問の年度">
        <a class="paper-year-card" href="${PAGE_URL}" target="_blank" rel="noopener noreferrer"><strong>2026年度</strong><span>令和8年度入学者選抜</span><b>公式問題・正答 ↗</b></a>
        <a class="paper-year-card" href="${PAGE_URL}" target="_blank" rel="noopener noreferrer"><strong>2025年度</strong><span>令和7年度入学者選抜</span><b>公式問題・正答 ↗</b></a>
        <a class="paper-year-card" href="${PAGE_URL}" target="_blank" rel="noopener noreferrer"><strong>2024年度</strong><span>令和6年度入学者選抜</span><b>公式問題・正答 ↗</b></a>
      </div>
      <div class="paper-library-note"><strong>掲載上の注意</strong><p>県の公式公開ページでは、著作権上の都合により一部の設問・資料等が省略されています。Examでは問題冊子や音源を無断転載せず、公式ページへのリンクを掲載します。引用を行う場合も、必要最小限の範囲で、引用箇所の明確化・主従関係・出典表示など著作権法上の要件を確認します。</p></div>
      <div class="paper-library-actions"><a href="${PAGE_URL}" target="_blank" rel="noopener noreferrer">神奈川県教育委員会：共通選抜の学力検査問題 ↗</a><span>最終確認：2026年11月30日</span></div>
    `;
    const heading=page.querySelector('.heading');
    if(heading) heading.insertAdjacentElement('afterend',panel);
    else page.insertBefore(panel,page.firstChild);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true}); else mount();
})();
