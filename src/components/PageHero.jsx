import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { asset } from '../lib/asset';
import { Wave } from './Decor';
import { SparkTitle } from './Shared';
import './PageHero.css';

/**
 * Encabezado de sección interna: botón volver, ícono + título con acento naranja,
 * introducción e ilustración a la derecha con la línea de ritmo digital.
 */
export default function PageHero({ back, icon, title, intro, image, imageClass = '', titleSize = 'lg' }) {
  return (
    <section className="page-hero">
      <Wave
        className="page-hero__wave"
        d="M10 230 C 110 120, 230 70, 330 90 S 470 150, 560 120 S 760 20, 900 60 S 1010 110, 1060 130"
        viewBox="0 0 1070 240"
      />
      {image && (
        <img className={`page-hero__img ${imageClass}`} src={asset(image)} alt="" aria-hidden="true" />
      )}
      <div className="container page-hero__content">
        {back && (
          <Link to={back.to} className="back-link">
            <ArrowLeft size={20} aria-hidden="true" /> {back.label}
          </Link>
        )}
        <div className={`page-hero__head ${icon ? 'has-icon' : ''}`}>
          {icon && <span className="icon-box page-hero__icon">{icon}</span>}
          <div className="page-hero__text">
            <SparkTitle className={`page-hero__title page-hero__title--${titleSize}`} sparkSize={46}>
              {title}
            </SparkTitle>
            {intro && <p className="page-hero__intro">{intro}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
