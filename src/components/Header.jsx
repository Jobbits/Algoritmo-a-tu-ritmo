import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Smartphone } from 'lucide-react';
import { GUIA_PDF } from '../lib/asset';
import { NAV } from '../lib/navigation';
import Logo from './Logo';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__brand" aria-label="Entel Perú — Ir al inicio" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <span className="header__divider" aria-hidden="true" />

        <nav className={`header__nav ${open ? 'is-open' : ''}`} id="menu-principal" aria-label="Principal">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className="header__link" onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a className="btn btn--outline header__cta header__cta--mobile" href={GUIA_PDF} download>
            <Smartphone size={20} aria-hidden="true" /> Descargar guía
          </a>
        </nav>

        <a className="btn btn--outline header__cta" href={GUIA_PDF} download>
          <Smartphone size={22} aria-hidden="true" /> Descargar guía
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
      </div>
    </header>
  );
}
