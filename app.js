// ... existing code ...
// Состояние выгрузки подробного отчёта
let reportScope = 'all';

// Источник выгрузки в меню «Загрузка» ('dispatcher' | 'logist')
let uploadSource = 'dispatcher';

// Состояние режима «Сутки дежурства (08:00 → 08:00)» и «Дежурная команда»
// ... existing code ...
  renderGroups('teamsList', viewModel.teams, false);
  renderGroups('agentsList', viewModel.agents, true);
  document.getElementById('teamsCountLbl').textContent = `${viewModel.teams.length} шт.`;
  document.getElementById('agentsCountLbl').textContent = `${viewModel.agents.length} шт.`;
  if (window.LogistsModule && typeof window.LogistsModule.refresh === 'function') {
    window.LogistsModule.refresh(false);
  }
  renderMonumentsTab();
  renderSlice(activeSlice);
}
// ... existing code ...
/* ===== ЗАГРУЗКА CSV ЧЕРЕЗ POST API ===== */
function setUploadSource(src, btn) {
  uploadSource = src === 'logist' ? 'logist' : 'dispatcher';
  document.querySelectorAll('#uploadSourceSeg .seg-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const descEl = document.getElementById('uploadSourceDesc');
  if (descEl) {
    descEl.innerHTML = uploadSource === 'logist'
      ? 'Выберите выгрузку <b>логистов</b> (разделитель <code>;</code>). Сохраняются колонки <code>ID</code>, <code>Дата создания</code>, <code>Дата захоронения</code>, <code>Название сделки</code>, <code>Стадия сделки</code>, <code>Агент (МГН и ЧЛБ)</code>, <code>Вид захоронения (МГН)</code> в отдельный лист <code>logists</code>.'
      : 'Выберите файл <b>deals.csv</b> диспетчерской воронки (разделитель <code>;</code>). При импорте автоматически сохраняются аналитические колонки (включая признак <b>СВО</b>) в лист <code>deals</code>.';
  }
}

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
  status.textContent = uploadSource === 'logist' ? 'Загрузка выгрузки логистов...' : 'Загрузка...';
  const reader = new FileReader();
  reader.onload = async function(e) {
    try {
      if (uploadSource === 'logist') {
        if (!window.LogistsModule || typeof window.LogistsModule.postLogistsCsv !== 'function') {
          btn.disabled = false;
          status.innerHTML = '<span style="color:var(--red)">Модуль logists.js не подключён</span>';
          return;
        }
        const resLog = await window.LogistsModule.postLogistsCsv(e.target.result, mode);
        btn.disabled = false;
        if (!resLog || !resLog.ok) {
          status.innerHTML = `<span style="color:var(--red)">Ошибка: ${esc(resLog ? resLog.error : 'нет ответа')}</span>`;
          return;
        }
        const extraLog = resLog.updated !== undefined ? ` (обновлено: ${resLog.updated}, добавлено: ${resLog.added}, всего: ${resLog.totalRows})` : '';
        status.innerHTML = `<span style="color:var(--green)">Готово (логисты)! ${esc(resLog.mode)}: ${resLog.count} строк${extraLog}</span>`;
        window.LogistsModule.refresh(true);
        return;
      }

      const res = await apiPostAction({
        action: 'upload',
        pin: savedPin,
        csvText: e.target.result,
        mode: mode
      });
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