/**
 * Contenido de "Necesito ayuda" y sus cuatro accesos.
 * Textos tomados del documento de pautas (sitio_web.pdf).
 * Para cambiar un video: reemplaza `video.src` por la URL del .mp4 y
 * `video.captions` por el archivo .vtt de subtítulos (carpeta /public/videos).
 */
import {
  Link2,
  SearchCheck,
  Lock,
  Folder,
  Flag,
  MessageSquareOff,
  ShieldBan,
  Users,
  HandHeart,
  Eye,
  SlidersHorizontal,
  Clock,
  Sprout,
  KeyRound,
  ShieldCheck,
  MonitorSmartphone,
  Megaphone,
  HeartHandshake,
  Smartphone,
  Heart,
  Settings,
} from 'lucide-react';

export const categorias = [
  {
    slug: 'estafas-y-fraudes',
    icon: 'estafas',
    cardTitle: 'Estafas y fraudes',
    cardText: 'Mensajes sospechosos, enlaces falsos o robos.',
    title: 'Estafas y fraudes digitales',
    intro: '¿Recibiste un mensaje sospechoso o crees que intentaron estafarte? Sigue estos pasos para protegerte.',
    phone: '/img/phone-estafas.jpg',
    pasos: [
      {
        icon: Link2,
        title: 'No abras enlaces sospechosos.',
        short: 'Revisa antes de ingresar tus datos.',
        detail:
          'Si recibes un mensaje con una oferta, premio, paquete retenido o pago urgente, evita abrir el enlace. Ingresa por tu cuenta a la web o aplicación oficial de la empresa para verificarlo.',
      },
      {
        icon: SearchCheck,
        title: 'Verifica quién te escribe.',
        short: 'Comprueba que sea un canal oficial.',
        detail:
          'Revisa el remitente y desconfía de mensajes que pidan contraseñas, códigos de verificación o pagos inesperados. Busca los datos de contacto directamente en la web oficial de la empresa.',
      },
      {
        icon: Lock,
        title: 'Protege tus cuentas y dinero.',
        short: 'Actúa si compartiste información.',
        detail:
          'Si revelaste una contraseña, cámbiala desde el servicio oficial y activa la verificación en dos pasos. Si compartiste datos bancarios o detectaste un cargo desconocido, bloquea tu tarjeta desde la app o llama al banco usando un número oficial.',
      },
      {
        icon: Folder,
        title: 'Guarda las pruebas.',
        short: 'Conserva mensajes y comprobantes.',
        detail:
          'Guarda capturas donde se vea el remitente, número, fecha y contenido del mensaje. Conserva también los comprobantes de pago. No borres la conversación hasta guardar lo necesario.',
      },
      {
        icon: Flag,
        title: 'Reporta el fraude.',
        short: 'Comunícate con el banco o denuncia.',
        detail:
          'Si hubo un pago o movimiento no reconocido, contacta primero a tu banco y solicita registrar el reclamo. Si sufriste una estafa, puedes denunciar los hechos ante las autoridades, adjuntando las pruebas disponibles.',
      },
    ],
    video: {
      poster: '/img/video-estafas.jpg',
      src: 'https://www.youtube.com/watch?v=Xn5ynmJsGPM',
      captions: '',
      title: '¿Cómo reconocer una estafa digital?',
      who: 'Experta en seguridad digital',
      desc: 'Conoce las señales más comunes y qué hacer si recibes un mensaje sospechoso.',
    },
    extras: [
      {
        icon: ShieldCheck,
        title: 'Ya compartí mis datos',
        text: 'Pasos para proteger tus cuentas.',
        body: [
          'Cambia de inmediato la contraseña de la cuenta afectada desde la app o web oficial.',
          'Activa la verificación en dos pasos y nunca compartas los códigos que recibas.',
          'Si diste datos de tu tarjeta, bloquéala desde la app de tu banco o llamando a su número oficial.',
          'Revisa tus movimientos durante los próximos días y reporta cualquier cargo que no reconozcas.',
        ],
      },
      {
        icon: Megaphone,
        title: 'Quiero reportar una estafa',
        text: 'Cómo preparar la evidencia y dónde denunciar.',
        body: [
          'Reúne capturas del mensaje, número o perfil, fechas y comprobantes de pago.',
          'Si hubo un movimiento no reconocido, comunícate primero con tu banco y registra el reclamo.',
          'Reporta la cuenta o el mensaje en la plataforma donde lo recibiste.',
          'Presenta la denuncia ante las autoridades adjuntando todas las pruebas.',
        ],
      },
    ],
  },
  {
    slug: 'ciberacoso-y-odio',
    icon: 'ciberacoso',
    cardTitle: 'Ciberacoso y odio',
    cardText: 'Burlas repetidas, amenazas o agresiones digitales.',
    title: 'Ciberacoso y discursos de odio',
    intro: '¿Recibes burlas, amenazas o agresiones en internet? Conoce cómo protegerte y buscar apoyo.',
    phone: '/img/phone-ciberacoso.jpg',
    pasos: [
      {
        icon: Folder,
        title: 'Guarda la evidencia.',
        short: 'Conserva mensajes, fechas y capturas.',
        detail:
          'Toma capturas de los mensajes, publicaciones o perfiles que te agreden. Guarda las fechas, enlaces y nombres de usuario. Evita modificar las pruebas, especialmente si necesitas denunciar.',
      },
      {
        icon: MessageSquareOff,
        title: 'Evita responder con agresiones.',
        short: 'No entres en una discusión que te exponga.',
        detail:
          'No tienes que responder a los insultos ni justificarte. Si hay amenazas o te sientes en peligro, prioriza tu seguridad y busca apoyo. Evita difundir los mensajes ofensivos a más personas.',
      },
      {
        icon: ShieldBan,
        title: 'Bloquea y reporta.',
        short: 'Utiliza las herramientas de la plataforma.',
        detail:
          'En la publicación, mensaje o perfil, abre el menú de opciones y selecciona Reportar, Bloquear o Restringir, según corresponda. Guarda las pruebas antes de eliminar o perder acceso a los mensajes.',
      },
      {
        icon: Users,
        title: 'Habla con alguien de confianza.',
        short: 'No tienes que enfrentarlo sin apoyo.',
        detail:
          'Puedes conversar con un familiar, amigo, docente o adulto de confianza. Explícale qué está ocurriendo, desde cuándo sucede y cómo te está afectando. Si eres menor de edad, busca el acompañamiento de un adulto de confianza.',
      },
      {
        icon: HandHeart,
        title: 'Busca orientación.',
        short: 'Pide ayuda si continúa o se agrava.',
        detail:
          'Si el acoso afecta tu bienestar, puedes llamar gratis al 113, opción 5, para orientación en salud mental. Si incluye violencia o amenazas graves, busca también orientación de los servicios correspondientes o presenta una denuncia ante las autoridades.',
      },
    ],
    video: {
      poster: '/img/video-ciberacoso.jpg',
      src: 'https://www.youtube.com/watch?v=WETDFPrdQpQ',
      captions: '',
      title: '¿Qué es el ciberacoso y cómo puedo enfrentarlo?',
      who: 'Especialista en bienestar digital',
      desc: 'Conoce qué es el ciberacoso, cómo identificarlo y qué acciones puedes tomar.',
    },
    video2: {
      poster: '/img/video-ciberacoso.jpg',
      src: 'https://www.youtube.com/watch?v=GF8XZ0hus7E',
      captions: '',
      title: '¿Qué es el ciberacoso y cómo puedo enfrentarlo?',
      who: 'Especialista en bienestar digital',
      desc: 'Conoce qué es el ciberacoso, cómo identificarlo y qué acciones puedes tomar.',
    },
    extras: [
      {
        icon: HeartHandshake,
        title: '¿Le está pasando a otra persona?',
        text: 'Aprende cómo apoyar de forma segura.',
        body: [
          'No compartas ni reacciones a las publicaciones ofensivas: así no las amplificas.',
          'Escríbele en privado a la persona afectada y pregúntale cómo se siente.',
          'Ayúdale a guardar evidencia y a reportar el contenido en la plataforma.',
          'Si la situación es grave, avisa a un adulto o docente de confianza.',
        ],
      },
      {
        icon: Megaphone,
        title: 'Reportar paso a paso',
        text: 'Guía sencilla para reportar contenido ofensivo.',
        body: [
          'Toma capturas antes de reportar, por si el contenido se elimina.',
          'Abre el menú (⋯) de la publicación, comentario o perfil.',
          'Elige "Reportar" y selecciona el motivo: acoso, odio o amenazas.',
          'Después, bloquea o restringe la cuenta para evitar más contacto.',
        ],
      },
    ],
  },
  {
    slug: 'autoestima-y-comparacion',
    icon: 'autoestima',
    cardTitle: 'Autoestima y comparación',
    cardText: 'Situaciones en redes que afectan cómo te sientes.',
    title: 'Autoestima y comparación',
    intro: '¿Sientes presión al comparar tu vida con lo que ves en redes? Descubre cómo cuidar tu bienestar digital.',
    phone: '/img/',
    pasos: [
      {
        icon: Eye,
        title: 'Reconoce cómo te sientes.',
        short: 'Identifica qué contenido te afecta.',
        detail:
          'Presta atención a cómo te sientes después de usar redes. Si ciertas publicaciones te generan tristeza, presión o inseguridad, reconoce esa emoción sin juzgarte. Recuerda que una publicación no muestra toda la vida de alguien.',
      },
      {
        icon: SlidersHorizontal,
        title: 'Personaliza tu feed.',
        short: 'Elige mejor lo que quieres ver.',
        detail:
          'En el menú de una publicación puedes buscar opciones como Silenciar, Dejar de seguir o No me interesa. Úsalas para reducir el contenido que te genera malestar y dar más espacio a lo que realmente disfrutas.',
      },
      {
        icon: Clock,
        title: 'Establece pausas.',
        short: 'Encuentra un ritmo que te haga bien.',
        detail:
          'Revisa cuánto tiempo pasas en las aplicaciones. Puedes activar recordatorios de uso, silenciar notificaciones o reservar momentos sin celular para descansar, estudiar y disfrutar otras actividades.',
      },
      {
        icon: Sprout,
        title: 'Valora tu propio proceso.',
        short: 'No todo sucede al mismo tiempo.',
        detail:
          'Piensa en tus intereses, logros y actividades, incluso los más pequeños. Evita utilizar las publicaciones de otras personas como una medida de tu valor o de cuánto deberías haber avanzado.',
      },
      {
        icon: HandHeart,
        title: 'Comparte cómo te sientes.',
        short: 'Busca apoyo cuando lo necesites.',
        detail:
          'Habla con alguien de confianza si la comparación te genera malestar. Si afecta tu descanso, relaciones o actividades diarias, puedes solicitar orientación psicológica gratuita en la Línea 113, opción 5, del Ministerio de Salud.',
      },
    ],
    video: {
      poster: '/img/video-autoestima.jpg',
      src: 'https://youtu.be/Z6Qm4lV4hk0?si=VSjgf3W_vBYJQkNf',
      captions: '',
      title: '¿Por qué a veces nos comparamos en redes?',
      who: 'Conoce más sobre el impacto digital',
      desc: 'Cómo la comparación puede afectar tu autoestima.',
    },
    extras: [
      {
        icon: Smartphone,
        title: 'Ajusta tu experiencia en redes',
        text: 'Funciones para ver contenido más positivo.',
        body: [
          'Usa "Silenciar" para dejar de ver publicaciones sin dejar de seguir.',
          'Marca "No me interesa" en contenido que te genera malestar.',
          'Oculta el número de "me gusta" si la app lo permite.',
          'Activa recordatorios de tiempo de uso y descansos.',
        ],
      },
      {
        icon: Heart,
        title: 'Cuida tu bienestar',
        text: 'Recomendaciones simples para una relación más sana con lo digital.',
        body: [
          'Reserva momentos del día sin celular, sobre todo antes de dormir.',
          'Sigue cuentas que te inspiren, te informen o te hagan sentir bien.',
          'Recuerda que en redes se muestra solo una parte de la vida de las personas.',
          'Si el malestar continúa, conversa con alguien de confianza o llama al 113, opción 5.',
        ],
      },
    ],
  },
  {
    slug: 'privacidad-y-cuentas',
    icon: 'privacidad',
    cardTitle: 'Privacidad y cuentas',
    cardText: 'Suplantación, accesos no autorizados o exposición de datos.',
    title: 'Privacidad y cuentas',
    intro: '¿Crees que alguien ingresó a tu cuenta o utilizó tus datos sin permiso? Sigue estos pasos para proteger tu información.',
    phone: '/img/phone-privacidad.jpg',
    pasos: [
      {
        icon: KeyRound,
        title: 'Cambia tus contraseñas.',
        short: 'Protege tus accesos personales.',
        detail:
          'Ingresa a la aplicación o web oficial y cambia la contraseña de la cuenta afectada. Usa una clave larga, única y difícil de adivinar. Si crees que también accedieron a tu correo, cambia primero la contraseña de ese correo desde un dispositivo seguro.',
      },
      {
        icon: ShieldCheck,
        title: 'Activa la verificación en dos pasos.',
        short: 'Agrega una capa extra de protección.',
        detail:
          'Entra a Configuración y busca Seguridad o Verificación en dos pasos. Sigue las instrucciones para activar un método adicional, preferiblemente una aplicación de autenticación cuando esté disponible. Nunca compartas tus códigos.',
      },
      {
        icon: MonitorSmartphone,
        title: 'Revisa los dispositivos conectados.',
        short: 'Cierra sesiones que no reconozcas.',
        detail:
          'Busca en la configuración de seguridad la opción Dispositivos conectados o Sesiones activas. Si encuentras un equipo desconocido, cierra su sesión y revisa tu contraseña y métodos de recuperación.',
      },
      {
        icon: SlidersHorizontal,
        title: 'Ajusta tu privacidad.',
        short: 'Decide quién puede ver tu información.',
        detail:
          'Revisa quién puede ver tus publicaciones, etiquetarte o enviarte mensajes. Evita publicar información sensible como documentos, direcciones y datos financieros. Ajusta los permisos de las aplicaciones que utilizas.',
      },
      {
        icon: Flag,
        title: 'Reporta y recupera tu cuenta.',
        short: 'Actúa ante accesos o perfiles falsos.',
        detail:
          'Si perdiste el acceso, utiliza Recuperar cuenta desde la plataforma oficial. Si alguien utiliza tu identidad, guarda capturas y reporta el perfil falso. Si sospechas de un delito, conserva evidencia y consulta los canales oficiales de denuncia.',
      },
    ],
    video: {
      poster: '/img/video-privacidad.jpg',
      src: 'https://www.youtube.com/watch?v=SwRUVJt6zu0',
      captions: '',
      title: '¿Cómo proteger tus cuentas y datos personales?',
      who: 'Especialista en seguridad digital',
      desc: 'Consejos clave para prevenir accesos no autorizados y cuidar tu información.',
    },
    extras: [
      {
        icon: ShieldCheck,
        title: 'Recupera el control de tu cuenta',
        text: 'Pasos si perdiste el acceso.',
        body: [
          'Usa la opción "¿Olvidaste tu contraseña?" o "Recuperar cuenta" desde la app oficial.',
          'Verifica tu identidad con el correo o número de recuperación.',
          'Al recuperar el acceso, cambia la contraseña y cierra todas las sesiones.',
          'Avisa a tus contactos si alguien envió mensajes en tu nombre.',
        ],
      },
      {
        icon: Settings,
        title: 'Configura tu privacidad',
        text: 'Ajustes recomendados para mayor seguridad.',
        body: [
          'Cuenta privada: solo tus seguidores aprobados ven tus publicaciones.',
          'Limita quién puede etiquetarte, mencionarte o enviarte mensajes.',
          'Desactiva la ubicación en tus publicaciones.',
          'Revisa qué apps tienen acceso a tu cuenta y elimina las que no uses.',
        ],
      },
    ],
  },
];

export const getCategoria = (slug) => categorias.find((c) => c.slug === slug);
