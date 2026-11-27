/**
 * Genera los PDF descargables a partir de las vistas imprimibles del sitio.
 * Uso:  npm run build  →  npm run pdf
 * Requiere: npm i -D playwright  &&  npx playwright install chromium
 */
import { chromium } from 'playwright';
import { preview } from 'vite';

const server = await preview({ preview: { port: 4321, strictPort: true } });
const base = 'http://localhost:4321/#/imprimir';
const browser = await chromium.launch();
const page = await browser.newPage();

const jobs = [
  ['guia', 'public/descargas/guia-ayuda-digital.pdf'],
  ['comic', 'public/descargas/historias-a-tu-ritmo.pdf'],
];
for (const [route, out] of jobs) {
  await page.goto(`${base}/${route}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  console.log('✓', out);
}
await browser.close();
server.httpServer.close();
