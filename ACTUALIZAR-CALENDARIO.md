# Calendario personalizado de UC Castellar

La pestaña **Campeonato 2026** muestra un calendario mensual propio con los eventos importados del archivo `data/uccastellar-calendar.ics`.

## Importante: actualización de datos

Esta versión contiene una **importación estática** del archivo ICS recibido. No consulta Google Calendar en directo ni se actualiza automáticamente cuando cambian los eventos de Google.

Para actualizarlo:
1. Exporta de nuevo el calendario de Google en formato `.ics`.
2. Sustituye `data/uccastellar-calendar.ics` por el nuevo archivo.
3. Actualiza el array `CAMPEONATO_EVENTOS` de `js/campeonato-calendario-data.js` con los eventos del nuevo ICS (manteniendo los campos `date`, `time`, `title`, `description` y `type`).

La sección de **Próximas salidas** y la portada con la próxima ruta siguen dependiendo de `js/rutas-invierno.js`; no se modifican al actualizar este calendario.
