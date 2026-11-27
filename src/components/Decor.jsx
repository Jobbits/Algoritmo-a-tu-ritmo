/** Elementos gráficos de la campaña: acento naranja y "línea de ritmo digital". */

export function Spark({ className = '', size = 40 }) {
  return (
    <svg
      className={`spark ${className}`}
      width={size * 0.8}
      height={size}
      viewBox="0 0 32 40"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="var(--entel-orange)" strokeWidth="4.2" strokeLinecap="round">
        <path d="M6 13 L17 3" />
        <path d="M9 20 L27 18" />
        <path d="M6 27 L17 37" />
      </g>
    </svg>
  );
}

/**
 * Línea punteada azul con detalles naranjas.
 * `d` permite personalizar la curva; por defecto es una ola ascendente.
 */
export function Wave({
  className = '',
  d = 'M10 290 C 120 140, 260 90, 380 130 S 600 250, 720 140 S 900 20, 1010 60',
  viewBox = '0 0 1020 300',
}) {
  return (
    <svg className={`wave ${className}`} viewBox={viewBox} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient id="waveGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#93a9ff" />
          <stop offset="0.5" stopColor="#002eff" />
          <stop offset="1" stopColor="#5b7cff" />
        </linearGradient>
      </defs>
      <path d={d} stroke="url(#waveGrad)" strokeWidth="7" strokeLinecap="round" strokeDasharray="22 18" />
      <path
        d={d}
        stroke="var(--entel-orange)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="22 138"
        strokeDashoffset="-40"
      />
    </svg>
  );
}

/** Ícono de "goggles" (experiencia interactiva), estilo lineal. */
export function GogglesIcon({ size = 48 }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 80 50" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="74" height="38" rx="12" stroke="currentColor" strokeWidth="4.5" />
      <path d="M34 30 C 37 34, 43 34, 46 30" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M16 28 L24 18 M24 30 L32 20" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}
