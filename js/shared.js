/* Fawn shared utilities */

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function fmtDateShort(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' });
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function renderNav(active) {
  const items = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'today.html', label: 'Today', key: 'today' },
    { href: 'dashboard.html', label: 'Dashboard', key: 'dashboard' },
    { href: 'report.html', label: 'Cycle Report', key: 'report' },
  ];
  return `
    <nav class="nav no-print">
      <a href="index.html" class="nav-brand">
        <div class="nav-logo"></div>
        <div class="nav-name">Fawn</div>
      </a>
      <div class="nav-links">
        ${items.map(i => `<a href="${i.href}" class="${i.key === active ? 'active' : ''}">${i.label}</a>`).join('')}
      </div>
    </nav>
  `;
}

function greet() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function weekNumber(joinedAt) {
  const days = Math.floor((Date.now() - new Date(joinedAt).getTime()) / 86400000);
  return Math.max(1, Math.ceil((days + 1) / 7));
}

function currentLesson(joinedAt) {
  if (typeof LESSONS === 'undefined') return null;
  const w = Math.min(weekNumber(joinedAt), LESSONS.length);
  return LESSONS[w - 1];
}

function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((s, x) => s + x, 0) / arr.length;
}

function stageLabel(stage) {
  const labels = {
    planning: 'Planning',
    stimulation: 'Stimulation',
    retrieval: 'Retrieval',
    transfer: 'Transfer',
    tww: 'Two-Week Wait',
    pregnant: 'Pregnancy',
    break: 'Taking a Break',
  };
  return labels[stage] || stage;
}

if (typeof window !== 'undefined') {
  window.fmtDate = fmtDate;
  window.fmtDateShort = fmtDateShort;
  window.getQueryParam = getQueryParam;
  window.renderNav = renderNav;
  window.greet = greet;
  window.weekNumber = weekNumber;
  window.currentLesson = currentLesson;
  window.avg = avg;
  window.stageLabel = stageLabel;
}
