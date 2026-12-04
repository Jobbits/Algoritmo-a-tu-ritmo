import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, UsersRound, Heart, Lock, BookOpen } from 'lucide-react';
import { asset } from '../lib/asset';
import { Spark, Wave, GogglesIcon } from '../components/Decor';
import './Home.css';

const PILARES = [
  { icon: UsersRound, title: 'Convivencia digital', text: 'Respeto y buen trato en línea.' },
  { icon: Heart, title: 'Identidad y autoestima', text: 'Una relación más sana con lo que ves.' },
  { icon: Lock, title: 'Seguridad digital', text: 'Protege tu información y evita estafas.' },
];

export default function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__media" aria-hidden="true">
          <Wave className="home-hero__wave" />
          <img src={asset('/img/hero-home.png')} alt="" width="638" height="666" fetchpriority="high" />
        </div>
        <Wave
          className="home-hero__wave-left"
          d="M0 40 C 80 70, 160 80, 260 30"
          viewBox="0 0 270 90"
        />

        <div className="container home-hero__content">
          <h1 id="home-title" className="home-hero__title">
            <span className="home-hero__line1">Tú decides,</span>
            <span className="home-hero__line2">
              Algoritmo a tu ritmo
              <Spark size={70} className="home-hero__spark" />
            </span>
          </h1>
          <p className="home-hero__lead">
            Internet también es parte de tu vida. Aprende a tomar decisiones más conscientes y encuentra ayuda cuando
            la necesites.
          </p>
            {/* Imagen solo para celular: aparece después del título y el texto */}
          <div className="home-hero__media-mobile" aria-hidden="true">
            <img src={asset('/img/hero-home.png')} alt="" />
          </div>
          <div className="home-cards">
            <Link to="/ayuda" className="home-card home-card--primary">
              <span className="home-card__icon">
                <ShieldCheck size={62} strokeWidth={1.8} aria-hidden="true" />
                <Spark size={30} className="home-card__spark" />
              </span>
              <span className="home-card__title">Necesito ayuda</span>
              <span className="home-card__text">Orientación y pasos prácticos ante situaciones digitales.</span>
              <span className="arrow-btn arrow-btn--light arrow-btn--lg home-card__arrow" aria-hidden="true">
                <ArrowRight size={24} />
              </span>
              <span className="sr-only">Buscar ayuda</span>
            </Link>

            <Link to="/experiencia" className="home-card home-card--glass">
              <span className="home-card__icon">
                <GogglesIcon size={40} />
                <Spark size={30} className="home-card__spark" />
              </span>
              <span className="home-card__title">Vive la experiencia</span>
              <span className="home-card__text">Enfrenta situaciones reales, toma decisiones y aprende.</span>
              <span className="arrow-btn arrow-btn--lg home-card__arrow" aria-hidden="true">
                <ArrowRight size={24} />
              </span>
              <span className="sr-only">Explorar experiencia</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="pilares" aria-label="Pilares de la campaña">
        <ul className="container pilares__list">
          {PILARES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="pilar">
              <Icon size={52} strokeWidth={1.7} className="pilar__icon" aria-hidden="true" />
              <div>
                <h2 className="pilar__title">{title}</h2>
                <p className="pilar__text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
