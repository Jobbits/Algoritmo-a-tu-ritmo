import { Link } from 'react-router-dom';
import { Spark } from './Decor';
import { NAV } from '../lib/navigation';

const YEAR = new Date().getFullYear();
import './Footer.css';

const LEGAL = [
  { to: '/privacidad', label: 'Privacidad' },
  { to: '/accesibilidad', label: 'Accesibilidad' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__claim">
          Cada decisión cuenta.{' '}
          <strong>
            Tú decides, Algoritmo a tu ritmo
            <Spark size={26} className="footer__spark" />
          </strong>
        </p>
        <nav aria-label="Pie de página">
          <ul className="footer__links">
            {[...NAV, ...LEGAL].map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href="https://www.entel.pe" target="_blank" rel="noopener noreferrer">
                Entel Perú
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container footer__legal">© {YEAR} Entel Perú · Campaña de bienestar digital</div>
    </footer>
  );
}
