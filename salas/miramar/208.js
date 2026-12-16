/* Hotel Miramar · Jugador 2 · Habitación 208 (ver comun.js). Es el reflejo de la 207. */
(function () {
  'use strict';
  const M = window.MIRAMAR;
  const P = window.PINTURA;

  const D = window.DECORADO;
  const C = D;
  const VERDE = { papel: { color: '#173430', motivo: 'rgba(225,215,170,.11)', semilla: 8 }, madera: '#4a3018', suelo: '#5a3a1c' };
  const AMBIENTE = 'rgb(88,80,70)';
  const LAMPARA = { x: 480, y: 360, r: 1100, color: [255, 210, 150], i: 1 };

  // Penumbra hasta que la lámpara se enciende (con un claro de luna junto a la ventana)
  const oscuro = (id, luna) => `<g data-no="luz" pointer-events="none">
    <defs><radialGradient id="osc${id}" cx="${luna ? luna[0] / 1920 : 0.5}" cy="${luna ? luna[1] / 1080 : 0.4}" r="${luna ? 0.5 : 0.8}">
      <stop offset="0" stop-color="#050a18" stop-opacity="${luna ? 0.2 : 0.5}"/><stop offset="1" stop-color="#03050c" stop-opacity=".66"/></radialGradient></defs>
    <rect width="1920" height="1080" fill="url(#osc${id})"/></g>`;

  // Pared 0 · el tabique: el montaplatos a la IZQUIERDA y seis paneles
  const P0 = 610, PW = 150, PG = 22, PY = 300, PH = 520;
  const xPanel = (i) => P0 + i * (PW + PG);
  const tabique = D.montarPared({
    id: 0,
    fondo: (g, w, h) => D.paredBoiserie(g, w, h, { madera: '#4e3218', altos: [0, 1, 2, 3, 4, 5].map((i) => [xPanel(i), 90, PW, 170]).concat([[140, 90, 320, 170]]) }),
    luz: { ambiente: AMBIENTE, luces: [{ x: 960, y: 700, r: 1300, color: [200, 170, 140], i: 0.55 }] },
    objetos: [
      { x: 40, y: 150, c: C.aplique(false), sombra: { dx: 14, dy: 22, blur: 30 } },
      { x: 1760, y: 150, c: C.aplique(false), sombra: { dx: -14, dy: 22, blur: 30 } },
      { x: 140, y: 330, c: C.montaplatos('SERVICIO'), hotspot: 'montaplatos', etiqueta: 'Montaplatos', sombra: { dx: 4, dy: 8, blur: 14 } },
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ x: xPanel(i), y: PY, c: C.panel(PW, PH, 500 + i * 7, '#4e3218'), hotspot: 'paneles', etiqueta: 'Paneles de madera', sombra: { dx: 3, dy: 6, blur: 10, alfa: 0.5 } })),
    ],
    extra: oscuro(0),
  });

  // Pared 1 · la ventana, el escritorio con la agenda y la papelera
  const cortinaDer = (() => { const c = C.cortina(270, 880, '#1e4a3a', 6); return P.lienzo(270, 880, (g) => { g.translate(270, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); }); })();
  const ventanaPared = D.montarPared({
    id: 1,
    fondo: (g, w, h) => D.pared(g, w, h, VERDE),
    luz: { ambiente: AMBIENTE, luces: [{ x: 960, y: 420, r: 900, color: [200, 175, 150], i: 0.6 }, { x: 960, y: 380, r: 700, color: [120, 140, 200], i: 0.3 }] },
    objetos: [
      { x: 680, y: 70, c: C.ventana(560, 640, 8), hotspot: 'ventana', etiqueta: 'Ventana', luz: false, sombra: { dx: 0, dy: 10, blur: 20, alfa: 0.5 } },
      { x: 450, y: 46, c: C.cortina(270, 880, '#1e4a3a', 5), sombra: { dx: 10, dy: 10, blur: 24 } },
      { x: 1200, y: 46, c: cortinaDer, sombra: { dx: -10, dy: 10, blur: 24 } },
      { x: 430, y: 20, c: C.galeria(1060, '#1e4a3a'), sombra: { dx: 0, dy: 14, blur: 20 } },
      { x: 580, y: 590, c: C.escritorio({ madera: '#4a3018' }), hotspot: 'escritorio', etiqueta: 'Escritorio', sombra: { dx: 0, dy: 16, blur: 24 } },
      { x: 700, y: 520, c: C.libro({ color: '#3a2010', w: 220, h: 78, cinta: true }), hotspot: 'agenda', etiqueta: 'Agenda', sombra: { dx: 6, dy: 4, blur: 8 } },
      { x: 1080, y: 430, c: C.telefono(), hotspot: 'telefono', etiqueta: 'Teléfono', sombra: { dx: 8, dy: 4, blur: 10 } },
      { x: 1360, y: 690, c: C.papelera(), hotspot: 'papelera', etiqueta: 'Papelera', sombra: { dx: 6, dy: 10, blur: 16 } },
    ],
    extra: oscuro(1, [960, 380]),
  });

  // Pared 2 · la cama con el pañuelo y la mesilla con la lámpara y la carta
  const camaPared = D.montarPared({
    id: 2,
    fondo: (g, w, h) => D.pared(g, w, h, VERDE),
    luz: { ambiente: AMBIENTE, luces: [LAMPARA] },
    objetos: [
      { x: 1110, y: 100, c: C.marco(520, 340, (g, w, h) => C.oleoMarina(g, w, h, 13)), hotspot: 'cuadro', etiqueta: 'Cuadro' },
      { x: 330, y: 570, c: C.mesilla({ madera: '#4a3018' }), hotspot: 'mesilla', etiqueta: 'Mesilla', sombra: { dx: 6, dy: 14, blur: 20 } },
      { x: 350, y: 200, c: C.lamparaMesilla(false, false), hotspot: 'lampara', etiqueta: 'Lámpara', no: 'luz' },
      { x: 350, y: 200, c: C.lamparaMesilla(true, true), hotspot: 'lampara', etiqueta: 'Lámpara', si: 'luz', luz: false },
      { x: 505, y: 398, c: C.cartaMenu(), hotspot: 'carta', etiqueta: 'Carta del restaurante', sombra: { dx: 8, dy: 4, blur: 8 } },
      { x: 720, y: 470, c: C.cama({ madera: '#4a3018', colcha: '#1e4a3a', colchaMotivo: 'rgba(230,220,170,.22)' }), hotspot: 'cama', etiqueta: 'Cama', sombra: { dx: 0, dy: 10, blur: 30 } },
      { x: 930, y: 742, c: C.panuelo(), hotspot: 'panuelo', etiqueta: 'Pañuelo', sombra: { dx: 4, dy: 4, blur: 6 } },
    ],
    extra: oscuro(2),
  });

  // Pared 3 · la puerta, el perchero y la caja fuerte
  const puertaPared = D.montarPared({
    id: 3,
    fondo: (g, w, h) => D.pared(g, w, h, VERDE),
    luz: { ambiente: AMBIENTE, luces: [{ x: 1300, y: 300, r: 1100, color: [220, 190, 150], i: 0.65 }] },
    objetos: [
      { x: 350, y: 50, c: C.puerta({ madera: '#4e3018', numero: '208', cerradura: 'teclado' }), hotspot: 'puerta', etiqueta: 'Puerta', sombra: { dx: 0, dy: 0, blur: 30, alfa: 0.5 } },
      { x: 960, y: 70, c: C.perchero({}), hotspot: 'perchero', etiqueta: 'Perchero con abrigo', sombra: { dx: 30, dy: 10, blur: 30 } },
      { x: 1380, y: 430, c: C.cajaFuerte(false), hotspot: 'caja', etiqueta: 'Caja fuerte', no: 'caja' },
      { x: 1380, y: 430, c: C.cajaFuerte(true), hotspot: 'caja', etiqueta: 'Caja fuerte abierta', si: 'caja' },
      { x: 1400, y: 120, c: C.marco(300, 220, (g, w, h) => C.oleoMarina(g, w, h, 17)), hotspot: 'cuadro', etiqueta: 'Cuadro' },
    ],
    extra: oscuro(3),
  });

  const PAREDES = ['El tabique · al otro lado, la 207', 'La ventana', 'La cama', 'La puerta'];
  const nav = D.navegador(PAREDES);
  const escena = D.escena([tabique, ventanaPared, camaPared, puertaPared], 'Habitación 208 del Hotel Miramar');

  const objetos = Object.assign({}, M.OBJ, {
    horario: {
      nombre: 'Horario de trenes',
      descripcion: 'El horario de salidas de la estación de San Sebastián.',
      icono: '<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="2" fill="#efe2c2"/><path d="M14 14h20M14 20h20M14 26h20M14 32h20" stroke="#5a4a3a" stroke-width="2"/></svg>',
      vista: M.vistaHorario,
    },
  });

  const hotspots = {
    ...nav.hotspots,
    cuadro: { accion: (api) => api.mensaje(api.flag('luz') ? 'Una marina al óleo. Detrás del cuadro no hay nada.' : 'Un cuadro. Con esta penumbra no se distingue qué representa.') },
    escritorio: { accion: (api) => api.mensaje('Un escritorio de roble. Los cajones están vacíos; el Duque se lo llevó todo… menos la agenda.') },
    telefono: { accion: (api) => api.mensaje('Descuelgas el teléfono. Silencio: han cortado la línea.') },
    ventana: { accion: (api) => api.mensaje('El mar, de noche. Desde aquí se ve el faro de la isla de Santa Clara. La manilla de la ventana ha desaparecido.') },
    cama: { accion: (api) => api.mensaje('Una cama con colcha verde. Sobre la almohada hay un pañuelo doblado.') },
    mesilla: { accion: (api) => api.mensaje('Una mesilla de noche. El cajón solo tiene una Biblia y una caja de cerillas vacía.') },
    panuelo: { accion: (api) => api.abrir('Pañuelo', M.vistaPanuelo() + '<p class="descripcion">Un pañuelo de seda con cuatro símbolos bordados en granate, en fila, y una «V» en una esquina.</p>') },
    perchero: {
      accion: (api) => {
        if (api.flag('llaveCogida')) return api.mensaje('El abrigo del Duque. Ya has vaciado sus bolsillos.');
        api.set('llaveCogida');
        api.anadir('llavePequena');
        api.mensaje('En el bolsillo del abrigo encuentras una <b>llavecita</b> con una chapa de latón.');
      },
    },
    paneles: {
      accion: (api) => api.mensaje('Seis paneles de madera en el tabique que da a la 207. Al empujarlos ceden un poco con un clic, pero no pasa nada: suena como si el mecanismo estuviera del otro lado.'),
    },
    papelera: {
      accion: (api) => api.abrir('Papel arrugado', M.vistaBoceto() + '<p class="descripcion">Un boceto a lápiz que alguien tiró a la papelera.</p>'),
    },
    agenda: {
      accion: (api) => api.abrir('Agenda del Duque', `<div class="pergamino mano" style="text-align:left">
        <p><b>Viernes 14.</b> Llego al Miramar como «Sr. Vidal». Dos habitaciones, la 207 y la 208, unidas por el montaplatos.</p>
        <p>Mi contacto ya estaba alojado: llegó la víspera. Le reconocí enseguida por el olor a tabaco… y porque su perro casi me muerde en el ascensor.</p>
        <p>Le dejo el horario de trenes en la caja fuerte. La combinación, para que no la olvide: el número de su propia habitación.</p>
        <p><b>Domingo 16.</b> Si alguien entra, que no salga: una puerta se abre con la hora de mi tren; la otra, con el nombre de lo que me llevo.</p></div>`),
    },
    caja: {
      accion: (api) => {
        if (api.flag('caja')) return api.mensaje('La caja fuerte está abierta y vacía.');
        api.teclado({
          titulo: 'Caja fuerte',
          texto: '<p class="descripcion centrar">Una caja fuerte de hierro con un teclado de tres cifras.</p>',
          correcto: M.CAJA,
          alAcertar: () => {
            api.set('caja');
            api.anadir('horario');
            api.mensaje('La puerta de la caja se abre. Dentro solo hay un <b>horario de trenes</b>.');
          },
        });
      },
    },
    lampara: {
      usa: ['bombilla'],
      accion: (api) => {
        if (api.flag('luz')) return api.mensaje('La lámpara de la mesilla ilumina por fin la habitación.');
        if (api.usando('bombilla')) {
          api.set('luz');
          api.quitar('bombilla');
          api.sonido('energia');
          return api.mensaje('Enroscas la bombilla y la lámpara se enciende. Ahora se ve todo mucho mejor.');
        }
        api.mensaje('Una lámpara de mesilla. El portalámparas está vacío: alguien se llevó la bombilla. Es la única luz de la habitación.');
      },
    },
    carta: {
      accion: (api) => {
        if (!api.flag('luz')) return api.mensaje('Parece una carta del restaurante del hotel, pero con esta penumbra no se distingue la letra pequeña.');
        api.abrir('Carta del restaurante', M.vistaCarta());
      },
    },
    montaplatos: M.montaplatos({
      envia: { objeto: 'llavePequena', flag: 'llaveEnviada', numero: M.LLAVE, texto: 'la llavecita' },
      recibe: { objeto: 'bombilla', flag: 'bombillaRecibida', numero: M.BOMBILLA, texto: 'una <b>bombilla</b> con una etiqueta' },
    }),
    puerta: {
      accion: (api) => api.teclado({
        titulo: 'Puerta de la 208',
        texto: '<p class="descripcion centrar">El pomo no gira. Debajo hay una cerradura con un teclado de <b>cuatro cifras</b>.</p>',
        correcto: M.TREN,
        alAcertar: () => { api.set('fuera'); api.ganar(); },
      }),
    },
  };

  const etapas = [
    {
      id: 'llave', hecho: (a) => a.flag('llaveEnviada'),
      pistas: [
        'Mira en el perchero, junto a la puerta.',
        'La llavecita no abre nada de tu habitación. ¿Y en la de tu compañero?',
        'Con la llave en la mano, pulsa el montaplatos y dile a tu compañero el número de la chapa (17).',
      ],
    },
    {
      id: 'caja', hecho: (a) => a.flag('caja'),
      pistas: [
        'Lee la agenda del escritorio: habla de la caja fuerte y de un contacto del Duque.',
        'La combinación es la habitación del contacto. Tu compañero tiene el registro de huéspedes: léele tus pistas (cuándo llegó, tabaco, perro) para que descarte.',
        'Llegó el jueves 13, fuma y tiene perro: el Sr. Esnaola, de la <b>316</b>.',
      ],
    },
    {
      id: 'luz', hecho: (a) => a.flag('luz'),
      pistas: [
        'La lámpara no tiene bombilla y sin luz no puedes leer la carta del restaurante.',
        'Tu compañero encontrará una bombilla en su habitación. Cuando te la mande, pulsa el montaplatos con las manos vacías y marca el número de la etiqueta (40).',
      ],
    },
    {
      id: 'puerta', hecho: () => false,
      pistas: [
        'Tu puerta pide cuatro cifras: según la agenda, la hora del tren del Duque. Ayuda también a tu compañero: su puerta pide una palabra, y la carta del restaurante es tuya.',
        'Tienes el horario. El billete y el reloj están en la 207: pregunta a tu compañero a dónde va el tren y qué hora marca el reloj parado.',
        'El reloj marca las 10:35 y el billete es a Biarritz: el primero después sale a las 11:05 → <b>1105</b>.',
      ],
    },
  ];

  window.SALA = {
    id: 'miramar-208',
    version: 2,
    titulo: 'Hotel Miramar · Habitación 208',
    subtitulo: 'Sala cooperativa · 2 jugadores · Jugador 2 · 60 minutos',
    duracion: 60 * 60,
    tresEstrellas: 40 * 60,
    ambiente: 'noche',
    sonidoFinal: 'puerta',
    escena,
    alRender: () => nav.pintar(),
    alReiniciar: () => nav.ir(0),
    objetos,
    hotspots,
    etapas,
    intro: `<p>San Sebastián, junio de 1931. Un ladrón de guante blanco al que la prensa llama <b>el Duque</b> se ha alojado en el Hotel Miramar con nombre falso, en dos habitaciones contiguas. Tú y tu compañera o compañero, detectives, entrasteis a registrarlas… y las puertas se cerraron.</p>
      <p>Tú eres el <b>jugador 2</b> y estás en la <b>habitación 208</b>. Tu compañero, en la 207, al otro lado del tabique.</p>
      ${M.INTRO_COMUN}`,
    mensajeInicial: 'La puerta de la 208 se cierra con llave a tu espalda. La habitación está en penumbra. Al otro lado del tabique oyes a tu compañero, en la 207.',
    textoFinal: '<p>Sales al pasillo del Miramar. Si tu compañero sigue dentro, ¡ayúdale! Solo escapáis cuando los dos veáis esta pantalla. Esa misma mañana, la policía detiene en la estación al Duque… y al Sr. Esnaola, de la 316.</p>',
  };
})();
