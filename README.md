# Web de la Unió Ciclista Castellar

Web estática (HTML + CSS + JS), sin instalación ni dependencias. Se ve en móvil y escritorio.

## Estructura
```
index.html              Página principal (todo el contenido)
css/style.css           Estilos (colores en :root, al principio)
js/main.js              Menú móvil, pestañas y filtros
img/logo/               Escudo y logos (escudo: uccastellar_escudo_digital_transparente.jpg)
img/rutas/              Cartel o imagen de la próxima ruta
img/galeria/            Fotos: una carpeta por salida, p. ej. 2026-11-08-nombre-ruta/
img/club/               Imágenes de historia y sede
img/patrocinadores/     Logos de patrocinadores
gpx/campeonato-2026/    Tracks de las etapas (etapa-01.gpx, etapa-02.gpx…)
gpx/invierno-2026/      Tracks de las salidas de invierno
gpx/rutas-habituales/   Tracks de rutas por tipo
docs/                   reglamento.pdf, estatutos, formularios
```

## Cómo ir modificando
- **Textos y datos:** edita `index.html`. Sustituye cada `[corchete]` por el dato real.
- **Colores:** variables al inicio de `css/style.css`.
- **Escudo:** copia el archivo a `img/logo/` (si falta, el hueco queda vacío).
- **Un GPX:** guarda `gpx/campeonato-2026/etapa-01.gpx` y enlázalo con `<a href="gpx/campeonato-2026/etapa-01.gpx" download>`.
- **Fotos:** reduce a ~1600 px de ancho antes de subirlas y usa nombres sin espacios ni tildes.
- **Reglamento:** guarda `docs/reglamento.pdf` y enlázalo con `<a href="docs/reglamento.pdf">`.

## Publicar en GitHub Pages
Settings → Pages → Deploy from a branch → `main` / `(root)`.
Se publica en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.
Las rutas son relativas, así que funcionan en esa subcarpeta.
GitHub Pages es público: no publiques datos personales sensibles.
