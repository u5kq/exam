/* folio.exam — Admission Roadmap & Print
 * Local-only schedule management. Official 2027 Kanagawa dates are seeded with their source.
 */
(() => {
  'use strict';
  if (window.__folioExamPlanPrint) return;
  window.__folioExamPlanPrint = true;

  const KEY = 'folioExam_admissionRoadmap_v1';
  const SOURCE = 'https://www.pref.kanagawa.jp/docs/dc4/nyusen/nyusen/r9/r9nyusen-nittei.html';
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[ch]));
  const dateLabel = value => {
    if (!value) return '日付未設定';
    const parts = String(value).split('-');
    return parts.length === 3 ? Number(parts[1]) + '月' + Number(parts[2]) + '日' : value;
  };
  const defaults = [
    {id:'official-apply',date:'2027-01-25',endDate:'2027-01-29',title:'公立高校・志願情報申請期間',school:'神奈川県公立高校',type:'出願・手続き',note:'志願情報の申請期間。中学校長の承認期間は1月25日〜2月1日。',official:true,source:SOURCE,done:false},
    {id:'official-approval',date:'2027-01-25',endDate:'2027-02-01',title:'中学校長承認期間（志願情報）',school:'神奈川県公立高校',type:'出願・手続き',note:'中学校側の承認期間。中学校の案内に従って確認。',official:true,source:SOURCE,done:false},
    {id:'official-change',date:'2027-02-04',endDate:'2027-02-08',title:'志願変更情報申請期間',school:'神奈川県公立高校',type:'出願・手続き',note:'志願変更を行う場合の申請期間。中学校長承認期間は2月4日〜9日。',official:true,source:SOURCE,done:false},
    {id:'official-change-approval',date:'2027-02-04',endDate:'2027-02-09',title:'中学校長承認期間（志願変更）',school:'神奈川県公立高校',type:'出願・手続き',note:'志願変更を行う場合。',official:true,source:SOURCE,done:false},
    {id:'official-exam',date:'2027-02-16',title:'共通検査（学力検査等）',school:'神奈川県公立高校',type:'入試・試験',note:'受検校の集合時刻・持ち物・会場を募集案内で最終確認。',official:true,source:SOURCE,done:false},
    {id:'official-interview',date:'2027-02-16',endDate:'2027-02-18',title:'特色検査・面接（学校指定日）',school:'神奈川県公立高校',type:'入試・試験',note:'実施の有無・日程は志願先高校の選考内容を確認。対象者・実施校のみ。',official:true,source:SOURCE,done:false},
    {id:'official-retest',date:'2027-02-22',title:'追検査（該当者のみ）',school:'神奈川県公立高校',type:'入試・試験',note:'受検資格・手続きは公式案内と中学校の指示を確認。',official:true,source:SOURCE,done:false},
    {id:'official-result',date:'2027-02-26',title:'合格者発表',school:'神奈川県公立高校',type:'合格発表・入学手続き',note:'発表方法・入学手続き期限・必要書類を事前に確認。',official:true,source:SOURCE,done:false}
  ];

  let items = [];
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    items = Array.isArray(stored) ? stored : defaults.map(x => ({...x}));
  } catch (error) {
    items = defaults.map(x => ({...x}));
  }
  const persist = () => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); return true; }
    catch (error) {
      console.warn('folio.exam: admission schedule could not be saved', error);
      if (typeof window.showExamToast === 'function') window.showExamToast('保存できませんでした。ブラウザの空き容量を確認してください。');
      return false;
    }
  };
  const sortItems = () => items.slice().sort((a,b) =>
    String(a.date || '9999').localeCompare(String(b.date || '9999')) ||
    String(a.title || '').localeCompare(String(b.title || ''), 'ja')
  );
  const dateRange = item => item.endDate && item.endDate !== item.date
    ? dateLabel(item.date) + '〜' + dateLabel(item.endDate)
    : dateLabel(item.date);

  function render() {
    const rows = document.getElementById('examPlanRows');
    const preview = document.getElementById('examPlanPrintPreview');
    const summary = document.getElementById('examPlanSummary');
    if (!rows || !preview || !summary) return;
    const sorted = sortItems();
    const today = new Date();
    today.setHours(0,0,0,0);
    const upcoming = sorted.filter(item => !item.done && item.date && new Date(item.date + 'T00:00:00') >= today).length;
    const completed = sorted.filter(item => item.done).length;
    summary.innerHTML =
      '<div class="exam-plan-stat"><span>登録予定</span><strong>' + sorted.length + '<small>件</small></strong></div>' +
      '<div class="exam-plan-stat"><span>これからの予定</span><strong>' + upcoming + '<small>件</small></strong></div>' +
      '<div class="exam-plan-stat"><span>完了</span><strong>' + completed + '<small>件</small></strong></div>';

    rows.innerHTML = sorted.map(item => {
      const status = item.done ? '完了' : '予定';
      return '<article class="exam-plan-row' + (item.done ? ' is-done' : '') + '">' +
        '<div class="exam-plan-date">' + escapeHTML(dateRange(item)) + '</div>' +
        '<div class="exam-plan-row-main"><div class="exam-plan-row-title">' + escapeHTML(item.title) +
        (item.official ? '<span class="exam-plan-official">県公式</span>' : '') + '</div>' +
        '<div class="exam-plan-meta">' + escapeHTML(item.type || 'その他') + ' ・ ' + escapeHTML(item.school || '対象校未設定') + '</div>' +
        (item.note ? '<p>' + escapeHTML(item.note) + '</p>' : '') +
        (item.official ? '<a class="exam-plan-source-link" href="' + escapeHTML(item.source || SOURCE) + '" target="_blank" rel="noopener noreferrer">公式情報 ↗</a>' : '') +
        '</div><div class="exam-plan-row-actions"><label><input type="checkbox" ' + (item.done ? 'checked' : '') +
        ' onchange="toggleExamPlanItem(\'' + escapeHTML(item.id) + '\',this.checked)"> <span>' + status + '</span></label>' +
        (item.official ? '' : '<button class="btn light" type="button" onclick="removeExamPlanItem(\'' + escapeHTML(item.id) + '\')">削除</button>') +
        '</div></article>';
    }).join('') || '<div class="empty">予定はまだありません。下のフォームから追加できます。</div>';

    preview.innerHTML = '<div class="exam-plan-print-heading"><div><span>folio.exam / HIGH SCHOOL MODE</span><h2>受験スケジュール</h2><p>2027年度入試 ・ 出願から入試本番まで</p></div><div class="exam-plan-print-date">出力日：' +
      new Date().toLocaleDateString('ja-JP') + '</div></div>' +
      '<table class="exam-plan-print-table"><thead><tr><th>日程</th><th>分類</th><th>予定・手続き</th><th>対象校</th><th>内容・確認事項</th><th>状況</th></tr></thead><tbody>' +
      sorted.map(item => '<tr class="' + (item.done ? 'is-done' : '') + '"><td>' + escapeHTML(dateRange(item)) +
        '</td><td>' + escapeHTML(item.type || 'その他') + '</td><td><strong>' + escapeHTML(item.title) +
        (item.official ? ' <small>［県公式］</small>' : '') + '</strong></td><td>' + escapeHTML(item.school || '—') +
        '</td><td>' + escapeHTML(item.note || '—') + (item.source ? '<br><small>出典：神奈川県教育委員会</small>' : '') +
        '</td><td>' + (item.done ? '完了' : '予定') + '</td></tr>').join('') +
      '</tbody></table><p class="exam-plan-print-foot">※県公式日程は神奈川県教育委員会の公表情報に基づきます。私立高校等の個別日程・出願締切・入学手続きは、各学校の最新募集要項で確認してください。</p>';
  }

  window.addExamPlanItem = function() {
    const date = document.getElementById('examPlanDate')?.value || '';
    const title = document.getElementById('examPlanTitle')?.value.trim() || '';
    if (!date || !title) {
      alert('日付と予定名を入力してください。');
      return;
    }
    items.push({
      id:'custom-' + Date.now(), date, title,
      type:document.getElementById('examPlanType')?.value || '模試・その他',
      school:document.getElementById('examPlanSchool')?.value.trim() || '',
      note:document.getElementById('examPlanNote')?.value.trim() || '',
      official:false, done:false, createdAt:new Date().toISOString()
    });
    persist();
    ['examPlanDate','examPlanTitle','examPlanSchool','examPlanNote'].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = '';
    });
    render();
    if (typeof window.showExamToast === 'function') window.showExamToast('受験スケジュールに追加しました');
  };

  window.toggleExamPlanItem = function(id, done) {
    const item = items.find(entry => String(entry.id) === String(id));
    if (!item) return;
    item.done = Boolean(done);
    persist();
    render();
  };

  window.removeExamPlanItem = function(id) {
    const item = items.find(entry => String(entry.id) === String(id));
    if (!item || item.official) return;
    if (!confirm('この予定を削除しますか？')) return;
    items = items.filter(entry => String(entry.id) !== String(id));
    persist();
    render();
  };

  window.printExamPlan = function() {
    render();
    document.body.classList.add('print-exam-plan');
    const cleanup = () => document.body.classList.remove('print-exam-plan');
    window.addEventListener('afterprint', cleanup, {once:true});
    window.setTimeout(() => {
      try { window.print(); }
      catch (error) { cleanup(); alert('印刷画面を開けませんでした。ブラウザの印刷機能をお試しください。'); }
      window.setTimeout(cleanup, 1500);
    }, 80);
  };

  function injectStyles() {
    const style = document.createElement('style');
    style.id = 'examPlanPrintStyles';
    style.textContent = `
      .exam-plan-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 14px}
      .exam-plan-stat{background:#fff;border:1px solid #e5e5e7;border-radius:14px;padding:15px 17px}
      .exam-plan-stat span{display:block;color:#777b83;font-size:11px;font-weight:650}
      .exam-plan-stat strong{display:block;margin-top:6px;font-size:26px;letter-spacing:-.8px}
      .exam-plan-stat strong small{font-size:11px;margin-left:4px;color:#777b83}
      .exam-plan-panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
      .exam-plan-panel-head .section-title{margin-bottom:5px}
      .exam-plan-list{display:flex;flex-direction:column}
      .exam-plan-row{display:grid;grid-template-columns:118px minmax(0,1fr) auto;gap:15px;align-items:start;padding:16px 0;border-top:1px solid #ededee}
      .exam-plan-row:first-child{border-top:0}
      .exam-plan-date{font-size:13px;font-weight:800;white-space:nowrap;padding-top:2px}
      .exam-plan-row-title{font-size:14px;font-weight:780;line-height:1.5}
      .exam-plan-official{display:inline-block;margin-left:7px;padding:3px 6px;border:1px solid #d9dade;border-radius:5px;color:#555a63;font-size:9px;vertical-align:2px}
      .exam-plan-meta{margin-top:4px;color:#777b83;font-size:11px}
      .exam-plan-row-main p{margin:7px 0 0;color:#555a63;font-size:12px;line-height:1.65}
      .exam-plan-source-link{display:inline-block;margin-top:6px;color:#4f535b;font-size:11px;text-decoration:underline}
      .exam-plan-row-actions{display:flex;align-items:center;gap:8px;white-space:nowrap}
      .exam-plan-row-actions label{display:flex;align-items:center;gap:5px;font-size:11px;color:#555a63}
      .exam-plan-row-actions input{accent-color:#17181b}
      .exam-plan-row-actions .btn{min-height:32px;padding:6px 9px;font-size:10px}
      .exam-plan-row.is-done .exam-plan-row-title{text-decoration:line-through;color:#85888e}
      .exam-plan-source{margin-top:14px}
      .exam-plan-source a{color:inherit;text-decoration:underline}
      .exam-plan-preview{background:#fff;border:1px solid #e5e5e7;border-radius:12px;padding:20px;overflow:hidden}
      .exam-plan-print-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:17px;padding-bottom:12px;border-bottom:2px solid #17181b}
      .exam-plan-print-heading span{font-size:8px;letter-spacing:1.5px;color:#777b83;font-weight:800}
      .exam-plan-print-heading h2{margin:5px 0;font-size:23px}
      .exam-plan-print-heading p,.exam-plan-print-date{margin:0;color:#777b83;font-size:10px}
      .exam-plan-print-table{width:100%;border-collapse:collapse;font-size:10px;min-width:0}
      .exam-plan-print-table th,.exam-plan-print-table td{padding:8px 6px;border:1px solid #dedfe2;vertical-align:top;text-align:left;line-height:1.55}
      .exam-plan-print-table th{background:#f1f1f2;font-size:9px;white-space:nowrap}
      .exam-plan-print-table td:first-child{white-space:nowrap;font-weight:750}
      .exam-plan-print-table small{font-size:8px;color:#666b73}
      .exam-plan-print-table .is-done td{color:#777b83}
      .exam-plan-print-foot{font-size:9px;color:#5e626a;line-height:1.6;margin:12px 0 0}
      @media(max-width:700px){
        .exam-plan-summary{gap:7px}.exam-plan-stat{padding:11px}.exam-plan-stat strong{font-size:22px}
        .exam-plan-row{grid-template-columns:1fr;gap:6px;padding:14px 0}
        .exam-plan-row-actions{justify-content:space-between}
        .exam-plan-panel-head{flex-direction:column}
        .exam-plan-preview{padding:10px;overflow-x:auto}
        .exam-plan-print-table{min-width:620px}
      }
      @page{size:A4 portrait;margin:12mm}
      @media print{
        body.print-exam-plan{background:#fff!important;color:#111!important}
        body.print-exam-plan *{visibility:hidden!important}
        body.print-exam-plan #page-exam-plan,
        body.print-exam-plan #page-exam-plan *{visibility:visible!important}
        body.print-exam-plan #page-exam-plan{display:block!important;position:absolute!important;left:0!important;top:0!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
        body.print-exam-plan #page-exam-plan>.heading,
        body.print-exam-plan #page-exam-plan>.exam-plan-summary,
        body.print-exam-plan #page-exam-plan>.panel:not(:last-child){display:none!important}
        body.print-exam-plan #page-exam-plan>.panel:last-child{display:block!important;border:0!important;padding:0!important;margin:0!important;box-shadow:none!important}
        body.print-exam-plan #examPlanPrintPreview{display:block!important;border:0!important;padding:0!important;overflow:visible!important}
        body.print-exam-plan .exam-plan-print-heading{margin-bottom:8mm}
        body.print-exam-plan .exam-plan-print-heading h2{font-size:19pt}
        body.print-exam-plan .exam-plan-print-table{font-size:8pt;min-width:0!important}
        body.print-exam-plan .exam-plan-print-table th,
        body.print-exam-plan .exam-plan-print-table td{padding:5px 4px;overflow-wrap:anywhere}
        body.print-exam-plan .exam-plan-print-table th{background:#eee!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
        body.print-exam-plan .exam-plan-print-foot{font-size:7pt}
      }
    `;
    document.head.appendChild(style);
  }

  function init() {
    if (!document.getElementById('page-exam-plan')) return;
    if (typeof commandPages !== 'undefined' && Array.isArray(commandPages) && !commandPages.some(item => item[0] === 'exam-plan')) {
      commandPages.push(['exam-plan','▤','受験スケジュール','入試日程・出願期限・印刷']);
    }
    injectStyles();
    render();
    const observer = new MutationObserver(() => {
      if (document.getElementById('page-exam-plan')?.classList.contains('active')) render();
    });
    observer.observe(document.getElementById('page-exam-plan'), {attributes:true,attributeFilter:['class']});
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && document.getElementById('page-exam-plan')?.classList.contains('active')) render();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
