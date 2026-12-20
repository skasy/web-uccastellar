// DATOS DE LAS RUTAS DE INVIERNO. Edita aquí fechas, destinos, kilómetros y controles.
// Formato de fecha: AAAA-MM-DD. La "próxima ruta" de la portada se calcula sola con la fecha de hoy.
const RUTAS_INVIERNO = {
  temporada: '2026-27',
  pdf: 'docs/rutas-invierno-2026-27.pdf',
  // El aviso se muestra en la portada hasta la fecha indicada (incluida). Para quitarlo, borra la línea o pon aviso: null.
  aviso: { texto: 'Cena de entrega de trofeos: martes 15 de diciembre.', hasta: '2026-12-15' },
  etapas: [
    { fecha: '2026-11-07', destino: 'Pobla Llarga', salida: '8:00', km: 100, recorrido: 'Ida por Alzira; vuelta por Algemesí y Sueca.', control_ida: 'Alzira', control_vuelta: 'Algemesí y Palmeretes' },
    { fecha: '2026-11-14', destino: 'Carlet', salida: '8:00', km: 90, recorrido: 'Ida por Almaguer; vuelta por Venta Cabrera y Picasent.', control_ida: 'Bajada Almaguer', control_vuelta: 'Venta Cabrera' },
    { fecha: '2026-11-21', destino: 'Macastre', salida: '8:00', km: 90, recorrido: 'Ida por Torrente y Turis; vuelta por Venta Cabrera y Picasent.', control_ida: 'Venta Cabrera', control_vuelta: 'Venta Cabrera' },
    { fecha: '2026-11-28', destino: 'Tous', salida: '8:00', km: 110, recorrido: 'Ida por Alzira y Alberique; vuelta por Algemesí y Sueca.', control_ida: 'Alzira', control_vuelta: 'Alzira y Palmeretes' },
    { fecha: '2026-12-05', destino: 'Benicull', salida: '8:30', km: 90, recorrido: 'Ida por Silla y Algemesí, dirección Horno Carrascosa (desvío izquierda); vuelta por Sueca.', control_ida: 'Algemesí', control_vuelta: 'Palmeretes' },
    // El enlace de Ciclima se obtiene al subir el GPX y seleccionar la fecha de la salida.
    // Pega aquí la URL de Ciclima de ESA etapa (no hace falta modificar index.html ni main.js).
    // Ejemplo: ciclima: 'https://ciclima.es/routes/ID-DE-LA-RUTA',
    { fecha: '2026-12-12', destino: 'Chiva', salida: '8:30', km: 87.4, desnivel: 691, gpx: 'gpx/invierno-2026/chiva-cortichelles.gpx', ciclima: 'https://ciclima.es/s/pkbBmjpJdLGnPCqlIon-8w', recorrido: 'Ida por Torrente y Cortichelles; vuelta por Venta Cabrera y Picasent.', control_ida: 'Venta Cabrera', control_vuelta: 'Venta Cabrera' },
    { fecha: '2026-12-19', destino: 'Carlet', salida: '8:30', km: 96.5, desnivel: 457, gpx: 'gpx/invierno-2026/carlet-19-12-2026.gpx', ciclima: 'https://ciclima.es/s/HXHzwNPqmoZP31aGtvabTg', recorrido: 'Ida por Almaguer; vuelta por Venta Cabrera y Picasent.', control_ida: 'Bajada Almaguer', control_vuelta: 'Venta Cabrera' },
    { fecha: '2026-12-26', destino: 'Alberique', salida: '8:30', km: 90, gpx: 'gpx/invierno-2026/alberique-26-12-2026.gpx', ciclima: 'https://ciclima.es/s/Z8nBerfO5Wwede_DGlOYTg', recorrido: 'Ida por Alzira; vuelta por Algemesí y Sueca.', control_ida: 'Alzira', control_vuelta: 'Algemesí, Sueca y Palmeretes' },
    { fecha: '2027-01-02', destino: 'Montroy', salida: '8:30', km: 100, recorrido: 'Ida por Almaguer y cruce de Dos Aguas; vuelta por Venta Cabrera y Picasent.', control_ida: 'Almaguer', control_vuelta: 'Venta Cabrera y rotonda de Picasent' },
    { fecha: '2027-01-09', destino: 'Favareta', salida: '8:30', km: 90, recorrido: 'Ida por Faro de Cullera; vuelta por Sueca y Palmeretes.', control_ida: 'Palmeretes', control_vuelta: 'Palmeretes y El Saler' },
    { fecha: '2027-01-16', destino: 'Cheste', salida: '8:30', km: 90, recorrido: 'Ida por Torrente y Cortichelles; vuelta por Picasent.', control_ida: 'Venta Cabrera', control_vuelta: 'Venta Cabrera y Picasent' },
    { fecha: '2027-01-23', destino: 'Carlet', salida: '8:30', km: 90, recorrido: 'Ida por Almaguer; vuelta por Venta Cabrera y Picasent.', control_ida: 'Bajada Almaguer', control_vuelta: 'Venta Cabrera y Albal' },
    { fecha: '2027-01-30', destino: 'Chiva', salida: '8:30', km: 90, recorrido: 'Ida por Torrente y Cortichelles; vuelta por Venta Cabrera y Picasent.', control_ida: 'Venta Cabrera', control_vuelta: 'Venta Cabrera' },
    { fecha: '2027-02-06', destino: 'Alberique', salida: '8:00', km: 100, recorrido: 'Ida por Alzira; vuelta por Algemesí y Sueca.', control_ida: 'Alzira', control_vuelta: 'Algemesí y Palmeretes' },
    { fecha: '2027-02-13', destino: 'Favareta', salida: '8:00', km: 100, recorrido: 'Ida por Faro y Brosquil; vuelta por Sueca y Palmeretes.', control_ida: 'Palmeretes', control_vuelta: 'Palmeretes y El Saler' },
    { fecha: '2027-02-20', destino: 'Chiva', salida: '8:00', km: 100, recorrido: 'Ida por Torrente, Pirámide y Godelleta (4 Caminos); vuelta por Venta Cabrera y Picasent.', control_ida: 'Godelleta', control_vuelta: 'Venta Cabrera' },
    { fecha: '2027-02-27', destino: 'Turis', salida: '8:00', km: 100, recorrido: 'Ida por Almaguer y Altury; vuelta por Venta Cabrera y Picasent.', control_ida: 'Bajada Almaguer', control_vuelta: 'Venta Cabrera' }
  ]
};
