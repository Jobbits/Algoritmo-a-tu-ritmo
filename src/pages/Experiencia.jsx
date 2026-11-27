import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play, Clock, Check, Smartphone, MousePointerClick, ShieldCheck } from 'lucide-react';
import { asset } from '../lib/asset';
import { SparkTitle } from '../components/Shared';
import { Wave } from '../components/Decor';
import './Experiencia.css';

const PASOS = [
  { icon: Smartphone, title: 'Explora', text: 'Conoce una situación digital.' },
  { icon: MousePointerClick, title: 'Decide', text: 'Elige cómo actuarías.' },
  { icon: ShieldCheck, title: 'Descubre', text: 'Aprende qué puedes hacer.' },
];

export default function Experiencia() {
  return (
    <div className="page feed">
      <section className="feed-hero">
        <div className="feed-hero__media" aria-hidden="true">
          <img src={asset('/img/hero-feed.jpg')} alt="" width="825" height="520" />
        </div>
        <Wave className="feed-hero__wave" d="M10 260 C 40 120, 140 40, 300 30" viewBox="0 0 310 270" />
        <div className="container feed-hero__content">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} aria-hidden="true" /> Volver al inicio
          </Link>
          <div className="feed-hero__head">
            <span className="icon-box feed-hero__icon">
              <Play size={50} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <SparkTitle className="feed-hero__title" sparkSize={52}>
              Dentro del feed
            </SparkTitle>
          </div>
          <p className="feed-hero__lead">
            Cada día tomamos decisiones en internet. Explora situaciones cotidianas, elige cómo actuarías y descubre
            qué puede pasar después.
          </p>
          <ul className="feed-hero__chips">
            <li>
              <Clock size={22} aria-hidden="true" /> Duración: aprox. 5 minutos
            </li>
            <li>
              <Check size={22} aria-hidden="true" /> Sin registro
            </li>
          </ul>
          <Link to="/experiencia/historias" className="btn btn--primary btn--lg feed-hero__cta">
            Comenzar experiencia <ArrowRight size={24} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="container">
        <section className="how" aria-labelledby="how-title">
          <h2 id="how-title">¿Cómo funciona?</h2>
          <ol className="how__list">
            {PASOS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="how__item">
                <span className="how__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-box how__icon">
                  <Icon size={46} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </span>
                {i < PASOS.length - 1 && <ArrowRight className="how__arrow" size={40} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
