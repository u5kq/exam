/* folio.exam — High School Home v3
 * Re-composes the dashboard from existing live components without replacing
 * their IDs, inline actions, data bindings, or stored records.
 */
(() => {
  'use strict';
  if (window.__folioHighschoolHomeV3) return;
  window.__folioHighschoolHomeV3 = true;

  function build() {
    const page = document.getElementById('page-home');
    if (!page || page.dataset.fhHomeV3 === 'ready') return;
    if (!document.body.classList.contains('exam-mode-highschool')) return;

    const eyebrow = page.querySelector(':scope > .eyebrow');
    const heading = page.querySelector(':scope > .heading');
    const hero = page.querySelector(':scope > .home-hero');
    const launch = page.querySelector(':scope > .home-launch');
    const stats = page.querySelector(':scope > .home-stat-grid');
    const priorityHead = [...page.querySelectorAll(':scope > .home-section-head')]
      .find(el => el.textContent.includes('今日の優先事項'));
    const columns = [...page.querySelectorAll(':scope > .home-columns')];
    const portfolio = page.querySelector(':scope > .portfolio-hub');
    const mission = page.querySelector(':scope > .mission-room');
    const privacy = page.querySelector(':scope > .home-privacy');
    if (!heading || !hero || !launch || !stats || !priorityHead || columns.length < 2) return;

    const shell = document.createElement('div');
    shell.className = 'fh-home-v3';
    const top = document.createElement('div');
    top.className = 'fh-home-top';
    const quick = document.createElement('section');
    quick.className = 'fh-home-section fh-home-quick';
    const metrics = document.createElement('section');
    metrics.className = 'fh-home-section fh-home-metrics';
    const focus = document.createElement('section');
    focus.className = 'fh-home-section fh-home-priority';
    const recent = document.createElement('section');
    recent.className = 'fh-home-section fh-home-recent';
    const portfolioWrap = document.createElement('section');
    portfolioWrap.className = 'fh-home-section fh-home-portfolio';
    const daily = document.createElement('details');
    daily.className = 'fh-home-daily';
    const dailySummary = document.createElement('summary');
    dailySummary.textContent = '集中タイマー・今日のヒント';
    daily.appendChild(dailySummary);

    // Move the original nodes; no duplicate IDs and no event handlers are lost.
    if (eyebrow) top.appendChild(eyebrow);
    top.append(heading, hero);
    quick.appendChild(launch);
    metrics.appendChild(stats);
    focus.append(priorityHead, columns[0]);
    recent.appendChild(columns[1]);
    if (portfolio) portfolioWrap.appendChild(portfolio);
    if (mission) daily.appendChild(mission);

    const metricsHead = document.createElement('div');\n    metricsHead.className = 'fh-home-section-heading';\n    metricsHead.innerHTML = '<div><span>YOUR OVERVIEW</span><h2>受験準備の現在地</h2><p>登録した記録から、いまの状況をひと目で確認できます。</p></div>';\n    metrics.prepend(metricsHead);\n\n    shell.append(top, quick, metrics, focus, recent);
    if (portfolio) shell.appendChild(portfolioWrap);
    if (mission) shell.appendChild(daily);
    if (privacy) shell.appendChild(privacy);

    page.appendChild(shell);
    page.dataset.fhHomeV3 = 'ready';
  }

  function watch() {
    build();
    const bodyObserver = new MutationObserver(build);
    bodyObserver.observe(document.body, {attributes:true, attributeFilter:['class']});
    const page = document.getElementById('page-home');
    if (page) new MutationObserver(build).observe(page, {childList:true, subtree:false});
    document.addEventListener('DOMContentLoaded', build, {once:true});
  }
  watch();
})();
