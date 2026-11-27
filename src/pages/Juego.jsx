import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, X, Star, ShieldCheck, RotateCcw, Trophy } from 'lucide-react';
import { asset } from '../lib/asset';
import { getHistoria, historias, pilares } from '../data/historias';
import { Spark } from '../components/Decor';
import { PILAR_ICON } from '../lib/navigation';
import './Juego.css';

const PUNTOS = 100;

export default function Juego() {
  const { id } = useParams();
  const historia = getHistoria(id);
  if (!historia) return <Navigate to="/experiencia/historias" replace />;
  // `key` reinicia el juego al cambiar de historia
  return <Partida key={historia.id} historia={historia} />;
}

function Partida({ historia }) {
  const [state, setState] = useState({ idx: 0, choice: null, score: 0, done: false });

  const { idx, choice, score, done } = state;
  const total = historia.preguntas.length;
  const q = historia.preguntas[idx];
  const pilar = pilares[historia.pilar];
  const PilarIcon = PILAR_ICON[historia.pilar];
  const answered = choice !== null;

  const choose = (i) => {
    if (answered) return;
    setState((s) => ({ ...s, choice: i, score: s.score + (i === q.correct ? PUNTOS : 0) }));
  };
  const next = () =>
    setState((s) => (s.idx + 1 < total ? { ...s, idx: s.idx + 1, choice: null } : { ...s, done: true }));
  const restart = () => setState({ idx: 0, choice: null, score: 0, done: false });

  const nextStory = historias[(historias.indexOf(historia) + 1) % historias.length];

  return (
    <div className="page juego">
      <div className="container page__top">
        <Link to="/experiencia/historias" className="back-link">
          <ArrowLeft size={20} aria-hidden="true" /> Volver a historias
        </Link>

        <div className="juego__head">
          <div>
            <span className={`juego__pilar juego__pilar--${pilar.tone}`}>
              <span className="juego__pilar-icon">
                <PilarIcon size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>
              {pilar.label}
            </span>
            <h1 className="juego__title">{historia.title}</h1>
          </div>

          <div className="juego__stats">
            <div className="juego__progress">
              <span className="juego__progress-label">Tu progreso</span>
              <div className="juego__bar" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={done ? total : idx + 1}>
                {historia.preguntas.map((_, i) => (
                  <span key={i} className={i < idx + (answered || done ? 1 : 0) || done ? 'is-on' : ''} />
                ))}
              </div>
              <span className="juego__progress-count">
                {done ? total : idx + 1} de {total}
              </span>
            </div>
            <span className="juego__sep" aria-hidden="true" />
            <div className="juego__points" aria-live="polite">
              <Star size={34} fill="#ffb800" color="#ffb800" aria-hidden="true" />
              <span>{score} pts</span>
            </div>
          </div>
        </div>

        {!done ? (
          <section className="juego__card" aria-labelledby="pregunta">
            <div className="juego__art">
              <img src={asset(q.art || historia.art)} alt="" />
              {!q.art && <span className="juego__bubble">{q.bubble}</span>}
              {!q.art && <Spark size={56} className="juego__spark" />}
            </div>

            <div className="juego__q">
              <h2 id="pregunta" className="juego__question">
                {q.q}
              </h2>
              <ul className="options" role="list">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.correct;
                  const isChosen = i === choice;
                  const status = !answered ? '' : isCorrect ? 'is-correct' : isChosen ? 'is-wrong' : 'is-dim';
                  return (
                    <li key={opt}>
                      <button
                        type="button"
                        className={`option ${status}`}
                        onClick={() => choose(i)}
                        aria-pressed={isChosen}
                        disabled={answered && !isChosen && !isCorrect}
                      >
                        <span className="option__radio" aria-hidden="true">
                          {answered && isCorrect && <Check size={22} strokeWidth={3} />}
                          {answered && isChosen && !isCorrect && <X size={22} strokeWidth={3} />}
                        </span>
                        <span>{opt}</span>
                        {answered && isCorrect && <Spark size={34} className="option__spark" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="juego__feedback" aria-live="polite">
                {answered &&
                  (choice === q.correct ? `¡Bien! Sumaste ${PUNTOS} puntos.` : 'Esta no es la mejor opción. Revisa la recomendada.')}
              </p>
            </div>

            <div className="juego__footer">
              <p className="juego__tip">
                <ShieldCheck size={34} strokeWidth={1.7} aria-hidden="true" />
                <span>
                  <strong>Recuerda:</strong> {q.tip}
                </span>
              </p>
              <button type="button" className="btn btn--primary btn--lg juego__next" onClick={next} disabled={!answered}>
                {idx + 1 < total ? 'Siguiente' : 'Ver resultado'} <ArrowRight size={26} aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : (
          <section className="juego__card juego__result" aria-labelledby="resultado">
            <span className="icon-box juego__trophy">
              <Trophy size={56} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <h2 id="resultado">
              {score === total * PUNTOS ? '¡Excelente decisión en cada paso!' : '¡Completaste la historia!'}
            </h2>
            <p>
              Obtuviste <strong>{score} de {total * PUNTOS} puntos</strong>. Cada decisión cuenta: tú decides cómo
              actuar en internet.
            </p>
            <div className="juego__result-actions">
              <button type="button" className="btn btn--outline" onClick={restart}>
                <RotateCcw size={20} aria-hidden="true" /> Jugar de nuevo
              </button>
              <Link to={`/ayuda/${historia.ayuda}`} className="btn btn--outline">
                Ver pasos de ayuda
              </Link>
              <Link to={`/experiencia/historias/${nextStory.id}`} className="btn btn--primary">
                Siguiente historia <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
