/* Calendario mensual interactivo de UC Castellar. Se inicializa al abrir la pestaña Campeonato 2026. */
(function () {
  const root = document.getElementById('club-calendar');
  if (!root || typeof CAMPEONATO_EVENTOS === 'undefined') return;

  let initialized = false;
  let month = new Date();
  month = new Date(month.getFullYear(), month.getMonth(), 1);
  let selectedDate = null;

  const pad = n => String(n).padStart(2, '0');
  const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const monthLabel = d => d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  const dateLabel = key => {
    const d = new Date(key + 'T12:00:00');
    return d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };
  const eventsFor = key => CAMPEONATO_EVENTOS.filter(e => e.date === key);
  const eventsInMonth = () => CAMPEONATO_EVENTOS.filter(e => e.date.slice(0, 7) === `${month.getFullYear()}-${pad(month.getMonth() + 1)}`);

  function renderDetails(key) {
    const panel = root.querySelector('#club-calendar-details');
    const events = eventsFor(key);
    if (!events.length) {
      panel.innerHTML = `<div class="calendar-empty"><strong>${esc(dateLabel(key))}</strong><span>No hay rutas ni eventos registrados para este día.</span></div>`;
      return;
    }
    panel.innerHTML = `<div class="calendar-detail-heading"><h4>${esc(dateLabel(key))}</h4><span>${events.length} ${events.length === 1 ? 'actividad' : 'actividades'}</span></div>
      <div class="calendar-event-list">${events.map(e => `
        <article class="calendar-event ${e.type === 'evento' ? 'is-event' : 'is-route'}">
          <div class="calendar-event-type">${e.type === 'evento' ? 'Evento del club' : 'Ruta'}</div>
          <div class="calendar-event-main">
            <h5>${esc(e.title)}</h5>
            ${e.time ? `<div class="calendar-event-time">Salida / hora: ${esc(e.time)} h</div>` : ''}
            ${e.description ? `<p>${esc(e.description).replace(/\n/g, '<br>')}</p>` : ''}
          </div>
        </article>`).join('')}</div>`;
  }

  function render() {
    const year = month.getFullYear();
    const m = month.getMonth();
    const first = new Date(year, m, 1);
    const daysInMonth = new Date(year, m + 1, 0).getDate();
    const offset = (first.getDay() + 6) % 7; // lunes primero
    const monthEvents = eventsInMonth();
    const counts = new Map();
    monthEvents.forEach(e => counts.set(e.date, (counts.get(e.date) || 0) + 1));
    const today = keyOf(new Date());
    const chosen = selectedDate && selectedDate.slice(0, 7) === `${year}-${pad(m + 1)}`
      ? selectedDate : (counts.has(today) && today.slice(0, 7) === `${year}-${pad(m + 1)}` ? today : null);
    selectedDate = chosen;

    let cells = '';
    for (let i = 0; i < offset; i++) cells += '<div class="calendar-day is-blank" aria-hidden="true"></div>';
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${year}-${pad(m + 1)}-${pad(day)}`;
      const count = counts.get(date) || 0;
      const cls = ['calendar-day', count ? 'has-events' : '', date === today ? 'is-today' : '', date === chosen ? 'is-selected' : ''].filter(Boolean).join(' ');
      cells += `<button type="button" class="${cls}" data-date="${date}" ${count ? 'aria-label="' + day + ', ' + count + ' actividades"' : 'aria-label="' + day + '"'}>
        <span>${day}</span>${count ? `<i>${count}</i>` : ''}
      </button>`;
    }
    const totalRoutes = monthEvents.filter(e => e.type === 'ruta').length;
    const totalOther = monthEvents.filter(e => e.type === 'evento').length;
    root.innerHTML = `
      <div class="calendar-toolbar">
        <button type="button" class="calendar-nav" data-move="-1" aria-label="Mes anterior">‹</button>
        <h4>${esc(monthLabel(month))}</h4>
        <button type="button" class="calendar-nav" data-move="1" aria-label="Mes siguiente">›</button>
        <button type="button" class="calendar-today" data-today>Hoy</button>
      </div>
      <div class="calendar-layout">
        <div class="calendar-month">
          <div class="calendar-weekdays">${['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(x => `<span>${x}</span>`).join('')}</div>
          <div class="calendar-grid">${cells}</div>
          <div class="calendar-legend"><span><i class="legend-dot route-dot"></i> Ruta</span><span><i class="legend-dot event-dot"></i> Evento</span><span class="calendar-month-count">${totalRoutes} rutas · ${totalOther} eventos</span></div>
        </div>
        <aside class="calendar-details" id="club-calendar-details"></aside>
      </div>
      <div class="calendar-month-list">
        <h4>Actividades de ${esc(monthLabel(month))}</h4>
        ${monthEvents.length ? `<div class="calendar-agenda">${monthEvents.map(e => `
          <button type="button" class="calendar-agenda-item" data-date="${e.date}">
            <span class="agenda-date">${new Date(e.date + 'T12:00:00').toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }).replace('.', '')}</span>
            <span class="agenda-kind ${e.type === 'evento' ? 'other' : ''}">${e.type === 'evento' ? 'Evento' : 'Ruta'}</span>
            <strong>${esc(e.title)}</strong>
            ${e.time ? `<small>${esc(e.time)} h</small>` : ''}
          </button>`).join('')}</div>` : '<p class="calendar-empty">No hay actividades registradas este mes.</p>'}
      </div>`;
    if (chosen) renderDetails(chosen);
    else root.querySelector('#club-calendar-details').innerHTML = '<div class="calendar-empty"><strong>Selecciona un día</strong><span>Los días con actividades aparecen señalados en el calendario.</span></div>';
  }

  root.addEventListener('click', e => {
    const move = e.target.closest('[data-move]');
    if (move) {
      month = new Date(month.getFullYear(), month.getMonth() + Number(move.dataset.move), 1);
      selectedDate = null;
      render();
      return;
    }
    if (e.target.closest('[data-today]')) {
      const now = new Date();
      month = new Date(now.getFullYear(), now.getMonth(), 1);
      selectedDate = keyOf(now);
      render();
      return;
    }
    const day = e.target.closest('[data-date]');
    if (day) {
      selectedDate = day.dataset.date;
      if (selectedDate.slice(0, 7) !== `${month.getFullYear()}-${pad(month.getMonth() + 1)}`) {
        const [y, m] = selectedDate.split('-').map(Number);
        month = new Date(y, m - 1, 1);
      }
      render();
      return;
    }
  });

  function init() {
    if (initialized) return;
    initialized = true;
    render();
  }

  document.querySelectorAll('[data-tab="camp26"], [data-open-tab="camp26"]').forEach(el => {
    el.addEventListener('click', init);
  });
  // También cubre navegación por teclado o activación programática de la pestaña.
  const tab = document.querySelector('.tab-btn[data-tab="camp26"]');
  if (tab) {
    const observer = new MutationObserver(() => {
      if (tab.classList.contains('active')) init();
    });
    observer.observe(tab, { attributes: true, attributeFilter: ['class'] });
  }
})();
