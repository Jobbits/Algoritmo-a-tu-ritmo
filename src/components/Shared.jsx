import { Download, LaptopMinimal, TriangleAlert, MessageCircleMore, Heart, Lock, ShieldCheck } from 'lucide-react';
import { GUIA_PDF } from '../lib/asset';
import { Spark } from './Decor';
import './Shared.css';

/** Franja inferior "Descarga la guía de seguridad digital". */
export function DownloadStrip({
  text = 'Un paso a paso con recomendaciones para navegar más seguro, sin necesidad de internet.',
}) {
  return (
    <section className="dl-strip" aria-labelledby="dl-strip-title">
      <span className="icon-box dl-strip__icon">
        <Download size={34} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="dl-strip__sep" aria-hidden="true" />
      <div className="dl-strip__body">
        <h2 id="dl-strip-title">Descarga la guía de seguridad digital</h2>
        <p>{text}</p>
      </div>
      <a className="btn btn--primary dl-strip__btn" href={GUIA_PDF} download>
        <Download size={22} aria-hidden="true" /> Descargar guía
      </a>
    </section>
  );
}

/** Íconos principales de cada categoría (estilo lineal azul + acento naranja). */
export function CategoryIcon({ type, size = 56 }) {
  const s = { strokeWidth: 1.9 };
  switch (type) {
    case 'estafas':
      return (
        <span className="cat-icon" style={{ width: size * 1.25, height: size }}>
          <LaptopMinimal size={size} {...s} />
          <TriangleAlert className="cat-icon__badge cat-icon__badge--alert" size={size * 0.5} strokeWidth={2.4} />
        </span>
      );
    case 'ciberacoso':
      return (
        <span className="cat-icon" style={{ width: size * 1.15, height: size }}>
          <MessageCircleMore size={size} {...s} />
          <ShieldCheck className="cat-icon__badge" size={size * 0.48} strokeWidth={2.4} />
        </span>
      );
    case 'autoestima':
      return <Heart size={size} {...s} />;
    case 'privacidad':
      return <Lock size={size} {...s} />;
    default:
      return <ShieldCheck size={size} {...s} />;
  }
}

/** Título de página con acento naranja. */
export function SparkTitle({ as: Tag = 'h1', children, className = '', sparkSize = 46 }) {
  return (
    <Tag className={`spark-title ${className}`}>
      <span>{children}</span>
      <Spark size={sparkSize} className="spark-title__spark" />
    </Tag>
  );
}
