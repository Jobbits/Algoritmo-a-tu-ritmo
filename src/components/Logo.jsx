import { asset } from '../lib/asset';

/** Logotipo. Reemplaza /public/img/logo-entel.png por el archivo oficial de marca (idealmente SVG). */
export default function Logo({ className = '' }) {
  return (
    <img
      className={`logo ${className}`}
      src={asset('/img/logo-entel.png')}
      alt="Entel Perú"
      width="212"
      height="62"
    />
  );
}
