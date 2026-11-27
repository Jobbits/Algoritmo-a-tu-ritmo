import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Download, BookOpen } from 'lucide-react';
import { asset, COMIC_PDF } from '../lib/asset';
import { comic } from '../data/comic';
import { pilares } from '../data/historias';
import PageHero from '../components/PageHero';
import { Spark } from '../components/Decor';
import { PILAR_ICON } from '../lib/navigation';
import './Comic.css';

/* ---------- Listado de capítulos (mockup "Elige una historia") ---------- */
export function ComicList() {
  return (
    <div className="page comic">
      <PageHero
        back={{ to: '/', label: 'Volver' }}
        title="Elige una historia"
        titleSize="xl"
        intro="Conoce una situación real, toma decisiones y descubre cómo actuar de forma segura y positiva."
        image="/img/comic-hero.jpg"
        imageClass="comic__hero-img"
      />
      <div className="container">
        <ul className="comic-grid">
          {comic.map((c) => {
            const p = pilares[c.pilar];
            const Icon = PILAR_ICON[c.pilar];
            return (
              <li key={c.id} className={`comic-card comic-card--${p.tone}`}>
                <span className={`comic-card__tag comic-card__tag--${p.tone}`}>
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" /> {p.label}
                </span>
                <img src={asset(c.image)} alt="" loading="lazy" width="465" height="227" />
                <div className="comic-card__body">
                  <h2>{c.title}</h2>
                  <p>{c.teaser}</p>
                  <Link to={`/comic/${c.id}`} className="btn btn--primary btn--block">
                    Explorar historia <ArrowRight size={22} aria-hidden="true" />
                    <span className="sr-only">: {c.title}</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="comic__download">
          <a className="btn btn--outline" href={COMIC_PDF} download>
            <Download size={20} aria-hidden="true" /> Descargar cómic en PDF
          </a>
        </p>
      </div>
    </div>
  );
}

/* ---------- Viñeta ---------- */
function Vineta({ v, n, total, title }) {
  return (
    <figure className={`vineta ${v.final ? 'vineta--final' : ''}`}>
      {v.image ? (
        <img src={asset(v.image)} alt={`Viñeta ${n} de ${total}: ${v.text}`} />
      ) : (
        <div className="vineta__scene" aria-hidden="true">
          {v.final ? (
            <span className="vineta__claim">
              Tú decides,
              <br />
              Algoritmo a tu ritmo <Spark size={42} />
            </span>
          ) : (
            <span className="vineta__bubble">{v.bubble}</span>
          )}
        </div>
      )}
      <figcaption>
        <span className="vineta__n">
          {title} · {n}/{total}
        </span>
        {v.text}
      </figcaption>
    </figure>
  );
}

/* ---------- Visor de lectura ---------- */
export function ComicViewer() {
  const { id } = useParams();
  const cap = comic.find((c) => c.id === id);
  if (!cap) return <Navigate to="/comic" replace />;
  // `key` reinicia el visor al cambiar de capítulo
  return <Viewer key={cap.id} cap={cap} />;
}

function Viewer({ cap }) {
  const [i, setI] = useState(0);
  const total = cap.vinetas.length;

  const go = useCallback((d) => setI((x) => Math.min(Math.max(x + d, 0), total - 1)), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const idx = comic.indexOf(cap);
  const next = comic[idx + 1];

  return (
    <div className="page comic-viewer">
      <div className="container page__top">
        <Link to="/comic" className="back-link">
          <ArrowLeft size={20} aria-hidden="true" /> Volver al cómic
        </Link>
        <div className="viewer__head">
          <span className="icon-box viewer__icon">
            <BookOpen size={34} aria-hidden="true" />
          </span>
          <div>
            <p className="viewer__kicker">Historias a tu ritmo · Capítulo {idx + 1}</p>
            <h1>{cap.title}</h1>
          </div>
          <a className="btn btn--outline viewer__dl" href={COMIC_PDF} download>
            <Download size={20} aria-hidden="true" /> Descargar PDF
          </a>
        </div>

        <section className="viewer" aria-roledescription="carrusel" aria-label={`Viñetas de ${cap.title}`}>
          <button type="button" className="viewer__nav" onClick={() => go(-1)} disabled={i === 0}>
            <ChevronLeft size={30} aria-hidden="true" />
            <span className="sr-only">Viñeta anterior</span>
          </button>
          <div className="viewer__stage" aria-live="polite">
            <Vineta key={i} v={cap.vinetas[i]} n={i + 1} total={total} title={`Cap. ${idx + 1}`} />
          </div>
          <button type="button" className="viewer__nav" onClick={() => go(1)} disabled={i === total - 1}>
            <ChevronRight size={30} aria-hidden="true" />
            <span className="sr-only">Viñeta siguiente</span>
          </button>
        </section>

        <div className="viewer__dots" role="tablist" aria-label="Ir a viñeta">
          {cap.vinetas.map((_, k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-label={`Viñeta ${k + 1}`}
              className={k === i ? 'is-on' : ''}
              onClick={() => setI(k)}
            />
          ))}
        </div>

        {i === total - 1 && (
          <div className="viewer__end">
            {next ? (
              <Link to={`/comic/${next.id}`} className="btn btn--primary">
                Siguiente capítulo <ArrowRight size={20} aria-hidden="true" />
              </Link>
            ) : (
              <Link to="/experiencia" className="btn btn--primary">
                Vive la experiencia <ArrowRight size={20} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Versión imprimible (genera el PDF descargable) ---------- */
export function ComicPrint() {
  return (
    <div className="comic-print">
      {comic.map((c, ci) => (
        <section key={c.id} className="comic-print__cap">
          <h1>
            Capítulo {ci + 1}: {c.title}
          </h1>
          <div className="comic-print__grid">
            {c.vinetas.map((v, k) => (
              <Vineta key={k} v={v} n={k + 1} total={c.vinetas.length} title={`Cap. ${ci + 1}`} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
