import { Link } from 'react-router-dom';
import { ArrowRight, Star, Trophy, CircleCheck, RotateCcw } from 'lucide-react';
import { PILAR_ICON } from '../lib/navigation';
import { asset } from '../lib/asset';
import { historias, pilares, PUNTAJE_MAXIMO } from '../data/historias';
import { useProgreso } from '../lib/progreso';
import PageHero from '../components/PageHero';
import './Historias.css';

export default function Historias() {
  const { completa, niveles, puntosHistoria, total } = useProgreso();
  const cantidad = historias.filter((h) => completa(h.id)).length;
  return (
    <div className="page historias">
      <PageHero
        back={{ to: '/experiencia', label: 'Volver' }}
        title="Elige tu historia"
        titleSize="xl"
        intro="Vive una situación real, toma decisiones y descubre cómo actuar de forma más segura y positiva en internet."
        image="/img/phone-historias.png"
      />

      <div className="container">
        <section className="historias__panel" aria-labelledby="h-title">
          <div className="historias__intro">
            <h2 id="h-title">
              Descubre
              <br />
              las {historias.length} historias
            </h2>
            <p>Cada historia te pondrá en una situación distinta. Puedes empezar desde el nivel 1 o escoger cualquiera de sus 4 niveles.</p>
          </div>

          <ul className="pilar-tabs" aria-label="Pilares">
            {Object.entries(pilares).map(([key, p]) => {
              const Icon = PILAR_ICON[key];
              return (
                <li key={key} className={`pilar-tab pilar-tab--${p.tone} pilar-tab--${key}`}>
                  <strong>
                    <Icon size={30} strokeWidth={1.8} aria-hidden="true" /> {p.label}
                  </strong>
                  <span>{p.text}</span>
                </li>
              );
            })}
          </ul>

          {/* Puntos acumulados de la partida */}
          <div className="historias__score" aria-live="polite">
            <span>
              <Star size={22} fill="#ffb800" color="#ffb800" aria-hidden="true" /> Tus puntos:{' '}
              <strong>
                {total} / {PUNTAJE_MAXIMO}
              </strong>
            </span>
            <span>
              <CircleCheck size={22} aria-hidden="true" /> Historias completadas:{' '}
              <strong>
                {cantidad} de {historias.length}
              </strong>
            </span>
            {cantidad > 0 && (
              <Link to="/experiencia/resultado" className="historias__score-link">
                <Trophy size={18} aria-hidden="true" /> Ver resultados
              </Link>
            )}
          </div>

          <ul className="story-grid">
            {historias.map((h, n) => {
              const hecha = completa(h.id);
              const superados = Object.keys(niveles(h.id)).length;
              return (
                <li key={h.id} className={`story-card ${hecha ? 'is-done' : ''}`}>
                  <div className="story-card__media">
                    <img src={asset(h.image)} alt="" loading="lazy" />
                    <span className={`tag tag--${pilares[h.pilar].tone}`}>{pilares[h.pilar].label}</span>
                    <span className="story-card__num">Historia {n + 1}</span>
                    {superados > 0 && (
                      <span className={`story-card__done ${hecha ? '' : 'is-partial'}`}>
                        <CircleCheck size={18} aria-hidden="true" /> {puntosHistoria(h.id)} pts
                      </span>
                    )}
                  </div>
                  <div className="story-card__body">
                    <h3>{h.title}</h3>
                    <p>{h.teaser}</p>
                    <span className="story-card__meta">
                      {superados > 0 ? `${superados} de 4 niveles superados` : '4 niveles · 2 vidas'}
                    </span>
                    <Link to={`/experiencia/historias/${h.id}`} className="btn btn--primary btn--block">
                      {hecha ? (
                        <>
                          <RotateCcw size={20} aria-hidden="true" /> Jugar de nuevo
                        </>
                      ) : superados > 0 ? (
                        <>
                          Continuar <ArrowRight size={22} aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Jugar historia <ArrowRight size={22} aria-hidden="true" />
                        </>
                      )}
                      <span className="sr-only">: {h.title}</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
