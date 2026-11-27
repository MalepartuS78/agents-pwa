// ВСТАВЬТЕ СЮДА URL ВАШЕГО ВЕБ-ПРИЛОЖЕНИЯ GOOGLE APPS SCRIPT (заканчивается на /exec):
const API_URL = 'https://script.google.com/macros/s/AKfycbzFNFaxOMjFoM1R4KE5WOkgcE0hHJcpeVxucL3ODGvTmyKPtSFx7qIB9vlFclHOCGTZ/exec';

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

// Глобальные фильтры левой панели
let gFilters = {
  initialized: false,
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

async function apiGetDashboard(pin, startStr, endStr) {
  ensureApiConfigured();
  const qs = new URLSearchParams({
    action: 'api',
    pin: pin,
    start: startStr || '',
    end: endStr || '',
    _t: String(Date.now())
  });
  const resp = await fetch(`${API_URL}?${qs.toString()}`, {
    method: 'GET',
    redirect: 'follow'
  });
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  return await resp.json();
}

async function apiUploadCsv(pin, csvText, mode) {
  ensureApiConfigured();
  const resp = await fetch(API_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: 'upload',
      pin: pin,
      csvText: csvText,
      mode: mode
    })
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

function downloadHtmlExcel(filename, tableInnerHtml) {
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body><table border="1">${tableInnerHtml}</table></body></html>`;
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
}

function switchSlice(name, btn) {
  activeSlice = name;
  document.querySelectorAll('#sliceChips .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  if (viewModel) renderSlice(name);
}

function applyPreset(type, btn) {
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

    initOrSyncGlobalFilters(res.meta);
    renderSidebar();
    recomputeAndRenderAll();
  } catch (err) {
    document.getElementById('loader').style.display = 'none';
    const msg = 'Ошибка сети/сервера: ' + (err && err.message ? err.message : err);
    if (isAuthCheck) document.getElementById('pinErr').textContent = msg;
    else alert(msg);
  }
}

/* ===== ЛЕВАЯ ПАНЕЛЬ ФИЛЬТРОВ ===== */
function initOrSyncGlobalFilters(meta) {
  if (!gFilters.initialized) {
    gFilters.mmk = 'ALL';
    gFilters.svo = 'ALL';
    gFilters.shift = 'ALL';
    gFilters.teams = new Set(meta.allTeams);
    gFilters.agents = new Set(meta.allAgents);
    gFilters.dispatchers = new Set(meta.allDispatchers || []);
    const defNtLow = new Set(meta.defaultNonTarget.map(x => x.toLowerCase()));
    gFilters.nonTarget = new Set(meta.allStages.filter(st => defNtLow.has(st.toLowerCase())));
    gFilters.initialized = true;
  }
}

function resetGlobalFilters() {
  if (!rawResponse) return;
  gFilters.initialized = false;
  initOrSyncGlobalFilters(rawResponse.meta);
  const searchEl = document.getElementById('sbAgentSearch');
  if (searchEl) searchEl.value = '';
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
    gFilters.teams = checked ? new Set(rawResponse.meta.allTeams) : new Set();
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
  const tAll = m.allTeams.length;
  const aAll = m.allAgents.length;
  const dAll = (m.allDispatchers || []).length;

  document.getElementById('sbTeamsCount').textContent = gFilters.teams.size === tAll ? 'Все' : `${gFilters.teams.size}/${tAll}`;
  document.getElementById('sbAgentsCount').textContent = gFilters.agents.size === aAll ? 'Все' : `${gFilters.agents.size}/${aAll}`;
  document.getElementById('sbDispCount').textContent = gFilters.dispatchers.size === dAll ? 'Все' : `${gFilters.dispatchers.size}/${dAll}`;
  document.getElementById('sbNtCount').textContent = String(gFilters.nonTarget.size);

  let activeCnt = 0;
  if (gFilters.mmk !== 'ALL') activeCnt++;
  if (gFilters.svo !== 'ALL') activeCnt++;
  if (gFilters.shift !== 'ALL') activeCnt++;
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

  document.getElementById('sbTeamsList').innerHTML = m.allTeams.map(t => {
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

  // Красные флаги (сделки СВО исключены из «Договор без района», так как груз из другого города)
  const nowTs = rawResponse.serverNowTs || Date.now();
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

  viewModel = {
    kpi: calcKpiClient(deals),
    prevKpi: calcKpiClient(prevDeals),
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
    deals
  };

  const p = rawResponse.period;
  const tags = [];
  if (gFilters.mmk === 'Да') tags.push('только ММК');
  if (gFilters.mmk === 'Нет') tags.push('Не ММК');
  if (gFilters.svo === 'Да') tags.push('только СВО');
  if (gFilters.svo === 'Нет') tags.push('Не СВО');
  if (gFilters.shift !== 'ALL') tags.push(gFilters.shift);
  const tagStr = tags.length ? ` · ${tags.join(', ')}` : '';
  document.getElementById('periodLabel').textContent =
    `${p.start} — ${p.end} (сравн. с ${p.prevStart} — ${p.prevEnd}) · Записей: ${deals.length}${tagStr}`;

  renderKpi(viewModel.kpi, viewModel.prevKpi);
  renderCharts(viewModel.daily, viewModel.stages);
  renderFlagsSection(viewModel.flags, viewModel.flagCounts);
  renderGroups('teamsList', viewModel.teams, false);
  renderGroups('agentsList', viewModel.agents, true);
  document.getElementById('teamsCountLbl').textContent = `${viewModel.teams.length} шт.`;
  document.getElementById('agentsCountLbl').textContent = `${viewModel.agents.length} шт.`;
  renderSlice(activeSlice);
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

/* ===== ДИСПЕТЧЕРЫ (БЕЗ ШТРАФА ЗА СВО В РАЙОНАХ И ЗАМЕРАХ ДОЕЗДА) ===== */
function exportDispatchersExcel() {
  if (!lastDispRows || !lastDispRows.length) return;
  const head = '<tr><th>Диспетчер</th><th>Заявок</th><th>СВО</th><th>Целевых</th><th>Договоры</th><th>Конверсия (%)</th><th>Потери</th><th>Без района (шт, без СВО)</th><th>Без района (% дог)</th><th>Потери без конк.</th><th>Заполнен доезд (%, без СВО)</th></tr>';
  const body = lastDispRows.map(r =>
    `<tr><td>${esc(r.name)}</td><td>${r.total}</td><td>${r.svoCnt}</td><td>${r.target}</td><td>${r.success}</td><td>${r.conv}</td><td>${r.lost}</td><td>${r.noDist}</td><td>${r.noDistPct}</td><td>${r.noComp}</td><td>${r.arrFillPct !== null ? r.arrFillPct : '—'}</td></tr>`
  ).join('');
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
  const headerRow = '<tr><th>Конкурент</th><th>Потери</th><th>Доля потерь (%)</th><th>Мед. доезд (мин)</th></tr>';
  const bodyRows = h.rows.map(r =>
    `<tr><td>${esc(r.name)}</td><td>${r.count}</td><td>${r.share}</td><td>${r.medArr !== null ? r.medArr : '—'}</td></tr>`
  ).join('');
  const footRow = `<tr><td><b>ИТОГО</b></td><td><b>${h.total}</b></td><td><b>100.0</b></td><td><b>${h.totalMedArr !== null ? h.totalMedArr : '—'}</b></td></tr>`;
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
  const head = `<tr><th>Агент</th><th>Команда</th><th>Всего заявок</th><th>Заявок к замеру (без СВО)</th><th>Замеров (%)</th><th>Операт. выездов (<= ${speedMaxThr} м)</th><th>Мед. доезд (мин)</th><th>Макс. доезд (мин)</th></tr>`;
  const body = lastSpeedRows.map(r =>
    `<tr><td>${esc(r.name)}</td><td>${esc(r.team)}</td><td>${r.total}</td><td>${r.eligCnt}</td><td>${r.fillPct !== null ? r.fillPct : '—'}</td><td>${r.fastCnt}</td><td>${r.medArr !== null ? r.medArr : '—'}</td><td>${r.maxArr !== null ? r.maxArr : '—'}</td></tr>`
  ).join('');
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
  const headerRow = `<tr><th>${esc(h.rowLabel)}</th>${h.cols.map(c => `<th>${esc(c)}</th>`).join('')}<th>ИТОГО</th></tr>`;
  const bodyRows = h.rows.map(rn => {
    const tds = h.cols.map(cn => `<td>${esc(h.matrixText[rn][cn])}</td>`).join('');
    return `<tr><td>${esc(rn)}</td>${tds}<td><b>${esc(h.rowTotals[rn])}</b></td></tr>`;
  }).join('');
  const footRow = `<tr><td><b>ИТОГО</b></td>${h.cols.map(cn => `<td><b>${esc(h.colTotals[cn])}</b></td>`).join('')}<td><b>${esc(h.grandTotal)}</b></td></tr>`;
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

  let grandTotal = 0, grandTarget = 0, grandSuccess = 0, grandLost = 0;
  rowObjs.forEach(r => {
    grandTotal += r.total; grandTarget += r.target; grandSuccess += r.success; grandLost += r.lost;
  });
  colNames.forEach(cn => {
    const cObj = colMap[cn];
    colTotals[cn] = isConv
      ? (cObj.target > 0 ? Math.round(cObj.success / cObj.target * 100) + '%' : '—')
      : getVal(cObj);
  });
  const grandVal = isConv
    ? (grandTarget > 0 ? Math.round(grandSuccess / grandTarget * 100) + '%' : '—')
    : (metric === 'lost' ? grandLost : (metric === 'success' ? grandSuccess : grandTotal));

  const rowLabel = getDimLabel(bState.g1);
  const colLabel = getDimLabel(bState.g2);
  const scaleMax = isConv ? 100 : Math.max(maxCell, 1);

  lastHeatmap = {
    rowLabel, colLabel, rows: rowNames, cols: colNames, cells,
    matrixText, rowTotals, colTotals, grandTotal: grandVal
  };

  const headerCells = colNames.map(c => `<th title="${esc(c)}">${esc(c)}</th>`).join('');
  const footCells = colNames.map(cn => `<td class="hm-tot">${esc(colTotals[cn])}</td>`).join('');

  const ctRows = rowNames.map((rn, rIdx) => {
    const tds = colNames.map((cn, cIdx) => {
      const cell = cells[rn] ? cells[rn][cn] : null;
      const val = getVal(cell);
      const hasData = cell && cell.total > 0;
      const txt = isConv ? (hasData && cell.target > 0 ? val + '%' : '0') : val;
      return `<td class="ct-cell ${val === 0 ? 'zero' : ''}" onclick="onHmCellClick(${rIdx},${cIdx})">${txt}</td>`;
    }).join('');
    return `<tr><th class="hm-sticky" title="${esc(rn)}">${esc(rn)}</th>${tds}<td class="hm-tot">${esc(rowTotals[rn])}</td></tr>`;
  }).join('');

  const hmRows = rowNames.map((rn, rIdx) => {
    const tds = colNames.map((cn, cIdx) => {
      const cell = cells[rn] ? cells[rn][cn] : null;
      const val = getVal(cell);
      const hasData = cell && cell.total > 0;
      const txt = isConv ? (hasData && cell.target > 0 ? val + '%' : '·') : val;
      const style = getHeatCellStyle(hasData ? val : 0, scaleMax, palette);
      return `<td class="hm-cell" style="${style}" onclick="onHmCellClick(${rIdx},${cIdx})">${txt}</td>`;
    }).join('');
    return `<tr><th class="hm-sticky" title="${esc(rn)}">${esc(rn)}</th>${tds}<td class="hm-tot">${esc(rowTotals[rn])}</td></tr>`;
  }).join('');

  out.innerHTML = `
    <div class="acc-head" onclick="toggleAcc('accCrossTable', this)">
      <div class="acc-left"><span>📊 Таблица: ${esc(rowLabel)} × ${esc(colLabel)}</span><span class="sb-head-meta">${filtered.length} шт.</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accCrossTable">
      <div class="card" style="padding:10px;">
        <div class="hm-wrap">
          <table class="hm-table">
            <thead><tr><th class="hm-sticky">${esc(rowLabel)}</th>${headerCells}<th class="hm-tot">ИТОГО</th></tr></thead>
            <tbody>
              ${ctRows}
              <tr><th class="hm-sticky hm-tot">ИТОГО</th>${footCells}<td class="hm-tot">${esc(grandVal)}</td></tr>
            </tbody>
          </table>
        </div>
        <button class="btn secondary" onclick="exportCrossTableExcel()">📥 Скачать срез в Excel</button>
      </div>
    </div>

    <div class="acc-head" onclick="toggleAcc('accHeatmap', this)">
      <div class="acc-left"><span>🔥 Тепловая карта: ${esc(rowLabel)} × ${esc(colLabel)}</span></div>
      <span class="acc-chev">▾</span>
    </div>
    <div class="acc-body" id="accHeatmap">
      <div class="card" style="padding:10px;">
        <div class="hm-legend">
          <span>${metricLabel}: 0</span>
          <div class="hm-bar ${palette}"></div>
          <span>${isConv ? '100%' : maxCell}</span>
        </div>
        <div class="hm-wrap">
          <table class="hm-table">
            <thead><tr><th class="hm-sticky">${esc(rowLabel)}</th>${headerCells}<th class="hm-tot">ИТОГО</th></tr></thead>
            <tbody>
              ${hmRows}
              <tr><th class="hm-sticky hm-tot">ИТОГО</th>${footCells}<td class="hm-tot">${esc(grandVal)}</td></tr>
            </tbody>
          </table>
        </div>
        <div id="hmDetailBox" class="hm-detail">Нажмите на любую ячейку таблицы или тепловой карты, чтобы увидеть подробную статистику.</div>
      </div>
    </div>
  `;
}

function renderBuilderResults() {
  const out = document.getElementById('builderOut');
  if (!out) return;
  const list = (viewModel.deals || []).filter(d => {
    if (bState.fDist !== 'ALL' && d.district !== bState.fDist) return false;
    if (bState.fOut === 'TARGET' && d.isNonTarget) return false;
    if (bState.fOut === 'SUCCESS' && !d.isSuccess) return false;
    if (bState.fOut === 'LOST' && !d.isLostComp) return false;
    if (bState.fOut === 'NONTARGET' && !d.isNonTarget) return false;
    return true;
  });

  if (bState.g2 !== 'none' && bState.g2 !== bState.g1) {
    renderMatrixAndHeatmap(list);
    return;
  }

  const filtered = bState.hideEmpty
    ? list.filter(d => !isEmptyDimVal(getDimVal(d, bState.g1), bState.g1))
    : list;

  const groups = {};
  filtered.forEach(d => {
    const k1 = getDimVal(d, bState.g1);
    if (!groups[k1]) groups[k1] = { name: k1, total: 0, target: 0, success: 0, lost: 0, arr: [] };
    const g = groups[k1];
    g.total++;
    if (!d.isNonTarget) {
      g.target++;
      if (d.isSuccess) g.success++;
      else if (d.isLostComp) g.lost++;
    }
    if (d.arrMin !== null) g.arr.push(d.arrMin);
  });

  const rows = Object.values(groups).map(g => ({
    name: g.name, total: g.total, target: g.target, success: g.success, lost: g.lost,
    conv: g.target > 0 ? +(g.success / g.target * 100).toFixed(1) : 0,
    medArr: calcMedian(g.arr)
  }));

  rows.sort((a, b) => {
    if (bState.sort === 'conv') return b.conv - a.conv || b.total - a.total;
    if (bState.sort === 'lost') return b.lost - a.lost || b.total - a.total;
    if (bState.sort === 'speed') return (a.medArr ?? 9999) - (b.medArr ?? 9999);
    if (bState.sort === 'name') return a.name.localeCompare(b.name, 'ru');
    return b.total - a.total;
  });

  if (!rows.length) {
    out.innerHTML = '<div class="card">Нет сделок под выбранные фильтры</div>';
    return;
  }

  out.innerHTML = `<div class="section-title">${esc(getDimLabel(bState.g1))} · Сделок: ${filtered.length} · Групп: ${rows.length}</div>` +
    rows.map(r => `
      <div class="card">
        <div class="team-header">
          <div class="team-name">${esc(r.name)}</div>
          <div class="team-conv">${r.conv}%</div>
        </div>
        <div class="metrics-line">
          <div class="m-box"><span>Всего / Цел</span><strong>${r.total} / ${r.target}</strong></div>
          <div class="m-box"><span>Договоры</span><strong style="color:var(--green)">${r.success}</strong></div>
          <div class="m-box"><span>Потери</span><strong style="color:var(--red)">${r.lost}</strong></div>
          <div class="m-box"><span>Доезд</span><strong>${r.medArr !== null ? r.medArr + ' м' : '—'}</strong></div>
        </div>
      </div>
    `).join('');
}

/* ===== ПРОЧИЕ СРЕЗЫ ===== */
function renderDealsList() {
  const out = document.getElementById('dealsListOut');
  if (!out) return;
  const q = dealsQuery.trim().toLowerCase();
  const all = (viewModel.deals || []).slice().reverse();
  const filtered = q
    ? all.filter(d =>
        String(d.id).toLowerCase().includes(q) ||
        d.agent.toLowerCase().includes(q) ||
        d.dispatcher.toLowerCase().includes(q) ||
        d.district.toLowerCase().includes(q) ||
        d.stage.toLowerCase().includes(q) ||
        d.entryType.toLowerCase().includes(q) ||
        d.hospitalDept.toLowerCase().includes(q) ||
        d.crew.toLowerCase().includes(q) ||
        d.competitor.toLowerCase().includes(q) ||
        (d.svo === 'Да' && 'сво'.includes(q)) ||
        (d.mmk === 'Да' && 'ммк'.includes(q))
      )
    : all;
  const list = filtered.slice(0, 150);
  out.innerHTML = `<div class="section-title">Показано: ${list.length} из ${filtered.length}</div>` +
    (list.length ? list.map(d => `
      <div class="card">
        <div class="flag-top"><span>#${esc(d.id)} · ${esc(d.ymd)} (${esc(d.weekday)}, ${esc(d.hour)})${d.svo === 'Да' ? '<span class="svo-tag">СВО</span>' : ''}</span><span>${esc(d.agent)}</span></div>
        <div class="flag-sub"><b>${esc(d.stage)}</b> · ${esc(d.district)}${d.mmk === 'Да' ? ' · <b style="color:var(--accent)">ММК</b>' : ''}</div>
        <div class="flag-sub">Вход: ${esc(d.entryType)}${d.arrMin !== null ? ' · Доезд: ' + d.arrMin + ' м' : ''} · Дисп.: ${esc(d.dispatcher)}</div>
        ${d.hospitalDept !== 'Не указано' || d.crew !== 'Не указана' ? `<div class="flag-sub">${d.hospitalDept !== 'Не указано' ? 'Отд.: ' + esc(d.hospitalDept) : ''}${d.hospitalDept !== 'Не указано' && d.crew !== 'Не указана' ? ' · ' : ''}${d.crew !== 'Не указана' ? 'Вывозка: ' + esc(d.crew) : ''}</div>` : ''}
        ${d.competitor && d.competitor !== 'Не указан' ? `<div class="flag-sub" style="color:var(--red)">Конкурент: ${esc(d.competitor)}</div>` : ''}
      </div>
    `).join('') : '<div class="card">Сделки не найдены</div>');
}

function onDealsSearch(val) {
  dealsQuery = val;
  renderDealsList();
}

function renderSlice(name) {
  const box = document.getElementById('sliceContent');
  if (!viewModel) return;
  if (name === 'builder') { renderBuilder(); return; }
  if (name === 'dispatchers') { renderDispatchersSlice(); return; }
  if (name === 'competitors') { renderCompetitorsSlice(); return; }
  if (name === 'speed') { renderSpeedSlice(); return; }
  if (name === 'districts') {
    box.innerHTML = `<div class="section-title">Сводка по районам (${viewModel.districts.length})</div>` + renderAggCards(viewModel.districts, true);
  } else if (name === 'sources') {
    box.innerHTML = `
      <div class="note-banner">
        ℹ️ Приоритет у колонки «Тип входа», при пустом значении берётся «Тип входа 2 (МГН)» (пометка: уточнить в понедельник).
        Совпадение источника с агентом сделки считается «Личным обращением».
      </div>
      <div class="acc-head" onclick="toggleAcc('accSrcEntry', this)">
        <div class="acc-left"><span>Каналы входа</span><span class="sb-head-meta">${viewModel.entryTypes.length} шт.</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body" id="accSrcEntry">${renderAggCards(viewModel.entryTypes, false)}</div>

      <div class="acc-head collapsed" onclick="toggleAcc('accSrcHosp', this)">
        <div class="acc-left"><span>Больницы</span><span class="sb-head-meta">${viewModel.hospitals.length} шт.</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body collapsed" id="accSrcHosp">${renderAggCards(viewModel.hospitals, false)}</div>

      <div class="acc-head collapsed" onclick="toggleAcc('accSrcDept', this)">
        <div class="acc-left"><span>Отделения больниц</span><span class="sb-head-meta">${viewModel.hospitalDepts.length} шт.</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body collapsed" id="accSrcDept">${renderAggCards(viewModel.hospitalDepts, false)}</div>

      <div class="acc-head collapsed" onclick="toggleAcc('accSrcMorg', this)">
        <div class="acc-left"><span>Морги</span><span class="sb-head-meta">${viewModel.morgues.length} шт.</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body collapsed" id="accSrcMorg">${renderAggCards(viewModel.morgues, false)}</div>

      <div class="acc-head collapsed" onclick="toggleAcc('accSrcCrew', this)">
        <div class="acc-left"><span>Бригады вывозки</span><span class="sb-head-meta">${viewModel.crews.length} шт.</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body collapsed" id="accSrcCrew">${renderAggCards(viewModel.crews, false)}</div>

      <div class="acc-head collapsed" onclick="toggleAcc('accSrcCall', this)">
        <div class="acc-left"><span>Коллтрекинг (реклама)</span><span class="sb-head-meta">${viewModel.callSources.length} шт.</span></div>
        <span class="acc-chev">▾</span>
      </div>
      <div class="acc-body collapsed" id="accSrcCall">${renderAggCards(viewModel.callSources, false)}</div>
    `;
  } else if (name === 'deals') {
    box.innerHTML = `
      <input type="search" placeholder="Поиск по ID, агенту, диспетчеру, району, СВО, ММК..." value="${esc(dealsQuery)}" oninput="onDealsSearch(this.value)" style="margin-top:0;margin-bottom:8px;">
      <div id="dealsListOut"></div>
    `;
    renderDealsList();
  }
}

/* ===== ЗАГРУЗКА CSV ЧЕРЕЗ POST API ===== */
function uploadCsv() {
  const fileInput = document.getElementById('csvFile');
  const status = document.getElementById('uploadStatus');
  const btn = document.getElementById('uploadBtn');
  if (!fileInput.files || !fileInput.files.length) {
    status.innerHTML = '<span style="color:var(--red)">Выберите CSV-файл</span>';
    return;
  }
  const file = fileInput.files.item(0);
  const encoding = document.getElementById('csvEncoding').value;
  const mode = document.getElementById('uploadMode').value;
  btn.disabled = true;
  status.textContent = 'Загрузка...';
  const reader = new FileReader();
  reader.onload = async function(e) {
    try {
      const res = await apiUploadCsv(savedPin, e.target.result, mode);
      btn.disabled = false;
      if (!res || !res.ok) {
        status.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(res ? res.error : 'нет ответа')}</span>`;
        return;
      }
      const extra = res.updated !== undefined ? ` (обновлено: ${res.updated}, добавлено: ${res.added}, всего: ${res.totalRows})` : '';
      const svoInfo = res.svoCount !== undefined ? ` · СВО: ${res.svoCount}` : '';
      const colsInfo = res.keptCols ? ` · Колонок: ${res.keptCols} из ${res.sourceCols}` : '';
      status.innerHTML = `<span style="color:var(--green)">Готово! ${esc(res.mode)}: ${res.count} строк${extra}${svoInfo}${colsInfo}</span>`;
      gFilters.initialized = false;
      loadData();
    } catch (err) {
      btn.disabled = false;
      status.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(err && err.message ? err.message : err)}</span>`;
    }
  };
  reader.readAsText(file, encoding);
}
