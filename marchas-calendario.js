(() => {
  const panel = document.getElementById('marchas-calendario-panel');
  const sourceGrid = panel?.querySelector('.grid-2');
  if (!panel || !sourceGrid) return;

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const categories = Array.from(sourceGrid.querySelectorAll('.box')).map((box, index) => ({
    name: index === 0 ? 'Comunidad Valenciana' : 'Resto de España',
    months: Array.from(box.querySelectorAll('.marcha-mes-2027')).map(month => ({
      name: month.querySelector('h4')?.textContent.trim() || '',
      events: Array.from(month.querySelectorAll('li')).map(li => ({
        date: li.querySelector('strong')?.textContent.trim() || 'Fecha por confirmar',
        title: li.querySelector('span')?.textContent.trim() || 'Marcha cicloturista',
        detail: li.querySelector('small')?.textContent.trim() || ''
      }))
    }))
  }));

  const byMonth = new Map();
  monthNames.forEach(name => byMonth.set(name.toLocaleLowerCase('es'), []));
  categories.forEach(category => category.months.forEach(month => {
    const key = month.name.toLocaleLowerCase('es');
    if (!byMonth.has(key)) return;
    month.events.forEach(event => byMonth.get(key).push({ ...event, category: category.name }));
  }));

  const calendar = document.createElement('div');
  calendar.className = 'marchas-year-grid';
  calendar.setAttribute('aria-label', 'Calendario mensual de marchas cicloturistas 2027');

  monthNames.forEach((month, index) => {
    const events = byMonth.get(month.toLocaleLowerCase('es')) || [];
    const card = document.createElement('article');
    card.className = 'marchas-month-card' + (events.length ? '' : ' is-empty');
    const heading = document.createElement('header');
    const title = document.createElement('h3');
    title.textContent = month;
    const count = document.createElement('span');
    count.className = 'marchas-month-count';
    count.textContent = `${events.length} ${events.length === 1 ? 'marcha' : 'marchas'}`;
    heading.append(title, count);
    card.appendChild(heading);

    if (!events.length) {
      const empty = document.createElement('p');
      empty.className = 'marchas-empty-month';
      empty.textContent = 'Sin marchas publicadas';
      card.appendChild(empty);
    } else {
      const knownDay = value => {
        const match = value.match(/^(\d{1,2})\s/);
        return match ? Number(match[1]) : 99;
      };
      events.sort((a, b) => knownDay(a.date) - knownDay(b.date));
      events.forEach(event => {
        const item = document.createElement('div');
        item.className = 'marchas-calendar-event';
        const top = document.createElement('div');
        top.className = 'marchas-event-top';
        const date = document.createElement('span');
        date.className = 'marchas-event-date' + (event.date.toLowerCase().includes('confirmar') ? ' is-pending' : '');
        date.textContent = event.date.replace('Fecha por confirmar', 'Por confirmar');
        const category = document.createElement('span');
        category.className = 'marchas-event-category' + (event.category === 'Comunidad Valenciana' ? ' is-local' : '');
        category.textContent = event.category === 'Comunidad Valenciana' ? 'C. Valenciana' : 'Nacional';
        top.append(date, category);
        const name = document.createElement('strong');
        name.className = 'marchas-event-name';
        name.textContent = event.title;
        const detail = document.createElement('small');
        detail.className = 'marchas-event-detail';
        detail.textContent = event.detail;
        item.append(top, name);
        if (event.detail) item.appendChild(detail);
        card.appendChild(item);
      });
    }
    calendar.appendChild(card);
  });

  const intro = document.createElement('div');
  intro.className = 'marchas-calendar-legend';
  intro.innerHTML = '<span><i class="legend-dot local"></i> Comunidad Valenciana</span><span><i class="legend-dot national"></i> Resto de España</span><span>Las fechas “Por confirmar” son provisionales.</span>';
  const scroll = document.createElement('div');
  scroll.className = 'marchas-calendar-scroll';
  scroll.appendChild(calendar);
  sourceGrid.before(intro, scroll);
  // Elimina por completo los dos paneles antiguos y sus enlaces a JCBIKE.
  sourceGrid.remove();
})();
