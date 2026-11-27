/** Resuelve rutas de /public respetando el `base` de Vite (útil en GitHub Pages). */
export const asset = (path = '') => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/** Archivos descargables */
export const GUIA_PDF = asset('/descargas/guia-ayuda-digital.pdf');
export const COMIC_PDF = asset('/descargas/historias-a-tu-ritmo.pdf');
