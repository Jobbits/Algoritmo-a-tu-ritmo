/**
 * Cómic "Historias a tu ritmo".
 * Mientras no se tengan las páginas oficiales, cada capítulo se arma con viñetas
 * (imagen opcional + texto). Para usar las páginas finales, coloca las imágenes en
 * /public/comic/ y reemplaza `vinetas` por [{ image: '/comic/cap1-01.jpg', alt: '...' }].
 */
export const comic = [
  {
    id: 'cap-1',
    pilar: 'convivencia',
    title: 'Un comentario también puede hacer daño',
    teaser: 'Enfrenta una situación de ciberacoso y decide cómo actuar.',
    image: '/img/comic-1.jpg',
    vinetas: [
      { image: '/img/comic-1.jpg', text: 'Mateo sube un video bailando. A los minutos, empiezan a llegar comentarios.' },
      { bubble: '“Qué mal haces todo…”', text: 'Uno de ellos le duele más que los demás. Siente ganas de responder igual de fuerte.' },
      { bubble: '¿Respondo o no?', text: 'Respira, toma capturas y recuerda que no tiene que justificarse con nadie.' },
      { bubble: 'Reportar · Bloquear', text: 'Bloquea la cuenta, reporta el comentario y se lo cuenta a su hermana.' },
      { final: true, text: 'Un comentario también puede hacer daño. Tú decides cómo cuidarte y cómo tratar a los demás.' },
    ],
  },
  {
    id: 'cap-2',
    pilar: 'identidad',
    title: 'Una foto no cuenta toda la historia',
    teaser: 'Descubre cómo la comparación en redes puede afectar tu autoestima.',
    image: '/img/comic-2.jpg',
    vinetas: [
      { image: '/img/comic-2.jpg', text: 'Lucía revisa su feed: viajes, cuerpos “perfectos” y fiestas increíbles.' },
      { bubble: '“¿Por qué mi vida no es así?”', text: 'Cuanto más mira, peor se siente consigo misma.' },
      { bubble: 'Silenciar · No me interesa', text: 'Decide ajustar su feed y seguir cuentas que la inspiren de verdad.' },
      { bubble: '⏰ Pausa', text: 'Activa un recordatorio de uso y sale a caminar con su amiga.' },
      { final: true, text: 'Una foto no cuenta toda la historia. Tu valor no se mide en likes.' },
    ],
  },
  {
    id: 'cap-3',
    pilar: 'seguridad',
    title: 'La oferta que no podía esperar',
    teaser: 'Analiza una posible estafa digital y elige la mejor decisión.',
    image: '/img/comic-3.jpg',
    vinetas: [
      { image: '/img/comic-3.jpg', text: 'Andrés recibe un correo: “¡Ganaste un celular! Solo hoy”.' },
      { bubble: '“Ingresa tus datos en 10 minutos”', text: 'La urgencia lo pone nervioso. ¿Y si lo pierde?' },
      { bubble: '🔍 Verificar', text: 'No abre el enlace. Entra por su cuenta a la web oficial: la promoción no existe.' },
      { bubble: 'Reportar como fraude', text: 'Guarda la captura, reporta el correo y avisa a sus amigos.' },
      { final: true, text: 'Si algo te apura, detente, verifica y usa solo canales oficiales.' },
    ],
  },
];
