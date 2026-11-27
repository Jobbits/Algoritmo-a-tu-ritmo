import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PILAR_ICON } from '../lib/navigation';
import { asset } from '../lib/asset';
import { historias, pilares } from '../data/historias';
import PageHero from '../components/PageHero';
import './Historias.css';

export default function Historias() {
  return (
    <div className="page historias">
      <PageHero
        back={{ to: '/experiencia', label: 'Volver' }}
        title="Elige tu historia"
        titleSize="xl"
        intro="Vive una situación real, toma decisiones y descubre cómo actuar de forma más segura y positiva en internet."
        image="/img/phone-historias.jpg"
      />

      <div className="container">
        <section className="historias__panel" aria-labelledby="h-title">
          <div className="historias__intro">
            <h2 id="h-title">
              Descubre
              <br />
              las {historias.length} historias
            </h2>
            <p>Cada historia te pondrá en una situación distinta, relacionada con los 3 pilares de la campaña.</p>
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

          <ul className="story-grid">
            {historias.map((h) => (
              <li key={h.id} className="story-card">
                <div className="story-card__media">
                  <img src={asset(h.image)} alt="" loading="lazy" width="348" height="146" />
                  <span className={`tag tag--${pilares[h.pilar].tone}`}>{pilares[h.pilar].label}</span>
                </div>
                <div className="story-card__body">
                  <h3>{h.title}</h3>
                  <p>{h.teaser}</p>
                  <Link to={`/experiencia/historias/${h.id}`} className="btn btn--primary btn--block">
                    Jugar historia <ArrowRight size={22} aria-hidden="true" />
                    <span className="sr-only">: {h.title}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
