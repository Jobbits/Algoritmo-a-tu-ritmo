import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Star,
  Heart,
  RotateCcw,
  Trophy,
  Info,
  LifeBuoy,
  Download,
  Play,
  CircleCheck,
  Lock,
} from 'lucide-react';
import { asset, GUIA_PDF } from '../lib/asset';
import { PILAR_ICON } from '../lib/navigation';
import { guardarNivel, reiniciarProgreso, useProgreso } from '../lib/progreso';
import {
  GIFS,
  PUNTOS_POR_NIVEL,
  PUNTAJE_MAXIMO,
  VIDAS_INICIALES,
  getHistoria,
  historias,
  pilares,
  resumenPilares,
} from '../data/historias';
import { Criatura } from '../components/GameFx';
import './Juego.css';

const LETRAS = ['A', 'B', 'C'];
const NIVELES = 4;
const MAX_HISTORIA = NIVELES * PUNTOS_POR_NIVEL; // 400
const ANIMOS = ['espera', 'correcta', 'incorrecta'];

/** Quita la exclamación inicial ("¡Excelente! …") para no repetir el título "¡Buena decisión!". */
const sinExclamacion = (t) => t.replace(/^¡[^!]+!\s*/, '');
const rutaAyuda = (slug) => (slug ? `/ayuda/${slug}` : '/ayuda');

/* ====================================================================== */
/* Personaje: muestra el GIF (o video) según la respuesta.                */
/* Los 3 archivos se cargan desde el inicio para que el cambio sea inmediato. */
function Personaje({ genero, animo, burbuja, className = '' }) {
  const media = GIFS[genero];
  return (
    <div className={`personaje personaje--${animo} ${className}`}>
      {burbuja && (
        <span className="personaje__bubble" key={burbuja}>
          {burbuja}
        </span>
      )}
      <div className="personaje__frame">
        {ANIMOS.map((k) =>
          /\.(mp4|webm)$/i.test(media[k]) ? (
            <video
              key={k}
              className="personaje__gif"
              src={asset(media[k])}
              autoPlay
              loop
              muted
              playsInline
              hidden={k !== animo}
              aria-hidden="true"
            />
          ) : (
            <img key={k} className="personaje__gif" src={asset(media[k])} alt="" hidden={k !== animo} />
          )
        )}
      </div>
    </div>
  );
}

function Corazones({ vidas, reaccion = 0, size = 30 }) {
  return Array.from({ length: VIDAS_INICIALES }, (_, i) => (
    <Heart
      key={`${i}-${reaccion}`}
      size={size}
      className={i < vidas ? 'heart is-full' : 'heart is-lost'}
      fill={i < vidas ? 'currentColor' : 'none'}
      aria-hidden="true"
    />
  ));
}

function PilarTag({ historia }) {
  const pilar = pilares[historia.pilar];
  const Icon = PILAR_ICON[historia.pilar];
  return (
    <span className={`juego__pilar juego__pilar--${pilar.tone}`}>
      <span className="juego__pilar-icon">
        <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
      </span>
      {pilar.label}
    </span>
  );
}

/* ====================================================================== */
export default function Juego() {
  const { id } = useParams();
  const historia = getHistoria(id);
  if (!historia) return <Navigate to="/experiencia/historias" replace />;
  // `key` reinicia todo al cambiar de historia
  return <HistoriaJuego key={historia.id} historia={historia} />;
}

/**
 * Controla las pantallas de una historia:
 *  elegir → (jugar desde el nivel elegido, subiendo progresivamente) → victoria o volver a elegir
 */
function HistoriaJuego({ historia }) {
  const [vista, setVista] = useState({ modo: 'elegir', aviso: '' });
  const [partida, setPartida] = useState(0); // cambia para reiniciar la partida
  const { completa, niveles } = useProgreso();

  const jugar = (inicio) => {
    setPartida((n) => n + 1);
    setVista({ modo: 'jugar', inicio });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const terminar = (vidas) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (completa(historia.id, NIVELES)) {
      setVista({ modo: 'gano', vidas });
    } else {
      const faltan = historia.niveles.map((_, i) => i).filter((i) => !(i in niveles(historia.id)));
      setVista({
        modo: 'elegir',
        aviso:
          faltan.length > 1
            ? `¡Llegaste al final! Para completar la historia te faltan los niveles ${faltan
                .map((i) => i + 1)
                .join(', ')
                .replace(/, (\d+)$/, ' y $1')}.`
            : `¡Llegaste al final! Para completar la historia te falta el nivel ${faltan[0] + 1}.`,
      });
    }
  };

  if (vista.modo === 'jugar') {
    return (
      <Partida
        key={partida}
        historia={historia}
        inicio={vista.inicio}
        onTerminar={terminar}
        onReintentar={() => jugar(vista.inicio)}
        onElegir={() => setVista({ modo: 'elegir', aviso: '' })}
      />
    );
  }
  if (vista.modo === 'gano') return <Victoria historia={historia} vidas={vista.vidas} />;
  return <SelectorNiveles historia={historia} aviso={vista.aviso} onJugar={jugar} />;
}

/* ====================================================================== */
/* Elegir nivel: empezar desde el 1 o escoger cualquiera de los 4         */
function SelectorNiveles({ historia, aviso, onJugar }) {
  const { niveles, puntosHistoria } = useProgreso();
  const hechos = niveles(historia.id);
  const cantidad = Object.keys(hechos).length;

  return (
    <div className="page juego">
      <div className="container page__top">
        <Link to="/experiencia/historias" className="back-link">
          <ArrowLeft size={20} aria-hidden="true" /> Volver a historias
        </Link>

        <div className="juego__head">
          <div>
            <PilarTag historia={historia} />
            <h1 className="juego__title">{historia.title}</h1>
            <p className="juego__tema">{historia.tema}</p>
          </div>
          <div className="juego__stats">
            <div className="juego__points">
              <Star size={30} fill="#ffb800" color="#ffb800" aria-hidden="true" />
              <span>
                {puntosHistoria(historia.id)} <small>/ {MAX_HISTORIA}</small>
              </span>
            </div>
            <div className="juego__lives">
              <span className="juego__lives-label">Vidas</span>
              <Corazones vidas={VIDAS_INICIALES} />
            </div>
          </div>
        </div>

        {aviso && (
          <p className="selector__aviso" role="status">
            <Info size={22} aria-hidden="true" /> {aviso}
          </p>
        )}

        <section className="juego__card selector" aria-labelledby="sel-title">
          <div className="juego__stage">
            <Personaje genero={historia.genero} animo="espera" burbuja="¿Desde qué nivel quieres empezar?" />
            <p className="juego__level-name">
              Niveles superados: {cantidad} de {NIVELES}
            </p>
          </div>

          <div>
            <h2 id="sel-title" className="juego__question">
              Elige cómo quieres jugar
            </h2>
            <p className="selector__intro">
              Empieza desde el nivel 1 y sube progresivamente, o escoge directamente el nivel que quieras. Cada partida
              comienza con 2 vidas y, al superar un nivel, pasas al siguiente.
            </p>

            <button type="button" className="btn btn--primary btn--lg selector__start" onClick={() => onJugar(0)}>
              <Play size={22} fill="currentColor" aria-hidden="true" /> Empezar desde el nivel 1
            </button>

            <ol className="niveles">
              {historia.niveles.map((n, i) => {
                const hecho = i in hechos;
                return (
                  <li key={n.titulo}>
                    <button type="button" className={`nivel ${hecho ? 'is-done' : ''}`} onClick={() => onJugar(i)}>
                      <span className="nivel__num">{hecho ? <Check size={22} strokeWidth={3} /> : i + 1}</span>
                      <span className="nivel__text">
                        <span className="nivel__dif">
                          Nivel {i + 1} · {n.dificultad}
                        </span>
                        <strong>{n.titulo}</strong>
                      </span>
                      <span className="nivel__go">
                        {hecho ? `${hechos[i]} pts` : 'Jugar'}
                        <ArrowRight size={18} aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* Partida: desde el nivel elegido hasta el nivel 4                        */
const inicial = (nivel) => ({
  nivel,
  vidas: VIDAS_INICIALES,
  puntos: 0,
  intentos: [], // alternativas incorrectas ya elegidas en este nivel
  resuelto: false,
  ultima: null,
  reaccion: 0, // cambia en cada respuesta
  fase: 'jugando', // 'jugando' | 'perdio'
});

function Partida({ historia, inicio, onTerminar, onReintentar, onElegir }) {
  const [s, setS] = useState(() => inicial(inicio));
  const [reaccionando, setReaccionando] = useState(false); // muestra el GIF de "incorrecta" unos segundos
  const lostRef = useRef(null);
  const nivel = historia.niveles[s.nivel];
  const total = historia.niveles.length;

  const elegida = s.ultima !== null ? nivel.opciones[s.ultima] : null;
  const acierto = Boolean(elegida?.correcta);
  const correcta = nivel.opciones.find((o) => o.correcta);

  // Tras un error, el personaje reacciona y luego vuelve a su posición (GIF de espera)
  useEffect(() => {
    if (!reaccionando || s.fase === 'perdio') return undefined;
    const t = setTimeout(() => setReaccionando(false), 3000);
    return () => clearTimeout(t);
  }, [reaccionando, s.reaccion, s.fase]);

  // Al perder las dos vidas, lleva la tarjeta a la vista (útil en celular)
  useEffect(() => {
    if (s.fase !== 'perdio') return undefined;
    const t = setTimeout(() => lostRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400);
    return () => clearTimeout(t);
  }, [s.fase]);

  const elegir = (i) => {
    if (s.resuelto || s.fase !== 'jugando' || s.intentos.includes(i)) return;
    if (nivel.opciones[i].correcta) {
      guardarNivel(historia.id, s.nivel, PUNTOS_POR_NIVEL);
      setReaccionando(false);
      setS((p) => ({ ...p, resuelto: true, ultima: i, puntos: p.puntos + PUNTOS_POR_NIVEL, reaccion: p.reaccion + 1 }));
    } else {
      setReaccionando(true);
      setS((p) => {
        const vidas = p.vidas - 1;
        return {
          ...p,
          vidas,
          ultima: i,
          intentos: [...p.intentos, i],
          reaccion: p.reaccion + 1,
          fase: vidas <= 0 ? 'perdio' : 'jugando',
        };
      });
    }
  };

  const siguiente = () => {
    if (s.nivel + 1 < total) {
      setReaccionando(false);
      setS((p) => ({ ...p, nivel: p.nivel + 1, intentos: [], resuelto: false, ultima: null }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onTerminar(s.vidas);
    }
  };

  // GIF según la respuesta
  let animo = 'espera';
  if (s.resuelto) animo = 'correcta';
  else if (s.fase === 'perdio' || reaccionando) animo = 'incorrecta';

  const burbuja =
    animo === 'correcta'
      ? nivel.personaje || '¡Muy bien! Sigue así.'
      : animo === 'incorrecta'
        ? '¡Cuidado! Piensa un poquito más.'
        : '¿Qué debería hacer?';

  return (
    <div className="page juego">
      <div className="container page__top">
        <button type="button" className="back-link" onClick={onElegir}>
          <ArrowLeft size={20} aria-hidden="true" /> Elegir otro nivel
        </button>

        {/* ---------- Encabezado: pilar, título, nivel, vidas y puntos ---------- */}
        <div className="juego__head">
          <div>
            <PilarTag historia={historia} />
            <h1 className="juego__title">{historia.title}</h1>
          </div>

          <div className="juego__stats">
            <div className="juego__progress">
              <span className="juego__progress-label">
                Nivel {s.nivel + 1} de {total} · <strong>{nivel.dificultad}</strong>
              </span>
              <div
                className="juego__bar"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={total}
                aria-valuenow={s.nivel + 1}
                aria-label={`Nivel ${s.nivel + 1} de ${total}`}
              >
                {historia.niveles.map((_, i) => (
                  <span
                    key={i}
                    className={i < s.nivel + (s.resuelto ? 1 : 0) ? 'is-on' : i === s.nivel ? 'is-now' : ''}
                  />
                ))}
              </div>
            </div>

            <div className="juego__lives" aria-label={`Vidas: ${s.vidas} de ${VIDAS_INICIALES}`}>
              <span className="juego__lives-label">Vidas</span>
              <Corazones vidas={s.vidas} reaccion={s.reaccion} />
            </div>

            <div className="juego__points" aria-live="polite">
              <Star size={30} fill="#ffb800" color="#ffb800" aria-hidden="true" />
              <span>{s.puntos} puntos</span>
            </div>
          </div>
        </div>

        {/* ---------- Tarjeta del nivel ---------- */}
        <section className="juego__card" aria-labelledby="pregunta">
          <div className="juego__stage">
            <Personaje genero={historia.genero} animo={animo} burbuja={burbuja} />
            <p className="juego__level-name">
              Nivel {s.nivel + 1}. {nivel.titulo}
            </p>
          </div>

          <div className="juego__q">
            <div className="juego__situacion">
              <span className="juego__situacion-label">Situación</span>
              {nivel.situacion.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h2 id="pregunta" className="juego__question">
              {nivel.pregunta}
            </h2>

            <ul className="options">
              {nivel.opciones.map((op, i) => {
                const fallida = s.intentos.includes(i);
                const ok = s.resuelto && op.correcta;
                const bloqueada = s.resuelto || s.fase !== 'jugando' || fallida;
                const estado = ok ? 'is-correct' : fallida ? 'is-wrong' : bloqueada ? 'is-dim' : '';
                return (
                  <li key={op.texto}>
                    <button
                      type="button"
                      className={`option ${estado}`}
                      onClick={() => elegir(i)}
                      disabled={bloqueada && !ok && !fallida}
                      aria-disabled={bloqueada}
                    >
                      <span className="option__mark" aria-hidden="true">
                        {ok ? <Check size={22} strokeWidth={3} /> : fallida ? <X size={22} strokeWidth={3} /> : LETRAS[i]}
                      </span>
                      <span>{op.texto}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div aria-live="polite">
              {elegida && s.fase === 'jugando' && (
                <div className={`feedback ${acierto ? 'feedback--ok' : 'feedback--ko'}`} key={s.reaccion}>
                  <p className="feedback__title">
                    {acierto ? (
                      <>
                        ¡Buena decisión! <span className="feedback__points">+{PUNTOS_POR_NIVEL} puntos</span>
                      </>
                    ) : (
                      '¡Ups! Esa no era la mejor opción.'
                    )}
                  </p>
                  <p>{acierto ? sinExclamacion(elegida.feedback) : elegida.feedback}</p>
                  {!acierto && (
                    <p className="feedback__hint">
                      Perdiste una vida. Puedes intentarlo de nuevo con las alternativas restantes.
                    </p>
                  )}
                  {acierto && nivel.extra && (
                    <p className="feedback__extra">
                      <Info size={20} aria-hidden="true" /> {nivel.extra}
                    </p>
                  )}
                </div>
              )}
            </div>

            {s.resuelto && (
              <div className="juego__actions">
                <button type="button" className="btn btn--primary btn--lg" onClick={siguiente}>
                  {s.nivel + 1 < total ? 'Siguiente nivel' : 'Ver mis resultados'}
                  <ArrowRight size={24} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* ---------- Sin vidas ---------- */}
          {s.fase === 'perdio' && (
            <div className="juego__lost" role="dialog" aria-modal="false" aria-labelledby="lost-title">
              <div className="lost-card" ref={lostRef}>
                <Criatura />
                <h2 id="lost-title">¡Esta vez no lo logramos!</h2>
                <p>Cada error nos enseña algo. Revisa el consejo y vuelve a intentarlo.</p>
                <div className="lost-card__tip">
                  <strong>Respuesta recomendada:</strong> {correcta.texto}
                  <span>{correcta.feedback}</span>
                </div>
                <div className="lost-card__actions">
                  <button type="button" className="btn btn--primary" onClick={onReintentar}>
                    <RotateCcw size={20} aria-hidden="true" /> Reintentar historia
                  </button>
                  <Link to="/experiencia/historias" className="btn btn--outline">
                    Volver a historias
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* Pantalla de victoria de cada historia                                  */
function Victoria({ historia, vidas }) {
  const { puntosHistoria, total } = useProgreso();
  const navigate = useNavigate();
  const idx = historias.indexOf(historia);
  const next = historias[idx + 1];
  const { final } = historia;

  return (
    <div className="page juego">
      <div className="container page__top">
        <Link to="/experiencia/historias" className="back-link">
          <ArrowLeft size={20} aria-hidden="true" /> Volver a historias
        </Link>

        <section className="victoria" aria-labelledby="victoria-title">
          <div className="victoria__hero">
            <Personaje genero={historia.genero} animo="correcta" burbuja={final.personaje} className="victoria__char" />
            <div>
              <span className="victoria__badge">
                <Trophy size={22} aria-hidden="true" /> 4 de 4 niveles
              </span>
              <h1 id="victoria-title">¡Historia completada!</h1>
              <p className="victoria__lead">¡Lo lograste! Tus decisiones te ayudaron a superar los cuatro desafíos.</p>
              <p className="victoria__msg">{final.mensaje}</p>
            </div>
          </div>

          <ul className="victoria__stats">
            <li>
              <span>Puntos obtenidos</span>
              <strong>
                {puntosHistoria(historia.id)} <small>/ {MAX_HISTORIA}</small>
              </strong>
            </li>
            <li>
              <span>Vidas restantes</span>
              <strong className="victoria__hearts">
                <Corazones vidas={vidas} size={28} />
                <span className="sr-only">{vidas}</span>
              </strong>
            </li>
            <li>
              <span>Puntos acumulados</span>
              <strong>
                {total} <small>/ {PUNTAJE_MAXIMO}</small>
              </strong>
            </li>
          </ul>

          <h2 className="victoria__h2">Aprendizajes obtenidos</h2>
          <ol className="aprendizajes">
            {final.aprendizajes.map((a, i) => (
              <li key={a.t}>
                <span className="aprendizajes__n">{i + 1}</span>
                <span>
                  <strong>{a.t}</strong> {a.d}
                </span>
              </li>
            ))}
          </ol>

          <div className="victoria__actions">
            {next ? (
              <Link to={`/experiencia/historias/${next.id}`} className="btn btn--primary btn--lg">
                Continuar con {pilares[next.pilar].label} <ArrowRight size={22} aria-hidden="true" />
              </Link>
            ) : (
              <button type="button" className="btn btn--primary btn--lg" onClick={() => navigate('/experiencia/resultado')}>
                Ver mi resultado final <ArrowRight size={22} aria-hidden="true" />
              </button>
            )}
            <Link to="/experiencia/historias" className="btn btn--outline">
              Volver a historias
            </Link>
          </div>

          <div className="ayuda-box">
            <LifeBuoy size={30} aria-hidden="true" />
            <p>{final.ayudaTexto}</p>
            <Link to={rutaAyuda(final.ayuda)} className="btn btn--outline">
              Buscar ayuda
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* Pantalla final general: "¡Completaste Dentro del feed!"               */
export function Resultado() {
  const { completa, puntosHistoria, total } = useProgreso();
  const navigate = useNavigate();
  const cantidad = historias.filter((h) => completa(h.id, NIVELES)).length;
  const todas = cantidad === historias.length;

  const volverAJugar = () => {
    reiniciarProgreso();
    navigate('/experiencia/historias');
  };

  return (
    <div className="page juego">
      <div className="container page__top">
        <Link to="/experiencia/historias" className="back-link">
          <ArrowLeft size={20} aria-hidden="true" /> Volver a historias
        </Link>

        <section className="victoria resultado" aria-labelledby="res-title">
          <span className="icon-box resultado__trophy">
            <Trophy size={56} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <h1 id="res-title">{todas ? '¡Completaste Dentro del feed!' : 'Tus resultados'}</h1>
          {todas ? (
            <p className="victoria__lead">
              ¡Felicitaciones! Superaste los desafíos de convivencia digital, seguridad digital, identidad y autoestima,
              e información responsable. Cada decisión te permitió descubrir nuevas formas de protegerte, cuidar tu
              bienestar y convivir mejor en internet.
            </p>
          ) : (
            <p className="victoria__lead">
              Completa las {historias.length} historias para terminar Dentro del feed. ¡Aún puedes sumar más puntos!
            </p>
          )}

          <ul className="victoria__stats">
            <li>
              <span>Puntaje total</span>
              <strong>
                {total} <small>/ {PUNTAJE_MAXIMO}</small>
              </strong>
            </li>
            <li>
              <span>Historias completadas</span>
              <strong>
                {cantidad} <small>de {historias.length}</small>
              </strong>
            </li>
          </ul>

          <ul className="resumen">
            {historias.map((h) => {
              const Icon = PILAR_ICON[h.pilar];
              const hecha = completa(h.id, NIVELES);
              return (
                <li
                  key={h.id}
                  className={`resumen__item resumen__item--${pilares[h.pilar].tone} ${hecha ? '' : 'is-pending'}`}
                >
                  <span className="resumen__icon">
                    {hecha ? <Icon size={30} aria-hidden="true" /> : <Lock size={26} aria-hidden="true" />}
                  </span>
                  <div>
                    <strong>{pilares[h.pilar].label}</strong>
                    <p>{hecha ? resumenPilares[h.pilar] : 'Historia pendiente.'}</p>
                  </div>
                  <span className="resumen__pts">
                    {hecha && <CircleCheck size={20} aria-hidden="true" />} {puntosHistoria(h.id)} pts
                  </span>
                </li>
              );
            })}
          </ul>

          {todas && (
            <p className="resultado__final">
              Internet está lleno de decisiones. Lo importante no es hacerlo todo perfecto, sino aprender a reconocer
              los riesgos, cuidar de ti y respetar a los demás. <strong>Tú decides, Algoritmo a tu ritmo.</strong>
            </p>
          )}

          <div className="victoria__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={volverAJugar}>
              <RotateCcw size={22} aria-hidden="true" /> Volver a jugar
            </button>
            <Link to="/ayuda" className="btn btn--outline">
              Necesito ayuda
            </Link>
          </div>

          <div className="ayuda-box">
            <Download size={30} aria-hidden="true" />
            <p>
              <strong>Sigue aprendiendo.</strong> Encuentra recomendaciones para protegerte y tomar mejores decisiones
              en internet.
            </p>
            <a className="btn btn--outline" href={GUIA_PDF} download>
              Descargar guía de ayuda digital
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
