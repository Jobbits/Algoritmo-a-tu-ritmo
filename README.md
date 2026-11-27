# Tú decides, Algoritmo a tu ritmo — Entel Perú

Sitio web de la campaña (solo frontend), construido con **React 19 + Vite + React Router** y CSS con design tokens.

## Cómo ejecutarlo (Windows · cmd)

```cmd
cd entel-algoritmo
npm install
npm run dev
```

Abre la URL que aparece (por defecto http://localhost:5173).

Para la versión de producción:

```cmd
npm run build
npm run preview
```

La carpeta `dist/` se puede publicar tal cual en GitHub Pages, Netlify o Vercel (usa `HashRouter` y `base: './'`, así que funciona en cualquier subcarpeta).

## Páginas

| Ruta | Pantalla |
|---|---|
| `#/` | Home: hero, «Necesito ayuda», «Vive la experiencia», pilares y acceso al cómic |
| `#/ayuda` | Necesito ayuda: 4 situaciones + franja de descarga |
| `#/ayuda/estafas-y-fraudes` · `ciberacoso-y-odio` · `autoestima-y-comparacion` · `privacidad-y-cuentas` | Pasos en acordeón (60 %), video + accesos complementarios (40 %) |
| `#/experiencia` | Dentro del feed (presentación) |
| `#/experiencia/historias` | Elige tu historia (4 historias, 3 pilares) |
| `#/experiencia/historias/:id` | Juego: 3 decisiones, progreso y puntaje |
| `#/comic` · `#/comic/:id` | Historias a tu ritmo: capítulos y visor de lectura |
| `#/guia` | Vista previa de la guía descargable |
| `#/privacidad` · `#/accesibilidad` | Páginas del footer |

## Estructura

```
src/
  styles/tokens.css   ← colores, tipografías, espaciados (cámbialos aquí)
  styles/global.css   ← reset, botones y utilidades
  data/               ← TODO el contenido (textos, pasos, historias, cómic)
  components/         ← Header, Footer, PageHero, acordeón, video, franja de descarga
  pages/              ← una carpeta de estilos por página
public/
  img/                ← imágenes (recortes temporales de los mockups)
  descargas/          ← PDFs: guía de ayuda digital y cómic
```

## Identidad (según el PDF de pautas)

- Azul Entel `#002EFF` · Naranja Entel `#FF3D00` · Blanco `#FFFFFF`
- Barlow (títulos) e Inter (textos), cargadas localmente con `@fontsource` (no dependen de Google Fonts).
- Escala de azules derivada del azul de marca en `tokens.css` (`--blue-50` … `--blue-950`).

## Pendientes para producción

1. **Logo oficial**: reemplaza `public/img/logo-entel.png` por el archivo oficial de marca (de preferencia SVG).
2. **Fotos e ilustraciones**: las de `public/img/` son recortes de los mockups. Cambia cada archivo por su original en alta resolución, con el mismo nombre.
3. **Videos**: en `src/data/ayuda.js`, completa `video.src` (ej. `/videos/estafas.mp4`) y `video.captions` (archivo `.vtt` de subtítulos). Los videos no se reproducen automáticamente y usan los controles nativos.
4. **Cómic**: en `src/data/comic.js` puedes reemplazar las viñetas por las páginas oficiales.
5. **Números de ayuda**: verifica en fuentes oficiales los teléfonos de `src/pages/Guia.jsx` antes de publicar.

## Regenerar los PDF descargables

Los PDF de `public/descargas/` se generan a partir de las rutas `#/imprimir/guia` y `#/imprimir/comic`:

```cmd
npm run build
npx playwright install chromium
npm run pdf
```

También puedes abrir `#/imprimir/guia` en Chrome → Imprimir → Guardar como PDF (A4, sin márgenes, con gráficos de fondo).

## Buenas prácticas aplicadas

- Diseño responsive (escritorio, tablet y celular) con menú compacto en móvil.
- Accesibilidad: HTML semántico, enlace «Saltar al contenido», foco visible, `aria-expanded` en el acordeón, diálogos nativos `<dialog>`, textos alternativos y soporte de `prefers-reduced-motion`.
- Contenido separado de la presentación (`src/data/`), componentes reutilizables y CSS por componente.
- Sin dependencias pesadas: React Router + íconos lineales `lucide-react`.
