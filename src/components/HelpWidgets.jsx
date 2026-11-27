import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, X, Info } from 'lucide-react';
import { asset } from '../lib/asset';
import './HelpWidgets.css';

/* ---------------- Acordeón de pasos ---------------- */
export function StepItem({ index, step, open, onToggle }) {
  const id = useId();
  const Icon = step.icon;
  return (
    <li className={`step ${open ? 'is-open' : ''}`}>
      <h3 className="step__heading">
        <button
          type="button"
          className="step__btn"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
        >
          <span className="step__num">{index + 1}</span>
          <span className="step__icon">
            <Icon size={34} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="step__text">
            <span className="step__title">{step.title}</span>
            <span className="step__short">{step.short}</span>
          </span>
          <ChevronDown className="step__chev" size={22} aria-hidden="true" />
        </button>
      </h3>
      <div className="step__panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}>
        <div className="step__panel-inner">
          <p>{step.detail}</p>
        </div>
      </div>
    </li>
  );
}

export function StepsAccordion({ pasos }) {
  // Se permite abrir varias tarjetas a la vez: el usuario no pierde su ubicación.
  const [open, setOpen] = useState(() => new Set());
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <ol className="steps">
      {pasos.map((p, i) => (
        <StepItem key={p.title} index={i} step={p} open={open.has(i)} onToggle={() => toggle(i)} />
      ))}
    </ol>
  );
}

/* ---------------- Video del especialista ---------------- */
export function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (playing && videoRef.current) videoRef.current.play().catch(() => {});
  }, [playing]);

  return (
    <figure className="video-card" aria-label={video.title}>
      <div className="video-card__frame">
        {playing && video.src ? (
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={asset(video.poster)}
            className="video-card__player"
          >
            <source src={asset(video.src)} type="video/mp4" />
            {video.captions && (
              <track kind="subtitles" srcLang="es" label="Español" src={asset(video.captions)} default />
            )}
          </video>
        ) : (
          <button
            type="button"
            className="video-card__poster"
            onClick={() => setPlaying(true)}
            aria-label={`Reproducir video: ${video.title}`}
          >
            {/* Fondo difuminado: rellena el espacio si la miniatura no es 16:9 */}
            <img className="video-card__bg" src={asset(video.poster)} alt="" aria-hidden="true" loading="lazy" />
            <img className="video-card__thumb" src={asset(video.poster)} alt="" loading="lazy" />
            {playing && !video.src && (
              <span className="video-card__soon" role="status">
                <Info size={18} aria-hidden="true" /> El video estará disponible pronto.
              </span>
            )}
          </button>
        )}
      </div>
    </figure>
  );
}

/* ---------------- Accesos complementarios + diálogo ---------------- */
export function ExtraLinks({ extras }) {
  const [active, setActive] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <>
      <ul className="extras">
        {extras.map((e) => {
          const Icon = e.icon;
          return (
            <li key={e.title}>
              <button type="button" className="extra" onClick={() => setActive(e)} aria-haspopup="dialog">
                <span className="icon-box extra__icon">
                  <Icon size={34} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="extra__text">
                  <strong>{e.title}</strong>
                  <span>{e.text}</span>
                </span>
                <span className="arrow-btn extra__arrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="info-dialog"
        onClose={() => setActive(null)}
        onClick={(ev) => ev.target === dialogRef.current && setActive(null)}
        aria-labelledby="info-dialog-title"
      >
        {active && (
          <div className="info-dialog__body">
            <button type="button" className="info-dialog__close" onClick={() => setActive(null)}>
              <X size={22} aria-hidden="true" />
              <span className="sr-only">Cerrar</span>
            </button>
            <span className="icon-box info-dialog__icon">
              <active.icon size={30} aria-hidden="true" />
            </span>
            <h2 id="info-dialog-title">{active.title}</h2>
            <p className="info-dialog__lead">{active.text}</p>
            <ol className="info-dialog__list">
              {active.body.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ol>
            <button type="button" className="btn btn--primary btn--block" onClick={() => setActive(null)}>
              Entendido
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}