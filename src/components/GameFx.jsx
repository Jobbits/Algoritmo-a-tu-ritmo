/** Criatura amigable que salta dos veces cuando se acaban las vidas. */
export function Criatura() {
  return (
    <svg className="fx-criatura" viewBox="0 0 120 110" aria-hidden="true">
      <ellipse className="fx-criatura__sombra" cx="60" cy="104" rx="30" ry="5" fill="rgba(10,22,112,.15)" />
      <g className="fx-criatura__cuerpo">
        <path
          d="M18 70 C 14 36, 36 12, 60 12 C 84 12, 106 36, 102 70 C 100 92, 84 98, 60 98 C 36 98, 20 92, 18 70 Z"
          fill="#5b7cff"
          stroke="#0b20a3"
          strokeWidth="4"
        />
        <path d="M42 16 L 36 2 M78 16 L 84 2" stroke="#0b20a3" strokeWidth="4" strokeLinecap="round" />
        <circle cx="36" cy="2" r="4" fill="#ff3d00" />
        <circle cx="84" cy="2" r="4" fill="#ff3d00" />
        <ellipse cx="45" cy="52" rx="10" ry="12" fill="#fff" />
        <ellipse cx="75" cy="52" rx="10" ry="12" fill="#fff" />
        <circle cx="47" cy="55" r="5" fill="#0a1670" />
        <circle cx="77" cy="55" r="5" fill="#0a1670" />
        <circle cx="49" cy="53" r="1.8" fill="#fff" />
        <circle cx="79" cy="53" r="1.8" fill="#fff" />
        <ellipse cx="34" cy="70" rx="6" ry="3.5" fill="#ff9db0" opacity=".8" />
        <ellipse cx="86" cy="70" rx="6" ry="3.5" fill="#ff9db0" opacity=".8" />
        <path d="M48 72 C 54 80, 66 80, 72 72" stroke="#0a1670" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
