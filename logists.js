/* ===== МОДУЛЬ ЛОГИСТОВ И ПЕРЕКРЁСТНОЙ СВЕРКИ (logists.js) ===== */
(function () {
  const state = {
    data: null,
    loading: false,
    error: '',
    discrepancyFilter: 'ALL',
    lastPeriodKey: ''
  };

  function getApiUrl() {
    if (typeof API_URL !== 'undefined' && API_URL) return API_URL;
    try {
      return localStorage.getItem('agents_api_url') || '';
    } catch (e) {
      return '';
    }
  }

  function getPin() {
    if (typeof savedPin !== 'undefined' && savedPin) return savedPin;
    try {
      return localStorage.getItem('agents_app_pin') || '';
    } catch (e) {
      return '';
    }
  }

  function escapeHtml(s) {
    if (typeof esc === 'function') return esc(s);
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function requestLogistsJsonp(startStr, endStr) {
    return new Promise((resolve, reject) => {
      const apiUrl = getApiUrl();
      const pin = getPin();
      if (!apiUrl) return reject(new Error('Не задан URL API Google Apps Script'));
      if (!pin) return reject(new Error('Не задан PIN-код'));

      const cbName = 'logistsCb_' + Date.now() + '_' + Math.floor(Math.random() * 100000);
      const sep = apiUrl.indexOf('?') === -1 ? '?' : '&';
      const qs = new URLSearchParams({
        action: 'logists',
        pin: pin,
        start: startStr || '',
        end: endStr || '',
        callback: cbName,
        _t: String(Date.now())
      });
      const url = apiUrl + sep + qs.toString();
      const script = document.createElement('script');
      let finished = false;

      const cleanup = () => {
        if (script.parentNode) script.parentNode.removeChild(script);
        try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
      };

      const timer = setTimeout(() => {
        if (finished) return;
        finished = true;
        cleanup();
        reject(new Error('Таймаут запроса данных логистов'));
      }, 30000);

      window[cbName] = function (payload) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        cleanup();
        resolve(payload);
      };

      script.src = url;
      script.async = true;
      script.onerror = function () {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        cleanup();
        reject(new Error('Не удалось загрузить данные логистов из Apps Script'));
      };
      document.body.appendChild(script);
    });
  }

  function refreshLogists(force) {
    const host = document.getElementById('logistTeamsSection');
    if (!host) return;

    const pStart = (typeof rawResponse !== 'undefined' && rawResponse && rawResponse.period) ? rawResponse.period.start : '';
    const pEnd = (typeof rawResponse !== 'undefined' && rawResponse && rawResponse.period) ? rawResponse.period.end : '';
    const periodKey = `${pStart}__${pEnd}`;

    if (!force && state.data && state.lastPeriodKey === periodKey) {
      renderLogistsPanel();
      return;
    }

    state.loading = true;
    state.error = '';
    renderLogistsPanel();

    requestLogistsJsonp(pStart, pEnd)
      .then(res => {
        state.loading = false;
        if (!res || !res.ok) {
          state.error = (res && res.error) ? res.error : 'Ошибка ответа сервера по логистам';
        } else {
          state.data = res;
          state.lastPeriodKey = periodKey;
        }
        renderLogistsPanel();
      })
      .catch(err => {
        state.loading = false;
        state.error = err && err.message ? err.message : String(err);
        renderLogistsPanel();
      });
  }

  function aggregateLogists(events) {
    const byTeam = {};
    const byAgent = {};
    let burial = 0;
    let crem = 0;
    let deliv = 0;
    let hall = 0;
    let other = 0;
    let carryover = 0;
    let onlyLogist = 0;
    let agentMismatch = 0;

    (events || []).forEach(ev => {
      if (ev.bucket === 'burial') burial++;
      else if (ev.bucket === 'crem') crem++;
      else if (ev.bucket === 'deliv') deliv++;
      else if (ev.bucket === 'hall') hall++;
      else other++;

      if (ev.isCarryover) carryover++;
      if (ev.matchStatus === 'only_logist') onlyLogist++;
      if (ev.matchStatus === 'agent_mismatch') agentMismatch++;

      const tName = ev.team || 'Прочие / Уволенные';
      if (!byTeam[tName]) {
        byTeam[tName] = { team: tName, total: 0, burial: 0, crem: 0, other: 0, carryover: 0, mismatch: 0 };
      }
      byTeam[tName].total++;
      if (ev.bucket === 'burial') byTeam[tName].burial++;
      else if (ev.bucket === 'crem') byTeam[tName].crem++;
      else byTeam[tName].other++;
      if (ev.isCarryover) byTeam[tName].carryover++;
      if (ev.matchStatus !== 'ok') byTeam[tName].mismatch++;

      const aName = ev.agent || 'БЕЗ АГЕНТА';
      if (!byAgent[aName]) {
        byAgent[aName] = { agent: aName, team: tName, total: 0, burial: 0, crem: 0, other: 0, carryover: 0 };
      }
      byAgent[aName].total++;
      if (ev.bucket === 'burial') byAgent[aName].burial++;
      else if (ev.bucket === 'crem') byAgent[aName].crem++;
      else byAgent[aName].other++;
      if (ev.isCarryover) byAgent[aName].carryover++;
    });

    return {
      total: (events || []).length,
      burial,
      crem,
      deliv,
      hall,
      other,
      carryover,
      onlyLogist,
      agentMismatch,
      teams: Object.values(byTeam).sort((a, b) => b.total - a.total || a.team.localeCompare(b.team, 'ru')),
      agents: Object.values(byAgent).sort((a, b) => b.total - a.total || a.agent.localeCompare(b.agent, 'ru'))
    };
  }

  function renderLogistsPanel() {
    const host = document.getElementById('logistTeamsSection');
    if (!host) return;

    const headHtml = `
      <div class="acc-head collapsed" id="accLogistsHead" onclick="if(typeof toggleAcc==='function')toggleAcc('accLogistsBody',this)">
        <div class="acc-left">
          <span>📦 Мероприятия логистов и сверка с диспетчером</span>
          <span class="sb-head-meta">${state.data && !state.data.empty ? ((state.data.events || []).length + ' шт.') : ''}</span>
        </div>
        <span class="acc-chev">▾</span>
      </div>
    `;

    if (state.loading) {
      host.innerHTML = headHtml + `<div class="acc-body" id="accLogistsBody"><div class="card" style="font-size:12px;color:var(--muted);">Загружаю данные логистов и сверку...</div></div>`;
      return;
    }
    if (state.error) {
      host.innerHTML = headHtml + `<div class="acc-body" id="accLogistsBody"><div class="card" style="font-size:12px;color:var(--red);">Ошибка: ${escapeHtml(state.error)} <button class="btn secondary" style="margin-top:8px;" onclick="window.LogistsModule.refresh(true)">Повторить</button></div></div>`;
      return;
    }
    if (!state.data || state.data.empty) {
      const msg = (state.data && state.data.message) ? state.data.message : 'Выгрузка логистов ещё не загружена.';
      host.innerHTML = headHtml + `<div class="acc-body collapsed" id="accLogistsBody"><div class="card" style="font-size:12px;color:var(--muted);">${escapeHtml(msg)}</div></div>`;
      return;
    }

    const events = state.data.events || [];
    const discrepancies = state.data.discrepancies || [];
    const agg = aggregateLogists(events);

    const teamRows = agg.teams.map(t => `
      <tr>
        <th class="hm-sticky">${escapeHtml(t.team)}</th>
        <td class="ct-cell"><b>${t.total}</b></td>
        <td class="ct-cell">${t.burial}</td>
        <td class="ct-cell">${t.crem}</td>
        <td class="ct-cell">${t.other}</td>
        <td class="ct-cell">${t.carryover}</td>
        <td class="ct-cell ${t.mismatch > 0 ? 'neg' : 'zero'}">${t.mismatch}</td>
      </tr>
    `).join('');

    const agentRows = agg.agents.slice(0, 45).map(a => `
      <tr>
        <th class="hm-sticky" title="${escapeHtml(a.agent)}">
          ${escapeHtml(a.agent)}
          <div style="font-size:10px;color:var(--muted);font-weight:400;">${escapeHtml(a.team)}</div>
        </th>
        <td class="ct-cell"><b>${a.total}</b></td>
        <td class="ct-cell">${a.burial}</td>
        <td class="ct-cell">${a.crem}</td>
        <td class="ct-cell">${a.other}</td>
        <td class="ct-cell">${a.carryover}</td>
      </tr>
    `).join('');

    const filteredDisc = state.discrepancyFilter === 'ALL'
      ? discrepancies
      : discrepancies.filter(d => d.type === state.discrepancyFilter);

    const discHtml = filteredDisc.length
      ? filteredDisc.slice(0, 80).map(d => `
          <div class="flag-item" style="padding:8px 0 8px 10px;border-bottom:1px solid var(--border);font-size:11px;">
            <div><b>${escapeHtml(d.label)}</b> · <span style="color:var(--muted);">${escapeHtml(d.bYmd || '')}</span></div>
            <div>Агент: <b>${escapeHtml(d.agent)}</b> (${escapeHtml(d.team)}) · ${escapeHtml(d.title)}</div>
            <div style="color:var(--muted);">Логист: ${escapeHtml(d.logId)} · Диспетчер: ${escapeHtml(d.dispInfo)}</div>
          </div>
        `).join('')
      : `<div style="font-size:12px;color:var(--green);">Расхождений в выбранном фильтре нет.</div>`;

    host.innerHTML = headHtml + `
      <div class="acc-body collapsed" id="accLogistsBody">
        <div class="card" style="padding:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
            <div style="font-size:11px;color:var(--muted);">
              Период по дате захоронения: <b>${escapeHtml(state.data.period.start)} — ${escapeHtml(state.data.period.end)}</b> · Переходящих с прошл. мес.: <b>${agg.carryover}</b>
            </div>
            <button class="btn secondary" style="padding:5px 10px;font-size:11px;width:auto;margin-top:0;" onclick="window.LogistsModule.refresh(true)">↻ Обновить сверку</button>
          </div>

          <div class="kpi-grid" style="grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;">
            <div class="kpi-card"><div class="kpi-label">Мероприятий</div><div class="kpi-val">${agg.total}</div></div>
            <div class="kpi-card"><div class="kpi-label">В землю</div><div class="kpi-val">${agg.burial}</div></div>
            <div class="kpi-card"><div class="kpi-label">Кремация / урна</div><div class="kpi-val">${agg.crem}</div></div>
            <div class="kpi-card"><div class="kpi-label">Расхождений</div><div class="kpi-val" style="color:${discrepancies.length ? 'var(--red)' : 'var(--green)'}">${discrepancies.length}</div></div>
          </div>

          <div style="font-size:11px;font-weight:700;margin-bottom:4px;">По командам</div>
          <div class="hm-wrap" style="margin-bottom:10px;">
            <table class="hm-table">
              <thead>
                <tr>
                  <th class="hm-sticky">Команда</th>
                  <th>Итого</th>
                  <th>Земля</th>
                  <th>Кремац.</th>
                  <th>Проч.</th>
                  <th>Перех.</th>
                  <th>Сверка</th>
                </tr>
              </thead>
              <tbody>${teamRows || '<tr><td colspan="7">Нет данных</td></tr>'}</tbody>
            </table>
          </div>

          <div style="font-size:11px;font-weight:700;margin-bottom:4px;">По агентам (мероприятия)</div>
          <div class="hm-wrap" style="margin-bottom:10px;">
            <table class="hm-table">
              <thead>
                <tr>
                  <th class="hm-sticky">Агент</th>
                  <th>Меропр.</th>
                  <th>Земля</th>
                  <th>Кремац.</th>
                  <th>Проч.</th>
                  <th>Перех.</th>
                </tr>
              </thead>
              <tbody>${agentRows || '<tr><td colspan="6">Нет данных</td></tr>'}</tbody>
            </table>
          </div>

          <div style="font-size:11px;font-weight:700;margin-bottom:6px;">Перекрёстная сверка с диспетчером (${filteredDisc.length})</div>
          <div class="presets" style="padding:0 0 6px 0;">
            <button class="chip ${state.discrepancyFilter === 'ALL' ? 'active' : ''}" onclick="window.LogistsModule.setDiscFilter('ALL')">Все (${discrepancies.length})</button>
            <button class="chip ${state.discrepancyFilter === 'only_logist' ? 'active' : ''}" onclick="window.LogistsModule.setDiscFilter('only_logist')">Только логисты (${agg.onlyLogist})</button>
            <button class="chip ${state.discrepancyFilter === 'agent_mismatch' ? 'active' : ''}" onclick="window.LogistsModule.setDiscFilter('agent_mismatch')">Разный агент (${agg.agentMismatch})</button>
            <button class="chip ${state.discrepancyFilter === 'only_dispatcher' ? 'active' : ''}" onclick="window.LogistsModule.setDiscFilter('only_dispatcher')">Договор без мерокр. (${discrepancies.filter(x => x.type === 'only_dispatcher').length})</button>
          </div>
          <div>${discHtml}</div>
        </div>
      </div>
    `;
  }

  function setDiscFilter(f) {
    state.discrepancyFilter = f;
    renderLogistsPanel();
  }

  function postLogistsCsv(csvText, mode) {
    return new Promise((resolve, reject) => {
      const apiUrl = getApiUrl();
      const pin = getPin();
      if (!apiUrl) return reject(new Error('Не задан URL API Google Apps Script'));
      if (!pin) return reject(new Error('Не задан PIN-код'));

      fetch(apiUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'uploadLogists', pin: pin, csvText: csvText, mode: mode || 'upsert' })
      })
        .then(r => r.json())
        .then(resolve)
        .catch(reject);
    });
  }

  window.LogistsModule = {
    refresh: refreshLogists,
    setDiscFilter: setDiscFilter,
    postLogistsCsv: postLogistsCsv,
    getSnapshot: () => ({ data: state.data, agg: state.data ? aggregateLogists(state.data.events || []) : null })
  };
})();