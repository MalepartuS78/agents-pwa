// ВСТАВЬТЕ СЮДА URL ВАШЕГО ВЕБ-ПРИЛОЖЕНИЯ GOOGLE APPS SCRIPT (заканчивается на /exec):
const API_URL = 'https://script.google.com/macros/s/AKfycbzFNFaxOMjFoM1R4KE5WOkgcE0hHJcpeVxucL3ODGvTmyKPtSFx7qIB9vlFclHOCGTZ/exec';

const TEAM_DISMISSED = 'Уволенные';
const WATERMARK_B64 = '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3dILIwlbLwS2zZw+GvL1Hh5a9EWJwAZDvNux1Mj8IH5II65y/3xzEkAuMv1od9c2BwGYH3d5ZmbinYWcvAF2V90o2/FL5nn1updwHGo3ZwaMMwKx7HFk5GdLTNhe+PUVgc7ts04NP6HLDAKwaOxxGYMYchOCZkTs9S0qbkaxDOzo3ay9RogfrE0I8hy3F1S+r1zF+RzvHzH0CMCi4RgYShGEvr8PlUlscWt5IQTLF348u+3FXys/yzvlmvwxRQDaxgqMr4lwzJgndyFWBupa7LVX775gPjxeX3rBIpGk7LEBeYm/3D/vEGfPBhEQgMXyKGSCAowt9loENi9jvWRT5Fu4mB/ljQXIc376umXkshaObRrpprUAjoDz5SafbeIwnlDyQmONtBWCv+WdFDLHI+i2pRtqScd8QQSC/zk04j/6zbH125j3T9f8Y2whAKvhKv29DBnoUKIIbJQY7JQY+3W+n3n/ffb+HyEsjRh0Ob+2+8SF3G4dMvA7MUVhbl1bABCA8LyLuM7zs++77/cQeWnEoMv5td0nLuR265CB34kpCnPr2gKAAPwa94mn5zHWvva23SO0t6322O77z/p42e8H5xEC8L58oY18xpI9c+v13L3m/V628714/W63DvFn6/khAP91vJ7x/FnR12V67d70bD7qT0zL1H+f6r333/f2d4IAhB+8K10o+c54/qt6/e55y43423299+k7RwBiAN34866r772t9m3P1/K63t5e73v2+36f/17w/AEA70948Q59T/d9vX/vf+0e/wAAAP34H+K994oAAABJRU5ErkJggg==';

let savedPin = '';
try { savedPin = localStorage.getItem('agents_app_pin') || ''; } catch (e) {}

let rawResponse = null;
let viewModel = null;
let activeSlice = 'builder';
let activeFlagType = 'ALL';
let speedMaxThr = 120;
let dealsQuery = '';
let lastHeatmap = null;
let lastCompRows = null;
let lastDispRows = null;
let lastSpeedRows = null;
let deferredInstallPrompt = null;

// Состояние редактора состава команд
let rosterState = {
  entries: [],
  teamOptions: [],
  dirtyKeys: new Set()
};

// Состояние выгрузки подробного отчёта
let reportScope = 'all';

// Состояние режима «Сутки дежурства (08:00 → 08:00)» и «Дежурная команда»
let dutyDayYmd = '';
let dutyTeam = 'ALL';

// Глобальные фильтры левой панели
let gFilters = {
  initialized: false,
  showDismissed: false,
  mmk: 'ALL',
  svo: 'ALL',
  shift: 'ALL',
  teams: new Set(),
  agents: new Set(),
  dispatchers: new Set(),
  nonTarget: new Set()
};

// Состояние конструктора перекрёстных срезов
let bState = {
  g1: 'agent',
  g2: 'competitor',
  fDist: 'ALL',
  fOut: 'ALL',
  sort: 'total',
  hmMetric: 'total',
  hideEmpty: true
};


/* ===== ТЕМА ОФОРМЛЕНИЯ (ТЁМНАЯ / СВЕТЛАЯ) ===== */
const THEME_STORAGE_KEY = 'agents_app_theme';

function getSavedTheme() {
  try {
    const t = localStorage.getItem(THEME_STORAGE_KEY);
    return t === 'light' ? 'light' : 'dark';
  } catch (e) {
    return 'dark';
  }
}

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('theme-light', isLight);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = isLight ? '🌙' : '☀️';
    btn.title = isLight ? 'Тёмная тема' : 'Светлая тема';
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f8fafc' : '#0f172a');
}

function toggleTheme() {
  const next = document.body.classList.contains('theme-light') ? 'dark' : 'light';
  try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch (e) {}
  applyTheme(next);
}

applyTheme(getSavedTheme());

/* ===== ИНИЦИАЛИЗАЦИЯ PWA (SERVICE WORKER + КНОПКА УСТАНОВКИ) ===== */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

function isStandalonePwa() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById('installPwaBtn');
  if (btn && !isStandalonePwa()) btn.style.display = 'inline-block';
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  const btn = document.getElementById('installPwaBtn');
  if (btn) btn.style.display = 'none';
});

if (isIosDevice() && !isStandalonePwa()) {
  const btn = document.getElementById('installPwaBtn');
  if (btn) btn.style.display = 'inline-block';
}

function onInstallPwaClick() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(() => {
      deferredInstallPrompt = null;
      const btn = document.getElementById('installPwaBtn');
      if (btn) btn.style.display = 'none';
    });
    return;
  }
  if (isIosDevice()) {
    document.getElementById('iosInstallModal').classList.add('open');
  }
}

function closeIosModal() {
  document.getElementById('iosInstallModal').classList.remove('open');
}

/* ===== СЕТЕВЫЕ ЗАПРОСЫ К GOOGLE APPS SCRIPT API ===== */
function ensureApiConfigured() {
  if (!API_URL || API_URL.includes('ВСТАВЬТЕ_СЮДА')) {
    throw new Error('Укажите адрес вашего Web App Google Apps Script в константе API_URL в начале файла app.js');
  }
}

function getDutyWindowBounds(ymdStr) {
  if (!ymdStr) return null;
  const p = String(ymdStr).split('-');
  if (p.length !== 3) return null;
  const y = parseInt(p[0], 10);
  const m = parseInt(p[1], 10) - 1;
  const d = parseInt(p[2], 10);
  const startDt = new Date(y, m, d, 8, 0, 0, 0);
  const endDt = new Date(y, m, d + 1, 8, 0, 0, 0);
  const prevStartDt = new Date(y, m, d - 1, 8, 0, 0, 0);
  return {
    startDt,
    endDt,
    prevStartDt,
    prevEndDt: startDt,
    startTs: startDt.getTime(),
    endTs: endDt.getTime(),
    nextYmd: fmtDate(endDt),
    prevYmd: fmtDate(prevStartDt)
  };
}

function fmtRuDateShort(ymdStr) {
  const p = String(ymdStr || '').split('-');
  if (p.length !== 3) return ymdStr;
  return `${p[2]}.${p[1]}.${p[0]}`;
}

async function apiGetDashboard(pin, startStr, endStr) {
  ensureApiConfigured();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 35000);

  try {
    const dutyWin = getDutyWindowBounds(dutyDayYmd);
    const paramsObj = {
      action: 'api',
      pin: pin,
      start: startStr || '',
      end: endStr || '',
      _t: String(Date.now())
    };
    if (dutyWin) {
      paramsObj.dutyStartTs = String(dutyWin.startTs);
      paramsObj.dutyEndTs = String(dutyWin.endTs);
    }
    const qs = new URLSearchParams(paramsObj);

    const resp = await fetch(`${API_URL}?${qs.toString()}`, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal
    });

    if (!resp.ok) {
      throw new Error(`HTTP ошибка ${resp.status}`);
    }
    return await resp.json();
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new Error('Таймаут ответа от Google Apps Script (35 сек)');
    }
    throw new Error('Ошибка сети/сервера: ' + (err && err.message ? err.message : err));
  } finally {
    clearTimeout(timer);
  }
}

async function apiPostAction(payload) {
  ensureApiConfigured();
  const resp = await fetch(API_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  return await resp.json();
}

/* ===== СТАРТ ===== */
if (savedPin) {
  document.getElementById('pinInput').value = savedPin;
  unlock();
}

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normKeyClient(val) {
  return String(val || '').trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
}

function downloadHtmlExcel(filename, bodyInnerHtml) {
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"><style>table{border-collapse:collapse;font-family:Calibri,Arial,sans-serif;font-size:11pt;}th,td{border:1px solid #cbd5e1;padding:4px 7px;}th{background:#e2e8f0;font-weight:bold;}</style></head><body>${bodyInnerHtml}</body></html>`;
  const blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toggleSidebar(forceState) {
  if (window.innerWidth >= 920) {
    if (forceState === false) document.body.classList.add('sidebar-hidden');
    else if (forceState === true) document.body.classList.remove('sidebar-hidden');
    else document.body.classList.toggle('sidebar-hidden');
    return;
  }
  const sb = document.getElementById('filterSidebar');
  const bd = document.getElementById('sbBackdrop');
  const nextOpen = forceState !== undefined ? forceState : !sb.classList.contains('open');
  sb.classList.toggle('open', nextOpen);
  bd.classList.toggle('open', nextOpen);
}

function toggleSbBlock(bodyId) {
  const el = document.getElementById(bodyId);
  if (el) el.classList.toggle('collapsed');
}

function toggleAcc(bodyId, headEl) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isCollapsed = body.classList.toggle('collapsed');
  if (headEl) headEl.classList.toggle('collapsed', isCollapsed);
}

function unlock() {
  const pin = document.getElementById('pinInput').value.trim();
  if (!pin) return;
  savedPin = pin;
  document.getElementById('pinErr').textContent = 'Проверка...';
  loadData(true);
}

function lockApp() {
  try { localStorage.removeItem('agents_app_pin'); } catch (e) {}
  savedPin = '';
  document.getElementById('pinInput').value = '';
  document.getElementById('pinErr').textContent = '';
  document.getElementById('pinScreen').style.display = 'flex';
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
  if (name === 'slices' && viewModel) renderSlice(activeSlice);
  if (name === '1c' && viewModel) renderOneCSection();
}

function switchSlice(name, btn) {
  activeSlice = name;
  document.querySelectorAll('#sliceChips .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (viewModel) renderSlice(name);
}

function syncDutySelectors(meta, bounds) {
  const daySel = document.getElementById('dutyDaySelect');
  if (daySel) {
    const now = new Date();
    const todayYmd = fmtDate(now);
    const minStr = (bounds && bounds.min) ? bounds.min : fmtDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    const maxStr = (bounds && bounds.max && bounds.max > todayYmd) ? bounds.max : todayYmd;

    const minP = minStr.split('-').map(Number);
    const maxP = maxStr.split('-').map(Number);
    const minDt = new Date(minP[0], minP[1] - 1, minP[2]);
    const maxDt = new Date(maxP[0], maxP[1] - 1, maxP[2]);

    const days = [];
    let cur = new Date(maxDt.getFullYear(), maxDt.getMonth(), maxDt.getDate());
    let guard = 0;
    while (cur >= minDt && guard < 400) {
      days.push(fmtDate(cur));
      cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 1);
      guard++;
    }
    if (dutyDayYmd && !days.includes(dutyDayYmd)) {
      days.unshift(dutyDayYmd);
    }

    daySel.innerHTML =
      `<option value="" ${!dutyDayYmd ? 'selected' : ''}>По датам (00:00 — 23:59)</option>` +
      days.map(ymd => {
        const lbl = `Сутки с 08:00 ${fmtRuDateShort(ymd)}`;
        return `<option value="${esc(ymd)}" ${dutyDayYmd === ymd ? 'selected' : ''}>${esc(lbl)}</option>`;
      }).join('');
    daySel.classList.toggle('active-duty', Boolean(dutyDayYmd));
  }

  const teamSel = document.getElementById('dutyTeamSelect');
  if (teamSel && meta && Array.isArray(meta.allTeams)) {
    const teams = meta.allTeams.filter(t => t !== 'БЕЗ АГЕНТА' && (gFilters.showDismissed || t !== TEAM_DISMISSED));
    if (dutyTeam !== 'ALL' && !teams.includes(dutyTeam)) {
      dutyTeam = 'ALL';
    }
    teamSel.innerHTML =
      `<option value="ALL" ${dutyTeam === 'ALL' ? 'selected' : ''}>Без дежурной команды (все)</option>` +
      teams.map(t => `<option value="${esc(t)}" ${dutyTeam === t ? 'selected' : ''}>${esc(t)}</option>`).join('');
    teamSel.classList.toggle('active-duty', dutyTeam !== 'ALL');
  }
}

function onDutyDayChange(ymd) {
  dutyDayYmd = ymd || '';
  const daySel = document.getElementById('dutyDaySelect');
  if (daySel) daySel.classList.toggle('active-duty', Boolean(dutyDayYmd));

  if (dutyDayYmd) {
    document.querySelectorAll('#datePresets .chip').forEach(c => c.classList.remove('active'));
    const win = getDutyWindowBounds(dutyDayYmd);
    document.getElementById('startDate').value = dutyDayYmd;
    document.getElementById('endDate').value = win.nextYmd;
    loadData();
  } else {
    const curBtn = document.querySelector('#datePresets .chip');
    applyPreset('curMonth', curBtn);
  }
}

function onDutyTeamChange(val) {
  dutyTeam = val || 'ALL';
  const teamSel = document.getElementById('dutyTeamSelect');
  if (teamSel) teamSel.classList.toggle('active-duty', dutyTeam !== 'ALL');
  updateSidebarCounters();
  recomputeAndRenderAll();
}

function applyPreset(type, btn) {
  dutyDayYmd = '';
  const daySel = document.getElementById('dutyDaySelect');
  if (daySel) {
    daySel.value = '';
    daySel.classList.remove('active-duty');
  }

  document.querySelectorAll('#datePresets .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const now = new Date();
  let s, e;
  if (type === 'today') {
    s = e = fmtDate(now);
  } else if (type === 'yesterday') {
    const y = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    s = e = fmtDate(y);
  } else if (type === 'curMonth') {
    s = fmtDate(new Date(now.getFullYear(), now.getMonth(), 1));
    e = fmtDate(now);
  } else if (type === 'prevMonth') {
    s = fmtDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    e = fmtDate(new Date(now.getFullYear(), now.getMonth(), 0));
  }
  document.getElementById('startDate').value = s;
  document.getElementById('endDate').value = e;
  loadData();
}

function onCustomDate() {
  dutyDayYmd = '';
  const daySel = document.getElementById('dutyDaySelect');
  if (daySel) {
    daySel.value = '';
    daySel.classList.remove('active-duty');
  }
  document.querySelectorAll('#datePresets .chip').forEach(c => c.classList.remove('active'));
  loadData();
}

function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function loadData(isAuthCheck) {
  const s = document.getElementById('startDate').value;
  const e = document.getElementById('endDate').value;
  document.getElementById('loader').style.display = 'block';

  try {
    const res = await apiGetDashboard(savedPin, s, e);
    document.getElementById('loader').style.display = 'none';
    if (!res || !res.ok) {
      if (isAuthCheck) document.getElementById('pinErr').textContent = res ? res.error : 'Ошибка доступа';
      else alert(res ? res.error : 'Ошибка загрузки');
      return;
    }
    try { localStorage.setItem('agents_app_pin', savedPin); } catch (err) {}
    document.getElementById('pinScreen').style.display = 'none';

    if (res.empty) {
      document.getElementById('periodLabel').textContent = 'Нет данных';
      document.getElementById('kpiGrid').innerHTML = `<div class="card" style="grid-column: span 2;">${esc(res.message)}</div>`;
      return;
    }

    rawResponse = res;
    document.getElementById('startDate').value = res.period.start;
    document.getElementById('endDate').value = res.period.end;

    initRosterState(res.meta);
    initOrSyncGlobalFilters(res.meta);
    syncDutySelectors(res.meta, res.bounds);
    renderSidebar();
    renderRosterEditor();
    recomputeAndRenderAll();
  } catch (err) {
    document.getElementById('loader').style.display = 'none';
    const msg = 'Ошибка сети/сервера: ' + (err && err.message ? err.message : err);
    if (isAuthCheck) document.getElementById('pinErr').textContent = msg;
    else alert(msg);
  }
}

/* ===== УПРАВЛЕНИЕ СОСТАВОМ КОМАНД (РЕДАКТОР + СОХРАНЕНИЕ В ЛИСТ TEAMS) ===== */
function initRosterState(meta) {
  const rawRoster = Array.isArray(meta.teamRoster) ? meta.teamRoster : [];
  rosterState.entries = rawRoster.map(item => ({
    agent: item.agent,
    team: item.team || TEAM_DISMISSED,
    dealsCount: item.dealsCount || 0,
    lastYmd: item.lastYmd || '',
    inSheet: item.inSheet !== false
  }));
  const opts = Array.isArray(meta.teamOptions) && meta.teamOptions.length
    ? meta.teamOptions.slice()
    : ['Команда Пашковской', 'Команда Медведева', 'Команда Пивоваровой', 'Команда Ляпина', 'Команда Жуламановой', 'Индивидуально', TEAM_DISMISSED, 'БЕЗ АГЕНТА'];
  rosterState.teamOptions = opts;
  rosterState.dirtyKeys = new Set();
}

function renderRosterEditor() {
  const listEl = document.getElementById('rosterList');
  if (!listEl) return;

  const newCnt = rosterState.entries.filter(x => !x.inSheet).length;
  const dirtyCnt = rosterState.dirtyKeys.size;
  const badgeEl = document.getElementById('rosterNewBadge');
  if (badgeEl) {
    const parts = [];
    if (newCnt > 0) parts.push(`новых: ${newCnt}`);
    if (dirtyCnt > 0) parts.push(`изм.: ${dirtyCnt}`);
    badgeEl.textContent = parts.join(' · ');
  }

  const filterSel = document.getElementById('rosterTeamFilter');
  const curFilter = filterSel ? filterSel.value || 'ALL' : 'ALL';
  if (filterSel) {
    filterSel.innerHTML =
      `<option value="ALL" ${curFilter === 'ALL' ? 'selected' : ''}>Все команды (${rosterState.entries.length})</option>` +
      `<option value="UNASSIGNED" ${curFilter === 'UNASSIGNED' ? 'selected' : ''}>⚠️ Не в справочнике (${newCnt})</option>` +
      rosterState.teamOptions.map(t => `<option value="${esc(t)}" ${curFilter === t ? 'selected' : ''}>${esc(t)}</option>`).join('');
  }

  const addTeamSel = document.getElementById('newAgentTeam');
  if (addTeamSel) {
    const prevAddVal = addTeamSel.value;
    addTeamSel.innerHTML = rosterState.teamOptions
      .filter(t => t !== 'БЕЗ АГЕНТА')
      .map(t => `<option value="${esc(t)}" ${prevAddVal === t ? 'selected' : ''}>${esc(t)}</option>`).join('');
  }

  const q = normKeyClient(document.getElementById('rosterSearch') ? document.getElementById('rosterSearch').value : '');
  const filtered = rosterState.entries.filter(item => {
    if (curFilter === 'UNASSIGNED' && item.inSheet) return false;
    if (curFilter !== 'ALL' && curFilter !== 'UNASSIGNED' && item.team !== curFilter) return false;
    if (q && !normKeyClient(item.agent).includes(q) && !normKeyClient(item.team).includes(q)) return false;
    return true;
  });

  if (!filtered.length) {
    listEl.innerHTML = '<div style="font-size:12px;color:var(--muted);padding:8px;">Агенты по фильтру не найдены</div>';
    return;
  }

  listEl.innerHTML = filtered.map(item => {
    const k = normKeyClient(item.agent);
    const isDirty = rosterState.dirtyKeys.has(k);
    const cls = !item.inSheet ? 'unassigned' : (isDirty ? 'dirty' : '');
    const optsHtml = rosterState.teamOptions.map(t =>
      `<option value="${esc(t)}" ${item.team === t ? 'selected' : ''}>${esc(t)}</option>`
    ).join('');
    const subInfo = item.dealsCount > 0
      ? `Сделок: ${item.dealsCount}${item.lastYmd ? ' · посл. ' + item.lastYmd : ''}`
      : 'Добавлен вручную (0 сделок)';
    return `<div class="roster-row ${cls}">
      <div>
        <div style="font-size:12px;font-weight:600;">${esc(item.agent)}${!item.inSheet ? '<span class="new-tag">Новый</span>' : ''}</div>
        <div style="font-size:10px;color:var(--muted);">${subInfo}</div>
      </div>
      <select data-agent="${esc(item.agent)}" onchange="onRosterTeamChange(this.dataset.agent, this.value)">${optsHtml}</select>
    </div>`;
  }).join('');
}

function onRosterTeamChange(agentName, newTeam) {
  const k = normKeyClient(agentName);
  const found = rosterState.entries.find(x => normKeyClient(x.agent) === k);
  if (!found) return;
  found.team = newTeam;
  rosterState.dirtyKeys.add(k);
  renderRosterEditor();
}

function addRosterAgent() {
  const inp = document.getElementById('newAgentName');
  const sel = document.getElementById('newAgentTeam');
  const statusEl = document.getElementById('rosterSaveStatus');
  const rawName = (inp ? inp.value : '').trim();
  if (!rawName) {
    if (statusEl) statusEl.innerHTML = '<span style="color:var(--red)">Введите ФИО агента</span>';
    return;
  }
  const k = normKeyClient(rawName);
  const team = sel ? sel.value : TEAM_DISMISSED;
  const existing = rosterState.entries.find(x => normKeyClient(x.agent) === k);
  if (existing) {
    existing.agent = rawName;
    existing.team = team;
  } else {
    rosterState.entries.unshift({ agent: rawName, team: team, dealsCount: 0, lastYmd: '', inSheet: false });
  }
  rosterState.dirtyKeys.add(k);
  inp.value = '';
  if (statusEl) statusEl.innerHTML = `<span style="color:var(--accent)">Добавлен: ${esc(rawName)} → ${esc(team)}. Нажмите «Сохранить состав команд».</span>`;
  renderRosterEditor();
}

function addRosterTeamOption() {
  const inp = document.getElementById('newTeamName');
  const statusEl = document.getElementById('rosterSaveStatus');
  const rawTeam = (inp ? inp.value : '').trim();
  if (!rawTeam) return;
  if (!rosterState.teamOptions.some(t => normKeyClient(t) === normKeyClient(rawTeam))) {
    const disIdx = rosterState.teamOptions.indexOf(TEAM_DISMISSED);
    if (disIdx !== -1) rosterState.teamOptions.splice(disIdx, 0, rawTeam);
    else rosterState.teamOptions.push(rawTeam);
  }
  inp.value = '';
  if (statusEl) statusEl.innerHTML = `<span style="color:var(--accent)">Команда «${esc(rawTeam)}» добавлена в выпадающий список.</span>`;
  renderRosterEditor();
}

async function saveRosterToServer() {
  const btn = document.getElementById('saveRosterBtn');
  const statusEl = document.getElementById('rosterSaveStatus');
  if (!rosterState.entries.length) return;

  btn.disabled = true;
  statusEl.textContent = 'Сохранение в лист teams...';
  try {
    const payloadEntries = rosterState.entries.map(x => ({ agent: x.agent, team: x.team }));
    const res = await apiPostAction({
      action: 'saveTeams',
      pin: savedPin,
      entries: payloadEntries
    });
    btn.disabled = false;
    if (!res || !res.ok) {
      statusEl.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(res ? res.error : 'нет ответа')}</span>`;
      return;
    }
    statusEl.innerHTML = `<span style="color:var(--green)">Сохранено (${res.count} чел.)! Пересчитываем аналитику...</span>`;
    gFilters.initialized = false;
    await loadData(false);
  } catch (err) {
    btn.disabled = false;
    statusEl.innerHTML = `<span style="color:var(--red)">Ошибка сети: ${esc(err && err.message ? err.message : err)}</span>`;
  }
}

/* ===== ЛЕВАЯ ПАНЕЛЬ ФИЛЬТРОВ (УВОЛЕННЫЕ СКРЫТЫ ПО УМОЛЧАНИЮ) ===== */
function initOrSyncGlobalFilters(meta) {
  if (!gFilters.initialized) {
    gFilters.showDismissed = false;
    gFilters.mmk = 'ALL';
    gFilters.svo = 'ALL';
    gFilters.shift = 'ALL';
    gFilters.teams = new Set(meta.allTeams.filter(t => t !== TEAM_DISMISSED));
    gFilters.agents = new Set(meta.allAgents);
    gFilters.dispatchers = new Set(meta.allDispatchers || []);
    const defNtLow = new Set(meta.defaultNonTarget.map(x => x.toLowerCase()));
    gFilters.nonTarget = new Set(meta.allStages.filter(st => defNtLow.has(st.toLowerCase())));
    gFilters.initialized = true;
  }
}

function resetGlobalFilters() {
  if (!rawResponse) return;
  dutyTeam = 'ALL';
  gFilters.initialized = false;
  initOrSyncGlobalFilters(rawResponse.meta);
  syncDutySelectors(rawResponse.meta, rawResponse.bounds);
  const searchEl = document.getElementById('sbAgentSearch');
  if (searchEl) searchEl.value = '';
  renderSidebar();
  recomputeAndRenderAll();
}

function onToggleDismissed(checked) {
  if (!rawResponse) return;
  gFilters.showDismissed = checked;
  if (checked) gFilters.teams.add(TEAM_DISMISSED);
  else gFilters.teams.delete(TEAM_DISMISSED);
  syncDutySelectors(rawResponse.meta, rawResponse.bounds);
  renderSidebar();
  recomputeAndRenderAll();
}

function setGlobalToggle(kind, val) {
  gFilters[kind] = val;
  syncQuickToggleButtons();
  updateSidebarCounters();
  recomputeAndRenderAll();
}

function syncQuickToggleButtons() {
  const disChk = document.getElementById('sbShowDismissed');
  if (disChk) disChk.checked = gFilters.showDismissed;

  const mmkMap = ['ALL', 'Да', 'Нет'];
  const svoMap = ['ALL', 'Да', 'Нет'];
  const shiftMap = ['ALL', 'День (08–22)', 'Ночь (22–08)'];
  document.querySelectorAll('#sbMmkSeg .seg-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', mmkMap.at(idx) === gFilters.mmk);
  });
  document.querySelectorAll('#sbSvoSeg .seg-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', svoMap.at(idx) === gFilters.svo);
  });
  document.querySelectorAll('#sbShiftSeg .seg-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', shiftMap.at(idx) === gFilters.shift);
  });
}

function setAllFilter(kind, checked) {
  if (!rawResponse) return;
  if (kind === 'teams') {
    const visibleTeams = rawResponse.meta.allTeams.filter(t => gFilters.showDismissed || t !== TEAM_DISMISSED);
    gFilters.teams = checked ? new Set(visibleTeams) : new Set();
  } else if (kind === 'agents') {
    gFilters.agents = checked ? new Set(rawResponse.meta.allAgents) : new Set();
  } else if (kind === 'dispatchers') {
    gFilters.dispatchers = checked ? new Set(rawResponse.meta.allDispatchers || []) : new Set();
  }
  renderSidebar();
  recomputeAndRenderAll();
}

function onToggleFilter(kind, val, checked) {
  const targetSet = gFilters[kind];
  if (!targetSet) return;
  if (checked) targetSet.add(val);
  else targetSet.delete(val);
  updateSidebarCounters();
  recomputeAndRenderAll();
}

function updateSidebarCounters() {
  if (!rawResponse) return;
  const m = rawResponse.meta;
  const visibleTeams = m.allTeams.filter(t => gFilters.showDismissed || t !== TEAM_DISMISSED);
  const tAll = visibleTeams.length;
  const aAll = m.allAgents.length;
  const dAll = (m.allDispatchers || []).length;

  document.getElementById('sbTeamsCount').textContent = gFilters.teams.size >= tAll ? 'Все' : `${gFilters.teams.size}/${tAll}`;
  document.getElementById('sbAgentsCount').textContent = gFilters.agents.size === aAll ? 'Все' : `${gFilters.agents.size}/${aAll}`;
  document.getElementById('sbDispCount').textContent = gFilters.dispatchers.size === dAll ? 'Все' : `${gFilters.dispatchers.size}/${dAll}`;
  document.getElementById('sbNtCount').textContent = String(gFilters.nonTarget.size);

  let activeCnt = 0;
  if (gFilters.showDismissed) activeCnt++;
  if (gFilters.mmk !== 'ALL') activeCnt++;
  if (gFilters.svo !== 'ALL') activeCnt++;
  if (gFilters.shift !== 'ALL') activeCnt++;
  if (dutyTeam !== 'ALL') activeCnt++;
  if (gFilters.teams.size < tAll) activeCnt++;
  if (gFilters.agents.size < aAll) activeCnt++;
  if (gFilters.dispatchers.size < dAll) activeCnt++;

  const badge = document.getElementById('activeFilterBadge');
  if (activeCnt > 0) {
    badge.textContent = String(activeCnt);
    badge.style.display = 'inline-block';
  } else {
    badge.style.display = 'none';
  }
}

function renderSidebarAgents() {
  if (!rawResponse) return;
  const q = (document.getElementById('sbAgentSearch').value || '').trim().toLowerCase();
  const list = rawResponse.meta.allAgents.filter(a => !q || a.toLowerCase().includes(q));
  document.getElementById('sbAgentsList').innerHTML = list.map(a => {
    const checked = gFilters.agents.has(a);
    return `<label class="sb-item">
      <input type="checkbox" ${checked ? 'checked' : ''} onchange="onToggleFilter('agents', this.dataset.v, this.checked)" data-v="${esc(a)}">
      <span>${esc(a)}</span>
    </label>`;
  }).join('');
}

function renderSidebar() {
  if (!rawResponse) return;
  const m = rawResponse.meta;
  syncQuickToggleButtons();

  const visibleTeams = m.allTeams.filter(t => gFilters.showDismissed || t !== TEAM_DISMISSED);
  document.getElementById('sbTeamsList').innerHTML = visibleTeams.map(t => {
    const checked = gFilters.teams.has(t);
    return `<label class="sb-item">
      <input type="checkbox" ${checked ? 'checked' : ''} onchange="onToggleFilter('teams', this.dataset.v, this.checked)" data-v="${esc(t)}">
      <span>${esc(t)}</span>
    </label>`;
  }).join('');

  renderSidebarAgents();

  document.getElementById('sbDispList').innerHTML = (m.allDispatchers || []).map(d => {
    const checked = gFilters.dispatchers.has(d);
    return `<label class="sb-item">
      <input type="checkbox" ${checked ? 'checked' : ''} onchange="onToggleFilter('dispatchers', this.dataset.v, this.checked)" data-v="${esc(d)}">
      <span>${esc(d)}</span>
    </label>`;
  }).join('');

  document.getElementById('sbNtList').innerHTML = m.allStages.map(st => {
    const checked = gFilters.nonTarget.has(st);
    return `<label class="sb-item nt-pill ${checked ? 'checked' : ''}">
      <input type="checkbox" ${checked ? 'checked' : ''} onchange="this.parentElement.classList.toggle('checked', this.checked); onToggleFilter('nonTarget', this.dataset.v, this.checked)" data-v="${esc(st)}">
      <span>${esc(st)}</span>
    </label>`;
  }).join('');

  updateSidebarCounters();
}

/* ===== ДИНАМИЧЕСКИЙ ПЕРЕСЧЁТ ПО ФИЛЬТРАМ ===== */
function calcMedian(arr) {
  if (!arr.length) return null;
  const s = arr.slice().sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 !== 0 ? Math.round(s.at(mid)) : Math.round((s.at(mid - 1) + s.at(mid)) / 2);
}

function calcAvg(arr) {
  if (!arr.length) return null;
  return Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
}

function matchesGlobalFilters(d) {
  if (!gFilters.showDismissed && d.team === TEAM_DISMISSED) return false;
  if (dutyTeam !== 'ALL' && d.team !== dutyTeam) return false;
  const svoVal = d.svo === 'Да' ? 'Да' : 'Нет';
  if (gFilters.mmk !== 'ALL' && d.mmk !== gFilters.mmk) return false;
  if (gFilters.svo !== 'ALL' && svoVal !== gFilters.svo) return false;
  if (gFilters.shift !== 'ALL' && d.shift !== gFilters.shift) return false;
  if (!gFilters.teams.has(d.team)) return false;
  if (!gFilters.agents.has(d.agent)) return false;
  if (gFilters.dispatchers.size === 0 || !gFilters.dispatchers.has(d.dispatcher)) return false;
  return true;
}

function classifyDeal(d, ntLowSet) {
  const stLow = String(d.stage || '').toLowerCase();
  const isNonTarget = ntLowSet.has(stLow);
  const isSuccess = !isNonTarget && (stLow.includes('договор') || stLow.includes('оформление'));
  const isLostComp = !isNonTarget && d.stage === 'Работают с конкурентами';
  const svo = d.svo === 'Да' ? 'Да' : 'Нет';
  return { ...d, svo, isNonTarget, isSuccess, isLostComp };
}

function calcKpiClient(list) {
  let total = list.length, target = 0, nonTarget = 0, success = 0, lost = 0, inWork = 0, arrElig = 0;
  const arrList = [];
  list.forEach(r => {
    if (r.isNonTarget) nonTarget++;
    else {
      target++;
      if (r.isSuccess) success++;
      else if (r.isLostComp) lost++;
      else inWork++;
    }
    const hasArr = r.arrMin !== null && r.arrMin !== undefined;
    if (hasArr) arrList.push(r.arrMin);
    if (r.svo !== 'Да' || hasArr) arrElig++;
  });
  return {
    total, target, nonTarget, success, lost, inWork,
    conv: target > 0 ? +(success / target * 100).toFixed(1) : 0,
    medArr: calcMedian(arrList),
    arrFillPct: arrElig > 0 ? Math.round(arrList.length / arrElig * 100) : null
  };
}

function aggByFieldClient(list, fieldName, emptyLabel) {
  const map = {};
  list.forEach(r => {
    const key = r[fieldName] || emptyLabel || 'Не указано';
    if (!map[key]) map[key] = { name: key, total: 0, target: 0, success: 0, lost: 0, arrList: [] };
    map[key].total++;
    if (!r.isNonTarget) {
      map[key].target++;
      if (r.isSuccess) map[key].success++;
      else if (r.isLostComp) map[key].lost++;
    }
    if (r.arrMin !== null && r.arrMin !== undefined) map[key].arrList.push(r.arrMin);
  });
  return Object.values(map).map(g => ({
    name: g.name, total: g.total, target: g.target, success: g.success, lost: g.lost,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    avgArr: calcAvg(g.arrList), medArr: calcMedian(g.arrList)
  })).sort((a, b) => b.total - a.total);
}

function computeFlagsClient(deals, nowTs) {
  const stuckStages = new Set(['обработка диспетчером', 'предварительный контакт', 'требуют действия']);
  const flags = [];
  const flagCounts = { stuck: 0, noAgent: 0, noComp: 0, noDist: 0 };
  deals.forEach(r => {
    const ageH = (nowTs - r.refTs) / 3600000;
    if (stuckStages.has(r.stage.toLowerCase()) && ageH > 24) {
      flagCounts.stuck++;
      flags.push({ code: 'stuck', type: 'Зависла > 24ч', id: r.id, agent: r.agent, dispatcher: r.dispatcher, detail: `${r.stage} (${Math.round(ageH)} ч.)`, ymd: r.ymd });
    }
    if (r.agent === 'БЕЗ АГЕНТА' && !r.isNonTarget) {
      flagCounts.noAgent++;
      flags.push({ code: 'noAgent', type: 'Без агента', id: r.id, agent: 'БЕЗ АГЕНТА', dispatcher: r.dispatcher, detail: r.stage, ymd: r.ymd });
    }
    if (r.isLostComp && r.competitor === 'Не указан') {
      flagCounts.noComp++;
      flags.push({ code: 'noComp', type: 'Потеря без конкурента', id: r.id, agent: r.agent, dispatcher: r.dispatcher, detail: 'Не указан конкурент', ymd: r.ymd });
    }
    if (r.isSuccess && r.svo !== 'Да' && r.district === 'Не указан') {
      flagCounts.noDist++;
      flags.push({ code: 'noDist', type: 'Договор без района', id: r.id, agent: r.agent, dispatcher: r.dispatcher, detail: 'Не указан район', ymd: r.ymd });
    }
  });
  return { flags, flagCounts };
}


/* ===== ПАМЯТНИКИ И ОГРАДЫ (1С+ПАМЯТНИКИ) ===== */
let monumentsShowZeroAgents = false;
let monumentsOrdersQuery = '';

function fmtRub(val) {
  const num = Number(val) || 0;
  return num.toLocaleString('ru-RU', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' ₽';
}

function fmtRubExact(val) {
  const num = Number(val) || 0;
  return num.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₽';
}

function isAgentAllowedInFilter(agentName) {
  const allAg = (rawResponse && rawResponse.meta && Array.isArray(rawResponse.meta.allAgents))
    ? rawResponse.meta.allAgents
    : [];
  if (!allAg.length || gFilters.agents.size >= allAg.length) return true;
  if (gFilters.agents.has(agentName)) return true;
  const k = normKeyClient(agentName);
  const sur = k.split(/\s+/)[0];
  for (const sel of gFilters.agents) {
    const sk = normKeyClient(sel);
    if (sk === k || (sur && sk.split(/\s+/)[0] === sur)) return true;
  }
  return false;
}

function resolveTeamClient(agentName, explicitTeam) {
  if (explicitTeam && explicitTeam !== TEAM_DISMISSED) return explicitTeam;
  const clean = String(agentName || '').trim();
  const k = normKeyClient(clean);
  if (!k || k === 'без агента' || k === 'не назначен') return 'БЕЗ АГЕНТА';
  if (rawResponse && rawResponse.meta && Array.isArray(rawResponse.meta.teamRoster)) {
    const foundExact = rawResponse.meta.teamRoster.find(x => normKeyClient(x.agent) === k);
    if (foundExact && foundExact.team) return foundExact.team;
    const sur = k.split(/\s+/)[0];
    const foundSur = rawResponse.meta.teamRoster.find(x => normKeyClient(x.agent).split(/\s+/)[0] === sur);
    if (foundSur && foundSur.team) return foundSur.team;
  }
  return explicitTeam || TEAM_DISMISSED;
}

function matchesAgentTeamFilters(agentName, teamName) {
  const resolvedTeam = resolveTeamClient(agentName, teamName);
  if (!gFilters.showDismissed && resolvedTeam === TEAM_DISMISSED) return false;
  if (dutyTeam !== 'ALL' && resolvedTeam !== dutyTeam) return false;
  if (!gFilters.teams.has(resolvedTeam)) return false;
  if (!isAgentAllowedInFilter(agentName)) return false;
  return true;
}

function matchesMonumentsGlobalFilters(o) {
  const resolvedTeam = resolveTeamClient(o.agent, o.team);
  if (!gFilters.showDismissed && resolvedTeam === TEAM_DISMISSED) return false;
  if (!gFilters.teams.has(resolvedTeam)) return false;
  if (!isAgentAllowedInFilter(o.agent)) return false;
  return true;
}

function calcMonumentsSummary(orders, rosterEntries) {
  let amount = 0, ordersCount = 0, monuments = 0, fences = 0, pfr = 0;
  const teamsMap = {};
  const agentsMap = {};

  if (Array.isArray(rosterEntries)) {
    rosterEntries.forEach(r => {
      if (!gFilters.showDismissed && r.team === TEAM_DISMISSED) return;
      if (!gFilters.teams.has(r.team)) return;
      if (!gFilters.agents.has(r.agent)) return;
      const k = normKeyClient(r.agent);
      if (!agentsMap[k]) {
        agentsMap[k] = {
          name: r.agent,
          team: r.team,
          ordersCount: 0,
          monuments: 0,
          fences: 0,
          pfr: 0,
          amount: 0
        };
      }
    });
  }

  (orders || []).forEach(o => {
    const amt = Number(o.amount) || 0;
    const mon = Number(o.monuments) || 0;
    const fen = Number(o.fences) || 0;
    const pfrCnt = Number(o.pfr) || 0;
    const team = resolveTeamClient(o.agent, o.team);

    amount += amt;
    ordersCount += 1;
    monuments += mon;
    fences += fen;
    pfr += pfrCnt;

    if (!teamsMap[team]) {
      teamsMap[team] = { name: team, ordersCount: 0, monuments: 0, fences: 0, pfr: 0, amount: 0 };
    }
    teamsMap[team].ordersCount += 1;
    teamsMap[team].monuments += mon;
    teamsMap[team].fences += fen;
    teamsMap[team].pfr += pfrCnt;
    teamsMap[team].amount += amt;

    const aKey = normKeyClient(o.agent);
    if (!agentsMap[aKey]) {
      agentsMap[aKey] = {
        name: o.agent,
        team: team,
        ordersCount: 0,
        monuments: 0,
        fences: 0,
        pfr: 0,
        amount: 0
      };
    }
    agentsMap[aKey].ordersCount += 1;
    agentsMap[aKey].monuments += mon;
    agentsMap[aKey].fences += fen;
    agentsMap[aKey].pfr += pfrCnt;
    agentsMap[aKey].amount += amt;
  });

  const teams = Object.values(teamsMap)
    .map(t => ({ ...t, amount: +t.amount.toFixed(2) }))
    .sort((a, b) => b.amount - a.amount || b.ordersCount - a.ordersCount);

  const allAgents = Object.values(agentsMap)
    .map(a => ({ ...a, amount: +a.amount.toFixed(2) }))
    .sort((a, b) => b.amount - a.amount || b.monuments - a.monuments || a.name.localeCompare(b.name, 'ru'));

  const activeAgents = allAgents.filter(a => a.ordersCount > 0 || a.amount > 0 || a.monuments > 0 || a.fences > 0 || a.pfr > 0);

  return {
    kpi: {
      amount: +amount.toFixed(2),
      ordersCount,
      monuments,
      fences,
      pfr,
      avgCheck: ordersCount > 0 ? Math.round(amount / ordersCount) : 0
    },
    teams,
    activeAgents,
    allAgents,
    orders: (orders || []).slice().reverse()
  };
}

function toggleMonumentsZeroAgents(checked) {
  monumentsShowZeroAgents = checked;
  renderMonumentsTab();
}

function onMonumentsOrdersSearch(val) {
  monumentsOrdersQuery = val;
  renderMonumentsOrdersList();
}

function exportMonumentsExcel() {
  if (!viewModel || !viewModel.monuments || !rawResponse) return;
  const m = viewModel.monuments;
  const p = rawResponse.period;
  let html = `
    <h2>Продажи памятников и оград (${esc(p.start)} — ${esc(p.end)})</h2>
    <table>
      <tr><th>Показатель</th><th>Значение</th></tr>
      <tr><td>Выручка всего (₽)</td><td>${m.kpi.amount}</td></tr>
      <tr><td>Заказов</td><td>${m.kpi.ordersCount}</td></tr>
      <tr><td>Памятников (стел)</td><td>${m.kpi.monuments}</td></tr>
      <tr><td>Оград</td><td>${m.kpi.fences}</td></tr>
      <tr><td>ПФР</td><td>${m.kpi.pfr}</td></tr>
      <tr><td>Средний чек (₽)</td><td>${m.kpi.avgCheck}</td></tr>
    </table>
    <h3>Сводка по командам</h3>
    <table>
      <tr><th>Команда</th><th>Заказов</th><th>Памятники</th><th>Ограды</th><th>ПФР</th><th>Сумма (₽)</th></tr>
      ${m.teams.map(t => `<tr><td>${esc(t.name)}</td><td>${t.ordersCount}</td><td>${t.monuments}</td><td>${t.fences}</td><td>${t.pfr}</td><td>${t.amount}</td></tr>`).join('')}
    </table>
    <h3>Рейтинг агентов</h3>
    <table>
      <tr><th>Агент</th><th>Команда</th><th>Заказов</th><th>Памятники</th><th>Ограды</th><th>ПФР</th><th>Сумма (₽)</th></tr>
      ${m.allAgents.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.team)}</td><td>${a.ordersCount}</td><td>${a.monuments}</td><td>${a.fences}</td><td>${a.pfr}</td><td>${a.amount}</td></tr>`).join('')}
    </table>
    <h3>Реестр заказов (${m.orders.length} шт.)</h3>
    <table>
      <tr><th>Лист</th><th>Дата</th><th>№ заказа</th><th>Агент</th><th>Команда</th><th>Менеджер</th><th>Памятник</th><th>Ограда</th><th>ПФР</th><th>Сумма (₽)</th></tr>
      ${m.orders.map(o => `<tr><td>${esc(o.tab)}</td><td>${esc(o.ymd)}</td><td>${esc(o.orderNo)}</td><td>${esc(o.agent)}</td><td>${esc(o.team)}</td><td>${esc(o.manager)}</td><td>${o.monuments}</td><td>${o.fences}</td><td>${o.pfr}</td><td>${o.amount}</td></tr>`).join('')}
    </table>
  `;
  downloadHtmlExcel(`pamyatniki_${p.start}_${p.end}.xls`, html);
}

function renderMonumentsOrdersList() {
  const out = document.getElementById('monOrdersListOut');
  if (!out || !viewModel || !viewModel.monuments) return;
  const q = normKeyClient(monumentsOrdersQuery);
  const list = viewModel.monuments.orders.filter(o => {
    if (!q) return true;
    return normKeyClient(o.orderNo).includes(q) ||
      normKeyClient(o.agent).includes(q) ||
      normKeyClient(o.team).includes(q) ||
      normKeyClient(o.manager).includes(q) ||
      normKeyClient(o.ymd).includes(q);
  });

  if (!list.length) {
    out.innerHTML = '<div style="font-size:12px;color:var(--muted);">Заказы по запросу не найдены</div>';
    return;
  }

  out.innerHTML = list.slice(0, 150).map(o => {
    const parts = [];
    if (o.monuments > 0) parts.push(`Памятник: <b>${o.monuments}</b>`);
    if (o.fences > 0) parts.push(`Ограда: <b>${o.fences}</b>`);
    if (o.pfr > 0) parts.push(`ПФР: <b>${o.pfr}</b>`);
    const itemsStr = parts.length ? parts.join(' · ') : 'Без позиций';
    return `
      <div class="flag-item" style="border-left-color:var(--accent);">
        <div class="flag-top">
          <span>${esc(o.ymd)} · <b>${esc(o.orderNo)}</b></span>
          <span style="color:var(--green);">${fmtRubExact(o.amount)}</span>
        </div>
        <div class="flag-sub"><b>${esc(o.agent)}</b> (${esc(o.team)}) · ${itemsStr}</div>
        <div class="flag-sub">Менеджер: ${esc(o.manager)} · Лист: ${esc(o.tab)}</div>
      </div>
    `;
  }).join('');
}

function renderMonumentsTab() {
  const box = document.getElementById('monumentsContent');
  if (!box || !viewModel || !rawResponse) return;

  const rawMon = rawResponse.monuments || { ok: true, orders: [], tabsChecked: [], tabsFound: [] };
  if (rawMon.ok === false) {
    box.innerHTML = `
      <div class="card" style="border-color:rgba(239,68,68,0.5);">
        <h3 style="margin:0 0 6px;font-size:15px;color:var(--red);">Не удалось загрузить таблицу памятников</h3>
        <div style="font-size:12px;color:var(--muted);line-height:1.45;">${esc(rawMon.error || 'Проверьте доступ к таблице в Google Apps Script.')}</div>
      </div>
    `;
    return;
  }

  const m = viewModel.monuments;
  const pm = viewModel.prevMonuments;
  const k = m.kpi;
  const pk = pm ? pm.kpi : { amount: 0, ordersCount: 0, monuments: 0, fences: 0, pfr: 0, avgCheck: 0 };

  const dbgStr = (rawMon.debugInfo && m.kpi.ordersCount === 0) ? ` · Диагностика: <i>${esc(rawMon.debugInfo)}</i>` : '';
  const tabsInfo = (rawMon.tabsFound && rawMon.tabsFound.length)
    ? `Листы: <b>${esc(rawMon.tabsFound.join(', '))}</b>${dbgStr}`
    : `Листы за период (${esc((rawMon.tabsChecked || []).join(', '))}) не найдены в таблице`;

  const teamsHtml = m.teams.length
    ? m.teams.map(t => `
        <div class="card">
          <div class="team-header">
            <div class="team-name">${esc(t.name)}</div>
            <div class="team-conv" style="color:var(--green);">${fmtRub(t.amount)}</div>
          </div>
          <div class="metrics-line">
            <div class="m-box"><span>Заказов</span><strong>${t.ordersCount}</strong></div>
            <div class="m-box"><span>Памятники</span><strong>${t.monuments}</strong></div>
            <div class="m-box"><span>Ограды</span><strong>${t.fences}</strong></div>
            <div class="m-box"><span>ПФР</span><strong>${t.pfr}</strong></div>
          </div>
        </div>
      `).join('')
    : '<div class="card" style="font-size:12px;color:var(--muted);">Продаж памятников и оград за выбранный период нет.</div>';

  const shownAgents = monumentsShowZeroAgents ? m.allAgents : m.activeAgents;
  const agentsRowsHtml = shownAgents.length
    ? shownAgents.map(a => `
        <tr>
          <th class="hm-sticky" title="${esc(a.name)}">${esc(a.name)}</th>
          <td class="ct-cell" style="color:var(--muted);text-align:left;">${esc(a.team)}</td>
          <td class="ct-cell ${a.ordersCount === 0 ? 'zero' : ''}">${a.ordersCount}</td>
          <td class="ct-cell ${a.monuments === 0 ? 'zero' : ''}" style="font-weight:700;">${a.monuments}</td>
          <td class="ct-cell ${a.fences === 0 ? 'zero' : ''}">${a.fences}</td>
          <td class="ct-cell ${a.pfr === 0 ? 'zero' : ''}">${a.pfr}</td>
          <td class="ct-cell ${a.amount === 0 ? 'zero' : ''}" style="color:${a.amount > 0 ? 'var(--green)' : ''};font-weight:700;">${fmtRub(a.amount)}</td>
        </tr>
      `).join('')
    : `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:12px;">Нет продаж за период</td></tr>`;

  box.innerHTML = `
    <div class="note-banner">
      🪦 <b>Памятники и ограды</b> (${tabsInfo})
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Выручка (памятники/огр.)</div>
        <div class="kpi-val" style="color:var(--green);font-size:19px;">${fmtRub(k.amount)}</div>
        ${deltaHtml(k.amount, pk.amount, ' ₽')}
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Заказов</div>
        <div class="kpi-val">${k.ordersCount}</div>
        ${deltaHtml(k.ordersCount, pk.ordersCount)}
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Памятников (стел)</div>
        <div class="kpi-val" style="color:var(--accent);">${k.monuments}</div>
        ${deltaHtml(k.monuments, pk.monuments)}
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Оград</div>
        <div class="kpi-val">${k.fences}</div>
        ${deltaHtml(k.fences, pk.fences)}
      </div>
      <div class="kpi-card">
        <div class="kpi-label">ПФР</div>
        <div class="kpi-val">${k.pfr}</div>
        ${deltaHtml(k.pfr, pk.pfr)}
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Средний чек</div>
        <div class="kpi-val" style="font-size:19px;">${k.ordersCount > 0 ? fmtRub(k.avgCheck) : '—'}</div>
        ${k.ordersCount > 0 && pk.ordersCount > 0 ? deltaHtml(k.avgCheck, pk.avgCheck, ' ₽') : '<div class="kpi-delta neu">—</div>'}
      </div>
    </div>

    <div class="acc-head" onclick="toggleAcc('accMonTeams', this)">
      <div class="acc-left"><span>👥 Продажи по командам</span><span class="sb-head-meta">${m.teams.length} шт.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accMonTeams">${teamsHtml}</div>

    <div class="acc-head" onclick="toggleAcc('accMonAgents', this)">
      <div class="acc-left"><span>🏆 Рейтинг агентов по памятникам</span><span class="sb-head-meta">${m.activeAgents.length} с продажами</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accMonAgents">
      <div class="card" style="padding:10px;">
        <label class="chk-row" style="margin-top:0;margin-bottom:8px;">
          <input type="checkbox" ${monumentsShowZeroAgents ? 'checked' : ''} onchange="toggleMonumentsZeroAgents(this.checked)">
          <span>Показать агентов без продаж (с нулями)</span>
        </label>
        <div class="hm-wrap">
          <table class="hm-table">
            <thead>
              <tr>
                <th class="hm-sticky">Агент</th>
                <th style="text-align:left;">Команда</th>
                <th>Заказов</th>
                <th>Памятн.</th>
                <th>Ограды</th>
                <th>ПФР</th>
                <th>Сумма</th>
              </tr>
            </thead>
            <tbody>
              ${agentsRowsHtml}
              <tr>
                <th class="hm-sticky hm-tot">ИТОГО</th>
                <td class="hm-tot"></td>
                <td class="hm-tot">${k.ordersCount}</td>
                <td class="hm-tot">${k.monuments}</td>
                <td class="hm-tot">${k.fences}</td>
                <td class="hm-tot">${k.pfr}</td>
                <td class="hm-tot" style="color:var(--green);">${fmtRub(k.amount)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <button class="btn secondary" onclick="exportMonumentsExcel()">📥 Скачать памятники в Excel</button>
      </div>
    </div>

    <div class="acc-head collapsed" onclick="toggleAcc('accMonOrders', this)">
      <div class="acc-left"><span>📋 Реестр заказов за период</span><span class="sb-head-meta">${m.orders.length} шт.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body collapsed" id="accMonOrders">
      <div class="card">
        <input type="search" placeholder="Поиск по № заказа, агенту, команде, дате..." value="${esc(monumentsOrdersQuery)}" oninput="onMonumentsOrdersSearch(this.value)" style="margin-top:0;margin-bottom:10px;">
        <div id="monOrdersListOut"></div>
      </div>
    </div>
  `;

  renderMonumentsOrdersList();
}

/* ===== ЗАКАЗЫ ИЗ 1С: СРЕДНИЙ ЧЕК, ПОХОРОНЫ / КРЕМАЦИИ, ДЕТАЛИЗАЦИЯ ПО УМЕРШИМ ===== */
let oneCSearchQuery = '';
let oneCSortMode = 'avgDesc'; // 'avgDesc' | 'sumDesc' | 'deceasedDesc' | 'nameAsc'
let oneCExpandedAgents = new Set();
let oneCExpandedDeceased = new Set();
let lastOneCSummary = null;

function parseOneCNumber(val) {
  if (typeof val === 'number') return isFinite(val) ? val : 0;
  const s = String(val ?? '')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, '')
    .replace(/₽|руб\.?/gi, '')
    .replace(/,/g, '.');
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
}

function parseOneCYmd(val) {
  if (!val) return '';
  if (val instanceof Date && !isNaN(val.getTime())) return fmtDate(val);
  const str = String(val).trim();
  const iso = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const ru = str.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);
  if (ru) {
    const d = ru[1].padStart(2, '0');
    const m = ru[2].padStart(2, '0');
    let y = parseInt(ru[3], 10);
    if (y < 100) y += 2000;
    return `${y}-${m}-${d}`;
  }
  const dt = new Date(str);
  if (!isNaN(dt.getTime())) return fmtDate(dt);
  return '';
}

function isOneCCremationClient(cemeteryVal) {
  return normKeyClient(cemeteryVal).includes('кремац');
}

function buildOneCSummaryFromRaw(rawOneC, period) {
  const emptyRes = {
    ok: true,
    totalSum: 0,
    deceasedCount: 0,
    burialsCount: 0,
    cremationsCount: 0,
    eventsCount: 0,
    avgCheck: 0,
    agents: [],
    sourceInfo: ''
  };
  if (!rawOneC || rawOneC.ok === false) {
    return { ...emptyRes, ok: rawOneC ? rawOneC.ok : true, error: rawOneC ? rawOneC.error : '' };
  }

  // Если бэкенд уже вернул готовый агрегат по агентам
  if (Array.isArray(rawOneC.agents) && !Array.isArray(rawOneC.records) && !Array.isArray(rawOneC.orders)) {
    const filteredAgents = rawOneC.agents
      .filter(a => matchesAgentTeamFilters(a.agent || a.name, a.team))
      .map(a => {
        const name = a.agent || a.name || 'БЕЗ АГЕНТА';
        const team = resolveTeamClient(name, a.team);
        const totalSum = +(Number(a.totalSum ?? a.totalAmount ?? a.sum ?? 0) || 0).toFixed(2);
        const deceasedList = Array.isArray(a.deceasedList) ? a.deceasedList.map((dec, idx) => {
          const decName = dec.deceased || dec.name || `Умерший #${idx + 1}`;
          const isCrem = dec.isCremation !== undefined ? Boolean(dec.isCremation) : isOneCCremationClient(dec.cemetery);
          const decSum = +(Number(dec.sum ?? dec.totalSum ?? dec.totalAmount ?? 0) || 0).toFixed(2);
          const orders = Array.isArray(dec.orders) ? dec.orders : [];
          return {
            key: `${normKeyClient(name)}||${normKeyClient(decName)}||${idx}`,
            deceased: decName,
            cemetery: dec.cemetery || '',
            isCremation: isCrem,
            sum: decSum,
            ordersCount: dec.ordersCount || orders.length || 1,
            orders
          };
        }) : [];
        const deceasedCount = Number(a.deceasedCount ?? deceasedList.length) || deceasedList.length;
        const cremationsCount = Number(a.cremationsCount ?? deceasedList.filter(x => x.isCremation).length) || 0;
        const burialsCount = Number(a.burialsCount ?? Math.max(0, deceasedCount - cremationsCount)) || 0;
        const eventsCount = Number(a.eventsCount ?? a.ordersCount ?? deceasedList.reduce((s, x) => s + (x.ordersCount || 1), 0)) || 0;
        const avgCheck = deceasedCount > 0 ? Math.round(totalSum / deceasedCount) : 0;
        return {
          key: normKeyClient(name),
          agent: name,
          team,
          totalSum,
          deceasedCount,
          burialsCount,
          cremationsCount,
          eventsCount,
          avgCheck,
          deceasedList
        };
      });

    let totalSum = 0, deceasedCount = 0, burialsCount = 0, cremationsCount = 0, eventsCount = 0;
    filteredAgents.forEach(a => {
      totalSum += a.totalSum;
      deceasedCount += a.deceasedCount;
      burialsCount += a.burialsCount;
      cremationsCount += a.cremationsCount;
      eventsCount += a.eventsCount;
    });

    return {
      ok: true,
      totalSum: +totalSum.toFixed(2),
      deceasedCount,
      burialsCount,
      cremationsCount,
      eventsCount,
      avgCheck: deceasedCount > 0 ? Math.round(totalSum / deceasedCount) : 0,
      agents: filteredAgents,
      sourceInfo: rawOneC.sheetName ? `Лист: ${rawOneC.sheetName}` : 'Данные 1С'
    };
  }

  const rawRows = Array.isArray(rawOneC.records)
    ? rawOneC.records
    : (Array.isArray(rawOneC.orders) ? rawOneC.orders : []);

  const pStart = period && period.start ? period.start : '';
  const pEnd = period && period.end ? period.end : '';

  const agentBuckets = {};
  rawRows.forEach((row, rowIdx) => {
    const ymd = row.ymd || parseOneCYmd(row['Дата'] ?? row.date);
    if (pStart && ymd && ymd < pStart) return;
    if (pEnd && ymd && ymd > pEnd) return;

    const agent = String(row.agent ?? row['Агент'] ?? 'БЕЗ АГЕНТА').trim() || 'БЕЗ АГЕНТА';
    const team = resolveTeamClient(agent, row.team ?? row['Команда']);
    if (!matchesAgentTeamFilters(agent, team)) return;

    const deceasedRaw = String(row.deceased ?? row['Умершие'] ?? row['Умерший'] ?? '').trim();
    const orderNo = String(row.orderNo ?? row['Номер'] ?? '').trim();
    const state = String(row.state ?? row['Состояние'] ?? '').trim();
    const contractor = String(row.contractor ?? row['Контрагент'] ?? '').trim();
    const cemetery = String(row.cemetery ?? row['Кладбища'] ?? '').trim();
    const burialDate = String(row.burialDate ?? row['ДатаПохор'] ?? '').trim();
    const comment = String(row.comment ?? row['Комментарий'] ?? '').trim();
    const sum = parseOneCNumber(row.sum ?? row['Сумма']);
    const paid = parseOneCNumber(row.paid ?? row['Оплачено']);

    const agKey = normKeyClient(agent);
    if (!agentBuckets[agKey]) {
      agentBuckets[agKey] = {
        key: agKey,
        agent,
        team,
        eventsCount: 0,
        deceasedMap: {}
      };
    }
    const agB = agentBuckets[agKey];
    agB.eventsCount += 1;

    const decLabel = deceasedRaw || (orderNo ? `Заказ №${orderNo}` : `Строка #${rowIdx + 1}`);
    const decKey = deceasedRaw ? normKeyClient(deceasedRaw) : `__row_${rowIdx}_${normKeyClient(orderNo)}`;
    if (!agB.deceasedMap[decKey]) {
      agB.deceasedMap[decKey] = {
        key: `${agKey}||${decKey}`,
        deceased: decLabel,
        cemetery: cemetery || '',
        isCremation: isOneCCremationClient(cemetery),
        sum: 0,
        orders: []
      };
    }
    const decB = agB.deceasedMap[decKey];
    decB.sum += sum;
    if (!decB.cemetery && cemetery) decB.cemetery = cemetery;
    if (isOneCCremationClient(cemetery)) decB.isCremation = true;
    decB.orders.push({
      ymd,
      orderNo,
      state,
      contractor,
      cemetery,
      burialDate,
      comment,
      sum: +sum.toFixed(2),
      paid: +paid.toFixed(2)
    });
  });

  let totalSum = 0, deceasedCount = 0, burialsCount = 0, cremationsCount = 0, eventsCount = 0;
  const agents = Object.values(agentBuckets).map(agB => {
    const deceasedList = Object.values(agB.deceasedMap)
      .map(d => ({
        ...d,
        sum: +d.sum.toFixed(2),
        ordersCount: d.orders.length
      }))
      .sort((a, b) => b.sum - a.sum || a.deceased.localeCompare(b.deceased, 'ru'));

    const agSum = +deceasedList.reduce((acc, d) => acc + d.sum, 0).toFixed(2);
    const agDecCnt = deceasedList.length;
    const agCremCnt = deceasedList.filter(d => d.isCremation).length;
    const agBurCnt = Math.max(0, agDecCnt - agCremCnt);
    const agEvCnt = agB.eventsCount;
    const agAvg = agDecCnt > 0 ? Math.round(agSum / agDecCnt) : 0;

    totalSum += agSum;
    deceasedCount += agDecCnt;
    burialsCount += agBurCnt;
    cremationsCount += agCremCnt;
    eventsCount += agEvCnt;

    return {
      key: agB.key,
      agent: agB.agent,
      team: agB.team,
      totalSum: agSum,
      deceasedCount: agDecCnt,
      burialsCount: agBurCnt,
      cremationsCount: agCremCnt,
      eventsCount: agEvCnt,
      avgCheck: agAvg,
      deceasedList
    };
  });

  return {
    ok: true,
    totalSum: +totalSum.toFixed(2),
    deceasedCount,
    burialsCount,
    cremationsCount,
    eventsCount,
    avgCheck: deceasedCount > 0 ? Math.round(totalSum / deceasedCount) : 0,
    agents,
    sourceInfo: rawOneC.sheetName ? `Лист: ${rawOneC.sheetName}` : 'Лист: Заказы из 1С'
  };
}

function getSortedOneCAgents(summary) {
  if (!summary || !Array.isArray(summary.agents)) return [];
  const q = normKeyClient(oneCSearchQuery);
  const filtered = summary.agents.filter(a => {
    if (!q) return true;
    if (normKeyClient(a.agent).includes(q) || normKeyClient(a.team).includes(q)) return true;
    return (a.deceasedList || []).some(d =>
      normKeyClient(d.deceased).includes(q) ||
      normKeyClient(d.cemetery).includes(q) ||
      (d.orders || []).some(o =>
        normKeyClient(o.orderNo).includes(q) ||
        normKeyClient(o.contractor).includes(q) ||
        normKeyClient(o.comment).includes(q)
      )
    );
  });

  return filtered.slice().sort((a, b) => {
    if (oneCSortMode === 'sumDesc') return b.totalSum - a.totalSum || b.avgCheck - a.avgCheck;
    if (oneCSortMode === 'deceasedDesc') return b.deceasedCount - a.deceasedCount || b.totalSum - a.totalSum;
    if (oneCSortMode === 'nameAsc') return a.agent.localeCompare(b.agent, 'ru');
    return b.avgCheck - a.avgCheck || b.totalSum - a.totalSum;
  });
}

function toggleOneCAgentExpand(agentKey) {
  if (oneCExpandedAgents.has(agentKey)) oneCExpandedAgents.delete(agentKey);
  else oneCExpandedAgents.add(agentKey);
  renderOneCListOnly();
}

function toggleOneCDeceasedExpand(decKey) {
  if (oneCExpandedDeceased.has(decKey)) oneCExpandedDeceased.delete(decKey);
  else oneCExpandedDeceased.add(decKey);
  renderOneCListOnly();
}

function setOneCSort(mode) {
  oneCSortMode = mode || 'avgDesc';
  renderOneCListOnly();
}

function onOneCSearch(val) {
  oneCSearchQuery = val || '';
  renderOneCListOnly();
}

function exportOneCExcel() {
  if (!lastOneCSummary || !rawResponse) return;
  const s = lastOneCSummary;
  const p = rawResponse.period;
  const sortedAgents = getSortedOneCAgents(s);

  let html = `
    <h2>Заказы из 1С — средний чек по агентам (${esc(p.start)} — ${esc(p.end)})</h2>
    <table>
      <tr><th>Показатель</th><th>Значение</th></tr>
      <tr><td>Общая сумма (₽)</td><td>${s.totalSum}</td></tr>
      <tr><td>Умерших (случаев)</td><td>${s.deceasedCount}</td></tr>
      <tr><td>Средний чек на умершего (₽)</td><td>${s.avgCheck}</td></tr>
      <tr><td>Похороны</td><td>${s.burialsCount}</td></tr>
      <tr><td>Кремации</td><td>${s.cremationsCount}</td></tr>
      <tr><td>Мероприятий (заказов)</td><td>${s.eventsCount}</td></tr>
    </table>
    <h3>Сводка по агентам</h3>
    <table>
      <tr><th>Агент</th><th>Команда</th><th>Умерших</th><th>Похороны</th><th>Кремации</th><th>Мероприятий</th><th>Средний чек (₽)</th><th>Сумма (₽)</th></tr>
      ${sortedAgents.map(a => `<tr><td>${esc(a.agent)}</td><td>${esc(a.team)}</td><td>${a.deceasedCount}</td><td>${a.burialsCount}</td><td>${a.cremationsCount}</td><td>${a.eventsCount}</td><td>${a.avgCheck}</td><td>${a.totalSum}</td></tr>`).join('')}
    </table>
    <h3>Детализация по умершим и заказам</h3>
    <table>
      <tr><th>Агент</th><th>Команда</th><th>Умерший</th><th>Тип</th><th>Кладбище / кремация</th><th>Заказов</th><th>Сумма по умершему (₽)</th><th>№ заказов</th></tr>
      ${sortedAgents.flatMap(a => (a.deceasedList || []).map(d => {
        const nos = (d.orders || []).map(o => o.orderNo).filter(Boolean).join(', ');
        return `<tr><td>${esc(a.agent)}</td><td>${esc(a.team)}</td><td>${esc(d.deceased)}</td><td>${d.isCremation ? 'Кремация' : 'Похороны'}</td><td>${esc(d.cemetery)}</td><td>${d.ordersCount || 1}</td><td>${d.sum}</td><td>${esc(nos)}</td></tr>`;
      })).join('')}
    </table>
  `;
  downloadHtmlExcel(`onec_sredniy_chek_${p.start}_${p.end}.xls`, html);
}

function renderOneCListOnly() {
  const listOut = document.getElementById('oneCAgentsListOut');
  if (!listOut || !lastOneCSummary) return;

  const agents = getSortedOneCAgents(lastOneCSummary);
  if (!agents.length) {
    listOut.innerHTML = '<div class="card" style="font-size:12px;color:var(--muted);">Нет данных из 1С за выбранный период или по условиям фильтра.</div>';
    return;
  }

  listOut.innerHTML = agents.map(a => {
    const isOpen = oneCExpandedAgents.has(a.key);
    const decHtml = isOpen
      ? `<div style="margin-top:10px;border-top:1px solid var(--border);padding-top:8px;">
          ${(a.deceasedList || []).map(d => {
            const dOpen = oneCExpandedDeceased.has(d.key);
            const badge = d.isCremation
              ? '<span style="font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(245,158,11,0.16);color:var(--amber);font-weight:700;margin-left:6px;">Кремация</span>'
              : '<span style="font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(56,189,248,0.15);color:var(--accent);font-weight:700;margin-left:6px;">Похороны</span>';
            const ordersHtml = dOpen
              ? `<div style="margin-top:6px;padding-left:10px;border-left:2px solid var(--accent);display:flex;flex-direction:column;gap:5px;">
                  ${(d.orders || []).map(o => `
                    <div style="font-size:11px;background:rgba(15,23,42,0.45);border:1px solid var(--border);border-radius:7px;padding:6px 8px;">
                      <div style="display:flex;justify-content:space-between;gap:8px;">
                        <span><b>№ ${esc(o.orderNo || '—')}</b>${o.ymd ? ' · ' + esc(o.ymd) : ''}${o.state ? ' · ' + esc(o.state) : ''}</span>
                        <b style="color:var(--green);">${fmtRubExact(o.sum)}</b>
                      </div>
                      ${(o.contractor || o.cemetery || o.burialDate) ? `<div style="color:var(--muted);margin-top:2px;">${o.contractor ? 'Контрагент: ' + esc(o.contractor) : ''}${o.cemetery ? (o.contractor ? ' · ' : '') + 'Кладбище: ' + esc(o.cemetery) : ''}${o.burialDate ? ' · Похороны: ' + esc(o.burialDate) : ''}</div>` : ''}
                      ${o.comment ? `<div style="color:var(--muted);margin-top:2px;">Комментарий: ${esc(o.comment)}</div>` : ''}
                    </div>
                  `).join('')}
                </div>`
              : '';

            return `<div style="border:1px solid var(--border);border-radius:9px;padding:7px 9px;margin-bottom:6px;background:var(--card-alt);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;" data-dkey="${esc(d.key)}" onclick="toggleOneCDeceasedExpand(this.dataset.dkey)">
                <div>
                  <span style="font-size:12px;font-weight:600;">${dOpen ? '▾' : '▸'} ${esc(d.deceased)}</span>
                  ${badge}
                  <div style="font-size:10px;color:var(--muted);margin-top:2px;">
                    Заказов: <b>${d.ordersCount || (d.orders ? d.orders.length : 1)}</b>${d.cemetery ? ' · ' + esc(d.cemetery) : ''}
                  </div>
                </div>
                <div style="font-size:13px;font-weight:700;color:var(--green);white-space:nowrap;">${fmtRub(d.sum)}</div>
              </div>
              ${ordersHtml}
            </div>`;
          }).join('')}
        </div>`
      : '';

    return `<div class="card">
      <div class="team-header" style="cursor:pointer;margin-bottom:6px;" data-akey="${esc(a.key)}" onclick="toggleOneCAgentExpand(this.dataset.akey)">
        <div>
          <div class="team-name">${isOpen ? '▾' : '▸'} ${esc(a.agent)}</div>
          <div style="font-size:11px;color:var(--muted);">
            ${esc(a.team)} · Умерших: <b>${a.deceasedCount}</b> · Похороны: <b>${a.burialsCount}</b> · Кремации: <b>${a.cremationsCount}</b> · Мероприятий: <b>${a.eventsCount}</b>
          </div>
        </div>
        <div style="text-align:right;">
          <div class="team-conv" style="color:var(--accent);">${fmtRub(a.avgCheck)}</div>
          <div style="font-size:10px;color:var(--muted);">ср. чек · Сумма: <b style="color:var(--green);">${fmtRub(a.totalSum)}</b></div>
        </div>
      </div>
      ${decHtml}
    </div>`;
  }).join('');
}

function renderOneCSection() {
  const sec = document.getElementById('oneCOrdersSection');
  if (!sec || !viewModel || !rawResponse) return;

  const rawOneC = rawResponse.oneC || rawResponse.oneCData || null;
  if (!rawOneC) {
    lastOneCSummary = {
      ok: true,
      totalSum: 0,
      deceasedCount: 0,
      burialsCount: 0,
      cremationsCount: 0,
      eventsCount: 0,
      avgCheck: 0,
      agents: [],
      sourceInfo: ''
    };
    sec.innerHTML = `
      <div class="acc-head" onclick="toggleAcc('accOneCBlock', this)">
        <div class="acc-left"><span>📦 Заказы из 1С — средний чек по агентам</span><span class="sb-head-meta">Ожидает выгрузку 1С</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body" id="accOneCBlock">
        <div class="card" style="font-size:12px;color:var(--muted);line-height:1.45;">
          Загрузите файл 1С (.xlsx или .csv) во вкладке <b>«Загрузка» → «1С (заказы)»</b>, чтобы увидеть средний чек на умершего, разбивку на похороны/кремации и детализацию по умершим и заказам.
        </div>
      </div>
    `;
    return;
  }

  if (rawOneC.ok === false) {
    sec.innerHTML = `
      <div class="acc-head" onclick="toggleAcc('accOneCBlock', this)">
        <div class="acc-left"><span>📦 Заказы из 1С</span><span class="sb-head-meta" style="color:var(--red);">Ошибка</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body" id="accOneCBlock">
        <div class="card" style="border-color:rgba(239,68,68,0.5);font-size:12px;color:var(--red);">${esc(rawOneC.error || 'Ошибка загрузки данных 1С')}</div>
      </div>
    `;
    return;
  }

  const s = buildOneCSummaryFromRaw(rawOneC, rawResponse.period);
  lastOneCSummary = s;

  sec.innerHTML = `
    <div class="acc-head" onclick="toggleAcc('accOneCBlock', this)">
      <div class="acc-left">
        <span>📦 Заказы из 1С — средний чек по агентам</span>
        <span class="sb-head-meta">${s.deceasedCount} умерших · ${s.eventsCount} зак.</span>
      </div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accOneCBlock">
      <div class="note-banner">
        📦 <b>1С (заказы)</b>${s.sourceInfo ? ' · ' + esc(s.sourceInfo) : ''} · Средний чек считается как <b>Сумма / Кол-во умерших</b>. Нажмите на агента, чтобы раскрыть список умерших и его заказы.
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Средний чек (1С)</div>
          <div class="kpi-val" style="color:var(--accent);font-size:19px;">${s.deceasedCount > 0 ? fmtRub(s.avgCheck) : '—'}</div>
          <div class="kpi-delta neu">на умершего</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Общая сумма (1С)</div>
          <div class="kpi-val" style="color:var(--green);font-size:19px;">${fmtRub(s.totalSum)}</div>
          <div class="kpi-delta neu">${s.eventsCount} заказов</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Умерших</div>
          <div class="kpi-val">${s.deceasedCount}</div>
          <div class="kpi-delta neu">уникальных случаев</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Похороны / Кремации</div>
          <div class="kpi-val" style="font-size:18px;">${s.burialsCount} / ${s.cremationsCount}</div>
          <div class="kpi-delta neu">по кладбищу/кремац.</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Мероприятий</div>
          <div class="kpi-val">${s.eventsCount}</div>
          <div class="kpi-delta neu">строк заказов 1С</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Агентов в сводке</div>
          <div class="kpi-val">${s.agents.length}</div>
          <div class="kpi-delta neu">с учётом фильтров</div>
        </div>
      </div>

      <div class="card" style="padding:10px;margin-bottom:10px;">
        <div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;">
          <input type="search" placeholder="Поиск по агенту, команде, ФИО умершего, № заказа, кладбищу..." value="${esc(oneCSearchQuery)}" oninput="onOneCSearch(this.value)" style="margin:0;">
          <select onchange="setOneCSort(this.value)" style="margin:0;padding:7px 9px;font-size:12px;">
            <option value="avgDesc" ${oneCSortMode === 'avgDesc' ? 'selected' : ''}>Сорт.: Ср. чек (убыв.)</option>
            <option value="sumDesc" ${oneCSortMode === 'sumDesc' ? 'selected' : ''}>Сорт.: Сумма (убыв.)</option>
            <option value="deceasedDesc" ${oneCSortMode === 'deceasedDesc' ? 'selected' : ''}>Сорт.: Умерших (убыв.)</option>
            <option value="nameAsc" ${oneCSortMode === 'nameAsc' ? 'selected' : ''}>Сорт.: Агент (А–Я)</option>
          </select>
        </div>
        <button class="btn secondary" onclick="exportOneCExcel()">📥 Скачать 1С в Excel</button>
      </div>

      <div id="oneCAgentsListOut"></div>
    </div>
  `;

  renderOneCListOnly();
}

function recomputeAndRenderAll() {
  if (!rawResponse) return;
  const ntLowSet = new Set([...gFilters.nonTarget].map(s => s.toLowerCase()));

  const deals = (rawResponse.deals || [])
    .filter(matchesGlobalFilters)
    .map(d => classifyDeal(d, ntLowSet));

  const prevDeals = (rawResponse.prevDeals || [])
    .filter(matchesGlobalFilters)
    .map(d => classifyDeal(d, ntLowSet));

  const teamsObj = {}, agentsObj = {}, stagesMap = {}, dailyMap = {};
  deals.forEach(r => {
    if (!teamsObj[r.team]) teamsObj[r.team] = { name: r.team, total: 0, target: 0, nonTarget: 0, success: 0, lost: 0, inWork: 0, arr: [], arrElig: 0 };
    if (!agentsObj[r.agent]) agentsObj[r.agent] = { name: r.agent, team: r.team, total: 0, target: 0, nonTarget: 0, success: 0, lost: 0, inWork: 0, arr: [], arrElig: 0 };
    const hasArr = r.arrMin !== null && r.arrMin !== undefined;
    [teamsObj[r.team], agentsObj[r.agent]].forEach(b => {
      b.total++;
      if (r.isNonTarget) b.nonTarget++;
      else {
        b.target++;
        if (r.isSuccess) b.success++;
        else if (r.isLostComp) b.lost++;
        else b.inWork++;
      }
      if (hasArr) b.arr.push(r.arrMin);
      if (r.svo !== 'Да' || hasArr) b.arrElig++;
    });

    stagesMap[r.stage] = (stagesMap[r.stage] || 0) + 1;
    if (!dailyMap[r.ymd]) dailyMap[r.ymd] = { date: r.ymd, total: 0, success: 0, lost: 0 };
    dailyMap[r.ymd].total++;
    if (r.isSuccess) dailyMap[r.ymd].success++;
    if (r.isLostComp) dailyMap[r.ymd].lost++;
  });

  const finGroup = (obj) => Object.values(obj).map(g => ({
    name: g.name, team: g.team || '', total: g.total, target: g.target, nonTarget: g.nonTarget,
    success: g.success, lost: g.lost, inWork: g.inWork,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    medArr: calcMedian(g.arr),
    arrFillPct: g.arrElig > 0 ? Math.round(g.arr.length / g.arrElig * 100) : null
  })).sort((a, b) => b.success - a.success || b.conv - a.conv);

  const nowTs = rawResponse.serverNowTs || Date.now();
  const { flags, flagCounts } = computeFlagsClient(deals, nowTs);

  const rawMonCur = (rawResponse.monuments && Array.isArray(rawResponse.monuments.orders))
    ? rawResponse.monuments.orders.filter(matchesMonumentsGlobalFilters)
    : [];
  const rawMonPrev = (rawResponse.prevMonuments && Array.isArray(rawResponse.prevMonuments.orders))
    ? rawResponse.prevMonuments.orders.filter(matchesMonumentsGlobalFilters)
    : [];
  const rosterForMon = rawResponse.meta ? rawResponse.meta.teamRoster : [];

  viewModel = {
    kpi: calcKpiClient(deals),
    prevKpi: calcKpiClient(prevDeals),
    monuments: calcMonumentsSummary(rawMonCur, rosterForMon),
    prevMonuments: calcMonumentsSummary(rawMonPrev, rosterForMon),
    teams: finGroup(teamsObj),
    agents: finGroup(agentsObj),
    stages: Object.keys(stagesMap).map(k => ({ name: k, count: stagesMap[k] })).sort((a, b) => b.count - a.count),
    daily: Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date)),
    districts: aggByFieldClient(deals, 'district', 'Не указан'),
    entryTypes: aggByFieldClient(deals, 'entryType', 'Не указан'),
    hospitals: aggByFieldClient(deals.filter(r => r.hospital !== 'Не указана'), 'hospital', 'Не указана'),
    hospitalDepts: aggByFieldClient(deals.filter(r => r.hospitalDept !== 'Не указано'), 'hospitalDept', 'Не указано'),
    morgues: aggByFieldClient(deals.filter(r => r.morgue !== 'Не указан'), 'morgue', 'Не указан'),
    crews: aggByFieldClient(deals.filter(r => r.crew !== 'Не указана'), 'crew', 'Не указана'),
    callSources: aggByFieldClient(deals.filter(r => r.callSource !== 'Не указан'), 'callSource', 'Не указан'),
    flags,
    flagCounts,
    deals,
    prevDeals
  };

  const p = rawResponse.period;
  const dutyWin = getDutyWindowBounds(dutyDayYmd);
  const tags = [];
  if (dutyTeam !== 'ALL') tags.push(`дежурная: ${dutyTeam}`);
  if (!gFilters.showDismissed) tags.push('без уволенных');
  if (gFilters.mmk === 'Да') tags.push('только ММК');
  if (gFilters.mmk === 'Нет') tags.push('Не ММК');
  if (gFilters.svo === 'Да') tags.push('только СВО');
  if (gFilters.svo === 'Нет') tags.push('Не СВО');
  if (gFilters.shift !== 'ALL') tags.push(gFilters.shift);
  const tagStr = tags.length ? ` · ${tags.join(', ')}` : '';

  const periodText = dutyWin
    ? `Сутки с 08:00 ${fmtRuDateShort(dutyDayYmd)} до 08:00 ${fmtRuDateShort(dutyWin.nextYmd)} (сравн. с сутками ${fmtRuDateShort(dutyWin.prevYmd)})`
    : `${p.start} — ${p.end} (сравн. с ${p.prevStart} — ${p.prevEnd})`;

  document.getElementById('periodLabel').textContent =
    `${periodText} · Записей: ${deals.length}${tagStr}`;

  const repLbl = document.getElementById('repPeriodLbl');
  if (repLbl) {
    repLbl.textContent = dutyWin
      ? `Сутки с 08:00 ${fmtRuDateShort(dutyDayYmd)} до 08:00 ${fmtRuDateShort(dutyWin.nextYmd)}`
      : `${p.start} — ${p.end}`;
  }

  syncReportSelectors();
  renderKpi(viewModel.kpi, viewModel.prevKpi);
  renderCharts(viewModel.daily, viewModel.stages);
  renderFlagsSection(viewModel.flags, viewModel.flagCounts);
  renderOverviewDealsSection();
  renderGroups('teamsList', viewModel.teams, false);
  renderGroups('agentsList', viewModel.agents, true);
  const teamsCountEl = document.getElementById('teamsCountLbl');
  if (teamsCountEl) teamsCountEl.textContent = `${viewModel.teams.length} к.`;
  const agentsCountEl = document.getElementById('agentsCountLbl');
  if (agentsCountEl) agentsCountEl.textContent = `${viewModel.agents.length} аг.`;
  renderMonumentsTab();
  renderOneCSection();
  renderSlice(activeSlice);
  if (window.LogistsModule) window.LogistsModule.refresh(false);
}

/* ===== ПОДРОБНЫЕ ОТЧЁТЫ (EXCEL + КОМПАКТНЫЙ PDF С ВОДЯНЫМ ЗНАКОМ ЛОГОТИПА) ===== */
function setReportScope(scope, btn) {
  reportScope = scope;
  document.querySelectorAll('#repScopeSeg .seg-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  syncReportSelectors();
}

function syncReportSelectors() {
  const wrap = document.getElementById('repEntityWrap');
  const sel = document.getElementById('repEntitySelect');
  if (!wrap || !sel || !viewModel) return;

  if (reportScope === 'all') {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'block';
  const prevVal = sel.value;

  if (reportScope === 'team') {
    const teams = viewModel.teams.map(t => t.name);
    sel.innerHTML = teams.length
      ? teams.map(t => `<option value="${esc(t)}" ${prevVal === t ? 'selected' : ''}>${esc(t)}</option>`).join('')
      : '<option value="">Нет команд за период</option>';
  } else if (reportScope === 'agent') {
    const agents = viewModel.agents
      .filter(a => a.name !== 'БЕЗ АГЕНТА')
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    sel.innerHTML = agents.length
      ? agents.map(a => `<option value="${esc(a.name)}" ${prevVal === a.name ? 'selected' : ''}>${esc(a.name)} (${esc(a.team)})</option>`).join('')
      : '<option value="">Нет агентов за период</option>';
  }
}

function buildReportDataModel() {
  if (!viewModel || !rawResponse) return null;
  const selEl = document.getElementById('repEntitySelect');
  const entityVal = selEl ? selEl.value : '';

  let deals = viewModel.deals;
  let prevDeals = viewModel.prevDeals;
  let monOrders = viewModel.monuments ? viewModel.monuments.orders.slice().reverse() : [];
  let prevMonOrders = viewModel.prevMonuments ? viewModel.prevMonuments.orders.slice().reverse() : [];
  let title = 'Сводный отчёт по всем командам';
  let subtitle = '';
  let teamBenchmark = null;

  if (reportScope === 'team') {
    if (!entityVal) { alert('Выберите команду'); return null; }
    deals = deals.filter(d => d.team === entityVal);
    prevDeals = prevDeals.filter(d => d.team === entityVal);
    monOrders = monOrders.filter(o => o.team === entityVal);
    prevMonOrders = prevMonOrders.filter(o => o.team === entityVal);
    title = `Отчёт по подразделению: ${entityVal}`;
  } else if (reportScope === 'agent') {
    if (!entityVal) { alert('Выберите агента'); return null; }
    const agObj = viewModel.agents.find(a => a.name === entityVal);
    const agTeam = agObj ? agObj.team : '';
    deals = deals.filter(d => d.agent === entityVal);
    prevDeals = prevDeals.filter(d => d.agent === entityVal);
    monOrders = monOrders.filter(o => o.agent === entityVal);
    prevMonOrders = prevMonOrders.filter(o => o.agent === entityVal);
    title = `Персональный отчёт агента: ${entityVal}`;
    subtitle = agTeam ? `Подразделение: ${agTeam}` : '';
    if (agTeam) {
      teamBenchmark = viewModel.teams.find(t => t.name === agTeam) || null;
    }
  }

  const monumentsRep = calcMonumentsSummary(monOrders, []);
  const prevMonumentsRep = calcMonumentsSummary(prevMonOrders, []);

  const kpi = calcKpiClient(deals);
  const prevKpi = calcKpiClient(prevDeals);

  const teamsObj = {}, agentsObj = {}, stagesMap = {};
  deals.forEach(r => {
    if (!teamsObj[r.team]) teamsObj[r.team] = { name: r.team, total: 0, target: 0, nonTarget: 0, success: 0, lost: 0, inWork: 0, arr: [], arrElig: 0 };
    if (!agentsObj[r.agent]) agentsObj[r.agent] = { name: r.agent, team: r.team, total: 0, target: 0, nonTarget: 0, success: 0, lost: 0, inWork: 0, arr: [], arrElig: 0 };
    const hasArr = r.arrMin !== null && r.arrMin !== undefined;
    [teamsObj[r.team], agentsObj[r.agent]].forEach(b => {
      b.total++;
      if (r.isNonTarget) b.nonTarget++;
      else {
        b.target++;
        if (r.isSuccess) b.success++;
        else if (r.isLostComp) b.lost++;
        else b.inWork++;
      }
      if (hasArr) b.arr.push(r.arrMin);
      if (r.svo !== 'Да' || hasArr) b.arrElig++;
    });
    stagesMap[r.stage] = (stagesMap[r.stage] || 0) + 1;
  });

  const fin = (obj) => Object.values(obj).map(g => ({
    name: g.name, team: g.team || '', total: g.total, target: g.target, nonTarget: g.nonTarget,
    success: g.success, lost: g.lost, inWork: g.inWork,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    medArr: calcMedian(g.arr),
    arrFillPct: g.arrElig > 0 ? Math.round(g.arr.length / g.arrElig * 100) : null
  })).sort((a, b) => b.success - a.success || b.conv - a.conv);

  const lostDeals = deals.filter(d => d.isLostComp);
  const compMap = {};
  lostDeals.forEach(d => {
    const k = d.competitor || 'Не указан';
    if (!compMap[k]) compMap[k] = { name: k, count: 0, arr: [] };
    compMap[k].count++;
    if (d.arrMin !== null && d.arrMin !== undefined) compMap[k].arr.push(d.arrMin);
  });
  const competitors = Object.values(compMap).map(c => ({
    name: c.name,
    count: c.count,
    share: lostDeals.length > 0 ? +(c.count / lostDeals.length * 100).toFixed(1) : 0,
    medArr: calcMedian(c.arr)
  })).sort((a, b) => b.count - a.count);

  const dispMap = {};
  deals.forEach(d => {
    const k = d.dispatcher || 'Не указан';
    if (!dispMap[k]) dispMap[k] = { name: k, total: 0, target: 0, success: 0, succNonSvo: 0, lost: 0, noDist: 0, noComp: 0, arrCnt: 0, arrElig: 0 };
    const g = dispMap[k];
    g.total++;
    if (!d.isNonTarget) {
      g.target++;
      if (d.isSuccess) {
        g.success++;
        if (d.svo !== 'Да') { g.succNonSvo++; if (d.district === 'Не указан') g.noDist++; }
      } else if (d.isLostComp) {
        g.lost++;
        if (d.competitor === 'Не указан') g.noComp++;
      }
    }
    const hasArr = d.arrMin !== null && d.arrMin !== undefined;
    if (hasArr) g.arrCnt++;
    if (d.svo !== 'Да' || hasArr) g.arrElig++;
  });
  const dispatchers = Object.values(dispMap).map(g => ({
    ...g,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    noDistPct: g.succNonSvo > 0 ? +(g.noDist / g.succNonSvo * 100).toFixed(1) : 0,
    arrFillPct: g.arrElig > 0 ? +(g.arrCnt / g.arrElig * 100).toFixed(1) : null
  })).sort((a, b) => b.total - a.total);

  const bucketOrder = ['До 15 мин', '16–30 мин', '31–60 мин', 'Более 60 мин', 'Нет замера (00:00)'];
  const bMap = {};
  bucketOrder.forEach(k => { bMap[k] = { name: k, total: 0, target: 0, success: 0, lost: 0 }; });
  const speedDeals = gFilters.svo === 'Да'
    ? deals
    : deals.filter(d => d.svo !== 'Да' || (d.arrMin !== null && d.arrMin !== undefined));
  speedDeals.forEach(d => {
    let k = 'Нет замера (00:00)';
    if (d.arrMin !== null && d.arrMin !== undefined) {
      if (d.arrMin <= 15) k = 'До 15 мин';
      else if (d.arrMin <= 30) k = '16–30 мин';
      else if (d.arrMin <= 60) k = '31–60 мин';
      else k = 'Более 60 мин';
    }
    const b = bMap[k];
    b.total++;
    if (!d.isNonTarget) {
      b.target++;
      if (d.isSuccess) b.success++;
      else if (d.isLostComp) b.lost++;
    }
  });
  const speedBuckets = bucketOrder.map(k => {
    const b = bMap[k];
    return { ...b, conv: b.target > 0 ? +(b.success / b.target * 100).toFixed(1) : 0 };
  });

  const { flags, flagCounts } = computeFlagsClient(deals, rawResponse.serverNowTs || Date.now());

  const filterNotes = [];
  if (dutyDayYmd) {
    const dw = getDutyWindowBounds(dutyDayYmd);
    filterNotes.push(`сутки дежурства: с 08:00 ${fmtRuDateShort(dutyDayYmd)} до 08:00 ${fmtRuDateShort(dw.nextYmd)}`);
  }
  if (dutyTeam !== 'ALL') filterNotes.push(`дежурная команда: ${dutyTeam}`);
  filterNotes.push(gFilters.showDismissed ? 'включая уволенных' : 'без уволенных');
  if (gFilters.mmk !== 'ALL') filterNotes.push(`ММК: ${gFilters.mmk}`);
  if (gFilters.svo !== 'ALL') filterNotes.push(`СВО: ${gFilters.svo}`);
  if (gFilters.shift !== 'ALL') filterNotes.push(`Смена: ${gFilters.shift}`);

  return {
    scope: reportScope,
    entityVal,
    title,
    subtitle,
    period: rawResponse.period,
    filterSummary: filterNotes.join(' · '),
    kpi,
    prevKpi,
    teamBenchmark,
    teams: fin(teamsObj),
    agents: fin(agentsObj),
    stages: Object.keys(stagesMap).map(k => ({ name: k, count: stagesMap[k] })).sort((a, b) => b.count - a.count),
    competitors,
    districts: aggByFieldClient(deals, 'district', 'Не указан'),
    entryTypes: aggByFieldClient(deals, 'entryType', 'Не указан'),
    hospitalDepts: aggByFieldClient(deals.filter(r => r.hospitalDept !== 'Не указано'), 'hospitalDept', 'Не указано'),
    dispatchers,
    speedBuckets,
    flags,
    flagCounts,
    deals,
    monuments: monumentsRep,
    prevMonuments: prevMonumentsRep
  };
}

function fmtDeltaPlain(cur, prev, suffix = '') {
  if (cur === null || prev === null || prev === undefined) return '—';
  const d = +(cur - prev).toFixed(1);
  if (d === 0) return `0${suffix}`;
  return `${d > 0 ? '+' : ''}${d}${suffix} (было ${prev}${suffix})`;
}

function exportDetailedExcel() {
  const rep = buildReportDataModel();
  if (!rep) return;

  const k = rep.kpi, pk = rep.prevKpi;
  let html = `
    <h2>${esc(rep.title)}</h2>
    <p>Период: <b>${esc(rep.period.start)} — ${esc(rep.period.end)}</b> (сравн. с ${esc(rep.period.prevStart)} — ${esc(rep.period.prevEnd)}) | Фильтры: ${esc(rep.filterSummary)}</p>
    ${rep.subtitle ? `<p>${esc(rep.subtitle)}</p>` : ''}
    <h3>1. Ключевые показатели</h3>
    <table>
      <tr><th>Показатель</th><th>Значение</th><th>Динамика к пред. периоду</th></tr>
      <tr><td>Всего заявок</td><td>${k.total}</td><td>${esc(fmtDeltaPlain(k.total, pk.total))}</td></tr>
      <tr><td>Целевые заявки</td><td>${k.target}</td><td>${esc(fmtDeltaPlain(k.target, pk.target))}</td></tr>
      <tr><td>Договоры (успех)</td><td>${k.success}</td><td>${esc(fmtDeltaPlain(k.success, pk.success))}</td></tr>
      <tr><td>Конверсия от целевых (%)</td><td>${k.conv}%</td><td>${esc(fmtDeltaPlain(k.conv, pk.conv, '%'))}</td></tr>
      <tr><td>Потери конкурентам</td><td>${k.lost}</td><td>${esc(fmtDeltaPlain(k.lost, pk.lost))}</td></tr>
      <tr><td>В работе / Нецелевые</td><td>${k.inWork} / ${k.nonTarget}</td><td>—</td></tr>
      <tr><td>Медиана доезда (мин)</td><td>${k.medArr !== null ? k.medArr + ' м' : '—'}</td><td>${esc(fmtDeltaPlain(k.medArr, pk.medArr, ' м'))}</td></tr>
      <tr><td>Заполненность замеров доезда (без СВО)</td><td>${k.arrFillPct !== null ? k.arrFillPct + '%' : '—'}</td><td>—</td></tr>
    </table>
  `;

  if (rep.scope === 'all' && rep.teams.length) {
    html += `<h3>2. Сводка по командам</h3><table>
      <tr><th>Команда</th><th>Всего</th><th>Целевых</th><th>Договоры</th><th>Конверсия (%)</th><th>Потери</th><th>В работе</th><th>Мед. доезд</th><th>Замеры (%)</th></tr>
      ${rep.teams.map(t => `<tr><td>${esc(t.name)}</td><td>${t.total}</td><td>${t.target}</td><td>${t.success}</td><td>${t.conv}</td><td>${t.lost}</td><td>${t.inWork}</td><td>${t.medArr ?? '—'}</td><td>${t.arrFillPct ?? '—'}</td></tr>`).join('')}
    </table>`;
  }

  if (rep.scope !== 'agent' && rep.agents.length) {
    html += `<h3>Рейтинг агентов</h3><table>
      <tr><th>Агент</th><th>Команда</th><th>Всего</th><th>Целевых</th><th>Договоры</th><th>Конверсия (%)</th><th>Потери</th><th>В работе</th><th>Мед. доезд</th><th>Замеры (%)</th></tr>
      ${rep.agents.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.team)}</td><td>${a.total}</td><td>${a.target}</td><td>${a.success}</td><td>${a.conv}</td><td>${a.lost}</td><td>${a.inWork}</td><td>${a.medArr ?? '—'}</td><td>${a.arrFillPct ?? '—'}</td></tr>`).join('')}
    </table>`;
  }

  if (rep.competitors.length) {
    html += `<h3>Потери конкурентам</h3><table>
      <tr><th>Конкурент</th><th>Потери</th><th>Доля потерь (%)</th><th>Мед. доезд (мин)</th></tr>
      ${rep.competitors.map(c => `<tr><td>${esc(c.name)}</td><td>${c.count}</td><td>${c.share}</td><td>${c.medArr ?? '—'}</td></tr>`).join('')}
    </table>`;
  }

  html += `<h3>Каналы входа</h3><table>
    <tr><th>Канал</th><th>Всего</th><th>Целевых</th><th>Договоры</th><th>Конверсия (%)</th><th>Потери</th></tr>
    ${rep.entryTypes.map(e => `<tr><td>${esc(e.name)}</td><td>${e.total}</td><td>${e.target}</td><td>${e.success}</td><td>${e.conv}</td><td>${e.lost}</td></tr>`).join('')}
  </table>`;

  html += `<h3>Районы</h3><table>
    <tr><th>Район</th><th>Всего</th><th>Договоры</th><th>Конверсия (%)</th><th>Потери</th><th>Ср. доезд (мин)</th></tr>
    ${rep.districts.map(d => `<tr><td>${esc(d.name)}</td><td>${d.total}</td><td>${d.success}</td><td>${d.conv}</td><td>${d.lost}</td><td>${d.avgArr ?? '—'}</td></tr>`).join('')}
  </table>`;

  if (rep.scope === 'all' && rep.dispatchers.length) {
    html += `<h3>Диспетчеры (качество ведения CRM)</h3><table>
      <tr><th>Диспетчер</th><th>Заявок</th><th>Конверсия (%)</th><th>Без района (% дог)</th><th>Без конкурента</th><th>Замер доезда (%)</th></tr>
      ${rep.dispatchers.map(d => `<tr><td>${esc(d.name)}</td><td>${d.total}</td><td>${d.conv}</td><td>${d.noDistPct}% (${d.noDist})</td><td>${d.noComp}</td><td>${d.arrFillPct ?? '—'}</td></tr>`).join('')}
    </table>`;
  }

  if (rep.scope === 'agent' && rep.deals.length) {
    html += `<h3>Реестр сделок агента (${rep.deals.length} шт.)</h3><table>
      <tr><th>ID</th><th>Дата</th><th>Стадия</th><th>Район</th><th>Канал входа</th><th>Доезд (мин)</th><th>Конкурент</th><th>СВО / ММК</th><th>Диспетчер</th></tr>
      ${rep.deals.map(d => `<tr><td>${esc(d.id)}</td><td>${esc(d.ymd)} ${esc(d.hour)}</td><td>${esc(d.stage)}</td><td>${esc(d.district)}</td><td>${esc(d.entryType)}</td><td>${d.arrMin ?? '—'}</td><td>${d.isLostComp ? esc(d.competitor) : '—'}</td><td>${d.svo === 'Да' ? 'СВО ' : ''}${d.mmk === 'Да' ? 'ММК' : ''}</td><td>${esc(d.dispatcher)}</td></tr>`).join('')}
    </table>`;
  }

  if (rep.monuments) {
    const mk = rep.monuments.kpi;
    const pmk = rep.prevMonuments ? rep.prevMonuments.kpi : { amount: 0, ordersCount: 0, monuments: 0, fences: 0, pfr: 0 };
    html += `<h3>Продажи памятников и оград (1С+памятники)</h3>
      <table>
        <tr><th>Показатель</th><th>Значение</th><th>Динамика к пред. периоду</th></tr>
        <tr><td>Выручка по памятникам и оградам (₽)</td><td>${mk.amount}</td><td>${esc(fmtDeltaPlain(mk.amount, pmk.amount, ' ₽'))}</td></tr>
        <tr><td>Заказов</td><td>${mk.ordersCount}</td><td>${esc(fmtDeltaPlain(mk.ordersCount, pmk.ordersCount))}</td></tr>
        <tr><td>Памятников (стел)</td><td>${mk.monuments}</td><td>${esc(fmtDeltaPlain(mk.monuments, pmk.monuments))}</td></tr>
        <tr><td>Оград</td><td>${mk.fences}</td><td>${esc(fmtDeltaPlain(mk.fences, pmk.fences))}</td></tr>
        <tr><td>ПФР</td><td>${mk.pfr}</td><td>${esc(fmtDeltaPlain(mk.pfr, pmk.pfr))}</td></tr>
      </table>`;

    if (rep.scope === 'all' && rep.monuments.teams.length) {
      html += `<h4>Памятники и ограды по командам</h4><table>
        <tr><th>Команда</th><th>Заказов</th><th>Памятники</th><th>Ограды</th><th>ПФР</th><th>Сумма (₽)</th></tr>
        ${rep.monuments.teams.map(t => `<tr><td>${esc(t.name)}</td><td>${t.ordersCount}</td><td>${t.monuments}</td><td>${t.fences}</td><td>${t.pfr}</td><td>${t.amount}</td></tr>`).join('')}
      </table>`;
    }

    if (rep.scope !== 'agent' && rep.monuments.activeAgents.length) {
      html += `<h4>Памятники и ограды по агентам</h4><table>
        <tr><th>Агент</th><th>Команда</th><th>Заказов</th><th>Памятники</th><th>Ограды</th><th>ПФР</th><th>Сумма (₽)</th></tr>
        ${rep.monuments.activeAgents.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.team)}</td><td>${a.ordersCount}</td><td>${a.monuments}</td><td>${a.fences}</td><td>${a.pfr}</td><td>${a.amount}</td></tr>`).join('')}
      </table>`;
    }

    if (rep.monuments.orders.length) {
      html += `<h4>Реестр заказов памятников и оград (${rep.monuments.orders.length} шт.)</h4><table>
        <tr><th>Дата</th><th>№ заказа</th><th>Агент</th><th>Команда</th><th>Менеджер</th><th>Памятник</th><th>Ограда</th><th>ПФР</th><th>Сумма (₽)</th></tr>
        ${rep.monuments.orders.map(o => `<tr><td>${esc(o.ymd)}</td><td>${esc(o.orderNo)}</td><td>${esc(o.agent)}</td><td>${esc(o.team)}</td><td>${esc(o.manager)}</td><td>${o.monuments}</td><td>${o.fences}</td><td>${o.pfr}</td><td>${o.amount}</td></tr>`).join('')}
      </table>`;
    }
  }

  const slug = rep.scope === 'all' ? 'vse_komandy' : normKeyClient(rep.entityVal).replace(/[^a-zа-я0-9]+/gi, '_').slice(0, 28);
  downloadHtmlExcel(`otchet_${slug}_${rep.period.start}_${rep.period.end}.xls`, html);
}

function openDetailedPdf() {
  const rep = buildReportDataModel();
  if (!rep) return;

  const win = window.open('', '_blank');
  if (!win) {
    alert('Разрешите всплывающие окна в браузере, чтобы сформировать PDF-отчёт.');
    return;
  }

  const k = rep.kpi, pk = rep.prevKpi;
  const nowStr = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const deltaBadge = (cur, prev, suffix = '', invert = false) => {
    if (cur === null || prev === null || prev === undefined) return '<span class="d-neu">—</span>';
    const diff = +(cur - prev).toFixed(1);
    if (diff === 0) return `<span class="d-neu">0${suffix}</span>`;
    const good = invert ? diff < 0 : diff > 0;
    return `<span class="${good ? 'd-pos' : 'd-neg'}">${diff > 0 ? '+' : ''}${diff}${suffix}</span>`;
  };

  const benchHtml = rep.teamBenchmark
    ? `<div class="bench-line">Средние показатели по подразделению <b>${esc(rep.teamBenchmark.name)}</b>: конверсия <b>${rep.teamBenchmark.conv}%</b>, медиана доезда <b>${rep.teamBenchmark.medArr !== null ? rep.teamBenchmark.medArr + ' мин' : '—'}</b>, замеров <b>${rep.teamBenchmark.arrFillPct !== null ? rep.teamBenchmark.arrFillPct + '%' : '—'}</b>.</div>`
    : '';

  const teamsSec = (rep.scope === 'all' && rep.teams.length) ? `
    <div class="sec">
      <h2>Показатели по командам</h2>
      <table>
        <thead><tr><th>Команда</th><th class="r">Всего</th><th class="r">Цел.</th><th class="r">Дог.</th><th class="r">Конв.</th><th class="r">Пот.</th><th class="r">Раб.</th><th class="r">Мед. доезд</th><th class="r">Замеры</th></tr></thead>
        <tbody>
          ${rep.teams.map(t => `<tr><td><b>${esc(t.name)}</b></td><td class="r">${t.total}</td><td class="r">${t.target}</td><td class="r pos">${t.success}</td><td class="r acc">${t.conv}%</td><td class="r neg">${t.lost}</td><td class="r">${t.inWork}</td><td class="r">${t.medArr !== null ? t.medArr + ' м' : '—'}</td><td class="r">${t.arrFillPct !== null ? t.arrFillPct + '%' : '—'}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>` : '';

  const agentsSec = (rep.scope !== 'agent' && rep.agents.length) ? `
    <div class="sec">
      <h2>Рейтинг агентов (${rep.agents.length} чел.)</h2>
      <table>
        <thead><tr><th>#</th><th>Агент</th>${rep.scope === 'all' ? '<th>Команда</th>' : ''}<th class="r">Всего</th><th class="r">Цел.</th><th class="r">Дог.</th><th class="r">Конв.</th><th class="r">Пот.</th><th class="r">Мед. доезд</th><th class="r">Замеры</th></tr></thead>
        <tbody>
          ${rep.agents.map((a, i) => `<tr><td class="mut">${i + 1}</td><td><b>${esc(a.name)}</b></td>${rep.scope === 'all' ? `<td class="mut">${esc(a.team)}</td>` : ''}<td class="r">${a.total}</td><td class="r">${a.target}</td><td class="r pos">${a.success}</td><td class="r acc">${a.conv}%</td><td class="r neg">${a.lost}</td><td class="r">${a.medArr !== null ? a.medArr + ' м' : '—'}</td><td class="r">${a.arrFillPct !== null ? a.arrFillPct + '%' : '—'}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>` : '';

  const compTable = rep.competitors.length ? `
    <table>
      <thead><tr><th>Конкурент</th><th class="r">Потери</th><th class="r">Доля</th><th class="r">Доезд</th></tr></thead>
      <tbody>${rep.competitors.map(c => `<tr><td>${esc(c.name)}</td><td class="r neg">${c.count}</td><td class="r">${c.share}%</td><td class="r">${c.medArr !== null ? c.medArr + ' м' : '—'}</td></tr>`).join('')}</tbody>
    </table>` : '<div class="empty-txt">Потерь конкурентам за период нет.</div>';

  const entryTable = `
    <table>
      <thead><tr><th>Канал входа</th><th class="r">Всего</th><th class="r">Дог.</th><th class="r">Конв.</th><th class="r">Пот.</th></tr></thead>
      <tbody>${rep.entryTypes.slice(0, 12).map(e => `<tr><td>${esc(e.name)}</td><td class="r">${e.total}</td><td class="r pos">${e.success}</td><td class="r acc">${e.conv}%</td><td class="r neg">${e.lost}</td></tr>`).join('')}</tbody>
    </table>`;

  const distTable = `
    <table>
      <thead><tr><th>Район</th><th class="r">Всего</th><th class="r">Дог.</th><th class="r">Конв.</th><th class="r">Пот.</th><th class="r">Ср. доезд</th></tr></thead>
      <tbody>${rep.districts.slice(0, 12).map(d => `<tr><td>${esc(d.name)}</td><td class="r">${d.total}</td><td class="r pos">${d.success}</td><td class="r acc">${d.conv}%</td><td class="r neg">${d.lost}</td><td class="r">${d.avgArr !== null ? d.avgArr + ' м' : '—'}</td></tr>`).join('')}</tbody>
    </table>`;

  const speedTable = `
    <table>
      <thead><tr><th>Интервал доезда</th><th class="r">Заявок</th><th class="r">Дог.</th><th class="r">Конв.</th><th class="r">Пот.</th></tr></thead>
      <tbody>${rep.speedBuckets.map(s => `<tr><td>${esc(s.name)}</td><td class="r">${s.total}</td><td class="r pos">${s.success}</td><td class="r acc">${s.conv}%</td><td class="r neg">${s.lost}</td></tr>`).join('')}</tbody>
    </table>`;

  const dispSec = (rep.scope === 'all' && rep.dispatchers.length) ? `
    <div class="sec">
      <h2>Диспетчеры (качество ведения CRM)</h2>
      <table>
        <thead><tr><th>Диспетчер</th><th class="r">Заявок</th><th class="r">Конв.</th><th class="r">Без района (без СВО)</th><th class="r">Без конк.</th><th class="r">Замеры доезда</th></tr></thead>
        <tbody>${rep.dispatchers.map(d => `<tr><td><b>${esc(d.name)}</b></td><td class="r">${d.total}</td><td class="r acc">${d.conv}%</td><td class="r">${d.noDistPct}% (${d.noDist})</td><td class="r">${d.noComp}</td><td class="r">${d.arrFillPct !== null ? d.arrFillPct + '%' : '—'}</td></tr>`).join('')}</tbody>
      </table>
    </div>` : '';

  const flagsSec = `
    <div class="sec">
      <h2>Контроль качества (красные флаги: ${rep.flags.length} шт.)</h2>
      <div class="rf-inline">
        <span>Зависли &gt; 24ч: <b>${rep.flagCounts.stuck}</b></span>
        <span>Без агента: <b>${rep.flagCounts.noAgent}</b></span>
        <span>Без конкурента: <b>${rep.flagCounts.noComp}</b></span>
        <span>Договор без района (без СВО): <b>${rep.flagCounts.noDist}</b></span>
      </div>
      ${rep.flags.length ? `<table>
        <thead><tr><th>Тип</th><th>ID</th><th>Дата</th><th>Агент</th><th>Диспетчер</th><th>Детали</th></tr></thead>
        <tbody>${rep.flags.slice(0, 35).map(f => `<tr><td>${esc(f.type)}</td><td>#${esc(f.id)}</td><td>${esc(f.ymd)}</td><td>${esc(f.agent)}</td><td>${esc(f.dispatcher)}</td><td>${esc(f.detail)}</td></tr>`).join('')}</tbody>
      </table>` : '<div class="empty-txt">Нарушений по выбранным фильтрам не зафиксировано.</div>'}
    </div>`;

  const mk = rep.monuments ? rep.monuments.kpi : { amount: 0, ordersCount: 0, monuments: 0, fences: 0, pfr: 0 };
  const pmk = rep.prevMonuments ? rep.prevMonuments.kpi : { amount: 0, ordersCount: 0, monuments: 0, fences: 0, pfr: 0 };
  const monumentsSec = rep.monuments ? `
    <div class="sec">
      <h2>Продажи памятников и оград</h2>
      <div class="rf-inline">
        <span>Выручка: <b class="pos">${fmtRub(mk.amount)}</b> (${deltaBadge(mk.amount, pmk.amount, ' ₽')})</span>
        <span>Заказов: <b>${mk.ordersCount}</b> (${deltaBadge(mk.ordersCount, pmk.ordersCount)})</span>
        <span>Памятников: <b class="acc">${mk.monuments}</b></span>
        <span>Оград: <b>${mk.fences}</b></span>
        <span>ПФР: <b>${mk.pfr}</b></span>
      </div>
      ${(rep.scope === 'all' && rep.monuments.teams.length) ? `
        <table>
          <thead><tr><th>Команда</th><th class="r">Заказов</th><th class="r">Памятники</th><th class="r">Ограды</th><th class="r">ПФР</th><th class="r">Сумма</th></tr></thead>
          <tbody>${rep.monuments.teams.map(t => `<tr><td><b>${esc(t.name)}</b></td><td class="r">${t.ordersCount}</td><td class="r acc">${t.monuments}</td><td class="r">${t.fences}</td><td class="r">${t.pfr}</td><td class="r pos">${fmtRub(t.amount)}</td></tr>`).join('')}</tbody>
        </table>` : ''}
      ${(rep.scope !== 'agent' && rep.monuments.activeAgents.length) ? `
        <table style="margin-top:5px;">
          <thead><tr><th>Агент</th>${rep.scope === 'all' ? '<th>Команда</th>' : ''}<th class="r">Заказов</th><th class="r">Памятники</th><th class="r">Ограды</th><th class="r">ПФР</th><th class="r">Сумма</th></tr></thead>
          <tbody>${rep.monuments.activeAgents.map(a => `<tr><td><b>${esc(a.name)}</b></td>${rep.scope === 'all' ? `<td class="mut">${esc(a.team)}</td>` : ''}<td class="r">${a.ordersCount}</td><td class="r acc">${a.monuments}</td><td class="r">${a.fences}</td><td class="r">${a.pfr}</td><td class="r pos">${fmtRub(a.amount)}</td></tr>`).join('')}</tbody>
        </table>` : ''}
      ${(rep.scope === 'agent' && rep.monuments.orders.length) ? `
        <table style="margin-top:5px;">
          <thead><tr><th>Дата</th><th>№ заказа</th><th>Менеджер</th><th class="r">Памятн.</th><th class="r">Ограды</th><th class="r">ПФР</th><th class="r">Сумма</th></tr></thead>
          <tbody>${rep.monuments.orders.map(o => `<tr><td>${esc(o.ymd)}</td><td>${esc(o.orderNo)}</td><td>${esc(o.manager)}</td><td class="r acc">${o.monuments}</td><td class="r">${o.fences}</td><td class="r">${o.pfr}</td><td class="r pos">${fmtRub(o.amount)}</td></tr>`).join('')}</tbody>
        </table>` : ''}
      ${(!rep.monuments.orders.length) ? '<div class="empty-txt">Продаж памятников и оград за выбранный период нет.</div>' : ''}
    </div>` : '';

  const dealsSec = (rep.scope === 'agent' && rep.deals.length) ? `
    <div class="sec">
      <h2>Реестр сделок агента за период (${rep.deals.length} шт.)</h2>
      <table>
        <thead><tr><th>ID</th><th>Дата</th><th>Стадия</th><th>Район</th><th>Вход</th><th class="r">Доезд</th><th>Конкурент</th><th>Метки</th></tr></thead>
        <tbody>${rep.deals.map(d => `<tr><td>#${esc(d.id)}</td><td>${esc(d.ymd)} ${esc(d.hour)}</td><td>${esc(d.stage)}</td><td>${esc(d.district)}</td><td>${esc(d.entryType)}</td><td class="r">${d.arrMin !== null ? d.arrMin + ' м' : '—'}</td><td>${d.isLostComp ? esc(d.competitor) : '—'}</td><td>${d.svo === 'Да' ? 'СВО ' : ''}${d.mmk === 'Да' ? 'ММК' : ''}</td></tr>`).join('')}</tbody>
      </table>
    </div>` : '';

  const docHtml = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>${esc(rep.title)} (${esc(rep.period.start)} — ${esc(rep.period.end)})</title>
  <style>
    @page { size: A4 portrait; margin: 11mm 12mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f172a; font-size: 9.5pt; line-height: 1.32; background: #ffffff;
    }
    .watermark {
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 420px; height: 420px; z-index: 0; pointer-events: none;
      display: flex; align-items: center; justify-content: center;
      -webkit-print-color-adjust: exact; print-color-adjust: exact;
    }
    .watermark img {
      width: 100%; height: 100%; object-fit: contain;
    }
    .page-wrap { position: relative; z-index: 1; }
    .toolbar {
      background: #0f172a; color: #f8fafc; padding: 10px 14px; display: flex;
      justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; border-radius: 8px;
    }
    .toolbar button {
      background: #38bdf8; color: #0f172a; border: none; padding: 7px 14px;
      border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer;
    }
    @media print {
      .toolbar { display: none !important; }
    }
    .rep-head {
      border-bottom: 2px solid #0284c7; padding-bottom: 7px; margin-bottom: 10px;
      display: flex; justify-content: space-between; align-items: flex-end; gap: 10px;
    }
    .rep-brand { font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: #0284c7; }
    .rep-head h1 { margin: 2px 0 0; font-size: 15pt; color: #0f172a; }
    .rep-meta { text-align: right; font-size: 8pt; color: #475569; }
    .filter-bar {
      background: rgba(241, 245, 249, 0.85); border: 1px solid #cbd5e1; border-radius: 6px;
      padding: 4px 8px; font-size: 8pt; color: #334155; margin-bottom: 10px;
    }
    .bench-line {
      background: rgba(224, 242, 254, 0.75); border-left: 3px solid #0284c7;
      padding: 5px 8px; font-size: 8.5pt; margin-bottom: 10px; color: #0f172a;
    }
    .kpi-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-bottom: 11px; }
    .k-box {
      border: 1px solid #cbd5e1; border-radius: 7px; padding: 6px 7px;
      background: rgba(255, 255, 255, 0.45);
    }
    .k-lbl { font-size: 7.2pt; color: #64748b; }
    .k-val { font-size: 13pt; font-weight: 700; margin: 1px 0; }
    .k-sub { font-size: 7pt; }
    .d-pos { color: #15803d; font-weight: 600; }
    .d-neg { color: #b91c1c; font-weight: 600; }
    .d-neu { color: #64748b; }
    .sec { margin-bottom: 11px; break-inside: avoid; }
    h2 {
      font-size: 10pt; margin: 0 0 5px; padding-bottom: 2px;
      border-bottom: 1px solid #e2e8f0; color: #0f172a;
    }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 11px; }
    table { width: 100%; border-collapse: collapse; font-size: 8pt; background: transparent; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 3.5px 5px; text-align: left; }
    th { background: rgba(241, 245, 249, 0.65); font-weight: 700; color: #334155; font-size: 7.5pt; }
    .r { text-align: right; }
    .pos { color: #15803d; font-weight: 700; }
    .neg { color: #b91c1c; font-weight: 700; }
    .acc { color: #0369a1; font-weight: 700; }
    .mut { color: #64748b; }
    .rf-inline { display: flex; flex-wrap: wrap; gap: 12px; font-size: 8pt; margin-bottom: 5px; color: #334155; }
    .empty-txt { font-size: 8pt; color: #64748b; font-style: italic; }
    .rep-foot {
      margin-top: 10px; padding-top: 5px; border-top: 1px solid #cbd5e1;
      font-size: 7.5pt; color: #64748b; display: flex; justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="watermark"><img src="data:image/png;base64,${WATERMARK_B64}" alt=""></div>
  <div class="page-wrap">
    <div class="toolbar">
      <span>Предпросмотр PDF — нажмите «Сохранить как PDF» в окне печати</span>
      <button onclick="window.print()">🖨 Сохранить PDF / Печать</button>
    </div>

    <div class="rep-head">
      <div>
        <div class="rep-brand">Агентская Аналитика</div>
        <h1>${esc(rep.title)}</h1>
        ${rep.subtitle ? `<div style="font-size:8.5pt;color:#475569;margin-top:2px;">${esc(rep.subtitle)}</div>` : ''}
      </div>
      <div class="rep-meta">
        <div>Период: <b>${esc(rep.period.start)} — ${esc(rep.period.end)}</b></div>
        <div>Сравнение: ${esc(rep.period.prevStart)} — ${esc(rep.period.prevEnd)}</div>
        <div>Сформировано: ${esc(nowStr)}</div>
      </div>
    </div>

    <div class="filter-bar">Условия выборки: <b>${esc(rep.filterSummary)}</b> · В работе: <b>${k.inWork}</b> · Нецелевых: <b>${k.nonTarget}</b></div>
    ${benchHtml}

    <div class="kpi-row">
      <div class="k-box"><div class="k-lbl">Всего заявок</div><div class="k-val">${k.total}</div><div class="k-sub">${deltaBadge(k.total, pk.total)}</div></div>
      <div class="k-box"><div class="k-lbl">Целевые заявки</div><div class="k-val">${k.target}</div><div class="k-sub">${deltaBadge(k.target, pk.target)}</div></div>
      <div class="k-box"><div class="k-lbl">Договоры</div><div class="k-val pos">${k.success}</div><div class="k-sub">${deltaBadge(k.success, pk.success)}</div></div>
      <div class="k-box"><div class="k-lbl">Конверсия (цел.)</div><div class="k-val acc">${k.conv}%</div><div class="k-sub">${deltaBadge(k.conv, pk.conv, '%')}</div></div>
      <div class="k-box"><div class="k-lbl">Потери конк.</div><div class="k-val neg">${k.lost}</div><div class="k-sub">${deltaBadge(k.lost, pk.lost, '', true)}</div></div>
      <div class="k-box"><div class="k-lbl">Мед. доезд (${k.arrFillPct !== null ? k.arrFillPct + '%' : '—'})</div><div class="k-val">${k.medArr !== null ? k.medArr + ' м' : '—'}</div><div class="k-sub">${deltaBadge(k.medArr, pk.medArr, ' м', true)}</div></div>
    </div>

    ${teamsSec}
    ${agentsSec}

    <div class="two-col">
      <div class="sec"><h2>Потери конкурентам (${rep.competitors.reduce((s, c) => s + c.count, 0)})</h2>${compTable}</div>
      <div class="sec"><h2>Скорость доезда и конверсия</h2>${speedTable}</div>
    </div>

    <div class="two-col">
      <div class="sec"><h2>Каналы поступления</h2>${entryTable}</div>
      <div class="sec"><h2>Распределение по районам</h2>${distTable}</div>
    </div>

    ${monumentsSec}
    ${dispSec}
    ${flagsSec}
    ${dealsSec}

    <div class="rep-foot">
      <span>Агентская Аналитика · Автоматический управленческий отчёт</span>
      <span>${esc(rep.period.start)} — ${esc(rep.period.end)}</span>
    </div>
  </div>
  <script>window.addEventListener('load', () => setTimeout(() => window.print(), 250));</script>
</body>
</html>`;

  win.document.open();
  win.document.write(docHtml);
  win.document.close();
}

/* ===== ОБЗОР ===== */
function deltaHtml(cur, prev, suffix = '', invert = false) {
  if (cur === null || prev === null || prev === undefined) return '<div class="kpi-delta neu">—</div>';
  const diff = +(cur - prev).toFixed(1);
  if (diff === 0) return `<div class="kpi-delta neu">0${suffix} к пред. пер.</div>`;
  const good = invert ? diff < 0 : diff > 0;
  const sign = diff > 0 ? '+' : '';
  return `<div class="kpi-delta ${good ? 'pos' : 'neg'}">${sign}${diff}${suffix} (было ${prev}${suffix})</div>`;
}

function renderKpi(k, p) {
  const arrMeta = k.arrFillPct !== null ? ` (${k.arrFillPct}% зам.)` : '';
  document.getElementById('kpiGrid').innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Всего заявок</div><div class="kpi-val">${k.total}</div>${deltaHtml(k.total, p.total)}</div>
    <div class="kpi-card"><div class="kpi-label">Целевые заявки</div><div class="kpi-val">${k.target}</div>${deltaHtml(k.target, p.target)}</div>
    <div class="kpi-card"><div class="kpi-label">Договоры (успех)</div><div class="kpi-val" style="color:var(--green)">${k.success}</div>${deltaHtml(k.success, p.success)}</div>
    <div class="kpi-card"><div class="kpi-label">Конверсия (цел.)</div><div class="kpi-val" style="color:var(--accent)">${k.conv}%</div>${deltaHtml(k.conv, p.conv, '%')}</div>
    <div class="kpi-card"><div class="kpi-label">Потери конкурентам</div><div class="kpi-val" style="color:var(--red)">${k.lost}</div>${deltaHtml(k.lost, p.lost, '', true)}</div>
    <div class="kpi-card"><div class="kpi-label">Медиана доезда${arrMeta}</div><div class="kpi-val">${k.medArr !== null ? k.medArr + ' м' : '—'}</div>${deltaHtml(k.medArr, p.medArr, ' м', true)}</div>
  `;
}

function renderCharts(daily, stages) {
  const dBox = document.getElementById('dailyChartBox');
  if (!daily || !daily.length) {
    dBox.innerHTML = '<div style="font-size:12px;color:var(--muted)">Нет данных за период по выбранным фильтрам</div>';
  } else {
    const maxVal = Math.max(...daily.map(d => d.total), 1);
    const labelStep = daily.length > 35 ? 3 : (daily.length > 20 ? 2 : 1);
    dBox.innerHTML = `<div style="overflow-x:auto;"><div style="display:flex;align-items:flex-end;gap:3px;height:134px;padding-top:10px;min-width:${Math.max(daily.length * 14, 240)}px;">` +
      daily.map((d, idx) => {
        const hTot = Math.round((d.total / maxVal) * 108);
        const hSuc = Math.round((d.success / maxVal) * 108);
        const showLbl = idx % labelStep === 0 || idx === daily.length - 1;
        return `<div title="${esc(d.date)}: всего ${d.total}, дог. ${d.success}, пот. ${d.lost}" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;">
          <div style="width:100%;max-width:16px;height:${hTot}px;background:rgba(56,189,248,0.28);border-radius:3px 3px 0 0;display:flex;align-items:flex-end;">
            <div style="width:100%;height:${hSuc}px;background:#22c55e;border-radius:3px 3px 0 0;"></div>
          </div>
          <div style="font-size:8px;color:var(--muted);margin-top:3px;height:10px;">${showLbl ? esc(d.date.slice(8)) : ''}</div>
        </div>`;
      }).join('') +
      `</div></div><div style="font-size:10px;color:var(--muted);margin-top:6px;">Зелёный — договоры, голубой фон — всего заявок</div>`;
  }

  const sBox = document.getElementById('stagesChartBox');
  if (!stages || !stages.length) {
    sBox.innerHTML = '<div style="font-size:12px;color:var(--muted)">Нет данных по стадиям</div>';
  } else {
    const tot = stages.reduce((a, b) => a + b.count, 0) || 1;
    sBox.innerHTML = stages.map(s => {
      const pct = (s.count / tot * 100).toFixed(1);
      return `<div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;margin-bottom:3px;">
          <span>${esc(s.name)}</span><span style="white-space:nowrap;"><b>${s.count}</b> (${pct}%)</span>
        </div>
        <div style="height:6px;background:var(--card-alt);border-radius:4px;overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:var(--accent);"></div>
        </div>
      </div>`;
    }).join('');
  }
}


/* ===== ДЕТАЛИЗАЦИЯ ВСЕХ ЗАЯВОК В РАЗДЕЛЕ «ОБЗОР» ===== */
let ovSelectedStages = new Set();
let ovStagesKnown = new Set();
let ovDealsSearchQuery = '';
let ovDealsViewMode = 'table'; // 'table' | 'agents'
let lastOvFilteredDeals = [];

function syncOvStageSelection(deals) {
  const presentStages = [...new Set((deals || []).map(d => d.stage || 'Без стадии'))].sort((a, b) => a.localeCompare(b, 'ru'));
  presentStages.forEach(st => {
    if (!ovStagesKnown.has(st)) {
      ovStagesKnown.add(st);
      ovSelectedStages.add(st);
    }
  });
  return presentStages;
}

function toggleOvStage(st) {
  if (ovSelectedStages.has(st)) ovSelectedStages.delete(st);
  else ovSelectedStages.add(st);
  renderOverviewDealsSection();
}

function setAllOvStages(selectAll) {
  if (!viewModel) return;
  const presentStages = [...new Set((viewModel.deals || []).map(d => d.stage || 'Без стадии'))];
  if (selectAll) {
    presentStages.forEach(st => ovSelectedStages.add(st));
  } else {
    ovSelectedStages.clear();
  }
  renderOverviewDealsSection();
}

function onOvDealsSearch(val) {
  ovDealsSearchQuery = val || '';
  renderOverviewDealsBody();
}

function setOvDealsView(mode, btn) {
  ovDealsViewMode = mode;
  document.querySelectorAll('#ovDealsSection .seg-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderOverviewDealsBody();
}

function getStagePillClass(d) {
  if (d.isSuccess) return 'ok';
  if (d.isLostComp) return 'lost';
  if (d.isNonTarget) return 'nt';
  return '';
}

function fmtDealDateTime(d) {
  const tm = d.timeHM || d.hour || '';
  return `${d.ymd} ${tm}`.trim();
}

function exportOverviewDealsExcel() {
  if (!lastOvFilteredDeals || !lastOvFilteredDeals.length) {
    alert('Нет сделок для выгрузки по текущим фильтрам.');
    return;
  }
  const head = '<table><tr><th>Дата и время заявки</th><th>ID</th><th>Агент</th><th>Команда</th><th>Название сделки</th><th>Текущая стадия</th><th>Конкурент</th><th>Район</th><th>Источник</th><th>Доезд (мин)</th><th>СВО</th><th>ММК</th><th>Диспетчер</th></tr>';
  const body = lastOvFilteredDeals.map(d => `<tr>
    <td>${esc(fmtDealDateTime(d))}</td>
    <td>${esc(d.id)}</td>
    <td>${esc(d.agent)}</td>
    <td>${esc(d.team)}</td>
    <td>${esc(d.dealName || ('Сделка #' + d.id))}</td>
    <td>${esc(d.stage)}</td>
    <td>${esc(d.competitor || 'Нет')}</td>
    <td>${esc(d.district)}</td>
    <td>${esc(d.entryType)}</td>
    <td>${d.arrMin !== null && d.arrMin !== undefined ? d.arrMin : '—'}</td>
    <td>${esc(d.svo)}</td>
    <td>${esc(d.mmk)}</td>
    <td>${esc(d.dispatcher)}</td>
  </tr>`).join('') + '</table>';
  const p = rawResponse ? rawResponse.period : { start: 'period', end: '' };
  downloadHtmlExcel(`sdelki_obzor_${p.start}_${p.end}.xls`, head + body);
}

function renderOverviewDealsSection() {
  const chipsBox = document.getElementById('ovStageChipsBox');
  if (!chipsBox || !viewModel) return;

  const allDeals = viewModel.deals || [];
  const presentStages = syncOvStageSelection(allDeals);

  if (!presentStages.length) {
    chipsBox.innerHTML = '<span style="font-size:11px;color:var(--muted);">Нет заявок за выбранный период</span>';
  } else {
    chipsBox.innerHTML = presentStages.map(st => {
      const isOn = ovSelectedStages.has(st);
      const cnt = allDeals.filter(d => (d.stage || 'Без стадии') === st).length;
      return `<button type="button" class="ov-st-chip ${isOn ? '' : 'off'}" data-st="${esc(st)}" onclick="toggleOvStage(this.dataset.st)">
        <span>${esc(st)} (${cnt})</span>
        <span>${isOn ? '×' : '+'}</span>
      </button>`;
    }).join('');
  }

  renderOverviewDealsBody();
}

function renderOverviewDealsBody() {
  const out = document.getElementById('ovDealsOut');
  const shownLbl = document.getElementById('ovDealsShownLbl');
  const countBadge = document.getElementById('ovDealsCountBadge');
  if (!out || !viewModel) return;

  const allDeals = (viewModel.deals || []).slice().sort((a, b) => (b.recTs || 0) - (a.recTs || 0));
  const q = normKeyClient(ovDealsSearchQuery);

  const filtered = allDeals.filter(d => {
    const st = d.stage || 'Без стадии';
    if (!ovSelectedStages.has(st)) return false;
    if (!q) return true;
    return normKeyClient(d.id).includes(q) ||
      normKeyClient(d.agent).includes(q) ||
      normKeyClient(d.team).includes(q) ||
      normKeyClient(d.dealName).includes(q) ||
      normKeyClient(d.stage).includes(q) ||
      normKeyClient(d.district).includes(q) ||
      normKeyClient(d.entryType).includes(q) ||
      normKeyClient(d.competitor).includes(q) ||
      normKeyClient(d.dispatcher).includes(q) ||
      (d.svo === 'Да' && 'сво'.includes(q)) ||
      (d.mmk === 'Да' && 'ммк'.includes(q));
  });

  lastOvFilteredDeals = filtered;
  if (countBadge) countBadge.textContent = `${filtered.length} шт.`;
  if (shownLbl) shownLbl.textContent = `Показано сделок в таблице: ${filtered.length} из ${allDeals.length}`;

  if (!filtered.length) {
    out.innerHTML = '<div style="font-size:12px;color:var(--muted);padding:10px 0;">Нет заявок по выбранным стадиям или поисковому запросу.</div>';
    return;
  }

  if (ovDealsViewMode === 'agents') {
    const byAgent = {};
    filtered.forEach(d => {
      const ag = d.agent || 'БЕЗ АГЕНТА';
      if (!byAgent[ag]) byAgent[ag] = { agent: ag, team: d.team || '', items: [] };
      byAgent[ag].items.push(d);
    });
    const groups = Object.values(byAgent).sort((a, b) => {
      if (a.agent === 'БЕЗ АГЕНТА') return 1;
      if (b.agent === 'БЕЗ АГЕНТА') return -1;
      return b.items.length - a.items.length || a.agent.localeCompare(b.agent, 'ru');
    });

    out.innerHTML = groups.map(g => {
      const suc = g.items.filter(x => x.isSuccess).length;
      const lost = g.items.filter(x => x.isLostComp).length;
      const rowsHtml = g.items.map(d => {
        const titleTxt = d.dealName ? esc(d.dealName) : `<span style="color:var(--muted);">Сделка #${esc(d.id)}</span>`;
        const compTxt = (d.competitor && d.competitor !== 'Не указан') ? esc(d.competitor) : 'Нет';
        return `<tr>
          <td style="white-space:nowrap;">${esc(fmtDealDateTime(d))}</td>
          <td>${titleTxt}${d.svo === 'Да' ? '<span class="svo-tag">СВО</span>' : ''}</td>
          <td><span class="st-pill ${getStagePillClass(d)}">${esc(d.stage)}</span></td>
          <td style="color:${compTxt !== 'Нет' ? 'var(--red)' : 'var(--muted)'};">${compTxt}</td>
          <td>${esc(d.district)}</td>
          <td>${esc(d.entryType)}</td>
        </tr>`;
      }).join('');

      return `<div style="border:1px solid var(--border);border-radius:10px;padding:8px 10px;margin-bottom:8px;background:rgba(15,23,42,0.45);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <div>
            <b style="font-size:13px;">${esc(g.agent)}</b>
            <span style="font-size:11px;color:var(--muted);margin-left:6px;">${esc(g.team)}</span>
          </div>
          <div style="font-size:11px;">
            Заявок: <b>${g.items.length}</b> · Договоры: <b style="color:var(--green)">${suc}</b> · Потери: <b style="color:var(--red)">${lost}</b>
          </div>
        </div>
        <div class="hm-wrap" style="max-height:280px;">
          <table class="ov-deals-table">
            <thead>
              <tr>
                <th>Дата и время</th>
                <th>Название сделки / ID</th>
                <th>Текущая стадия</th>
                <th>Конкурент</th>
                <th>Район</th>
                <th>Источник</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>`;
    }).join('');
    return;
  }

  const shownRows = filtered.slice(0, 200).map(d => {
    const titleTxt = d.dealName
      ? `${esc(d.dealName)} <span style="color:var(--muted);font-size:10px;">(#${esc(d.id)})</span>`
      : `Сделка #${esc(d.id)}`;
    const compTxt = (d.competitor && d.competitor !== 'Не указан') ? esc(d.competitor) : 'Нет';
    return `<tr>
      <td style="white-space:nowrap;">${esc(fmtDealDateTime(d))}</td>
      <td><b>${esc(d.agent)}</b></td>
      <td>${titleTxt}${d.svo === 'Да' ? '<span class="svo-tag">СВО</span>' : ''}${d.mmk === 'Да' ? ' <b style="color:var(--accent);font-size:10px;">ММК</b>' : ''}</td>
      <td><span class="st-pill ${getStagePillClass(d)}">${esc(d.stage)}</span></td>
      <td style="color:${compTxt !== 'Нет' ? 'var(--red)' : 'var(--muted)'};">${compTxt}</td>
      <td>${esc(d.district)}</td>
      <td>${esc(d.entryType)}</td>
    </tr>`;
  }).join('');

  out.innerHTML = `
    <div class="hm-wrap" style="max-height:460px;">
      <table class="ov-deals-table">
        <thead>
          <tr>
            <th>Дата и время заявки</th>
            <th>Агент</th>
            <th>Название сделки</th>
            <th>Текущая стадия</th>
            <th>Конкурент</th>
            <th>Район</th>
            <th>Источник</th>
          </tr>
        </thead>
        <tbody>${shownRows}</tbody>
      </table>
    </div>
    ${filtered.length > 200 ? `<div style="font-size:11px;color:var(--muted);margin-top:6px;">Показаны первые 200 строк из ${filtered.length}. Полный список доступен в Excel.</div>` : ''}
  `;
}

function selectFlagFilter(code, expand) {
  activeFlagType = code;
  if (expand) {
    document.getElementById('accFlagsList').classList.remove('collapsed');
    document.getElementById('flagsAccHead').classList.remove('collapsed');
  }
  if (viewModel) renderFlagsSection(viewModel.flags, viewModel.flagCounts);
}

function renderFlagsSection(flags, counts) {
  const total = flags.length;
  const badge = document.getElementById('flagsBadge');
  badge.textContent = String(total);
  badge.className = 'badge' + (total === 0 ? ' ok' : '');

  document.getElementById('flagsSummary').innerHTML = `
    <div class="rf-card ${activeFlagType === 'stuck' ? 'active' : ''}" onclick="selectFlagFilter(activeFlagType==='stuck'?'ALL':'stuck', true)">
      <div class="rf-lbl">Зависли > 24 ч</div>
      <div class="rf-num" style="color:${counts.stuck ? 'var(--red)' : 'var(--green)'}">${counts.stuck}</div>
    </div>
    <div class="rf-card ${activeFlagType === 'noAgent' ? 'active' : ''}" onclick="selectFlagFilter(activeFlagType==='noAgent'?'ALL':'noAgent', true)">
      <div class="rf-lbl">Без агента</div>
      <div class="rf-num" style="color:${counts.noAgent ? 'var(--red)' : 'var(--green)'}">${counts.noAgent}</div>
    </div>
    <div class="rf-card ${activeFlagType === 'noComp' ? 'active' : ''}" onclick="selectFlagFilter(activeFlagType==='noComp'?'ALL':'noComp', true)">
      <div class="rf-lbl">Без конкурента</div>
      <div class="rf-num" style="color:${counts.noComp ? 'var(--red)' : 'var(--green)'}">${counts.noComp}</div>
    </div>
    <div class="rf-card ${activeFlagType === 'noDist' ? 'active' : ''}" onclick="selectFlagFilter(activeFlagType==='noDist'?'ALL':'noDist', true)">
      <div class="rf-lbl">Договор без района (без СВО)</div>
      <div class="rf-num" style="color:${counts.noDist ? 'var(--red)' : 'var(--green)'}">${counts.noDist}</div>
    </div>
  `;

  document.getElementById('flagsAccTitle').textContent = `Список проблемных заявок (${total} шт.)`;

  const chips = [
    { code: 'ALL', label: `Все (${total})` },
    { code: 'stuck', label: `Зависли (${counts.stuck})` },
    { code: 'noAgent', label: `Без агента (${counts.noAgent})` },
    { code: 'noComp', label: `Без конкурента (${counts.noComp})` },
    { code: 'noDist', label: `Без района (${counts.noDist})` }
  ];
  document.getElementById('flagsFilterChips').innerHTML = chips.map(c =>
    `<button class="chip ${activeFlagType === c.code ? 'active' : ''}" onclick="selectFlagFilter('${c.code}', false)">${esc(c.label)}</button>`
  ).join('');

  const shown = (activeFlagType === 'ALL' ? flags : flags.filter(f => f.code === activeFlagType)).slice(0, 120);
  const box = document.getElementById('flagsList');
  if (!shown.length) {
    box.innerHTML = '<div style="font-size:12px; color:var(--green);">Проблемных заявок в этой категории нет</div>';
    return;
  }
  box.innerHTML = shown.map(f => `
    <div class="flag-item">
      <div class="flag-top"><span>${esc(f.type)} · #${esc(f.id)}</span><span>${esc(f.agent)}</span></div>
      <div class="flag-sub">${esc(f.ymd)} — ${esc(f.detail)} · Дисп.: ${esc(f.dispatcher)}</div>
    </div>
  `).join('');
}

/* ===== КОМАНДЫ И АГЕНТЫ ===== */
function fillColorClass(pct) {
  if (pct === null || pct === undefined) return 'neu';
  if (pct >= 65) return 'pos';
  if (pct >= 40) return 'warn';
  return 'neg';
}

function renderGroups(containerId, list, showTeam) {
  const box = document.getElementById(containerId);
  if (!list || !list.length) {
    box.innerHTML = '<div class="card">Нет данных за период по выбранным фильтрам</div>';
    return;
  }
  box.innerHTML = list.map(g => `
    <div class="card">
      <div class="team-header">
        <div>
          <div class="team-name">${esc(g.name)}</div>
          <div style="font-size:11px; color:var(--muted);">
            ${showTeam ? esc(g.team) + ' · ' : ''}Доезд: ${g.medArr !== null ? g.medArr + ' м' : '—'} · Замеров: <span class="${fillColorClass(g.arrFillPct)}"><b>${g.arrFillPct !== null ? g.arrFillPct + '%' : '—'}</b></span>
          </div>
        </div>
        <div class="team-conv">${g.conv}%</div>
      </div>
      <div class="metrics-line">
        <div class="m-box"><span>Всего / Цел</span><strong>${g.total} / ${g.target}</strong></div>
        <div class="m-box"><span>Договоры</span><strong style="color:var(--green)">${g.success}</strong></div>
        <div class="m-box"><span>Потери</span><strong style="color:var(--red)">${g.lost}</strong></div>
        <div class="m-box"><span>Раб / Нецел</span><strong>${g.inWork} / ${g.nonTarget}</strong></div>
      </div>
    </div>
  `).join('');
}

function renderAggCards(list, showSpeed) {
  if (!list || !list.length) return '<div class="card">Нет данных за выбранный период</div>';
  return list.map(item => `
    <div class="card">
      <div class="team-header"><div class="team-name">${esc(item.name)}</div><div class="team-conv">${item.conv}%</div></div>
      <div class="metrics-line">
        <div class="m-box"><span>Всего</span><strong>${item.total}</strong></div>
        <div class="m-box"><span>Успешно</span><strong style="color:var(--green)">${item.success}</strong></div>
        <div class="m-box"><span>Потери</span><strong style="color:var(--red)">${item.lost}</strong></div>
        <div class="m-box"><span>${showSpeed ? 'Ср. доезд' : 'Мед. доезд'}</span><strong>${(showSpeed ? item.avgArr : item.medArr) !== null ? (showSpeed ? item.avgArr : item.medArr) + ' м' : '—'}</strong></div>
      </div>
    </div>
  `).join('');
}

/* ===== ДИСПЕТЧЕРЫ ===== */
function exportDispatchersExcel() {
  if (!lastDispRows || !lastDispRows.length) return;
  const head = '<table><tr><th>Диспетчер</th><th>Заявок</th><th>СВО</th><th>Целевых</th><th>Договоры</th><th>Конверсия (%)</th><th>Потери</th><th>Без района (шт, без СВО)</th><th>Без района (% дог)</th><th>Потери без конк.</th><th>Заполнен доезд (%, без СВО)</th></tr>';
  const body = lastDispRows.map(r =>
    `<tr><td>${esc(r.name)}</td><td>${r.total}</td><td>${r.svoCnt}</td><td>${r.target}</td><td>${r.success}</td><td>${r.conv}</td><td>${r.lost}</td><td>${r.noDist}</td><td>${r.noDistPct}</td><td>${r.noComp}</td><td>${r.arrFillPct !== null ? r.arrFillPct : '—'}</td></tr>`
  ).join('') + '</table>';
  const p = rawResponse ? rawResponse.period : { start: 'period', end: '' };
  downloadHtmlExcel(`dispatchers_${p.start}_${p.end}.xls`, head + body);
}

function renderDispatchersSlice() {
  const box = document.getElementById('sliceContent');
  const deals = viewModel.deals || [];
  if (!deals.length) {
    box.innerHTML = '<div class="card">Нет данных за выбранный период</div>';
    return;
  }

  const map = {};
  deals.forEach(d => {
    const key = d.dispatcher || 'Не указан';
    if (!map[key]) {
      map[key] = { name: key, total: 0, svoCnt: 0, target: 0, success: 0, succNonSvo: 0, lost: 0, noDist: 0, noComp: 0, arrCnt: 0, arrElig: 0 };
    }
    const g = map[key];
    g.total++;
    if (d.svo === 'Да') g.svoCnt++;
    if (!d.isNonTarget) {
      g.target++;
      if (d.isSuccess) {
        g.success++;
        if (d.svo !== 'Да') {
          g.succNonSvo++;
          if (d.district === 'Не указан') g.noDist++;
        }
      } else if (d.isLostComp) {
        g.lost++;
        if (d.competitor === 'Не указан') g.noComp++;
      }
    }
    const hasArr = d.arrMin !== null && d.arrMin !== undefined;
    if (hasArr) g.arrCnt++;
    if (d.svo !== 'Да' || hasArr) g.arrElig++;
  });

  const rows = Object.values(map).map(g => ({
    ...g,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    noDistPct: g.succNonSvo > 0 ? +(g.noDist / g.succNonSvo * 100).toFixed(1) : 0,
    arrFillPct: g.arrElig > 0 ? +(g.arrCnt / g.arrElig * 100).toFixed(1) : null
  })).sort((a, b) => b.total - a.total);

  lastDispRows = rows;

  const tblRows = rows.map(r => {
    const distCls = r.noDistPct >= 25 ? 'neg' : (r.noDistPct >= 12 ? 'warn' : 'pos');
    const arrCls = fillColorClass(r.arrFillPct);
    return `<tr>
      <th class="hm-sticky" title="${esc(r.name)}">${esc(r.name)}</th>
      <td class="ct-cell"><b>${r.total}</b></td>
      <td class="ct-cell" style="color:var(--accent);font-weight:700;">${r.conv}%</td>
      <td class="ct-cell ${distCls}" style="font-weight:700;">${r.noDistPct}% (${r.noDist})</td>
      <td class="ct-cell ${r.noComp > 0 ? 'neg' : 'zero'}">${r.noComp}</td>
      <td class="ct-cell ${arrCls}" style="font-weight:700;">${r.arrFillPct !== null ? r.arrFillPct + '%' : '—'}</td>
    </tr>`;
  }).join('');

  const cardsHtml = rows.map(r => {
    const distCls = r.noDistPct >= 25 ? 'neg' : (r.noDistPct >= 12 ? 'warn' : 'pos');
    const arrCls = fillColorClass(r.arrFillPct);
    return `
      <div class="card">
        <div class="team-header">
          <div>
            <div class="team-name">${esc(r.name)}</div>
            <div style="font-size:11px;color:var(--muted);">Заявок: ${r.total} (СВО: ${r.svoCnt}) · Договоры: ${r.success} · Потери: ${r.lost}</div>
          </div>
          <div class="team-conv">${r.conv}%</div>
        </div>
        <div class="metrics-line">
          <div class="m-box"><span>Без района</span><strong class="${distCls}">${r.noDistPct}% (${r.noDist})</strong></div>
          <div class="m-box"><span>Без конк.</span><strong class="${r.noComp > 0 ? 'neg' : 'pos'}">${r.noComp}</strong></div>
          <div class="m-box"><span>Замер доезда</span><strong class="${arrCls}">${r.arrFillPct !== null ? r.arrFillPct + '%' : '—'}</strong></div>
          <div class="m-box"><span>Договоры</span><strong style="color:var(--green)">${r.success}</strong></div>
        </div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="note-banner">
      ℹ️ Контроль качества ведения CRM по сменам диспетчеров. Заявки <b>СВО</b> исключены из расчёта пропусков района и незаполненных замеров доезда.
    </div>
    <div class="acc-head" onclick="toggleAcc('accDispTable', this)">
      <div class="acc-left"><span>👩‍💻 Сводная таблица диспетчеров</span><span class="sb-head-meta">${rows.length} чел.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accDispTable">
      <div class="card" style="padding:10px;">
        <div class="hm-wrap">
          <table class="hm-table">
            <thead>
              <tr>
                <th class="hm-sticky">Диспетчер</th>
                <th>Заявок</th>
                <th>Конв.</th>
                <th>Без района</th>
                <th>Без конк.</th>
                <th>Доезд заполн.</th>
              </tr>
            </thead>
            <tbody>${tblRows}</tbody>
          </table>
        </div>
        <button class="btn secondary" onclick="exportDispatchersExcel()">📥 Скачать в Excel</button>
      </div>
    </div>

    <div class="acc-head collapsed" onclick="toggleAcc('accDispCards', this)">
      <div class="acc-left"><span>Карточки диспетчеров</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body collapsed" id="accDispCards">${cardsHtml}</div>
  `;
}

/* ===== КОНКУРЕНТЫ ===== */
function exportCompetitorsExcel() {
  if (!lastCompRows || !lastCompRows.rows.length) return;
  const h = lastCompRows;
  const headerRow = '<table><tr><th>Конкурент</th><th>Потери</th><th>Доля потерь (%)</th><th>Мед. доезд (мин)</th></tr>';
  const bodyRows = h.rows.map(r =>
    `<tr><td>${esc(r.name)}</td><td>${r.count}</td><td>${r.share}</td><td>${r.medArr !== null ? r.medArr : '—'}</td></tr>`
  ).join('');
  const footRow = `<tr><td><b>ИТОГО</b></td><td><b>${h.total}</b></td><td><b>100.0</b></td><td><b>${h.totalMedArr !== null ? h.totalMedArr : '—'}</b></td></tr></table>`;
  const p = rawResponse ? rawResponse.period : { start: 'period', end: '' };
  downloadHtmlExcel(`competitors_${p.start}_${p.end}.xls`, headerRow + bodyRows + footRow);
}

function renderCompetitorsSlice() {
  const box = document.getElementById('sliceContent');
  if (!viewModel) return;
  const subset = (viewModel.deals || []).filter(d => d.isLostComp);

  if (!subset.length) {
    box.innerHTML = '<div class="card">В выбранном периоде потерь конкурентам нет.</div>';
    return;
  }

  const map = {};
  const allArr = [];
  subset.forEach(d => {
    const key = d.competitor || 'Не указан';
    if (!map[key]) map[key] = { name: key, count: 0, arr: [] };
    map[key].count++;
    if (d.arrMin !== null && d.arrMin !== undefined) {
      map[key].arr.push(d.arrMin);
      allArr.push(d.arrMin);
    }
  });

  const total = subset.length;
  const rows = Object.values(map)
    .map(g => ({
      name: g.name,
      count: g.count,
      share: total > 0 ? +(g.count / total * 100).toFixed(1) : 0,
      medArr: calcMedian(g.arr)
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ru'));

  const totalMedArr = calcMedian(allArr);
  lastCompRows = { rows, total, totalMedArr };
  const maxCnt = Math.max(...rows.map(r => r.count), 1);

  const barsHtml = rows.map(r => {
    const widthPct = Math.max(4, +(r.count / maxCnt * 100).toFixed(1));
    const barBg = r.name === 'Не указан'
      ? 'linear-gradient(90deg, #b91c1c, #ef4444)'
      : 'linear-gradient(90deg, #0284c7, #38bdf8)';
    return `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:12px;margin-bottom:4px;">
          <span style="font-weight:600;">${esc(r.name)}</span>
          <span style="white-space:nowrap;color:var(--muted);"><b style="color:var(--text);">${r.count}</b> (${r.share}%)</span>
        </div>
        <div style="height:18px;background:var(--card-alt);border-radius:6px;overflow:hidden;">
          <div style="width:${widthPct}%;height:100%;background:${barBg};border-radius:6px;"></div>
        </div>
      </div>
    `;
  }).join('');

  const tableRowsHtml = rows.map(r => `
    <tr>
      <th class="hm-sticky" title="${esc(r.name)}">${esc(r.name)}</th>
      <td class="ct-cell" style="font-weight:700;">${r.count}</td>
      <td class="ct-cell" style="color:var(--accent);font-weight:700;">${r.share}%</td>
      <td class="ct-cell" style="color:var(--muted);">${r.medArr !== null ? r.medArr + ' м' : '—'}</td>
    </tr>
  `).join('');

  box.innerHTML = `
    <div class="note-banner">
      ℹ️ Учтены все потери конкурентам (стадия «Работают с конкурентами»), включая карточки с незаполненным полем «Конкурент».
    </div>
    <div class="acc-head" onclick="toggleAcc('accCompChart', this)">
      <div class="acc-left"><span>📊 Кто забирает клиентов</span><span class="sb-head-meta">${total} шт.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accCompChart">
      <div class="card">${barsHtml}</div>
    </div>

    <div class="acc-head" onclick="toggleAcc('accCompTable', this)">
      <div class="acc-left"><span>📋 Таблица потерь по конкурентам</span><span class="sb-head-meta">${rows.length} шт.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accCompTable">
      <div class="card" style="padding:10px;">
        <div class="hm-wrap">
          <table class="hm-table">
            <thead>
              <tr>
                <th class="hm-sticky">Конкурент</th>
                <th>Потери</th>
                <th>Доля потерь (%)</th>
                <th>Мед. доезд</th>
              </tr>
            </thead>
            <tbody>
              ${tableRowsHtml}
              <tr>
                <th class="hm-sticky hm-tot">ИТОГО</th>
                <td class="hm-tot">${total}</td>
                <td class="hm-tot">100%</td>
                <td class="hm-tot">${totalMedArr !== null ? totalMedArr + ' м' : '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <button class="btn secondary" onclick="exportCompetitorsExcel()">📥 Скачать в Excel</button>
      </div>
    </div>
  `;
}

/* ===== СКОРОСТЬ ДОЕЗДА ===== */
function onSpeedThrInput(val) {
  speedMaxThr = parseInt(val, 10) || 120;
  const lbl = document.getElementById('speedThrVal');
  if (lbl) lbl.textContent = String(speedMaxThr);
  renderSpeedDynamicPart();
}

function exportSpeedExcel() {
  if (!lastSpeedRows || !lastSpeedRows.length) return;
  const head = `<table><tr><th>Агент</th><th>Команда</th><th>Всего заявок</th><th>Заявок к замеру (без СВО)</th><th>Замеров (%)</th><th>Операт. выездов (<= ${speedMaxThr} м)</th><th>Мед. доезд (мин)</th><th>Макс. доезд (мин)</th></tr>`;
  const body = lastSpeedRows.map(r =>
    `<tr><td>${esc(r.name)}</td><td>${esc(r.team)}</td><td>${r.total}</td><td>${r.eligCnt}</td><td>${r.fillPct !== null ? r.fillPct : '—'}</td><td>${r.fastCnt}</td><td>${r.medArr !== null ? r.medArr : '—'}</td><td>${r.maxArr !== null ? r.maxArr : '—'}</td></tr>`
  ).join('') + '</table>';
  const p = rawResponse ? rawResponse.period : { start: 'period', end: '' };
  downloadHtmlExcel(`speed_${p.start}_${p.end}.xls`, head + body);
}

function renderSpeedDynamicPart() {
  const out = document.getElementById('speedDynOut');
  if (!out || !viewModel) return;
  const deals = viewModel.deals || [];

  const agMap = {};
  deals.forEach(d => {
    if (!agMap[d.agent]) {
      agMap[d.agent] = { name: d.agent, team: d.team, total: 0, eligCnt: 0, validCnt: 0, fastArr: [] };
    }
    const g = agMap[d.agent];
    g.total++;
    const hasArr = d.arrMin !== null && d.arrMin !== undefined;
    if (hasArr) {
      g.validCnt++;
      if (d.arrMin <= speedMaxThr) g.fastArr.push(d.arrMin);
    }
    if (d.svo !== 'Да' || hasArr) g.eligCnt++;
  });

  const rows = Object.values(agMap).map(g => ({
    name: g.name,
    team: g.team,
    total: g.total,
    eligCnt: g.eligCnt,
    validCnt: g.validCnt,
    fillPct: g.eligCnt > 0 ? Math.round(g.validCnt / g.eligCnt * 100) : null,
    fastCnt: g.fastArr.length,
    medArr: calcMedian(g.fastArr),
    maxArr: g.fastArr.length ? Math.max(...g.fastArr) : null
  })).sort((a, b) => (a.medArr ?? 9999) - (b.medArr ?? 9999) || (b.fillPct ?? -1) - (a.fillPct ?? -1));

  lastSpeedRows = rows;

  const tblRows = rows.map(r => `
    <tr>
      <th class="hm-sticky" title="${esc(r.name)}">${esc(r.name)}</th>
      <td class="ct-cell" style="color:var(--accent);font-weight:700;">${r.medArr !== null ? r.medArr + ' м' : '—'}</td>
      <td class="ct-cell">${r.fastCnt}</td>
      <td class="ct-cell ${fillColorClass(r.fillPct)}" style="font-weight:700;">${r.fillPct !== null ? r.fillPct + '% (' + r.validCnt + '/' + r.eligCnt + ')' : '—'}</td>
      <td class="ct-cell" style="color:var(--muted);">${r.maxArr !== null ? r.maxArr + ' м' : '—'}</td>
    </tr>
  `).join('');

  const slowDeals = deals
    .filter(d => d.arrMin !== null && d.arrMin !== undefined && d.arrMin > speedMaxThr)
    .sort((a, b) => b.arrMin - a.arrMin);

  const slowHtml = slowDeals.length
    ? slowDeals.slice(0, 80).map(d => `
        <div class="flag-item" style="border-left-color:var(--amber);">
          <div class="flag-top"><span>#${esc(d.id)} · ${esc(d.ymd)} · <b style="color:var(--amber)">${d.arrMin} мин</b></span><span>${esc(d.agent)}</span></div>
          <div class="flag-sub">Вход: ${esc(d.entryType)} · ${esc(d.district)} · Дисп.: ${esc(d.dispatcher)}</div>
        </div>
      `).join('')
    : `<div style="font-size:12px;color:var(--green);">Выездов дольше ${speedMaxThr} мин нет</div>`;

  out.innerHTML = `
    <div class="acc-head" onclick="toggleAcc('accSpeedAgents', this)">
      <div class="acc-left"><span>🏃 Рейтинг агентов (выезды ≤ ${speedMaxThr} мин)</span><span class="sb-head-meta">${rows.length} чел.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accSpeedAgents">
      <div class="card" style="padding:10px;">
        <div class="hm-wrap">
          <table class="hm-table">
            <thead>
              <tr>
                <th class="hm-sticky">Агент</th>
                <th>Мед. доезд</th>
                <th>Операт.</th>
                <th>Замеры (без СВО)</th>
                <th>Макс.</th>
              </tr>
            </thead>
            <tbody>${tblRows}</tbody>
          </table>
        </div>
        <button class="btn secondary" onclick="exportSpeedExcel()">📥 Скачать в Excel</button>
      </div>
    </div>

    <div class="acc-head collapsed" onclick="toggleAcc('accSlowDeals', this)">
      <div class="acc-left"><span>🐢 Расшифровка выездов дольше ${speedMaxThr} мин</span><span class="sb-head-meta">${slowDeals.length} шт.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body collapsed" id="accSlowDeals">
      <div class="card">${slowHtml}</div>
    </div>
  `;
}

function renderSpeedSlice() {
  const box = document.getElementById('sliceContent');
  const deals = viewModel.deals || [];
  if (!deals.length) {
    box.innerHTML = '<div class="card">Нет данных за период</div>';
    return;
  }

  const bucketOrder = ['1. До 15 мин', '2. 16–30 мин', '3. 31–60 мин', '4. Более 60 мин', 'Нет замера (00:00)'];
  const bMap = {};
  bucketOrder.forEach(k => { bMap[k] = { name: k, total: 0, target: 0, success: 0, lost: 0 }; });

  const speedDeals = gFilters.svo === 'Да'
    ? deals
    : deals.filter(d => d.svo !== 'Да' || (d.arrMin !== null && d.arrMin !== undefined));

  speedDeals.forEach(d => {
    const k = getSpeedBucket(d.arrMin);
    const b = bMap[k];
    if (!b) return;
    b.total++;
    if (!d.isNonTarget) {
      b.target++;
      if (d.isSuccess) b.success++;
      else if (d.isLostComp) b.lost++;
    }
  });

  const bucketsHtml = bucketOrder.map(k => {
    const b = bMap[k];
    const conv = b.target > 0 ? +(b.success / b.target * 100).toFixed(1) : 0;
    const barCol = conv >= 90 ? 'var(--green)' : (conv >= 80 ? 'var(--amber)' : 'var(--red)');
    return `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;margin-bottom:3px;">
          <span style="font-weight:600;">${esc(b.name)}</span>
          <span style="white-space:nowrap;"><b>${conv}%</b> · дог <b style="color:var(--green)">${b.success}</b> · пот <b style="color:var(--red)">${b.lost}</b> (из ${b.total})</span>
        </div>
        <div style="height:8px;background:var(--card-alt);border-radius:4px;overflow:hidden;">
          <div style="width:${conv}%;height:100%;background:${barCol};"></div>
        </div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="acc-head" onclick="toggleAcc('accSpeedConv', this)">
      <div class="acc-left"><span>⚡ Влияние скорости доезда на конверсию</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accSpeedConv">
      <div class="card">${bucketsHtml}</div>
    </div>

    <div class="card">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
        <span>Порог оперативного выезда:</span>
        <strong style="color:var(--accent);">до <span id="speedThrVal">${speedMaxThr}</span> мин</strong>
      </div>
      <input type="range" min="30" max="600" step="15" value="${speedMaxThr}" oninput="onSpeedThrInput(this.value)">
      <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-top:2px;">
        <span>30 мин</span><span>120 мин</span><span>300 мин</span><span>600 мин</span>
      </div>
    </div>

    <div id="speedDynOut"></div>
  `;
  renderSpeedDynamicPart();
}

/* ===== КОНСТРУКТОР ПЕРЕКРЁСТНЫХ СРЕЗОВ ===== */
const DIMS_LIST = [
  { key: 'agent', label: 'Агент' },
  { key: 'team', label: 'Команда' },
  { key: 'dispatcher', label: 'Диспетчер' },
  { key: 'district', label: 'Район' },
  { key: 'competitor', label: 'Конкурент' },
  { key: 'entryType', label: 'Канал поступления' },
  { key: 'mmk', label: 'ММК (Да / Нет)' },
  { key: 'svo', label: 'СВО (Да / Нет)' },
  { key: 'shift', label: 'Смена (День / Ночь)' },
  { key: 'speedBucket', label: 'Скорость доезда (интервал)' },
  { key: 'hospital', label: 'Больница' },
  { key: 'hospitalDept', label: 'Отделение больницы' },
  { key: 'morgue', label: 'Морг' },
  { key: 'crew', label: 'Бригада вывозки' },
  { key: 'callSource', label: 'Коллтрекинг (реклама)' },
  { key: 'stage', label: 'Стадия сделки' },
  { key: 'weekday', label: 'День недели' },
  { key: 'hour', label: 'Час суток' }
];

function getDimLabel(key) {
  const found = DIMS_LIST.find(x => x.key === key);
  return found ? found.label : key;
}

function getSpeedBucket(min) {
  if (min === null || min === undefined) return 'Нет замера (00:00)';
  if (min <= 15) return '1. До 15 мин';
  if (min <= 30) return '2. 16–30 мин';
  if (min <= 60) return '3. 31–60 мин';
  return '4. Более 60 мин';
}

function getDimVal(d, dim) {
  if (dim === 'speedBucket') return getSpeedBucket(d.arrMin);
  return d[dim] || 'Не указано';
}

function isEmptyDimVal(v, dim) {
  if (dim === 'mmk' || dim === 'svo') return false;
  return v === 'Не указан' || v === 'Не указана' || v === 'Не указано' || v === 'Нет' || v === 'Нет замера (00:00)';
}

function sortDimLabels(labels, dim) {
  if (dim === 'weekday') {
    const ord = { 'Пн': 1, 'Вт': 2, 'Ср': 3, 'Чт': 4, 'Пт': 5, 'Сб': 6, 'Вс': 7 };
    return labels.slice().sort((a, b) => (ord[a] || 99) - (ord[b] || 99));
  }
  return labels.slice().sort((a, b) => a.localeCompare(b, 'ru'));
}

function getHeatCellStyle(val, maxVal, palette) {
  if (val === null || val === undefined || val <= 0 || maxVal <= 0) {
    return 'background:#182234;color:#475569;';
  }
  const ratio = Math.max(0.06, Math.min(1, val / maxVal));
  const stops = palette === 'greens'
    ? [
        { p: 0.00, r: 220, g: 252, b: 231 },
        { p: 0.30, r: 134, g: 239, b: 172 },
        { p: 0.60, r: 34,  g: 197, b: 94  },
        { p: 0.85, r: 21,  g: 128, b: 61  },
        { p: 1.00, r: 20,  g: 83,  b: 45  }
      ]
    : [
        { p: 0.00, r: 255, g: 235, b: 226 },
        { p: 0.25, r: 252, g: 174, b: 145 },
        { p: 0.50, r: 251, g: 106, b: 74  },
        { p: 0.75, r: 203, g: 24,  b: 29  },
        { p: 1.00, r: 103, g: 0,   b: 13  }
      ];

  let s1 = stops.at(0);
  let s2 = stops.at(-1);
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops.at(i);
    const b = stops.at(i + 1);
    if (ratio >= a.p && ratio <= b.p) {
      s1 = a;
      s2 = b;
      break;
    }
  }
  const t = (ratio - s1.p) / ((s2.p - s1.p) || 1);
  const r = Math.round(s1.r + (s2.r - s1.r) * t);
  const g = Math.round(s1.g + (s2.g - s1.g) * t);
  const b = Math.round(s1.b + (s2.b - s1.b) * t);
  const txt = ratio >= 0.45 ? '#ffffff' : '#0f172a';
  return `background:rgb(${r},${g},${b});color:${txt};font-weight:700;`;
}

function applyBuilderPreset(p) {
  if (p === 'agent_comp') {
    bState = { g1: 'agent', g2: 'competitor', fDist: 'ALL', fOut: 'ALL', sort: 'total', hmMetric: 'total', hideEmpty: true };
  } else if (p === 'agent_svo') {
    bState = { g1: 'agent', g2: 'svo', fDist: 'ALL', fOut: 'ALL', sort: 'total', hmMetric: 'total', hideEmpty: false };
  } else if (p === 'dept_comp') {
    bState = { g1: 'hospitalDept', g2: 'competitor', fDist: 'ALL', fOut: 'ALL', sort: 'total', hmMetric: 'total', hideEmpty: true };
  } else if (p === 'dist_comp') {
    bState = { g1: 'district', g2: 'competitor', fDist: 'ALL', fOut: 'ALL', sort: 'total', hmMetric: 'total', hideEmpty: true };
  } else if (p === 'agent_dist') {
    bState = { g1: 'agent', g2: 'district', fDist: 'ALL', fOut: 'ALL', sort: 'total', hmMetric: 'total', hideEmpty: true };
  } else if (p === 'day_hour') {
    bState = { g1: 'weekday', g2: 'hour', fDist: 'ALL', fOut: 'ALL', sort: 'name', hmMetric: 'total', hideEmpty: true };
  } else if (p === 'speed_conv') {
    bState = { g1: 'speedBucket', g2: 'none', fDist: 'ALL', fOut: 'TARGET', sort: 'name', hmMetric: 'total', hideEmpty: false };
  } else if (p === 'entry_agent') {
    bState = { g1: 'entryType', g2: 'agent', fDist: 'ALL', fOut: 'ALL', sort: 'total', hmMetric: 'total', hideEmpty: true };
  }
  renderBuilder();
}

function onBuilderChange() {
  bState.g1 = document.getElementById('bG1').value;
  bState.g2 = document.getElementById('bG2').value;
  bState.fDist = document.getElementById('bFDist').value;
  bState.fOut = document.getElementById('bFOut').value;
  bState.sort = document.getElementById('bSort').value;
  const hmSel = document.getElementById('bHmMetric');
  if (hmSel) bState.hmMetric = hmSel.value;
  const chk = document.getElementById('bHideEmpty');
  if (chk) bState.hideEmpty = chk.checked;

  const is2D = bState.g2 !== 'none' && bState.g2 !== bState.g1;
  const mWrap = document.getElementById('bHmMetricWrap');
  if (mWrap) mWrap.style.display = is2D ? 'block' : 'none';

  renderBuilderResults();
}

function renderBuilder() {
  const box = document.getElementById('sliceContent');
  const deals = viewModel.deals || [];
  const dists = [...new Set(deals.map(d => d.district))].sort((a, b) => a.localeCompare(b, 'ru'));
  if (bState.fDist !== 'ALL' && !dists.includes(bState.fDist)) bState.fDist = 'ALL';

  const opts = (sel) => DIMS_LIST.map(item =>
    `<option value="${item.key}" ${sel === item.key ? 'selected' : ''}>${esc(item.label)}</option>`
  ).join('');

  const is2D = bState.g2 !== 'none' && bState.g2 !== bState.g1;

  box.innerHTML = `
    <div class="presets" style="padding-top:0;margin-bottom:8px;">
      <button class="chip" onclick="applyBuilderPreset('agent_comp')">🔥 Агент × Конкурент</button>
      <button class="chip" onclick="applyBuilderPreset('agent_svo')">🔥 Агент × СВО</button>
      <button class="chip" onclick="applyBuilderPreset('dept_comp')">🔥 Отделение × Конкурент</button>
      <button class="chip" onclick="applyBuilderPreset('dist_comp')">🔥 Район × Конкурент</button>
      <button class="chip" onclick="applyBuilderPreset('agent_dist')">🔥 Агент × Район</button>
      <button class="chip" onclick="applyBuilderPreset('day_hour')">🔥 День × Час</button>
      <button class="chip" onclick="applyBuilderPreset('entry_agent')">🔥 Вход × Агент</button>
      <button class="chip" onclick="applyBuilderPreset('speed_conv')">Скорость × Успех</button>
    </div>
    <div class="card">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div>
          <span style="font-size:10px;color:var(--muted);">Строки (по вертикали)</span>
          <select id="bG1" onchange="onBuilderChange()" style="margin-top:2px;padding:7px;font-size:12px;">${opts(bState.g1)}</select>
        </div>
        <div>
          <span style="font-size:10px;color:var(--muted);">Столбцы (по горизонтали)</span>
          <select id="bG2" onchange="onBuilderChange()" style="margin-top:2px;padding:7px;font-size:12px;">
            <option value="none" ${bState.g2 === 'none' ? 'selected' : ''}>— Без второго разреза (карточки) —</option>
            ${opts(bState.g2)}
          </select>
        </div>
        <div>
          <span style="font-size:10px;color:var(--muted);">Фильтр: Район</span>
          <select id="bFDist" onchange="onBuilderChange()" style="margin-top:2px;padding:7px;font-size:12px;">
            <option value="ALL">Все районы</option>
            ${dists.map(d => `<option value="${esc(d)}" ${bState.fDist === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
          </select>
        </div>
        <div>
          <span style="font-size:10px;color:var(--muted);">Фильтр: Исход</span>
          <select id="bFOut" onchange="onBuilderChange()" style="margin-top:2px;padding:7px;font-size:12px;">
            <option value="ALL" ${bState.fOut === 'ALL' ? 'selected' : ''}>Все заявки</option>
            <option value="TARGET" ${bState.fOut === 'TARGET' ? 'selected' : ''}>Только целевые</option>
            <option value="SUCCESS" ${bState.fOut === 'SUCCESS' ? 'selected' : ''}>Только договоры</option>
            <option value="LOST" ${bState.fOut === 'LOST' ? 'selected' : ''}>Только потери конк.</option>
            <option value="NONTARGET" ${bState.fOut === 'NONTARGET' ? 'selected' : ''}>Нецелевые</option>
          </select>
        </div>
        <div>
          <span style="font-size:10px;color:var(--muted);">Сортировать строки</span>
          <select id="bSort" onchange="onBuilderChange()" style="margin-top:2px;padding:7px;font-size:12px;">
            <option value="total" ${bState.sort === 'total' ? 'selected' : ''}>По количеству (убыв.)</option>
            <option value="conv" ${bState.sort === 'conv' ? 'selected' : ''}>По конверсии % (убыв.)</option>
            <option value="lost" ${bState.sort === 'lost' ? 'selected' : ''}>По потерям конк. (убыв.)</option>
            <option value="speed" ${bState.sort === 'speed' ? 'selected' : ''}>По скорости доезда</option>
            <option value="name" ${bState.sort === 'name' ? 'selected' : ''}>По названию (А–Я)</option>
          </select>
        </div>
        <div id="bHmMetricWrap" style="display:${is2D ? 'block' : 'none'};">
          <span style="font-size:10px;color:var(--muted);">Метрика ячеек</span>
          <select id="bHmMetric" onchange="onBuilderChange()" style="margin-top:2px;padding:7px;font-size:12px;">
            <option value="total" ${bState.hmMetric === 'total' ? 'selected' : ''}>Заявок (Reds)</option>
            <option value="lost" ${bState.hmMetric === 'lost' ? 'selected' : ''}>Потери конк. (Reds)</option>
            <option value="success" ${bState.hmMetric === 'success' ? 'selected' : ''}>Договоры (Greens)</option>
            <option value="conv" ${bState.hmMetric === 'conv' ? 'selected' : ''}>Конверсия % (Greens)</option>
          </select>
        </div>
      </div>
      <label class="chk-row">
        <input type="checkbox" id="bHideEmpty" ${bState.hideEmpty ? 'checked' : ''} onchange="onBuilderChange()">
        <span>Скрыть «Не указан» / «Нет»</span>
      </label>
    </div>
    <div id="builderOut"></div>
  `;
  renderBuilderResults();
}

function onHmCellClick(rIdx, cIdx) {
  if (!lastHeatmap) return;
  const rName = lastHeatmap.rows.at(rIdx);
  const cName = lastHeatmap.cols.at(cIdx);
  const cell = lastHeatmap.cells[rName] ? lastHeatmap.cells[rName][cName] : null;
  const box = document.getElementById('hmDetailBox');
  if (!box) return;
  if (!cell || !cell.total) {
    box.innerHTML = `<b>${esc(rName)} × ${esc(cName)}</b>: 0 заявок`;
    return;
  }
  const conv = cell.target > 0 ? +(cell.success / cell.target * 100).toFixed(1) : 0;
  const med = calcMedian(cell.arr);
  box.innerHTML = `<b>${esc(rName)} × ${esc(cName)}</b><br>` +
    `Всего: <b>${cell.total}</b> (цел. ${cell.target}) · Договоры: <b style="color:var(--green)">${cell.success}</b> · ` +
    `Потери: <b style="color:var(--red)">${cell.lost}</b> · Конверсия: <b>${conv}%</b>` +
    `${med !== null ? ' · Мед. доезд: <b>' + med + ' м</b>' : ''}`;
}

function exportCrossTableExcel() {
  if (!lastHeatmap) return;
  const h = lastHeatmap;
  const headerRow = `<table><tr><th>${esc(h.rowLabel)}</th>${h.cols.map(c => `<th>${esc(c)}</th>`).join('')}<th>ИТОГО</th></tr>`;
  const bodyRows = h.rows.map(rn => {
    const tds = h.cols.map(cn => `<td>${esc(h.matrixText[rn][cn])}</td>`).join('');
    return `<tr><td>${esc(rn)}</td>${tds}<td><b>${esc(h.rowTotals[rn])}</b></td></tr>`;
  }).join('');
  const footRow = `<tr><td><b>ИТОГО</b></td>${h.cols.map(cn => `<td><b>${esc(h.colTotals[cn])}</b></td>`).join('')}<td><b>${esc(h.grandTotal)}</b></td></tr></table>`;
  const p = rawResponse ? rawResponse.period : { start: 'period', end: '' };
  downloadHtmlExcel(`srez_${p.start}_${p.end}.xls`, headerRow + bodyRows + footRow);
}

function renderMatrixAndHeatmap(list) {
  const out = document.getElementById('builderOut');
  const filtered = bState.hideEmpty
    ? list.filter(d => !isEmptyDimVal(getDimVal(d, bState.g1), bState.g1) && !isEmptyDimVal(getDimVal(d, bState.g2), bState.g2))
    : list;

  if (!filtered.length) {
    out.innerHTML = '<div class="card">Нет данных для выбранной комбинации (попробуйте снять галочку «Скрыть „Не указан“ / „Нет“»).</div>';
    return;
  }

  const rowMap = {}, colMap = {}, cells = {};
  filtered.forEach(d => {
    const rKey = getDimVal(d, bState.g1);
    const cKey = getDimVal(d, bState.g2);
    if (!rowMap[rKey]) rowMap[rKey] = { name: rKey, total: 0, target: 0, success: 0, lost: 0, arr: [] };
    if (!colMap[cKey]) colMap[cKey] = { name: cKey, total: 0, target: 0, success: 0, lost: 0 };
    if (!cells[rKey]) cells[rKey] = {};
    if (!cells[rKey][cKey]) cells[rKey][cKey] = { total: 0, target: 0, success: 0, lost: 0, arr: [] };

    [rowMap[rKey], colMap[cKey], cells[rKey][cKey]].forEach(b => {
      b.total++;
      if (!d.isNonTarget) {
        b.target++;
        if (d.isSuccess) b.success++;
        else if (d.isLostComp) b.lost++;
      }
    });
    if (d.arrMin !== null) {
      rowMap[rKey].arr.push(d.arrMin);
      cells[rKey][cKey].arr.push(d.arrMin);
    }
  });

  const metric = bState.hmMetric || 'total';
  const isConv = metric === 'conv';
  const palette = (metric === 'success' || metric === 'conv') ? 'greens' : 'reds';
  const metricLabel = { total: 'Заявок', lost: 'Потерь', success: 'Договоров', conv: 'Конверсия %' }[metric];

  const getVal = (obj) => {
    if (!obj || !obj.total) return 0;
    if (metric === 'lost') return obj.lost;
    if (metric === 'success') return obj.success;
    if (metric === 'conv') return obj.target > 0 ? Math.round(obj.success / obj.target * 100) : 0;
    return obj.total;
  };

  const rowObjs = Object.values(rowMap).map(r => ({
    ...r,
    conv: r.target > 0 ? +(r.success / r.target * 100).toFixed(1) : 0,
    medArr: calcMedian(r.arr)
  }));

  if (bState.g1 === 'weekday' || bState.g1 === 'hour') {
    const ordNames = sortDimLabels(rowObjs.map(r => r.name), bState.g1);
    rowObjs.sort((a, b) => ordNames.indexOf(a.name) - ordNames.indexOf(b.name));
  } else {
    rowObjs.sort((a, b) => {
      if (bState.sort === 'conv') return b.conv - a.conv || b.total - a.total;
      if (bState.sort === 'lost') return b.lost - a.lost || b.total - a.total;
      if (bState.sort === 'speed') return (a.medArr ?? 9999) - (b.medArr ?? 9999);
      if (bState.sort === 'name') return a.name.localeCompare(b.name, 'ru');
      return getVal(b) - getVal(a) || b.total - a.total;
    });
  }

  const colNames = (bState.g2 === 'weekday' || bState.g2 === 'hour' || bState.g2 === 'speedBucket')
    ? sortDimLabels(Object.keys(colMap), bState.g2)
    : Object.keys(colMap).sort((a, b) => a.localeCompare(b, 'ru'));

  const rowNames = rowObjs.map(r => r.name);

  let maxCell = 0;
  const matrixText = {}, rowTotals = {}, colTotals = {};
  rowNames.forEach(rn => {
    matrixText[rn] = {};
    const rObj = rowMap[rn];
    rowTotals[rn] = isConv
      ? (rObj.target > 0 ? Math.round(rObj.success / rObj.target * 100) + '%' : '—')
      : getVal(rObj);
    colNames.forEach(cn => {
      const cell = cells[rn] ? cells[rn][cn] : null;
      const v = getVal(cell);
      if (v > maxCell) maxCell = v;
      matrixText[rn][cn] = isConv ? (cell && cell.target > 0 ? v + '%' : '0') : v;
    });
  });

  const totAgg = { total: 0, target: 0, success: 0, lost: 0 };
  colNames.forEach(cn => {
    const cObj = colMap[cn];
    totAgg.total += cObj.total;
    totAgg.target += cObj.target;
    totAgg.success += cObj.success;
    totAgg.lost += cObj.lost;
    colTotals[cn] = isConv
      ? (cObj.target > 0 ? Math.round(cObj.success / cObj.target * 100) + '%' : '—')
      : getVal(cObj);
  });

  const grandTotal = isConv
    ? (totAgg.target > 0 ? Math.round(totAgg.success / totAgg.target * 100) + '%' : '—')
    : getVal(totAgg);

  lastHeatmap = {
    rowLabel: getDimLabel(bState.g1),
    colLabel: getDimLabel(bState.g2),
    rows: rowNames,
    cols: colNames,
    cells,
    matrixText,
    rowTotals,
    colTotals,
    grandTotal
  };

  const hmThead = `<tr><th class="hm-sticky">${esc(getDimLabel(bState.g1))} \\ ${esc(getDimLabel(bState.g2))}</th>` +
    colNames.map((cn, cIdx) => `<th title="${esc(cn)}">${esc(cn)}</th>`).join('') +
    `<th>Итого</th></tr>`;

  const hmTbody = rowNames.map((rn, rIdx) => {
    const tds = colNames.map((cn, cIdx) => {
      const cell = cells[rn] ? cells[rn][cn] : null;
      const v = getVal(cell);
      const disp = matrixText[rn][cn];
      const st = getHeatCellStyle(v, maxCell, palette);
      return `<td class="hm-cell" style="${st}" onclick="onHmCellClick(${rIdx},${cIdx})" title="${esc(rn)} × ${esc(cn)}: ${esc(disp)}">${esc(disp)}</td>`;
    }).join('');
    return `<tr><th class="hm-sticky" title="${esc(rn)}">${esc(rn)}</th>${tds}<td class="hm-tot">${esc(rowTotals[rn])}</td></tr>`;
  }).join('');

  const hmFoot = `<tr><th class="hm-sticky hm-tot">Итого</th>` +
    colNames.map(cn => `<td class="hm-tot">${esc(colTotals[cn])}</td>`).join('') +
    `<td class="hm-tot">${esc(grandTotal)}</td></tr>`;

  const ctThead = `<tr><th class="hm-sticky">${esc(getDimLabel(bState.g1))}</th>` +
    colNames.map(cn => `<th title="${esc(cn)}">${esc(cn)}</th>`).join('') +
    `<th>Всего</th></tr>`;

  const ctTbody = rowNames.map(rn => {
    const tds = colNames.map(cn => {
      const cnt = (cells[rn] && cells[rn][cn]) ? cells[rn][cn].total : 0;
      return `<td class="ct-cell ${cnt === 0 ? 'zero' : ''}">${cnt}</td>`;
    }).join('');
    return `<tr><th class="hm-sticky" title="${esc(rn)}">${esc(rn)}</th>${tds}<td class="ct-cell" style="font-weight:700;">${rowMap[rn].total}</td></tr>`;
  }).join('');

  const ctFoot = `<tr><th class="hm-sticky hm-tot">Итого</th>` +
    colNames.map(cn => `<td class="hm-tot">${colMap[cn].total}</td>`).join('') +
    `<td class="hm-tot">${totAgg.total}</td></tr>`;

  out.innerHTML = `
    <div class="acc-head" onclick="toggleAcc('accHmBlock', this)">
      <div class="acc-left"><span>🔥 Тепловая карта (${esc(metricLabel)})</span><span class="sb-head-meta">${rowNames.length}×${colNames.length}</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accHmBlock">
      <div class="card" style="padding:10px;">
        <div class="hm-wrap"><table class="hm-table"><thead>${hmThead}</thead><tbody>${hmTbody}${hmFoot}</tbody></table></div>
        <div id="hmDetailBox" class="hm-detail">Нажмите на ячейку таблицы, чтобы посмотреть детализацию.</div>
      </div>
    </div>

    <div class="acc-head" onclick="toggleAcc('accCtBlock', this)">
      <div class="acc-left"><span>📋 Сводная таблица (количество заявок)</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accCtBlock">
      <div class="card" style="padding:10px;">
        <div class="hm-wrap"><table class="hm-table"><thead>${ctThead}</thead><tbody>${ctTbody}${ctFoot}</tbody></table></div>
        <button class="btn secondary" onclick="exportCrossTableExcel()">📥 Скачать сводную в Excel</button>
      </div>
    </div>
  `;
}

function renderBuilderResults() {
  const out = document.getElementById('builderOut');
  if (!out || !viewModel) return;
  let list = (viewModel.deals || []).slice();

  if (bState.fDist !== 'ALL') list = list.filter(d => d.district === bState.fDist);
  if (bState.fOut === 'TARGET') list = list.filter(d => !d.isNonTarget);
  else if (bState.fOut === 'SUCCESS') list = list.filter(d => d.isSuccess);
  else if (bState.fOut === 'LOST') list = list.filter(d => d.isLostComp);
  else if (bState.fOut === 'NONTARGET') list = list.filter(d => d.isNonTarget);

  const is2D = bState.g2 !== 'none' && bState.g2 !== bState.g1;
  if (is2D) {
    renderMatrixAndHeatmap(list);
    return;
  }

  if (bState.hideEmpty) {
    list = list.filter(d => !isEmptyDimVal(getDimVal(d, bState.g1), bState.g1));
  }

  const map = {};
  list.forEach(d => {
    const k = getDimVal(d, bState.g1);
    if (!map[k]) map[k] = { name: k, total: 0, target: 0, success: 0, lost: 0, arr: [] };
    const g = map[k];
    g.total++;
    if (!d.isNonTarget) {
      g.target++;
      if (d.isSuccess) g.success++;
      else if (d.isLostComp) g.lost++;
    }
    if (d.arrMin !== null) g.arr.push(d.arrMin);
  });

  const rows = Object.values(map).map(g => ({
    name: g.name,
    total: g.total,
    target: g.target,
    success: g.success,
    lost: g.lost,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    medArr: calcMedian(g.arr)
  }));

  if (bState.g1 === 'weekday' || bState.g1 === 'hour' || bState.g1 === 'speedBucket') {
    const ord = sortDimLabels(rows.map(r => r.name), bState.g1);
    rows.sort((a, b) => ord.indexOf(a.name) - ord.indexOf(b.name));
  } else {
    rows.sort((a, b) => {
      if (bState.sort === 'conv') return b.conv - a.conv || b.total - a.total;
      if (bState.sort === 'lost') return b.lost - a.lost || b.total - a.total;
      if (bState.sort === 'speed') return (a.medArr ?? 9999) - (b.medArr ?? 9999);
      if (bState.sort === 'name') return a.name.localeCompare(b.name, 'ru');
      return b.total - a.total;
    });
  }

  out.innerHTML = renderAggCards(rows, false);
}

/* ===== СРЕЗЫ ===== */
function renderSlice(name) {
  if (!viewModel) return;
  const box = document.getElementById('sliceContent');
  if (name === 'builder') { renderBuilder(); return; }
  if (name === 'dispatchers') { renderDispatchersSlice(); return; }
  if (name === 'competitors') { renderCompetitorsSlice(); return; }
  if (name === 'speed') { renderSpeedSlice(); return; }
  if (name === 'districts') box.innerHTML = renderAggCards(viewModel.districts, true);
  else if (name === 'entry') box.innerHTML = renderAggCards(viewModel.entryTypes, false);
  else if (name === 'hospitals') {
    box.innerHTML =
      `<div class="acc-head" onclick="toggleAcc('accHospMain', this)"><div class="acc-left"><span>Больницы</span><span class="sb-head-meta">${viewModel.hospitals.length}</span></div><span class="acc-chev">▾</span></div>` +
      `<div class="acc-body" id="accHospMain">${renderAggCards(viewModel.hospitals, false)}</div>` +
      `<div class="acc-head" onclick="toggleAcc('accHospDept', this)"><div class="acc-left"><span>Отделения больниц</span><span class="sb-head-meta">${viewModel.hospitalDepts.length}</span></div><span class="acc-chev">▾</span></div>` +
      `<div class="acc-body" id="accHospDept">${renderAggCards(viewModel.hospitalDepts, false)}</div>`;
  } else if (name === 'morgues') box.innerHTML = renderAggCards(viewModel.morgues, false);
  else if (name === 'crews') box.innerHTML = renderAggCards(viewModel.crews, true);
  else if (name === 'calltracking') box.innerHTML = renderAggCards(viewModel.callSources, false);
}

/* ===== ПОИСК ПО СДЕЛКАМ ===== */
function onDealsSearch(val) {
  dealsQuery = val.trim().toLowerCase();
  renderDealsSearch();
}

function renderDealsSearch() {
  const box = document.getElementById('dealsResults');
  if (!viewModel) return;
  const list = viewModel.deals || [];
  const matches = !dealsQuery
    ? list.slice(0, 30)
    : list.filter(d =>
        String(d.id).toLowerCase().includes(dealsQuery) ||
        String(d.dealName || '').toLowerCase().includes(dealsQuery) ||
        String(d.agent).toLowerCase().includes(dealsQuery) ||
        String(d.district).toLowerCase().includes(dealsQuery) ||
        String(d.stage).toLowerCase().includes(dealsQuery) ||
        String(d.competitor).toLowerCase().includes(dealsQuery) ||
        String(d.hospital).toLowerCase().includes(dealsQuery) ||
        String(d.morgue).toLowerCase().includes(dealsQuery) ||
        String(d.callSource).toLowerCase().includes(dealsQuery) ||
        String(d.dispatcher).toLowerCase().includes(dealsQuery)
      ).slice(0, 60);

  if (!matches.length) {
    box.innerHTML = '<div class="card">Совпадений не найдено</div>';
    return;
  }

  box.innerHTML = matches.map(d => `
    <div class="card">
      <div class="team-header">
        <div class="team-name">#${esc(d.id)} · ${esc(d.agent)}</div>
        <div style="font-size:11px;color:var(--accent);font-weight:700;">${esc(d.stage)}</div>
      </div>
      ${d.dealName ? `<div style="font-size:12px;font-weight:600;margin-bottom:4px;">${esc(d.dealName)}</div>` : ''}
      <div style="font-size:11px;color:var(--muted);line-height:1.45;">
        Дата: ${esc(d.ymd)} ${esc(d.timeHM || d.hour)} · Команда: ${esc(d.team)} · Район: ${esc(d.district)}<br>
        Вход: ${esc(d.entryType)} · Доезд: ${d.arrMin !== null ? d.arrMin + ' мин' : '—'} · СВО: ${esc(d.svo)} · ММК: ${esc(d.mmk)}<br>
        Диспетчер: ${esc(d.dispatcher)}${d.competitor && d.competitor !== 'Не указан' ? ' · Конкурент: ' + esc(d.competitor) : ''}
      </div>
    </div>
  `).join('');
}

/* ===== ЗАГРУЗКА ФАЙЛОВ (ДИСПЕТЧЕР / ЛОГИСТЫ / 1С ЗАКАЗЫ) ===== */
let uploadSource = 'deals';

function setUploadSource(src, btn) {
  uploadSource = src;
  document.querySelectorAll('#uploadSourceSeg .seg-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const encWrap = document.getElementById('csvEncodingWrap');
  const fileInp = document.getElementById('csvFile');
  const hint = document.getElementById('uploadHint');

  if (src === 'logist') {
    if (encWrap) encWrap.style.display = 'block';
    if (fileInp) fileInp.setAttribute('accept', '.csv,.txt');
    if (hint) hint.textContent = 'Выберите CSV-файл выгрузки логистов (мероприятия: дата/время, агент/подразделение, тип мероприятия, комментарий).';
  } else if (src === 'onec') {
    if (encWrap) encWrap.style.display = 'none';
    if (fileInp) fileInp.setAttribute('accept', '.xlsx,.xls,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel');
    if (hint) hint.textContent = 'Выберите файл 1С (.xlsx или .csv, например 09.12.26.xlsx) — данные загрузятся на лист «Заказы из 1С» для расчёта среднего чека на умершего.';
  } else {
    uploadSource = 'deals';
    if (encWrap) encWrap.style.display = 'block';
    if (fileInp) fileInp.setAttribute('accept', '.csv,.txt');
    if (hint) hint.textContent = 'Выберите CSV-файл выгрузки заявок диспетчера (разделитель «;»).';
  }
}

function readXlsxFirstSheetRows(file) {
  return new Promise((resolve, reject) => {
    if (typeof XLSX === 'undefined') {
      reject(new Error('Библиотека XLSX (SheetJS) не подключена на странице'));
      return;
    }
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = new Uint8Array(e.target.result);
        const wb = XLSX.read(data, { type: 'array', cellDates: false });
        const firstSheetName = wb.SheetNames && wb.SheetNames[0];
        if (!firstSheetName) {
          reject(new Error('В файле Excel не найдено листов'));
          return;
        }
        const ws = wb.Sheets[firstSheetName];
        const matrix = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
        resolve(matrix || []);
      } catch (err) {
        reject(new Error('Ошибка чтения .xlsx: ' + (err && err.message ? err.message : err)));
      }
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла с устройства'));
    reader.readAsArrayBuffer(file);
  });
}

function readCsvMatrixClient(file, encoding) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      let txt = String(e.target.result || '').replace(/^\uFEFF/, '');
      if (!txt.trim()) {
        reject(new Error('CSV-файл пустой'));
        return;
      }
      const firstLine = txt.split(/\r?\n/)[0] || '';
      const delim = (firstLine.split(';').length >= firstLine.split(',').length) ? ';' : ',';
      const rows = [];
      let cur = [], val = '', inQ = false;
      for (let i = 0; i < txt.length; i++) {
        const ch = txt[i];
        const nxt = txt[i + 1];
        if (inQ) {
          if (ch === '"' && nxt === '"') { val += '"'; i++; }
          else if (ch === '"') { inQ = false; }
          else { val += ch; }
        } else {
          if (ch === '"') { inQ = true; }
          else if (ch === delim) { cur.push(val); val = ''; }
          else if (ch === '\r' && nxt === '\n') { cur.push(val); rows.push(cur); cur = []; val = ''; i++; }
          else if (ch === '\n' || ch === '\r') { cur.push(val); rows.push(cur); cur = []; val = ''; }
          else { val += ch; }
        }
      }
      if (val.length > 0 || cur.length > 0) {
        cur.push(val);
        rows.push(cur);
      }
      resolve(rows);
    };
    reader.onerror = () => reject(new Error('Ошибка чтения CSV'));
    reader.readAsText(file, encoding || 'utf-8');
  });
}

function normalizeOneCMatrixToRows(matrix) {
  const cleanMatrix = (matrix || []).filter(r => Array.isArray(r) && r.some(c => String(c ?? '').trim() !== ''));
  if (cleanMatrix.length < 2) {
    throw new Error('В файле 1С недостаточно строк (нужна шапка и строки заказов)');
  }

  // Ищем строку заголовков в первых 10 строках (в выгрузках 1С сверху часто бывают строки отчёта/периода)
  let headerRowIdx = 0;
  let bestScore = -1;
  const knownHeaders = new Set([
    'дата', 'номер', 'состояние', 'контрагент', 'умершие', 'умерший',
    'агент', 'кладбища', 'кладбище', 'датапохор', 'дата похорон',
    'сумма', 'оплачено', 'комментарий'
  ]);
  for (let i = 0; i < Math.min(cleanMatrix.length, 10); i++) {
    const rowCells = cleanMatrix[i].map(c => normKeyClient(c));
    const score = rowCells.filter(c => knownHeaders.has(c)).length;
    if (score > bestScore) {
      bestScore = score;
      headerRowIdx = i;
    }
  }

  const headers = cleanMatrix[headerRowIdx].map(c => String(c ?? '').trim().replace(/\s+/g, ' '));
  const idxMap = {};
  headers.forEach((h, idx) => {
    const k = normKeyClient(h);
    if (k && idxMap[k] === undefined) idxMap[k] = idx;
  });

  const pick = (row, keys) => {
    for (const k of keys) {
      const idx = idxMap[normKeyClient(k)];
      if (idx !== undefined && idx < row.length) {
        const v = String(row[idx] ?? '').trim();
        if (v !== '') return v;
      }
    }
    return '';
  };

  const outRows = [];
  for (let r = headerRowIdx + 1; r < cleanMatrix.length; r++) {
    const row = cleanMatrix[r];
    const orderNo = pick(row, ['Номер', '№', 'Номер заказа']);
    const deceased = pick(row, ['Умершие', 'Умерший', 'ФИО умершего']);
    const agent = pick(row, ['Агент', 'ФИО агента']);
    const sumRaw = pick(row, ['Сумма', 'Сумма заказа']);
    if (!orderNo && !deceased && !agent && !sumRaw) continue;

    const ymdRaw = pick(row, ['Дата', 'Дата заказа']);
    const ymdParsed = parseOneCYmd(ymdRaw);

    outRows.push({
      'Дата': ymdParsed || ymdRaw,
      'Номер': orderNo,
      'Состояние': pick(row, ['Состояние', 'Статус']),
      'Контрагент': pick(row, ['Контрагент', 'Заказчик']),
      'Умершие': deceased,
      'Агент': agent || 'БЕЗ АГЕНТА',
      'Кладбища': pick(row, ['Кладбища', 'Кладбище']),
      'ДатаПохор': pick(row, ['ДатаПохор', 'Дата похорон', 'Дата захоронения']),
      'Сумма': parseOneCNumber(sumRaw),
      'Оплачено': parseOneCNumber(pick(row, ['Оплачено'])),
      'Комментарий': pick(row, ['Комментарий', 'Примечание'])
    });
  }

  if (!outRows.length) {
    throw new Error('Не удалось распознать ни одной строки заказа из файла 1С');
  }
  return outRows;
}

async function uploadFile() {
  const fileInput = document.getElementById('csvFile');
  const enc = document.getElementById('csvEncoding').value;
  const mode = document.getElementById('uploadMode').value;
  const status = document.getElementById('uploadStatus');

  if (!fileInput.files.length) {
    alert('Выберите файл для загрузки');
    return;
  }

  const file = fileInput.files[0];
  const fileNameLow = String(file.name || '').toLowerCase();
  status.innerHTML = 'Чтение и отправка файла...';

  if (uploadSource === 'onec') {
    try {
      const isExcel = fileNameLow.endsWith('.xlsx') || fileNameLow.endsWith('.xls');
      const matrix = isExcel
        ? await readXlsxFirstSheetRows(file)
        : await readCsvMatrixClient(file, enc);
      const rows = normalizeOneCMatrixToRows(matrix);

      status.innerHTML = `Распознано строк 1С: <b>${rows.length}</b>. Отправка на сервер...`;
      const res = await apiPostAction({
        action: 'uploadOneC',
        pin: savedPin,
        mode: mode,
        fileName: file.name,
        rows: rows
      });

      if (!res || !res.ok) {
        status.innerHTML = `<span style="color:var(--red)">Ошибка загрузки 1С: ${esc(res ? res.error : 'нет ответа')}</span>`;
        return;
      }
      status.innerHTML = `<span style="color:var(--green)">Загрузка 1С завершена! Строк: ${res.count ?? rows.length}${res.totalRows !== undefined ? ' (всего на листе: ' + res.totalRows + ')' : ''}</span>`;
      fileInput.value = '';
      await loadData(false);
    } catch (err) {
      status.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(err && err.message ? err.message : err)}</span>`;
    }
    return;
  }

  const reader = new FileReader();
  reader.onload = async function (e) {
    try {
      const csvText = e.target.result;
      const actionName = uploadSource === 'logist' ? 'uploadLogists' : 'upload';
      const res = await apiPostAction({
        action: actionName,
        pin: savedPin,
        csvText: csvText,
        mode: mode
      });
      if (!res || !res.ok) {
        status.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(res ? res.error : 'нет ответа')}</span>`;
        return;
      }
      const extraInfo = actionName === 'upload'
        ? ` · Колонок: ${res.keptCols}/${res.sourceCols} · СВО: ${res.svoCount}`
        : '';
      status.innerHTML = `<span style="color:var(--green)">Готово! Загружено: ${res.count} (всего в базе: ${res.totalRows})${extraInfo}</span>`;
      fileInput.value = '';
      await loadData(false);
    } catch (err) {
      status.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(err && err.message ? err.message : err)}</span>`;
    }
  };
  reader.readAsText(file, enc);
}
