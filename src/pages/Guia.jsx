/**
 * Guía de ayuda digital (boletín descargable). Se ve en /#/guia y se exporta a PDF
 * con `npm run pdf` (ver scripts/generar-pdf.mjs) o con Imprimir → Guardar como PDF.
 * ⚠️ Verifica los números de ayuda en las fuentes oficiales antes de publicar.
 */
import {
  Heart,
  ShieldCheck,
  Folder,
  UsersRound,
  MapPin,
  MessageCircle,
  ListChecks,
  Phone,
  Info,
  Lightbulb,
  Download,
  ArrowRight,
  Image as ImageIcon,
  UserX,
  Flag,
  Lock,
  CreditCard,
  KeyRound,
  MessageCircleMore,
} from 'lucide-react';
import { asset } from '../lib/asset';
import Logo from '../components/Logo';
import { Spark } from '../components/Decor';
import { CategoryIcon } from '../components/Shared';
import './Guia.css';

const ANTES = [
  { icon: Heart, t: 'Mantén la calma', d: 'Respira y analiza la situación.' },
  { icon: ShieldCheck, t: 'No compartas más datos', d: 'Evita entregar información personal o bancaria.' },
  { icon: Folder, t: 'Guarda evidencia', d: 'Conserva mensajes, capturas o comprobantes.' },
  { icon: UsersRound, t: 'Busca apoyo', d: 'Acude a canales oficiales o a una persona de confianza.' },
];

const BLOQUES = [
  {
    icon: 'estafas',
    t: 'Estafas y fraudes digitales',
    pasos: ['No abras enlaces sospechosos.', 'Verifica desde la web o app oficial.', 'Si compartiste datos, cambia tus contraseñas.', 'Si hiciste un pago, comunícate con tu banco.'],
    donde: ['Canal oficial de la empresa.', 'Tu entidad financiera.', 'Canal de denuncia correspondiente.'],
    decir: 'Recibí un mensaje sospechoso y necesito verificar si es real.',
  },
  {
    icon: 'ciberacoso',
    t: 'Ciberacoso y discursos de odio',
    pasos: ['Toma capturas de pantalla.', 'Bloquea o restringe las cuentas agresoras.', 'Reporta el contenido ofensivo.', 'Habla con una persona de confianza.'],
    donde: ['Canales de reporte de la plataforma.', 'Persona de confianza.', 'Orientación oficial si continúa.'],
    decir: 'Estoy recibiendo agresiones en internet y necesito apoyo para actuar.',
  },
  {
    icon: 'autoestima',
    t: 'Autoestima y comparación',
    pasos: ['Reconoce cómo te hace sentir el contenido.', 'Silencia o deja de seguir cuentas que no te aporten.', 'Haz pausas y ajusta tu tiempo en redes.', 'Busca apoyo si el malestar continúa.'],
    donde: ['Persona de confianza.', 'Orientación profesional si la necesitas.'],
    decir: 'Últimamente las redes me están afectando y quiero conversar con alguien.',
  },
  {
    icon: 'privacidad',
    t: 'Privacidad y cuentas',
    pasos: ['Cambia tus contraseñas.', 'Activa la verificación en dos pasos.', 'Revisa sesiones y dispositivos conectados.', 'Reporta perfiles falsos o accesos no autorizados.'],
    donde: ['Centro de ayuda de la plataforma.', 'Canales de recuperación de cuenta.', 'Orientación oficial.'],
    decir: 'Creo que entraron a mi cuenta y necesito recuperarla.',
  },
];

const ACOSO = [
  { icon: ImageIcon, t: 'Guarda la evidencia.', d: 'Toma capturas, guarda enlaces, fechas y nombres de usuario.' },
  { icon: UserX, t: 'Bloquea o restringe.', d: 'Evita seguir en contacto con cuentas que te agreden.' },
  { icon: Flag, t: 'Reporta el contenido.', d: 'Usa la opción de reporte de la plataforma donde ocurrió.' },
  { icon: UsersRound, t: 'Habla con alguien de confianza.', d: 'Cuéntale lo que está pasando y cómo te sientes.' },
  { icon: Heart, t: 'Busca apoyo profesional si lo necesitas.', d: 'Si el malestar continúa, pide orientación psicológica.' },
];

const ESTAFA = [
  { icon: Lock, t: 'No respondas ni compartas claves.', d: 'No entregues códigos, contraseñas ni datos de tu tarjeta.' },
  { icon: CreditCard, t: 'Bloquea tu tarjeta o cuenta de inmediato.', d: 'Hazlo desde la app o llamando al número oficial de tu banco.' },
  { icon: ImageIcon, t: 'Guarda la evidencia.', d: 'Conserva capturas, mensajes, números de teléfono y comprobantes.' },
  { icon: KeyRound, t: 'Cambia tus claves.', d: 'Actualiza tu contraseña y activa la verificación en dos pasos.' },
  { icon: Phone, t: 'Reporta el caso.', d: 'Comunícate con tu banco y registra el reclamo por consumos no reconocidos.' },
];

const BANCOS = [
  ['BCP', '(01) 311-9898, opción 0'],
  ['BBVA', '(01) 595-0000'],
  ['Interbank', '(01) 311-9000, opción 0'],
  ['Scotiabank', '01 311-6000 / 0-801-1-6000'],
  ['Línea ASBANC', '1820'],
];

const DIRECTORIO = [
  ['Línea 113, opción 5', 'Orientación gratuita en salud mental (MINSA), 24/7.'],
  ['Chat 100', 'www.chat100.aurora.gob.pe — orientación ante violencia y acoso.'],
  ['Línea 100', 'Atención gratuita ante casos de violencia.'],
  ['Central 105', 'Emergencias policiales (PNP).'],
  ['Tu banco', 'Bloqueos y reclamos: usa solo el número del reverso de tu tarjeta o la web oficial.'],
  ['Plataformas', 'Centros de ayuda y reporte de cada red social o app.'],
];

function H({ children, as: Tag = 'h2' }) {
  return (
    <Tag className="g-h">
      {children} <Spark size={22} />
    </Tag>
  );
}

function Steps({ items }) {
  return (
    <ol className="g-steps">
      {items.map((s, i) => (
        <li key={s}>
          <span>{i + 1}</span>
          {s}
        </li>
      ))}
    </ol>
  );
}

export default function Guia({ printMode = false }) {
  return (
    <div className={`guia ${printMode ? 'guia--print' : ''}`}>
      {!printMode && (
        <div className="guia__toolbar">
          <p>Vista previa de la guía descargable.</p>
          <a className="btn btn--primary" href={asset('/descargas/guia-ayuda-digital.pdf')} download>
            <Download size={20} aria-hidden="true" /> Descargar PDF
          </a>
        </div>
      )}

      {/* ---------- Página 1: Portada + 4 categorías ---------- */}
      <article className="g-page">
        <header className="g-top">
          <div className="g-brand">
            <Logo />
            <span className="g-brand__sep" />
            <span className="g-brand__pe">Perú</span>
          </div>
          <img className="g-top__img" src={asset('/img/guia-hero.jpg')} alt="" />
          <span className="g-pill">
            <Download size={16} /> Descarga de ayuda
          </span>
          <h1 className="g-title">
            Guía de <span>ayuda digital</span> <Spark size={40} />
          </h1>
          <p className="g-sub">Pasos prácticos para actuar con más seguridad en internet</p>
          <p className="g-lead">
            Aquí encontrarás acciones sencillas y recomendaciones para resolver situaciones digitales comunes,
            proteger tu información y cuidar tu bienestar en línea.
          </p>
        </header>

        <section className="g-antes">
          <H>Antes de empezar</H>
          <ul>
            {ANTES.map(({ icon: I, t, d }) => (
              <li key={t}>
                <I size={30} strokeWidth={1.7} />
                <span>
                  <strong>{t}</strong>
                  {d}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <H>¿Qué tipo de ayuda necesitas?</H>
        <div className="g-blocks">
          {BLOQUES.map((b) => (
            <section key={b.t} className="g-block">
              <h3>
                <span className="g-block__icon">
                  <CategoryIcon type={b.icon} size={30} />
                </span>
                {b.t}
              </h3>
              <Steps items={b.pasos} />
              <div className="g-block__row">
                <div className="g-mini">
                  <strong>
                    <MapPin size={15} /> ¿A dónde acudir?
                  </strong>
                  <ul>
                    {b.donde.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="g-mini">
                  <strong>
                    <MessageCircle size={15} /> ¿Qué puedes decir?
                  </strong>
                  <p>“{b.decir}”</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <H>Recuerda</H>
        <ul className="g-recuerda">
          <li>
            <ListChecks size={34} strokeWidth={1.6} />
            <span>
              <strong>Actúa paso a paso</strong>Sigue las acciones en orden y con calma.
            </span>
          </li>
          <li>
            <UsersRound size={34} strokeWidth={1.6} />
            <span>
              <strong>No estás solo</strong>Puedes contar con personas de confianza y con canales oficiales.
            </span>
          </li>
          <li>
            <ShieldCheck size={34} strokeWidth={1.6} />
            <span>
              <strong>Pedir ayuda también es protegerte</strong>Buscar orientación a tiempo te da más seguridad.
            </span>
          </li>
        </ul>
        <footer className="g-band">
          Tú decides, Algoritmo a tu ritmo <Spark size={26} />
        </footer>
      </article>

      {/* ---------- Página 2: Guía rápida ---------- */}
      <article className="g-page">
        <header className="g-top g-top--quick">
          <div className="g-brand">
            <Logo />
            <span className="g-brand__sep" />
            <span className="g-brand__claim">
              Tú decides, <b>Algoritmo a tu ritmo</b>
            </span>
          </div>
          <img className="g-top__img g-top__img--quick" src={asset('/img/guia-rapida-hero.jpg')} alt="" />
          <h1 className="g-title g-title--quick">
            Guía rápida de
            <br />
            <span>ayuda digital</span> <Spark size={40} />
          </h1>
          <p className="g-sub">Qué hacer paso a paso en situaciones digitales difíciles.</p>
        </header>

        <section className="g-case">
          <div className="g-case__main">
            <div className="g-case__head">
              <span className="g-case__icon">
                <MessageCircleMore size={44} strokeWidth={1.6} />
              </span>
              <div>
                <h2>
                  Si estás viviendo ciberacoso o agresiones en internet <Spark size={22} />
                </h2>
                <p>
                  Si recibes burlas, amenazas o mensajes ofensivos de forma repetida, esto no es una broma. Puedes
                  buscar apoyo y tomar medidas.
                </p>
              </div>
            </div>
            <ol className="g-big-steps">
              {ACOSO.map(({ icon: I, t, d }, i) => (
                <li key={t}>
                  <span className="g-big-steps__n">{i + 1}</span>
                  <I size={30} strokeWidth={1.6} />
                  <span>
                    <strong>{t}</strong>
                    {d}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="g-case__side">
            <div className="g-card">
              <h3>
                <MessageCircle size={20} /> ¿Qué decir?
              </h3>
              <p>“Estoy recibiendo acoso por internet y necesito orientación para saber cómo actuar.”</p>
            </div>
            <div className="g-card">
              <h3>
                <Phone size={20} /> Ayuda gratuita en Perú
              </h3>
              <ul>
                <li>
                  <b>Línea 113, opción 5</b> (salud mental, 24/7)
                </li>
                <li>
                  <b>WhatsApp / Telegram:</b> 955 557 000 y 952 842 623
                </li>
                <li>
                  <b>Chat 100:</b> www.chat100.aurora.gob.pe
                </li>
              </ul>
            </div>
            <div className="g-card">
              <h3>
                <MapPin size={20} /> ¿A dónde ir?
              </h3>
              <p>
                Acude al centro de salud más cercano para consultar por atención en salud mental o derivación a un
                Centro de Salud Mental Comunitaria.
              </p>
            </div>
          </aside>
        </section>

        <section className="g-case">
          <div className="g-case__main">
            <div className="g-case__head">
              <span className="g-case__icon">
                <CreditCard size={44} strokeWidth={1.6} />
              </span>
              <div>
                <h2>
                  Si recibiste una estafa o detectaste una cuenta falsa del banco <Spark size={22} />
                </h2>
                <p>
                  Si alguien te pide pagos, claves o datos desde mensajes, llamadas o cuentas falsas, actúa rápido y
                  usa solo canales oficiales.
                </p>
              </div>
            </div>
            <ol className="g-big-steps">
              {ESTAFA.map(({ icon: I, t, d }, i) => (
                <li key={t}>
                  <span className="g-big-steps__n">{i + 1}</span>
                  <I size={30} strokeWidth={1.6} />
                  <span>
                    <strong>{t}</strong>
                    {d}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="g-case__side">
            <div className="g-card">
              <h3>
                <Phone size={20} /> Canales oficiales de ejemplo
              </h3>
              <ul>
                {BANCOS.map(([b, n]) => (
                  <li key={b}>
                    <b>{b}:</b> {n}
                  </li>
                ))}
              </ul>
              <p className="g-note">
                <Info size={16} /> Verifica siempre estos contactos en la web oficial de tu banco o en el reverso de tu
                tarjeta antes de llamar.
              </p>
            </div>
            <div className="g-card">
              <h3>
                <MessageCircle size={20} /> ¿Qué decir?
              </h3>
              <p>“He recibido un mensaje o cargo sospechoso y necesito bloquear mi tarjeta y registrar un reclamo.”</p>
            </div>
          </aside>
        </section>

        <div className="g-bottom">
          <div>
            <H as="h2">También encontrarás en esta guía</H>
            <div className="g-also">
              <span>
                <Heart size={30} strokeWidth={1.6} />
                <span>
                  <strong>Autoestima y comparación</strong>Cómo cuidar tu bienestar digital.
                </span>
              </span>
              <span>
                <Lock size={30} strokeWidth={1.6} />
                <span>
                  <strong>Privacidad y cuentas</strong>Cómo proteger tus datos y recuperar el control.
                </span>
              </span>
            </div>
            <p className="g-cont">
              <ArrowRight size={16} /> Continúa en la siguiente sección.
            </p>
          </div>
          <div className="g-tip">
            <Lightbulb size={34} strokeWidth={1.6} />
            <p>
              <strong>Consejo importante:</strong> evita actuar con apuro. Si algo te asusta, te presiona o te
              confunde, detente, verifica y busca ayuda por canales oficiales.
            </p>
          </div>
        </div>
      </article>

      {/* ---------- Página 3: Directorio + contraportada ---------- */}
      <article className="g-page g-page--back">
        <div className="g-brand">
          <Logo />
          <span className="g-brand__sep" />
          <span className="g-brand__pe">Perú</span>
        </div>
        <H as="h1">Directorio de servicios y recursos oficiales</H>
        <ul className="g-dir">
          {DIRECTORIO.map(([t, d]) => (
            <li key={t}>
              <Phone size={22} strokeWidth={1.7} />
              <span>
                <strong>{t}</strong>
                {d}
              </span>
            </li>
          ))}
        </ul>
        <p className="g-note g-note--dir">
          <Info size={16} /> Los números y servicios pueden cambiar. Confírmalos siempre en las webs oficiales
          (gob.pe, tu banco o la plataforma).
        </p>
        <div className="g-cover">
          <p className="g-cover__k">Cada decisión cuenta.</p>
          <p className="g-cover__claim">
            Tú decides,
            <br />
            Algoritmo a tu ritmo <Spark size={56} />
          </p>
          <img src={asset('/img/hero-home.jpg')} alt="" />
        </div>
      </article>
    </div>
  );
}
