/**
 * Historias interactivas de "Dentro del feed" (Vive la experiencia).
 * Cada historia tiene 3 decisiones. `correct` es el índice de la opción recomendada.
 */
export const pilares = {
  convivencia: {
    label: 'Convivencia digital',
    text: 'Respeto, buen trato y una comunidad más segura.',
    tone: 'blue',
  },
  identidad: {
    label: 'Identidad y autoestima',
    text: 'Tu bienestar también importa en lo digital.',
    tone: 'lilac',
  },
  seguridad: {
    label: 'Seguridad digital',
    text: 'Protege tu información y evita riesgos.',
    tone: 'sky',
  },
};

export const historias = [
  {
    id: 'un-comentario-tambien-puede-hacer-dano',
    pilar: 'convivencia',
    title: 'Un comentario también puede hacer daño',
    teaser: 'Recibes comentarios ofensivos en tus redes. ¿Cómo reaccionas?',
    image: '/img/story-1.jpg',
    art: '/img/comic-1.jpg',
    ayuda: 'ciberacoso-y-odio',
    preguntas: [
      {
        art: '/img/quiz-1.jpg', // ilustración con el globo ya incluido
        bubble: 'Qué mal haces todo...',
        q: 'Recibes un comentario hiriente en tu publicación. ¿Qué es lo más recomendable hacer?',
        options: [
          'Responder con otro comentario fuerte.',
          'Bloquear al usuario, reportar el comentario y, si es necesario, pedir apoyo.',
          'Ignorarlo y seguir con normalidad.',
        ],
        correct: 1,
        tip: 'No estás solo. Puedes reportar, bloquear y pedir apoyo si un comentario te hace sentir mal.',
      },
      {
        bubble: 'Todos se ríen de ti 😂',
        q: 'Los comentarios se repiten durante varios días. ¿Qué haces antes de bloquear?',
        options: [
          'Borro todo para no verlo más.',
          'Tomo capturas con fechas y nombres de usuario.',
          'Publico una historia respondiendo a todos.',
        ],
        correct: 1,
        tip: 'Guardar la evidencia te ayuda a reportar y, si hace falta, a denunciar.',
      },
      {
        bubble: '¿Le cuento a alguien?',
        q: 'Te sientes afectado por lo que pasó. ¿Cuál es el mejor siguiente paso?',
        options: [
          'Guardármelo para no preocupar a nadie.',
          'Hablar con alguien de confianza y, si continúa, buscar orientación.',
          'Cerrar todas mis redes para siempre.',
        ],
        correct: 1,
        tip: 'Pedir ayuda también es protegerte. Puedes llamar gratis al 113, opción 5.',
      },
    ],
  },
  {
    id: 'ves-una-agresion-en-redes',
    pilar: 'convivencia',
    title: '¿Ves una agresión en redes?',
    teaser: 'Presencias un caso de acoso a un compañero. ¿Qué puedes hacer?',
    image: '/img/story-2.jpg',
    art: '/img/story-2.jpg',
    ayuda: 'ciberacoso-y-odio',
    preguntas: [
      {
        bubble: 'Mira este meme de Diego 🤣',
        q: 'En el grupo del salón comparten un meme para burlarse de un compañero. ¿Qué haces?',
        options: [
          'Lo reenvío porque es solo una broma.',
          'No lo comparto y reporto la publicación.',
          'Reacciono con un emoji para no quedar mal.',
        ],
        correct: 1,
        tip: 'Cada reenvío amplifica el daño. No compartir también es una decisión.',
      },
      {
        bubble: '¿Estás bien?',
        q: 'Tu compañero parece muy afectado. ¿Cómo puedes apoyarlo?',
        options: [
          'Escribirle en privado y preguntarle cómo se siente.',
          'Esperar a que él diga algo.',
          'Contarle a todos lo que le pasa.',
        ],
        correct: 0,
        tip: 'Un mensaje de apoyo en privado puede hacer una gran diferencia.',
      },
      {
        bubble: 'Esto ya pasó de broma...',
        q: 'Las burlas continúan y se vuelven amenazas. ¿Qué haces?',
        options: [
          'Respondo con insultos para defenderlo.',
          'Aviso a un docente o adulto de confianza y ayudo a guardar evidencia.',
          'Salgo del grupo y me olvido del tema.',
        ],
        correct: 1,
        tip: 'Ante amenazas, involucra a un adulto de confianza y conserva las pruebas.',
      },
    ],
  },
  {
    id: 'una-foto-no-cuenta-toda-la-historia',
    pilar: 'identidad',
    title: 'Una foto no cuenta toda la historia',
    teaser: 'Ves publicaciones “perfectas” y empiezas a compararte. ¿Cómo lo manejas?',
    image: '/img/story-3.jpg',
    art: '/img/story-3.jpg',
    ayuda: 'autoestima-y-comparacion',
    preguntas: [
      {
        bubble: 'Vacaciones perfectas ✨',
        q: 'Después de ver publicaciones “perfectas” te sientes mal contigo. ¿Qué piensas?',
        options: [
          'Todos tienen una vida mejor que la mía.',
          'Una publicación muestra solo un momento, no toda la vida de alguien.',
          'Debo publicar algo igual de perfecto.',
        ],
        correct: 1,
        tip: 'Las redes muestran solo una parte. Reconoce cómo te sientes sin juzgarte.',
      },
      {
        bubble: 'Sugerido para ti',
        q: 'Cierto tipo de contenido siempre te genera presión. ¿Qué puedes hacer?',
        options: [
          'Seguir viéndolo para acostumbrarme.',
          'Silenciar, dejar de seguir o marcar “No me interesa”.',
          'Comentar críticas en esas cuentas.',
        ],
        correct: 1,
        tip: 'Personalizar tu feed es una forma de cuidar tu bienestar.',
      },
      {
        bubble: 'Llevas 3 h en la app',
        q: 'Notas que pasas horas en redes antes de dormir. ¿Qué decides?',
        options: [
          'Activo recordatorios de uso y dejo el celular un rato antes de dormir.',
          'Nada, así me relajo.',
          'Desinstalo todo y no vuelvo a usar redes.',
        ],
        correct: 0,
        tip: 'Encuentra un ritmo que te haga bien: pausas, horarios y momentos sin celular.',
      },
    ],
  },
  {
    id: 'la-oferta-que-no-podia-esperar',
    pilar: 'seguridad',
    title: 'La oferta que no podía esperar',
    teaser: 'Recibes un enlace con una promoción increíble. ¿Es confiable?',
    image: '/img/story-4.jpg',
    art: '/img/story-4.jpg',
    ayuda: 'estafas-y-fraudes',
    preguntas: [
      {
        bubble: '¡Ganaste un celular! Reclámalo aquí 👉',
        q: 'Te llega un mensaje con un premio y un enlace que vence en 10 minutos. ¿Qué haces?',
        options: [
          'Abro el enlace rápido antes de que se acabe.',
          'No abro el enlace y verifico en la web oficial de la empresa.',
          'Lo reenvío a mis amigos para que también ganen.',
        ],
        correct: 1,
        tip: 'La urgencia es una señal de alerta. Verifica siempre por canales oficiales.',
      },
      {
        bubble: 'Ingresa el código que te enviamos',
        q: 'Te piden el código de verificación que llegó a tu celular. ¿Qué respondes?',
        options: [
          'Se lo envío, parece de la empresa.',
          'No lo comparto: los códigos son solo para mí.',
          'Envío solo la mitad del código.',
        ],
        correct: 1,
        tip: 'Ninguna empresa oficial te pedirá tus códigos o contraseñas por mensaje.',
      },
      {
        bubble: 'Cargo no reconocido: S/ 349.90',
        q: 'Ya diste los datos de tu tarjeta y aparece un cargo extraño. ¿Qué haces primero?',
        options: [
          'Espero a ver si se resuelve solo.',
          'Bloqueo la tarjeta desde la app o llamando al número oficial del banco.',
          'Respondo al mensaje pidiendo mi dinero.',
        ],
        correct: 1,
        tip: 'Actúa rápido: bloquea, guarda la evidencia y registra el reclamo con tu banco.',
      },
    ],
  },
];

export const getHistoria = (id) => historias.find((h) => h.id === id);
