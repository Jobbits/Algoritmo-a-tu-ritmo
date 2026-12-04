import { Navigate } from 'react-router-dom';
import { Download, ExternalLink } from 'lucide-react';
import { COMIC_PDF } from '../lib/asset';
import PageHero from '../components/PageHero';
import './Comic.css';

/**
 * Cómic "Historias a tu ritmo": se lee en línea (PDF incrustado) y se puede descargar.
 * El archivo va en: public/descargas/historias-a-tu-ritmo.pdf
 */
export function ComicList() {
  return (
    <div className="page comic">
      <PageHero
        back={{ to: '/', label: 'Volver al inicio' }}
        title="Historias a tu ritmo"
        titleSize="xl"
        intro="Descubre historias sobre los retos que vivimos en internet y cómo podemos enfrentarlos."
      />

      <div className="container">
        <section className="comic-pdf" aria-label="Cómic Historias a tu ritmo">
          <div className="comic-pdf__bar">
            <p className="comic-pdf__name">Historias a tu ritmo · Cómic (PDF)</p>
            <div className="comic-pdf__actions">
              <a className="btn btn--outline" href={COMIC_PDF} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={20} aria-hidden="true" /> Abrir en pantalla completa
              </a>
              <a className="btn btn--primary" href={COMIC_PDF} download>
                <Download size={20} aria-hidden="true" /> Descargar cómic
              </a>
            </div>
          </div>

          {/* Visor del navegador. Si no puede mostrar el PDF (algunos celulares), aparece el mensaje alternativo. */}
          <object
            className="comic-pdf__viewer"
            data={`${COMIC_PDF}#view=FitH&toolbar=1`}
            type="application/pdf"
            title="Cómic Historias a tu ritmo"
          >
            <div className="comic-pdf__fallback">
              <p>Tu navegador no puede mostrar el cómic aquí.</p>
              <a className="btn btn--primary" href={COMIC_PDF} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={20} aria-hidden="true" /> Abrir el cómic
              </a>
            </div>
          </object>
        </section>
      </div>
    </div>
  );
}

/** Las rutas antiguas de capítulos (/comic/:id) redirigen a la página del cómic. */
export function ComicViewer() {
  return <Navigate to="/comic" replace />;
}