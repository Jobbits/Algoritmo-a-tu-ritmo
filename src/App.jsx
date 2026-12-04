import { useEffect } from 'react';
import { HashRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Ayuda from './pages/Ayuda';
import Categoria from './pages/Categoria';
import Experiencia from './pages/Experiencia';
import Historias from './pages/Historias';
import Juego, { Resultado } from './pages/Juego';
import { ComicList, ComicViewer } from './pages/Comic';
import Guia from './pages/Guia';
import Info, { NotFound } from './pages/Info';

const TITLES = {
  '/': 'Tú decides, Algoritmo a tu ritmo',
  '/ayuda': 'Necesito ayuda',
  '/experiencia': 'Dentro del feed',
  '/comic': 'Historias a tu ritmo',
  '/guia': 'Guía de ayuda digital',
};

/** Restaura el scroll y actualiza el título del documento al cambiar de ruta. */
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const base = Object.keys(TITLES).find((k) => k !== '/' && pathname.startsWith(k));
    document.title = `${TITLES[base ?? '/']} | Entel Perú`;
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RouteEffects />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ayuda" element={<Ayuda />} />
          <Route path="ayuda/:slug" element={<Categoria />} />
          <Route path="experiencia" element={<Experiencia />} />
          <Route path="experiencia/historias" element={<Historias />} />
          <Route path="experiencia/historias/:id" element={<Juego />} />
          <Route path="experiencia/resultado" element={<Resultado />} />
          <Route path="comic" element={<ComicList />} />
          <Route path="comic/:id" element={<ComicViewer />} />
          <Route path="guia" element={<Guia />} />
          <Route path="privacidad" element={<Info type="privacidad" />} />
          <Route path="accesibilidad" element={<Info type="accesibilidad" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* Vistas de impresión usadas para generar los PDF descargables */}
        <Route path="imprimir/guia" element={<Guia printMode />} />
      </Routes>
    </HashRouter>
  );
}
