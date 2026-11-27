import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { asset } from '../lib/asset';
import { categorias } from '../data/ayuda';
import { Wave } from '../components/Decor';
import { CategoryIcon, DownloadStrip, SparkTitle } from '../components/Shared';
import { Spark } from '../components/Decor';
import './Ayuda.css';

export default function Ayuda() {
  return (
    <div className="page ayuda">
      <section className="ayuda-hero">
        <div className="ayuda-hero__media" aria-hidden="true">
          <img src={asset('/img/hero-ayuda.jpg')} alt="" width="670" height="297" />
        </div>
        <Wave
          className="ayuda-hero__wave"
          d="M10 170 C 120 60, 220 40, 330 60 S 520 120, 640 70"
          viewBox="0 0 650 180"
        />
        <div className="container ayuda-hero__content">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} aria-hidden="true" /> Volver al inicio
          </Link>
          <div className="ayuda-hero__head">
            <span className="icon-box ayuda-hero__icon">
              <ShieldCheck size={52} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <SparkTitle className="ayuda-hero__title" sparkSize={52}>
              Necesito ayuda
            </SparkTitle>
          </div>
          <p className="ayuda-hero__lead">
            ¿Te pasó algo en internet? Aquí encontrarás orientación y pasos prácticos para actuar.
          </p>
        </div>
      </section>

      <div className="container">
        <section aria-labelledby="que-pasa">
          <h2 id="que-pasa" className="ayuda__h2">
            ¿Qué está pasando?
          </h2>
          <p className="ayuda__sub">Elige una situación para ver qué puedes hacer.</p>

          <ul className="ayuda-grid">
            {categorias.map((c) => (
              <li key={c.slug}>
                <Link to={`/ayuda/${c.slug}`} className="ayuda-card">
                  <span className="ayuda-card__icon">
                    <CategoryIcon type={c.icon} size={58} />
                    {(c.icon === 'estafas' || c.icon === 'autoestima') && (
                      <Spark size={28} className="ayuda-card__spark" />
                    )}
                  </span>
                  <span className="ayuda-card__title">{c.cardTitle}</span>
                  <span className="ayuda-card__row">
                    <span className="ayuda-card__text">{c.cardText}</span>
                    <span className="arrow-btn ayuda-card__arrow" aria-hidden="true">
                      <ArrowRight size={20} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <DownloadStrip />
      </div>
    </div>
  );
}
