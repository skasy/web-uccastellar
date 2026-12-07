const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fechaDe = f => new Date(f + 'T12:00');
const larga = f => cap(fechaDe(f).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
const corta = f => cap(fechaDe(f).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, ''));
const mesAnio = f => cap(fechaDe(f).toLocaleDateString('es-ES', { month: 'long' })) + ' ' + f.slice(0, 4);
const hoy = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();

$('yr').textContent = new Date().getFullYear();

// Menú móvil
const menuBtn = $('menuBtn');
const navMenu = $('navMenu');
menuBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

// Pestañas (Invierno / Campeonato)
const tabBtns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');
function activateTab(id) {
  tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  panels.forEach(p => p.classList.toggle('active', p.id === id));
}
tabBtns.forEach(b => b.addEventListener('click', () => activateTab(b.dataset.tab)));
document.addEventListener('click', e => {
  const a = e.target.closest('[data-open-tab]');
  if (a) { navMenu.classList.remove('open'); activateTab(a.dataset.openTab); }
});

// Calendario de marchas: se abre bajo demanda para mantener limpia la portada.
const marchasAcceso = $('marchas-acceso');
const marchasPanel = $('marchas-calendario-panel');
const abrirMarchas = $('btn-abrir-marchas');
const cerrarMarchas = $('btn-cerrar-marchas');
function mostrarCalendarioMarchas(mostrar) {
  if (!marchasAcceso || !marchasPanel) return;
  marchasAcceso.hidden = mostrar;
  marchasPanel.hidden = !mostrar;
  if (mostrar) $('marchas').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
if (abrirMarchas) abrirMarchas.addEventListener('click', () => mostrarCalendarioMarchas(true));
if (cerrarMarchas) cerrarMarchas.addEventListener('click', () => mostrarCalendarioMarchas(false));

// Calendario del Campeonato: acceso compacto y botón para volver.
const campeonatoAcceso = $('campeonato-acceso');
const campeonatoPanel = $('campeonato-calendario-panel');
const abrirCampeonato = $('btn-abrir-campeonato');
const cerrarCampeonato = $('btn-cerrar-campeonato');
function mostrarCalendarioCampeonato(mostrar) {
  if (!campeonatoAcceso || !campeonatoPanel) return;
  campeonatoAcceso.hidden = mostrar;
  campeonatoPanel.hidden = !mostrar;
  if (mostrar) $('camp26').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
if (abrirCampeonato) abrirCampeonato.addEventListener('click', () => mostrarCalendarioCampeonato(true));
if (cerrarCampeonato) cerrarCampeonato.addEventListener('click', () => mostrarCalendarioCampeonato(false));

// Rutas de invierno (datos en js/rutas-invierno.js)
if (typeof RUTAS_INVIERNO !== 'undefined') {
  const R = RUTAS_INVIERNO;
  const etapas = [...R.etapas].sort((a, b) => a.fecha.localeCompare(b.fecha));
  const sig = etapas.find(e => e.fecha > hoy);

  // Portada: próxima ruta
  if (sig) {
    $('nr-fecha').textContent = `${larga(sig.fecha)} · Salida ${sig.salida} h`;
    $('nr-titulo').innerHTML = `Castellar – <span>${esc(sig.destino)}</span> – Castellar`;
    $('nr-desc').textContent = `Salida oficial desde el punto de encuentro habitual en la Alcaldia de Castellar. ${sig.recorrido}`;
    $('nr-km').textContent = `${sig.km} km`;
    const enlaceGpx = $('nr-gpx');
    if (enlaceGpx) {
      if (sig.gpx) { enlaceGpx.href = sig.gpx; enlaceGpx.hidden = false; }
      else { enlaceGpx.hidden = true; }
    }
    $('nr-desnivel').textContent = sig.desnivel ? `+${sig.desnivel} m` : 'Desnivel no indicado';
    $('nr-salida').textContent = `${sig.salida} h`;
    $('nr-ci').textContent = sig.control_ida;
    $('nr-cv').textContent = sig.control_vuelta;

    // Ciclima integrado en la ficha: la URL procede de la etapa seleccionada
    // en js/rutas-invierno.js, por lo que solo hay que actualizar ese archivo cada sábado.
    const btnCiclima = $('btn-ciclima');
    const visorCiclima = $('route-embed');
    const frameCiclima = $('route-ciclima-frame');
    const enlaceCiclimaExterno = $('route-ciclima-external');
    const urlCiclima = typeof sig.ciclima === 'string' ? sig.ciclima.trim() : '';
    let ciclimaValido = false;
    try {
      const parsed = new URL(urlCiclima);
      ciclimaValido = parsed.protocol === 'https:' && parsed.hostname === 'ciclima.es';
    } catch (_) { /* Enlace vacío o no válido: el visor permanece oculto. */ }

    if (visorCiclima) visorCiclima.hidden = !ciclimaValido;
    if (frameCiclima) {
      if (ciclimaValido) {
        // Evita recargar el iframe si ya contiene la URL de esta etapa.
        if (frameCiclima.getAttribute('src') !== urlCiclima) frameCiclima.src = urlCiclima;
      } else {
        frameCiclima.removeAttribute('src');
      }
    }
    if (btnCiclima) {
      btnCiclima.hidden = !ciclimaValido;
      if (ciclimaValido) btnCiclima.href = urlCiclima;
      else btnCiclima.removeAttribute('href');
    }
    if (enlaceCiclimaExterno) {
      enlaceCiclimaExterno.hidden = !ciclimaValido;
      if (ciclimaValido) enlaceCiclimaExterno.href = urlCiclima;
      else enlaceCiclimaExterno.removeAttribute('href');
    }
  } else {
    $('nr-fecha').textContent = `Temporada ${R.temporada} finalizada`;
    $('nr-titulo').innerHTML = 'Hasta la <span>próxima</span> temporada';
    $('nr-desc').textContent = 'Ya se han disputado todas las rutas de invierno. Pronto publicaremos el nuevo calendario.';
  }
  if (R.aviso && hoy <= R.aviso.hasta) { $('aviso').innerHTML = R.aviso.texto; $('aviso').hidden = false; }

  const numeradas = etapas.map((e, i) => ({ ...e, n: i + 1 }));
  const diaN = f => fechaDe(f).getDate();
  const mesC = f => fechaDe(f).toLocaleDateString('es-ES', { month: 'short' }).replace('.', '');
  const diaS = f => cap(fechaDe(f).toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', ''));

  // Pestaña "Próximas salidas": solo las tres siguientes, en tarjetas pequeñas
  // Se omite la primera (ya sale como "Próxima ruta" en la portada)
  const prox = numeradas.filter(e => e.fecha > hoy).slice(1, 4);
  $('proximas').innerHTML = prox.length
    ? `<div class="minis">${prox.map(e => `<article class="mini">
        <div class="date"><b>${diaN(e.fecha)}</b><small>${esc(mesC(e.fecha))}</small></div>
        <div class="info"><h3>${esc(e.destino)}</h3><span>${esc(diaS(e.fecha))} · Salida ${esc(e.salida)} h</span></div>
        <div class="km"><b>${e.km}</b><small>km</small></div></article>`).join('')}</div>
       <p class="more"><a class="btn" href="#salidas" data-open-tab="calendario">Ver calendario completo</a></p>`
    : '<p class="sec-sub">No quedan más salidas programadas esta temporada.</p>';

  // Pestaña "Calendario": listado de todas las etapas, realizadas o por realizar
  const porMes = {};
  numeradas.forEach(e => (porMes[e.fecha.slice(0, 7)] ||= []).push(e));
  let t = '<div class="table-wrap"><table class="tabla-cal"><thead><tr><th>Fecha</th><th>Etapa</th><th>Km</th></tr></thead><tbody>';
  for (const [m, l] of Object.entries(porMes)) {
    const km = l.reduce((s, e) => s + e.km, 0);
    t += `<tr class="mes"><td colspan="3">${esc(mesAnio(m + '-01'))} · Salida ${esc(l[0].salida)} h · ${l.length} etapas · ${miles(km)} km</td></tr>`;
    t += l.map(e => {
      const pasada = e.fecha <= hoy;
      const cls = pasada ? 'past' : (sig && e.fecha === sig.fecha ? 'next' : '');
      return `<tr class="${cls}"><td><b>${esc(corta(e.fecha))}</b><br><span class="meta">${esc(e.salida)} h</span></td>
        <td><b>${esc(e.destino)}</b>${pasada ? ' <span class="tag">Realizada</span>' : ''}<br>
        <span class="meta">${esc(e.recorrido)}</span><br><span class="meta">Controles: ida ${esc(e.control_ida)} · vuelta ${esc(e.control_vuelta)}</span></td>
        <td class="km-col">${e.km}</td></tr>`;
    }).join('');
  }
  const total = etapas.reduce((s, e) => s + e.km, 0);
  $('calendario').innerHTML = t + `</tbody></table></div>
    <div class="season-total"><span>${etapas.length} etapas · ${miles(total)} km en total · media de ${Math.round(total / etapas.length)} km por etapa</span>
    <a class="btn" href="${esc(R.pdf)}" download>Descargar calendario en PDF</a></div>`;
}

// Clasificación (datos en js/clasificacion.js)
if (typeof CLASIFICACION !== 'undefined') {
  const C = CLASIFICACION;
  $('clasificacion').innerHTML = `<table class="tabla-clas">
    <caption>${esc(C.estado)} · ${esc(C.titulo)} ${esc(C.temporada)}<span class="hint">Se muestran los 5 primeros; desliza para ver los ${C.ciclistas.length} clasificados.</span></caption>
    <thead><tr><th>Pos.</th><th>Ciclista</th><th>Puntos</th><th>Km</th></tr></thead>
    <tbody>${C.ciclistas.map((c, i) => `<tr class="${i < 3 ? 'top' : ''}"><td>${i + 1}</td><td>${esc(c.nombre)}</td><td>${c.puntos}</td><td>${miles(c.km)}</td></tr>`).join('')}</tbody></table>`;
}

// La caja de la clasificación enseña los 5 primeros; el resto se ve con scroll dentro de la caja
function ajustaClasificacion() {
  const caja = $('clasificacion');
  const filas = caja && caja.querySelectorAll('tbody tr');
  if (!filas || filas.length <= 5) return;
  caja.style.maxHeight = 'none';
  const alto = filas[5].getBoundingClientRect().top - caja.getBoundingClientRect().top + caja.scrollTop;
  caja.style.maxHeight = Math.round(alto) + 'px';
}
ajustaClasificacion();
window.addEventListener('resize', ajustaClasificacion);
window.addEventListener('load', ajustaClasificacion);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustaClasificacion);
