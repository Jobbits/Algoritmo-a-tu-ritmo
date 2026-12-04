/**
 * "Dentro del feed" — juego interactivo.
 * 4 historias × 4 niveles = 16 niveles. Cada partida empieza con 2 vidas.
 * El orden del arreglo `historias` es el orden en que se muestran y se juegan:
 *   1. Convivencia digital · 2. Seguridad digital · 3. Identidad y autoestima · 4. Información responsable
 *
 * Personaje de cada historia (`genero`): 'chico' o 'chica'.
 * Los GIF van en public/gif/ con estos nombres (también acepta .mp4 o .webm, que pesan mucho menos):
 *   chico-espera.gif   chico-correcta.gif   chico-incorrecta.gif
 *   chica-espera.gif   chica-correcta.gif   chica-incorrecta.gif
 * La imagen de cada tarjeta es `image` (carpeta public/img/).
 *
 * En cada nivel, `correcta: true` marca la alternativa recomendada.
 */

export const PUNTOS_POR_NIVEL = 100;
export const VIDAS_INICIALES = 2;

export const GIFS = {
  chico: {
    espera: '/gif/chico-espera.gif',
    correcta: '/gif/chico-correcta.gif',
    incorrecta: '/gif/chico-incorrecta.gif',
  },
  chica: {
    espera: '/gif/chica-espera.gif',
    correcta: '/gif/chica-correcta.gif',
    incorrecta: '/gif/chica-incorrecta.gif',
  },
};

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
  informacion: {
    label: 'Información responsable',
    text: 'Verifica antes de creer y compartir.',
    tone: 'amber',
  },
};

export const historias = [
  /* =====================================================================
     HISTORIA 1. CONVIVENCIA DIGITAL
     ===================================================================== */
  {
    id: 'un-comentario-tambien-puede-hacer-dano',
    pilar: 'convivencia',
    genero: 'chico',
    title: 'Un comentario también puede hacer daño',
    tema: 'Ciberacoso, comentarios ofensivos y apoyo a otras personas.',
    teaser: 'Publicaste un video y empiezan a llegar comentarios ofensivos. ¿Cómo reaccionas?',
    image: '/img/story-1.png',
    niveles: [
      {
        titulo: 'Reconocer una agresión',
        dificultad: 'Fácil',
        situacion: [
          'Publicaste un video en tus redes sociales y una persona comienza a dejar comentarios ofensivos sobre tu apariencia.',
        ],
        pregunta: '¿Qué deberías hacer ante estos comentarios?',
        opciones: [
          {
            texto: 'Responder con insultos para defenderte.',
            feedback:
              'Responder con más insultos puede aumentar el conflicto. Es mejor protegerte sin continuar la agresión.',
          },
          {
            texto: 'Guardar evidencia y reportar los comentarios ofensivos.',
            correcta: true,
            feedback:
              '¡Buena decisión! Guardar evidencia y reportar ayuda a protegerte sin responder con agresiones.',
          },
          {
            texto: 'Compartir los comentarios para que otros ataquen a esa persona.',
            feedback:
              'Involucrar a otras personas para atacar al agresor puede empeorar la situación y generar nuevas agresiones.',
          },
        ],
        personaje: '¡Muy bien! Sigue así.',
      },
      {
        titulo: 'Cuando el acoso continúa',
        dificultad: 'Intermedio',
        situacion: [
          'Después de bloquear a una persona que te enviaba mensajes ofensivos, comienzas a recibir mensajes similares desde otras cuentas desconocidas.',
        ],
        pregunta: '¿Qué acción te ayudaría más a controlar esta situación?',
        opciones: [
          {
            texto: 'Eliminar tu cuenta inmediatamente y borrar todas las conversaciones.',
            feedback:
              'Eliminar todo puede hacerte perder pruebas importantes. Primero conserva la evidencia y busca apoyo.',
          },
          {
            texto: 'Responder a las nuevas cuentas para descubrir quién está detrás.',
            feedback:
              'Continuar la conversación podría exponerte a más agresiones. No necesitas investigar por tu cuenta.',
          },
          {
            texto: 'Guardar las pruebas, reportar las cuentas y pedir apoyo.',
            correcta: true,
            feedback:
              '¡Excelente! Conservar las pruebas y buscar apoyo permite actuar de manera más segura ante el acoso repetido.',
          },
        ],
        personaje: '¡Muy bien! Sigue así.',
      },
      {
        titulo: 'Cuando otra persona es agredida',
        dificultad: 'Avanzado',
        situacion: [
          'En un grupo de amigos comienzan a compartir memes y comentarios humillantes sobre una compañera.',
          'Algunas personas dicen que es una broma, pero notas que ella está incómoda y ha dejado de participar en el grupo.',
        ],
        pregunta: '¿Cuál sería la manera más responsable de intervenir?',
        opciones: [
          {
            texto: 'Evitar compartir las burlas, reportarlas y ofrecerle apoyo en privado.',
            correcta: true,
            feedback:
              '¡Muy bien! Evitas aumentar la agresión y ofreces apoyo respetando cómo se siente la persona afectada.',
          },
          {
            texto: 'Publicar las capturas en tus redes para denunciar públicamente a quienes se burlan.',
            feedback:
              'Difundir las capturas puede exponer todavía más a la persona afectada. Es mejor utilizar los canales de reporte y buscar apoyo.',
          },
          {
            texto: 'No intervenir porque la compañera no te pidió ayuda directamente.',
            feedback:
              'Aunque no te haya pedido ayuda, puedes acercarte con respeto y ofrecer acompañamiento sin presionarla.',
          },
        ],
        personaje: '¡Muy bien! Sigue así.',
      },
      {
        titulo: 'Una situación de mayor riesgo',
        dificultad: 'Desafío final',
        situacion: [
          'Una persona con la que discutiste por redes comienza a enviarte mensajes amenazantes.',
          'Además, publica información sobre el lugar donde estudias y asegura que irá a buscarte.',
          'Tienes capturas de los mensajes y sabes qué cuenta los publicó.',
        ],
        pregunta: '¿Qué deberías priorizar en esta situación?',
        opciones: [
          {
            texto: 'Contactar a esa persona para aclarar el problema cara a cara.',
            feedback:
              'Una amenaza acompañada de información sobre tu ubicación puede representar un riesgo. Evita reunirte con esa persona.',
          },
          {
            texto: 'Buscar protección inmediata, conservar las pruebas y contactar a las autoridades.',
            correcta: true,
            feedback:
              '¡Decisión responsable! Ante amenazas concretas, tu seguridad es lo primero. Busca apoyo y comunícate con las autoridades.',
          },
          {
            texto: 'Cambiar el nombre de tu perfil y esperar a que la persona se tranquilice.',
            feedback:
              'Cambiar tu perfil puede ayudar a limitar la exposición, pero no es suficiente ante una amenaza concreta.',
          },
        ],
        personaje: '¡Muy bien! Sigue así.',
        extra:
          'Si existe una amenaza concreta o peligro inmediato en Perú, puedes llamar a la Policía Nacional al 105.',
      },
    ],
    final: {
      mensaje:
        '¡Muy bien! Aprendiste a reconocer las agresiones digitales, protegerte y acompañar a otras personas.',
      aprendizajes: [
        { t: 'Protege tu bienestar.', d: 'No necesitas responder a las agresiones con más agresiones.' },
        {
          t: 'Guarda y reporta.',
          d: 'Utiliza las herramientas de las plataformas y conserva las pruebas cuando sea necesario.',
        },
        { t: 'Acompaña a los demás.', d: 'Evita difundir burlas y ofrece apoyo de manera respetuosa.' },
        { t: 'Prioriza tu seguridad.', d: 'Ante amenazas graves, busca ayuda y orientación de las autoridades.' },
      ],
      personaje: '¡Lo lograste! Cada decisión puede ayudar a construir una mejor convivencia digital.',
      ayudaTexto: '¿Necesitas ayuda con una situación real?',
      ayuda: 'ciberacoso-y-odio',
    },
  },

  /* =====================================================================
     HISTORIA 2. SEGURIDAD DIGITAL
     ===================================================================== */
  {
    id: 'la-oferta-que-no-podia-esperar',
    pilar: 'seguridad',
    genero: 'chico',
    title: 'La oferta que no podía esperar',
    tema: 'Estafas digitales, mensajes sospechosos, suplantación de identidad y protección de información personal.',
    teaser: 'Recibes un enlace con una promoción increíble. ¿Es confiable?',
    image: '/img/story-4.png', // chico con lentes, candado y correo
    niveles: [
      {
        titulo: 'Una oferta demasiado buena',
        dificultad: 'Fácil',
        situacion: [
          'Recibes un mensaje que anuncia que ganaste un celular de última generación.',
          'Para reclamar el premio, debes ingresar a un enlace y completar un formulario con tus datos personales.',
          'Sin embargo, no recuerdas haberte inscrito en ningún concurso.',
        ],
        pregunta: '¿Qué deberías hacer antes de entregar tu información?',
        opciones: [
          {
            texto: 'Ingresar al enlace y revisar el formulario antes de decidir si participas.',
            feedback:
              'Abrir enlaces sospechosos puede exponerte a páginas fraudulentas. Es mejor verificar primero desde un canal oficial.',
          },
          {
            texto: 'Verificar si el concurso existe mediante los canales oficiales de la empresa.',
            correcta: true,
            feedback:
              '¡Buena decisión! Antes de entregar tus datos, comprueba que la promoción sea real y provenga de una fuente confiable.',
          },
          {
            texto: 'Compartir el enlace con tus amigos para saber si también recibieron el premio.',
            feedback: 'Reenviar enlaces no verificados puede exponer a otras personas a posibles estafas.',
          },
        ],
        personaje: '¡Muy bien! Si parece demasiado bueno para ser real, primero verifica.',
      },
      {
        titulo: 'Un mensaje de tu supuesto banco',
        dificultad: 'Intermedio',
        situacion: [
          'Recibes un mensaje de texto que aparentemente proviene de tu banco.',
          'El mensaje indica que detectaron un acceso sospechoso a tu cuenta y que debes ingresar a un enlace para evitar su bloqueo.',
          'El remitente utiliza un nombre similar al de tu entidad bancaria.',
        ],
        pregunta: '¿Cuál sería la manera más segura de comprobar si tu cuenta está en riesgo?',
        opciones: [
          {
            texto: 'Abrir el enlace porque el mensaje utiliza el nombre de tu banco.',
            feedback:
              'El nombre del remitente puede falsificarse. No es suficiente para comprobar que un mensaje sea auténtico.',
          },
          {
            texto: 'Responder al mensaje y pedir que te confirmen si realmente trabajan en el banco.',
            feedback:
              'Una persona que intenta estafarte también puede responder y hacerse pasar por un asesor. Es mejor utilizar un canal independiente y oficial.',
          },
          {
            texto: 'Ingresar directamente a la aplicación del banco o llamar a su número oficial para verificar la alerta.',
            correcta: true,
            feedback:
              '¡Excelente! Verificar desde la aplicación o un número oficial te permite comprobar la situación sin depender del enlace recibido.',
          },
        ],
        personaje: '¡Bien pensado! Un mensaje urgente no significa que debas actuar sin verificar.',
      },
      {
        titulo: 'Una llamada que parece real',
        dificultad: 'Avanzado',
        situacion: [
          'Recibes una llamada de una persona que asegura trabajar en el área de seguridad de tu banco.',
          'Conoce tu nombre completo y los últimos cuatro dígitos de tu tarjeta.',
          'Te informa que alguien está intentando realizar una compra y que, para cancelarla, debes comunicarle el código de seis dígitos que acaba de llegar a tu celular.',
          'El mensaje recibido indica que es un código de verificación.',
        ],
        pregunta: '¿Qué deberías hacer ante esta solicitud?',
        opciones: [
          {
            texto: 'No compartir el código, finalizar la llamada y contactar al banco desde un canal oficial.',
            correcta: true,
            feedback:
              '¡Muy bien! Aunque alguien conozca algunos de tus datos, eso no demuestra que trabaje en tu banco. Nunca compartas códigos de verificación solicitados inesperadamente.',
          },
          {
            texto: 'Entregar el código porque la persona conoce información de tu tarjeta.',
            feedback:
              'Los estafadores pueden obtener algunos datos personales. Compartir un código podría permitirles realizar operaciones o ingresar a tus cuentas.',
          },
          {
            texto: 'Pedirle que confirme tu número de documento antes de entregarle el código.',
            feedback:
              'Conocer más datos personales no demuestra que la llamada sea legítima. Debes finalizarla y comprobar la situación con tu banco.',
          },
        ],
        personaje: '¡Gran decisión! Tus códigos de verificación son privados, incluso si la llamada parece auténtica.',
      },
      {
        titulo: 'Una estafa que utiliza tu identidad',
        dificultad: 'Desafío final',
        situacion: [
          'Un amigo te avisa que recibió mensajes de una cuenta que utiliza tu nombre y fotografía.',
          'Desde ese perfil le solicitaron dinero por una supuesta emergencia.',
          'Al revisar la situación, descubres que alguien creó una cuenta falsa para hacerse pasar por ti.',
          'Además, notas que recientemente recibiste correos sobre intentos de acceso a tu cuenta personal.',
        ],
        pregunta: '¿Qué conjunto de acciones sería más adecuado para protegerte y evitar nuevas estafas?',
        opciones: [
          {
            texto: 'Publicar los datos de la persona sospechosa y pedir que todos sus seguidores la ataquen.',
            feedback:
              'Exponer o atacar públicamente a alguien puede generar nuevos riesgos. Es mejor conservar pruebas, reportar la cuenta y utilizar canales oficiales.',
          },
          {
            texto: 'Guardar evidencia, reportar el perfil falso, advertir a tus contactos y revisar la seguridad de tus cuentas.',
            correcta: true,
            feedback:
              '¡Decisión responsable! Estas acciones ayudan a proteger tu identidad, alertar a otras personas y reducir el riesgo de nuevos engaños.',
          },
          {
            texto: 'Cambiar la fotografía de tu perfil y esperar a que la cuenta falsa desaparezca.',
            feedback:
              'Cambiar tu fotografía no elimina la cuenta falsa ni protege por sí solo tus accesos. Es importante reportar la suplantación y revisar la seguridad de tus cuentas.',
          },
        ],
        personaje: '¡Excelente! Proteger tu identidad también ayuda a evitar que otras personas sean engañadas.',
        extra:
          'Si alguien utiliza tu identidad para cometer una posible estafa, conserva las pruebas, reporta el perfil y consulta los canales oficiales de denuncia. Si detectas movimientos bancarios desconocidos, contacta inmediatamente a tu banco.',
      },
    ],
    final: {
      mensaje:
        '¡Excelente trabajo! Aprendiste a reconocer posibles estafas, proteger tu información y tomar decisiones más seguras en internet.',
      aprendizajes: [
        {
          t: 'Verifica antes de confiar.',
          d: 'Las promociones y los mensajes sospechosos deben comprobarse mediante canales oficiales.',
        },
        {
          t: 'Protege tu información.',
          d: 'Nunca compartas contraseñas ni códigos de verificación solicitados inesperadamente.',
        },
        {
          t: 'Desconfía de la urgencia.',
          d: 'Los estafadores pueden presionarte para que tomes decisiones sin verificar.',
        },
        {
          t: 'Cuida tu identidad.',
          d: 'Reporta los perfiles falsos, protege tus cuentas y advierte a tus contactos cuando sea necesario.',
        },
      ],
      personaje: '¡Lo lograste! Ahora conoces más herramientas para reconocer riesgos y protegerte en internet.',
      ayudaTexto: '¿Necesitas ayuda para proteger tus cuentas o reconocer una estafa?',
      ayuda: 'estafas-y-fraudes',
    },
  },

  /* =====================================================================
     HISTORIA 3. IDENTIDAD Y AUTOESTIMA
     ===================================================================== */
  {
    id: 'una-foto-no-cuenta-toda-la-historia',
    pilar: 'identidad',
    genero: 'chica',
    title: 'Una foto no cuenta toda la historia',
    tema: 'Comparación social, presión por las redes, autoestima y bienestar digital.',
    teaser: 'Ves publicaciones “perfectas” y empiezas a compararte. ¿Cómo lo manejas?',
    image: '/img/story-3.png',
    niveles: [
      {
        titulo: 'No todo es lo que parece',
        dificultad: 'Fácil',
        situacion: [
          'Estás revisando tus redes sociales y encuentras publicaciones de personas que muestran viajes, logros y momentos felices.',
          'Comienzas a sentir que tu vida no es tan interesante como la de los demás.',
        ],
        pregunta: '¿Qué deberías recordar cuando empiezas a compararte con lo que ves en redes?',
        opciones: [
          {
            texto: 'Que necesitas publicar más cosas para demostrar que tu vida también es interesante.',
            feedback:
              'Publicar más para demostrar algo puede aumentar la presión. Tu valor no depende de lo que compartes en redes.',
          },
          {
            texto: 'Que las publicaciones muestran momentos seleccionados y no toda la realidad de una persona.',
            correcta: true,
            feedback:
              '¡Buena decisión! Lo que vemos en redes es solo una parte de la vida de los demás. No necesitas compararte con esas publicaciones.',
          },
          {
            texto: 'Que debes esforzarte por conseguir todo lo que tienen las personas que sigues.',
            feedback:
              'Cada persona tiene circunstancias y objetivos diferentes. No necesitas alcanzar las mismas metas que los demás.',
          },
        ],
        personaje: '¡Muy bien! Una foto no cuenta toda la historia.',
      },
      {
        titulo: 'Cuando las redes afectan cómo te sientes',
        dificultad: 'Intermedio',
        situacion: [
          'Sigues a varias personas que publican constantemente sobre su apariencia física y sus logros personales.',
          'Últimamente, después de revisar sus publicaciones, sientes inseguridad y comienzas a compararte con ellas.',
          'No quieres dejar de utilizar las redes, pero tampoco deseas seguir sintiéndote así.',
        ],
        pregunta: '¿Qué decisión te ayudaría a mejorar tu experiencia digital?',
        opciones: [
          {
            texto: 'Seguir viendo esas publicaciones hasta acostumbrarte a la comparación.',
            feedback:
              'Exponerte constantemente a contenido que te genera malestar no necesariamente hará que te sientas mejor.',
          },
          {
            texto: 'Dejar de seguir a todas las personas que parecen tener una vida mejor que la tuya.',
            feedback:
              'No necesitas comparar tu vida con la de otros ni eliminar todas tus conexiones. Es mejor identificar qué contenido te afecta y ajustar tu experiencia.',
          },
          {
            texto: 'Silenciar el contenido que te genera malestar y seguir cuentas que te aporten algo positivo.',
            correcta: true,
            feedback:
              '¡Excelente! Personalizar tu feed puede ayudarte a disfrutar las redes sin sentir tanta presión por compararte.',
          },
        ],
        personaje: '¡Bien pensado! Tú también puedes decidir qué contenido quieres ver.',
      },
      {
        titulo: 'La presión por los “me gusta”',
        dificultad: 'Avanzado',
        situacion: [
          'Publicaste una fotografía que te gustaba mucho, pero recibió menos reacciones de las que esperabas.',
          'Comienzas a pensar que quizás no eres tan interesante como otras personas.',
          'Además, revisas constantemente tu celular para comprobar si alguien más reaccionó.',
        ],
        pregunta: '¿Cuál sería la manera más saludable de manejar esta situación?',
        opciones: [
          {
            texto: 'Recordar que las reacciones no definen tu valor y reducir la necesidad de revisarlas constantemente.',
            correcta: true,
            feedback:
              '¡Muy bien! Los “me gusta” no determinan tu valor personal. Puedes disfrutar lo que compartes sin depender de la aprobación de los demás.',
          },
          {
            texto: 'Eliminar la fotografía y publicar otra que probablemente reciba más reacciones.',
            feedback:
              'Cambiar tus publicaciones únicamente para obtener aprobación puede mantener la presión que estás sintiendo.',
          },
          {
            texto: 'Comparar tus publicaciones con las de tus amigos para descubrir por qué reciben más atención.',
            feedback:
              'Comparar constantemente las reacciones puede aumentar tu inseguridad. Es mejor concentrarte en lo que disfrutas compartir.',
          },
        ],
        personaje: '¡Gran decisión! Tu valor va mucho más allá de una publicación.',
      },
      {
        titulo: 'Cuando la comparación afecta tu bienestar',
        dificultad: 'Desafío final',
        situacion: [
          'Durante las últimas semanas has pasado varias horas revisando redes sociales.',
          'Sientes que todos están avanzando más rápido que tú y comienzas a perder interés en actividades que antes disfrutabas.',
          'También estás durmiendo menos y te cuesta concentrarte en tus responsabilidades.',
          'Una persona cercana nota que estás diferente y te pregunta si necesitas ayuda.',
        ],
        pregunta: '¿Qué decisión sería más recomendable para cuidar tu bienestar?',
        opciones: [
          {
            texto: 'Seguir utilizando las redes con normalidad y esperar a que esos sentimientos desaparezcan.',
            feedback:
              'Si el malestar continúa afectando tu descanso y tus actividades, es importante prestarle atención y buscar apoyo.',
          },
          {
            texto: 'Conversar con alguien de confianza, ajustar tus hábitos digitales y buscar orientación profesional si el malestar continúa.',
            correcta: true,
            feedback:
              '¡Decisión responsable! Reconocer cómo te sientes, realizar cambios y buscar apoyo cuando lo necesitas puede ayudarte a cuidar tu bienestar.',
          },
          {
            texto: 'Eliminar todas tus redes inmediatamente y evitar hablar del tema con otras personas.',
            feedback:
              'Alejarte temporalmente de las redes puede ayudar, pero aislarte y evitar buscar apoyo no necesariamente resolverá lo que estás sintiendo.',
          },
        ],
        personaje: '¡Excelente! Cuidar tu bienestar también significa reconocer cuándo necesitas apoyo.',
        extra:
          'Si las redes sociales están afectando tu bienestar emocional, puedes buscar orientación gratuita en la Línea 113, opción 5, del Ministerio de Salud del Perú.',
      },
    ],
    final: {
      mensaje:
        '¡Muy bien! Aprendiste que las redes no muestran toda la realidad y que puedes tomar decisiones para cuidar tu autoestima y bienestar digital.',
      aprendizajes: [
        {
          t: 'No todo es lo que parece.',
          d: 'Las publicaciones muestran momentos seleccionados, no toda la vida de una persona.',
        },
        { t: 'Personaliza tu feed.', d: 'Puedes elegir qué contenido seguir, silenciar o dejar de ver.' },
        {
          t: 'Tu valor no depende de las reacciones.',
          d: 'Los seguidores y los “me gusta” no determinan quién eres.',
        },
        { t: 'Cuida tu bienestar.', d: 'Reconoce cómo te sientes y busca apoyo cuando lo necesites.' },
      ],
      personaje: '¡Lo lograste! Tu valor va mucho más allá de lo que ves en redes.',
      ayudaTexto: '¿Las redes están afectando cómo te sientes?',
      ayuda: 'autoestima-y-comparacion',
    },
  },

  /* =====================================================================
     HISTORIA 4. INFORMACIÓN RESPONSABLE
     ===================================================================== */
  {
    id: 'una-noticia-inesperada',
    pilar: 'informacion',
    genero: 'chica',
    title: 'Una noticia inesperada',
    tema: 'Desinformación, noticias falsas, imágenes fuera de contexto y contenidos creados con inteligencia artificial.',
    teaser: 'Ves una noticia que se vuelve viral, pero no tiene fuente. ¿La crees y la compartes?',
    image: '/img/story-2.png',
    niveles: [
      {
        titulo: 'Una noticia inesperada',
        dificultad: 'Fácil',
        situacion: [
          'Mientras revisas tus redes sociales, encuentras una publicación que anuncia que mañana se suspenderán todas las clases de tu ciudad debido a una emergencia.',
          'La publicación tiene muchas reacciones y comentarios, pero no muestra ninguna fuente oficial.',
        ],
        pregunta: '¿Qué deberías hacer antes de creer y compartir esta información?',
        opciones: [
          {
            texto: 'Compartir la publicación porque tiene muchos comentarios y reacciones.',
            feedback:
              'La popularidad de una publicación no garantiza que su contenido sea verdadero. La información también puede viralizarse aunque sea falsa.',
          },
          {
            texto: 'Buscar la información en los canales oficiales de las autoridades educativas.',
            correcta: true,
            feedback:
              '¡Buena decisión! Consultar fuentes oficiales te permite comprobar si el anuncio es verdadero antes de tomar decisiones o compartirlo.',
          },
          {
            texto: 'Creer la publicación porque varias personas están comentando lo mismo.',
            feedback:
              'Que varias personas repitan una información no significa que sea cierta. Es importante comprobar su origen.',
          },
        ],
        personaje: '¡Muy bien! Antes de creer una noticia, comprueba de dónde viene.',
      },
      {
        titulo: 'Una imagen fuera de contexto',
        dificultad: 'Intermedio',
        situacion: [
          'Encuentras una fotografía que muestra una gran inundación y una publicación asegura que ocurrió hoy en tu ciudad.',
          'La imagen parece real, pero no incluye fecha, ubicación ni fuente.',
        ],
        pregunta: '¿Qué deberías hacer para comprobar si la fotografía corresponde al acontecimiento anunciado?',
        opciones: [
          {
            texto: 'Compartirla porque la fotografía parece auténtica.',
            feedback:
              'Una imagen puede ser real, pero estar relacionada con otro lugar o haber sido tomada hace años. Su apariencia no confirma el contexto.',
          },
          {
            texto: 'Preguntar en los comentarios si alguien reconoce el lugar.',
            feedback:
              'Los comentarios pueden aportar pistas, pero no son suficientes para verificar el origen y la fecha de una imagen.',
          },
          {
            texto: 'Realizar una búsqueda inversa de la imagen y contrastar la información con fuentes confiables.',
            correcta: true,
            feedback:
              '¡Excelente! La búsqueda inversa permite encontrar dónde apareció anteriormente una imagen y comprobar si está siendo utilizada fuera de contexto.',
          },
        ],
        personaje: '¡Bien hecho! Una imagen puede ser verdadera y aun así contar una historia falsa.',
      },
      {
        titulo: 'Un video que parece real',
        dificultad: 'Avanzado',
        situacion: [
          'Recibes un video en el que aparentemente un personaje público anuncia una medida que afectaría a miles de personas.',
          'El video tiene buena calidad y su voz parece auténtica, pero algunos usuarios comentan que podría haber sido creado con inteligencia artificial.',
        ],
        pregunta: '¿Qué deberías hacer antes de considerar verdadero el anuncio?',
        opciones: [
          {
            texto: 'Creer en el video porque muestra claramente el rostro y la voz de esa persona.',
            feedback:
              'Actualmente, la inteligencia artificial puede generar videos y voces muy convincentes. Ver y escuchar a alguien no garantiza que realmente haya realizado esas declaraciones.',
          },
          {
            texto: 'Buscar la declaración en los canales oficiales de esa persona y contrastarla con medios confiables.',
            correcta: true,
            feedback:
              '¡Muy bien! Contrastar las declaraciones con fuentes independientes y oficiales ayuda a detectar posibles manipulaciones y contenidos generados con inteligencia artificial.',
          },
          {
            texto: 'Analizar únicamente si los movimientos de la boca parecen naturales.',
            feedback:
              'Aunque algunos videos manipulados presentan errores visuales, otros son muy realistas. No basta con observar su apariencia para confirmar su autenticidad.',
          },
        ],
        personaje: '¡Gran decisión! No todo lo que parece real fue grabado realmente. Verifica antes de creer.',
      },
      {
        titulo: 'Una información que puede causar daño',
        dificultad: 'Desafío final',
        situacion: [
          'En un grupo de WhatsApp recibes un mensaje que advierte sobre un supuesto producto alimenticio contaminado que estaría causando intoxicaciones en tu ciudad.',
          'El mensaje incluye fotografías, nombres de establecimientos y recomienda reenviarlo a todos tus contactos.',
          'Sin embargo, no presenta ninguna fuente oficial ni evidencia verificable.',
        ],
        pregunta: '¿Qué deberías hacer para actuar responsablemente ante esta información?',
        opciones: [
          {
            texto: 'Reenviar el mensaje a todos tus contactos para prevenir posibles intoxicaciones.',
            feedback:
              'Difundir información no verificada puede generar miedo, perjudicar a negocios y confundir a otras personas. Una advertencia debe basarse en información comprobada.',
          },
          {
            texto: 'Eliminar el mensaje y asumir que se trata de una mentira.',
            feedback:
              'No debes asumir que una alerta es falsa sin investigarla. Si existe un posible riesgo para la salud pública, es importante comprobarlo mediante fuentes competentes.',
          },
          {
            texto: 'No difundir el mensaje, verificar la alerta en fuentes oficiales de salud y comunicar únicamente información confirmada.',
            correcta: true,
            feedback:
              '¡Excelente decisión! Actuar responsablemente implica verificar las alertas, evitar rumores y compartir información confiable que ayude a proteger a los demás.',
          },
        ],
        personaje: '¡Lo lograste! Compartir información también implica una responsabilidad. ¡No seas parte de la desinformación!',
      },
    ],
    final: {
      mensaje:
        '¡Muy bien! Aprendiste a verificar noticias, imágenes y videos antes de creerlos, y a compartir solo información confiable.',
      aprendizajes: [
        { t: 'Busca la fuente.', d: 'Una publicación popular no es una prueba: comprueba la información en canales oficiales.' },
        {
          t: 'Revisa el contexto.',
          d: 'Una imagen real puede estar fuera de lugar o de fecha. La búsqueda inversa ayuda a comprobarlo.',
        },
        {
          t: 'Desconfía de lo que parece perfecto.',
          d: 'La inteligencia artificial puede crear videos y voces convincentes. Contrasta con fuentes confiables.',
        },
        {
          t: 'Comparte con responsabilidad.',
          d: 'No difundas rumores: verifica las alertas y comunica solo información confirmada.',
        },
      ],
      personaje: '¡Lo lograste! Compartir información también implica una responsabilidad.',
      ayudaTexto: '¿Necesitas orientación sobre una situación digital?',
      ayuda: '',
    },
  },
];

/** Resumen de la pantalla final general (“¡Completaste Dentro del feed!”). */
export const resumenPilares = {
  convivencia: 'Aprendiste a reconocer agresiones digitales, reportarlas y acompañar a otras personas.',
  identidad: 'Descubriste que puedes personalizar lo que ves en redes y cuidar tu bienestar a tu propio ritmo.',
  seguridad: 'Aprendiste a identificar posibles estafas, proteger tus datos y verificar información antes de actuar.',
  informacion: 'Aprendiste a verificar noticias, imágenes y videos, y a compartir solo información confiable.',
};

export const PUNTAJE_MAXIMO = historias.length * 4 * PUNTOS_POR_NIVEL; // 1600

export const getHistoria = (id) => historias.find((h) => h.id === id);
