import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SparkTitle } from '../components/Shared';
import './Info.css';

const CONTENT = {
  privacidad: {
    title: 'Privacidad',
    body: [
      'Este sitio no solicita registro ni datos personales para usar la experiencia interactiva ni para descargar la guía.',
      'Las respuestas de las historias se procesan solo en tu navegador y no se almacenan ni se envían a ningún servidor.',
      'Los enlaces a servicios externos (bancos, plataformas o entidades públicas) se rigen por sus propias políticas de privacidad.',
    ],
  },
  accesibilidad: {
    title: 'Accesibilidad',
    body: [
      'El sitio puede navegarse con teclado: usa Tab para avanzar, Enter o Espacio para activar y Esc para cerrar ventanas.',
      'Respetamos la preferencia de “reducir movimiento” de tu sistema operativo y usamos colores con buen contraste.',
      'Los videos no se reproducen automáticamente e incluyen subtítulos y controles de pausa.',
      'El contenido se adapta a celulares, tablets y computadoras.',
    ],
  },
};

export default function Info({ type }) {
  const c = CONTENT[type];
  return (
    <div className="page info">
      <div className="container page__top">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} aria-hidden="true" /> Volver al inicio
        </Link>
        <article className="info__card">
          <SparkTitle>{c.title}</SparkTitle>
          {c.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="page info">
      <div className="container page__top">
        <article className="info__card">
          <SparkTitle>Página no encontrada</SparkTitle>
          <p>La página que buscas no existe o cambió de lugar.</p>
          <Link to="/" className="btn btn--primary">Ir al inicio</Link>
        </article>
      </div>
    </div>
  );
}
