/**
 * Progreso de "Dentro del feed" durante la visita (sessionStorage):
 * se mantiene al cambiar de página y se borra al cerrar la pestaña.
 *
 * Estructura: { [idHistoria]: { [numeroDeNivel 0-3]: puntos } }
 */
import { useSyncExternalStore } from 'react';

const KEY = 'dentro-del-feed:niveles';
const listeners = new Set();

function load() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

let state = load();

function save(next) {
  state = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* almacenamiento bloqueado: se mantiene solo en memoria */
  }
  listeners.forEach((l) => l());
}

/** Registra un nivel superado (si se repite, se conserva el mejor puntaje). */
export function guardarNivel(idHistoria, nivel, puntos) {
  const h = state[idHistoria] || {};
  save({ ...state, [idHistoria]: { ...h, [nivel]: Math.max(h[nivel] || 0, puntos) } });
}

/** Nueva partida: los puntos comienzan desde cero. */
export function reiniciarProgreso() {
  save({});
}

const sum = (o) => Object.values(o || {}).reduce((a, b) => a + b, 0);

export function useProgreso() {
  const data = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state
  );
  return {
    data,
    /** niveles superados de una historia: { 0: 100, 2: 100 } */
    niveles: (id) => data[id] || {},
    /** puntos de una historia */
    puntosHistoria: (id) => sum(data[id]),
    /** ¿superó los 4 niveles? */
    completa: (id, total = 4) => Object.keys(data[id] || {}).length >= total,
    /** puntos de todas las historias */
    total: Object.values(data).reduce((a, h) => a + sum(h), 0),
  };
}
