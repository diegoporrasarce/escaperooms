/* Hotel Miramar · Jugador 1 · Habitación 207 (ver comun.js) */
(function () {
  'use strict';
  const M = window.MIRAMAR;
  const P = window.PINTURA;

  const D = window.DECORADO;
  const C = D;
  const ROJO = { papel: { color: '#5a1e26', motivo: 'rgba(255,205,150,.12)' }, madera: '#4e2612', suelo: '#5e3418' };
  const LUZ_APLIQUE = (x, y) => ({ x, y, r: 820, color: [255, 205, 140], i: 0.95 });
  const AMBIENTE = 'rgb(92,74,66)';
  const [HH, MM] = M.RELOJ.split(':').map(Number);

  // Pared 0 · el tabique: seis paneles y el montaplatos a la DERECHA
  const P0 = 300, PW = 150, PG = 22, PY = 300, PH = 520;
  const xPanel = (i) => P0 + i * (PW + PG);
  const tabique = D.montarPared({
    id: 0,
    fondo: (g, w, h) => D.paredBoiserie(g, w, h, { madera: '#5a2e16', altos: [0, 1, 2, 3, 4, 5].map((i) => [xPanel(i), 90, PW, 170]).concat([[1460, 90, 320, 170]]) }),
    luz: { ambiente: AMBIENTE, luces: [LUZ_APLIQUE(245, 210), LUZ_APLIQUE(1835, 210), { x: 960, y: 900, r: 900, color: [120, 90, 70], i: 0.35 }] },
    objetos: [
      { x: 170, y: 150, c: C.aplique(true), sombra: { dx: 14, dy: 22, blur: 30 } },
      { x: 1760, y: 150, c: C.aplique(true), sombra: { dx: -14, dy: 22, blur: 30 } },
      { x: 70, y: 400, c: C.marco(180, 250, C.tarjetaTarifa), hotspot: 'tarifa', etiqueta: 'Tarifa enmarcada' },
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ x: xPanel(i), y: PY, c: C.panel(PW, PH, 300 + i * 7, '#5a2e16'), hotspot: 'panel' + (i + 1), etiqueta: 'Panel de madera', sombra: { dx: 3, dy: 6, blur: 10, alfa: 0.5 }, ...(i === 3 ? { no: 'paneles' } : {}) })),
      { x: xPanel(3) - 70, y: PY, c: C.panelAbierto(PW, PH, '#5a2e16'), hotspot: 'panelHueco', etiqueta: 'Escondite del panel', si: 'paneles' },
      { x: 1460, y: 330, c: C.montaplatos('SERVICIO'), hotspot: 'montaplatos', etiqueta: 'Montaplatos', sombra: { dx: 4, dy: 8, blur: 14 } },
    ],
    halos: (g) => { P.halo(g, 245, 190, 240, '255,220,160', 0.55); P.halo(g, 1835, 190, 240, '255,220,160', 0.55); },
  });

  // Pared 1 · la puerta, la maleta y una marina
  const puertaPared = D.montarPared({
    id: 1,
    fondo: (g, w, h) => D.pared(g, w, h, ROJO),
    luz: { ambiente: AMBIENTE, luces: [LUZ_APLIQUE(1715, 210), { x: 600, y: 300, r: 900, color: [230, 180, 130], i: 0.45 }] },
    objetos: [
      { x: 1640, y: 150, c: C.aplique(true), sombra: { dx: 10, dy: 22, blur: 30 } },
      { x: 360, y: 70, c: C.marco(440, 240, (g, w, h) => C.oleoMarina(g, w, h, 5)), hotspot: 'cuadro', etiqueta: 'Cuadro' },
      { x: 330, y: 700, c: C.portamaletas({ madera: '#5a3018' }), sombra: { dx: 0, dy: 18, blur: 20 } },
      { x: 360, y: 452, c: C.maleta(false), hotspot: 'maleta', etiqueta: 'Maleta', no: 'maleta' },
      { x: 360, y: 332, c: C.maleta(true), hotspot: 'maleta', etiqueta: 'Maleta abierta', si: 'maleta' },
      { x: 1100, y: 50, c: C.puerta({ madera: '#5a2a14', numero: '207', cerradura: 'letras' }), hotspot: 'puerta', etiqueta: 'Puerta', sombra: { dx: 0, dy: 0, blur: 30, alfa: 0.5 } },
    ],
    halos: (g) => P.halo(g, 1715, 190, 240, '255,220,160', 0.55),
  });

  // Pared 2 · la cama, la cómoda con el reloj y el jarrón
  const camaPared = D.montarPared({
    id: 2,
    fondo: (g, w, h) => D.pared(g, w, h, ROJO),
    luz: { ambiente: AMBIENTE, luces: [LUZ_APLIQUE(835, 210), { x: 380, y: 420, r: 700, color: [230, 180, 130], i: 0.5 }] },
    objetos: [
      { x: 760, y: 150, c: C.aplique(true), sombra: { dx: 12, dy: 22, blur: 30 } },
      { x: 1110, y: 100, c: C.marco(520, 340, (g, w, h) => C.oleoMarina(g, w, h, 9)), hotspot: 'cuadro', etiqueta: 'Cuadro' },
      { x: 80, y: 590, c: C.comoda({ madera: '#4a2410' }), hotspot: 'comoda', etiqueta: 'Cómoda', sombra: { dx: 6, dy: 16, blur: 22 } },
      { x: 150, y: 326, c: C.reloj(HH, MM), hotspot: 'reloj', etiqueta: 'Reloj de sobremesa', sombra: { dx: 18, dy: 8, blur: 18 } },
      { x: 470, y: 292, c: C.jarron(), hotspot: 'jarron', etiqueta: 'Jarrón', sombra: { dx: 18, dy: 8, blur: 18 } },
      { x: 800, y: 470, c: C.cama({ madera: '#4a2410', colcha: '#6a1420' }), hotspot: 'cama', etiqueta: 'Cama', sombra: { dx: 0, dy: 10, blur: 30 } },
    ],
    halos: (g) => P.halo(g, 835, 190, 240, '255,220,160', 0.55),
  });

  // Pared 3 · la ventana y el escritorio
  const cortinaDer = (() => { const c = C.cortina(270, 880, '#6a1420', 4); return P.lienzo(270, 880, (g) => { g.translate(270, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); }); })();
  const ventanaPared = D.montarPared({
    id: 3,
    fondo: (g, w, h) => D.pared(g, w, h, ROJO),
    luz: { ambiente: AMBIENTE, luces: [{ x: 1205, y: 470, r: 650, color: [255, 220, 150], i: 1 }, { x: 960, y: 380, r: 700, color: [120, 140, 200], i: 0.35 }] },
    objetos: [
      { x: 680, y: 70, c: C.ventana(560, 640, 3), hotspot: 'ventana', etiqueta: 'Ventana', luz: false, sombra: { dx: 0, dy: 10, blur: 20, alfa: 0.5 } },
      { x: 450, y: 46, c: C.cortina(270, 880, '#6a1420', 3), sombra: { dx: 10, dy: 10, blur: 24 } },
      { x: 1200, y: 46, c: cortinaDer, sombra: { dx: -10, dy: 10, blur: 24 } },
      { x: 430, y: 20, c: C.galeria(1060, '#6a1420'), sombra: { dx: 0, dy: 14, blur: 20 } },
      { x: 580, y: 590, c: C.escritorio({ madera: '#4a2410' }), hotspot: 'escritorio', etiqueta: 'Escritorio', sombra: { dx: 0, dy: 16, blur: 24 } },
      { x: 790, y: 600, c: C.cajonAbierto({ madera: '#4a2410' }), hotspot: 'escritorio', etiqueta: 'Cajón abierto', si: 'cajon' },
      { x: 640, y: 512, c: C.libro({ color: '#1e3e2a', titulo: 'REGISTRO', cinta: true }), hotspot: 'registro', etiqueta: 'Libro de registro', sombra: { dx: 6, dy: 4, blur: 8 } },
      { x: 960, y: 498, c: C.tintero(), sombra: { dx: 10, dy: 4, blur: 8 } },
      { x: 1080, y: 318, c: C.lamparaBanquero(true), hotspot: 'lamparaEscritorio', etiqueta: 'Lámpara', sombra: { dx: -10, dy: 6, blur: 14 }, luz: false },
    ],
    halos: (g) => P.halo(g, 1205, 440, 260, '255,225,160', 0.35),
  });

  const PAREDES = ['El tabique · al otro lado, la 208', 'La puerta', 'La cama', 'La ventana'];
  const nav = D.navegador(PAREDES);
  const escena = D.escena([tabique, puertaPared, camaPared, ventanaPared], 'Habitación 207 del Hotel Miramar');

  const objetos = Object.assign({}, M.OBJ, {
    telegrama: {
      nombre: 'Telegrama',
      descripcion: 'Un telegrama dirigido al «Sr. Vidal», el nombre falso con el que el Duque se registró.',
      icono: '<svg viewBox="0 0 48 48"><rect x="8" y="10" width="32" height="28" fill="#efe2c2"/><path d="M12 16h24M12 22h20M12 28h24M12 34h14" stroke="#3a3a3a" stroke-width="2"/></svg>',
      vista: M.vistaTelegrama,
    },
    billete: {
      nombre: 'Billete de tren',
      descripcion: 'Un billete de primera clase a Biarritz. La hora está en blanco, pero alguien ha escrito algo a mano.',
      icono: '<svg viewBox="0 0 48 48"><rect x="6" y="14" width="36" height="20" rx="2" fill="#d9c9a0"/><path d="M14 14v20" stroke="#7a5a3a" stroke-dasharray="2 2"/><path d="M18 20h18M18 26h12" stroke="#5a3a20" stroke-width="2"/></svg>',
      vista: M.vistaBillete,
    },
  });

  // Paneles del tabique: se empujan de uno en uno; al cuarto se comprueba el orden
  let pulsados = [];
  const ORD = ['primer', 'segundo', 'tercer', 'cuarto'];
  function pulsarPanel(api, n) {
    if (api.flag('paneles')) return api.mensaje('Los paneles ya no ceden. El cuarto está abierto.');
    D.pulsar('panel' + n);
    api.sonido('madera');
    pulsados.push('p' + n);
    if (pulsados.length < 4) return api.mensaje(`El panel cede con un clic seco y vuelve a su sitio. Es el ${ORD[pulsados.length - 1]} que empujas.`);
    const ok = pulsados.join() === M.ORDEN_PANELES.join();
    pulsados = [];
    if (!ok) { api.sonido('error'); return api.mensaje('Al cuarto empujón suena un chasquido detrás de la madera… y nada más. Los paneles vuelven a empezar.'); }
    api.sonido('exito');
    api.set('paneles');
    api.anadir('bombilla');
    api.mensaje('Algo se desengancha detrás de la madera y el <b>cuarto panel</b> se abre como una portezuela. En el escondite hay una <b>bombilla</b> nueva, con una etiqueta. Aquí todas las lámparas funcionan…');
  }

  const hotspots = {
    ...nav.hotspots,
    ventana: { accion: (api) => api.mensaje('La bahía de la Concha, de noche. Las luces del paseo se reflejan en el agua. La ventana no se abre: le han quitado la manilla.') },
    tarifa: { accion: (api) => api.mensaje('Una tarifa enmarcada: «Habitación 207 · Temporada 1931 · 12 pesetas la noche, desayuno incluido». Nada más.') },
    cama: { accion: (api) => api.mensaje('La cama está sin deshacer. Bajo las almohadas no hay nada… salvo una pluma de ganso.') },
    jarron: { accion: (api) => api.mensaje('Un jarrón azul con hortensias. Dentro solo hay agua.') },
    comoda: { accion: (api) => api.mensaje('Los cajones de la cómoda están vacíos y huelen a lavanda. Sobre ella, un reloj de sobremesa y un jarrón.') },
    lamparaEscritorio: { accion: (api) => api.mensaje('Una lámpara de banquero con pantalla verde. Funciona perfectamente.') },
    reloj: {
      accion: (api) => api.abrir('Reloj de sobremesa', `<img class="vista" style="max-width:340px;display:block;margin:0 auto" alt="Reloj de sobremesa con números romanos. Las agujas marcan las diez y treinta y cinco." src="${P.url(C.reloj(HH, MM, 1.5))}">
        <p class="descripcion">El reloj está parado: no se oye el tictac. Alguien le ha quitado el péndulo.</p>`),
    },
    registro: { accion: (api) => api.abrir('Registro de huéspedes', M.vistaRegistro() + '<p class="descripcion">El libro de recepción. Alguien lo ha subido hasta aquí… ¿para qué?</p>') },
    escritorio: {
      accion: (api) => {
        if (api.flag('cajon')) return api.mensaje('El cajón del escritorio está abierto. Ya has cogido el telegrama.');
        if (api.usando('llavePequena')) {
          api.set('cajon');
          api.quitar('llavePequena');
          api.anadir('telegrama');
          api.sonido('abrir');
          return api.mensaje('La llavecita encaja. Dentro del cajón hay un <b>telegrama</b>.');
        }
        api.mensaje('Un escritorio de nogal. El cajón tiene una cerradura diminuta y está cerrado. Por aquí no hay ninguna llave tan pequeña.');
      },
      usa: ['llavePequena'],
    },
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => ['panel' + n, { accion: (api) => pulsarPanel(api, n) }])),
    panelHueco: { accion: (api) => api.mensaje('El cuarto panel se ha abierto como una portezuela. El escondite de detrás está vacío.') },
    cuadro: { accion: (api) => api.mensaje('Una marina al óleo: un velero frente a la bahía. Detrás del cuadro solo hay polvo.') },
    maleta: {
      accion: (api) => {
        if (api.flag('maleta')) return api.mensaje('La maleta está abierta: camisas, un neceser y el hueco donde estaba el billete.');
        api.diales({
          titulo: 'Maleta',
          texto: '<style>.nombre-dial{display:none}</style><p class="descripcion centrar">Una maleta de cuero con un cierre de cuatro ruedas de símbolos muy raros. No se parecen a ninguna letra.</p>',
          opciones: M.GLIFOS.map((g) => ({ id: g.id, nombre: g.nombre, html: M.trazo(g.d) })),
          correcto: M.ORDEN_MALETA,
          boton: 'Abrir',
          error: 'El cierre no cede.',
          alAcertar: () => {
            api.set('maleta');
            api.anadir('billete');
            api.mensaje('El cierre salta. Entre la ropa del Duque hay un <b>billete de tren</b>.');
          },
        });
      },
    },
    montaplatos: M.montaplatos({
      envia: { objeto: 'bombilla', flag: 'bombillaEnviada', numero: M.BOMBILLA, texto: 'la bombilla' },
      recibe: { objeto: 'llavePequena', flag: 'llaveRecibida', numero: M.LLAVE, texto: 'una <b>llavecita</b> con una chapa' },
    }),
    puerta: {
      accion: (api) => api.clave({
        titulo: 'Puerta de la 207',
        texto: '<p class="descripcion centrar">El pomo no gira. Debajo hay una cerradura de <b>seis ruedas de letras</b>, de la A a la Z.</p>',
        correcto: M.PALABRA,
        max: 6,
        placeholder: '6 letras',
        etiqueta: 'Palabra de seis letras',
        boton: 'Abrir',
        error: 'Las ruedas no encajan.',
        exito: '¡La cerradura cede!',
        alAcertar: () => { api.set('fuera'); api.ganar(); },
      }),
    },
  };

  const etapas = [
    {
      id: 'cajon', hecho: (a) => a.flag('cajon'),
      pistas: [
        'El cajón del escritorio tiene una cerradura diminuta y en tu habitación no hay llave. ¿Tendrá tu compañero alguna?',
        'Tu compañero tiene una llavecita en el abrigo del perchero. Que te la mande por el montaplatos y te diga el número de la chapa.',
        'Pulsa el montaplatos con las manos vacías y marca <b>17</b>. Luego usa la llave en el escritorio.',
      ],
    },
    {
      id: 'maleta', hecho: (a) => a.flag('maleta'),
      pistas: [
        'Esos símbolos tan raros están en algún sitio de la 208.',
        'Tu compañero tiene un pañuelo bordado. Describid cada símbolo con detalle: hay parejas que se parecen mucho (dos triángulos, dos de tres rayas).',
        'Rombo con cruz, triángulo hacia abajo con punto, tres rayas con la del medio corta, zigzag.',
      ],
    },
    {
      id: 'paneles', hecho: (a) => a.flag('paneles'),
      pistas: [
        'Los paneles del tabique esconden algo. Tu compañero tiene un dibujo de ese mismo tabique.',
        'El dibujo está hecho desde la 208, al otro lado del tabique: lo que él ve a la izquierda, tú lo ves a la derecha. Contad los paneles desde el montaplatos, que está en los dos lados.',
        'De izquierda a derecha en tu habitación: el 3.º, el 6.º, el 1.º y el 4.º.',
      ],
    },
    {
      id: 'bombilla', hecho: (a) => a.flag('bombillaEnviada'), disponible: (a) => a.flag('paneles'),
      pistas: ['Todas tus lámparas funcionan, pero quizá la de tu compañero no. Con la bombilla en la mano, pulsa el montaplatos y dile el número de la etiqueta.'],
    },
    {
      id: 'puerta', hecho: () => false,
      pistas: [
        'Tu puerta pide una palabra de seis letras. Ayuda también a tu compañero: su puerta pide la hora de un tren, y tú tienes el reloj y el billete.',
        'El telegrama dice «pida a la carta». La carta del restaurante está en la 208, pero allí está demasiado oscuro para leerla hasta que tengan luz.',
        'Cada pareja del telegrama es número de plato y número de letra dentro del nombre del plato: 3-1 es la primera letra del tercer plato.',
        'La palabra es <b>ZAFIRO</b>.',
      ],
    },
  ];

  window.SALA = {
    id: 'miramar-207',
    version: 2,
    titulo: 'Hotel Miramar · Habitación 207',
    subtitulo: 'Sala cooperativa · 2 jugadores · Jugador 1 · 60 minutos',
    duracion: 60 * 60,
    tresEstrellas: 40 * 60,
    ambiente: 'noche',
    sonidoFinal: 'puerta',
    escena,
    alRender: () => nav.pintar(),
    alReiniciar: () => { pulsados = []; nav.ir(0); },
    objetos,
    hotspots,
    etapas,
    intro: `<p>San Sebastián, junio de 1931. Un ladrón de guante blanco al que la prensa llama <b>el Duque</b> se ha alojado en el Hotel Miramar con nombre falso, en dos habitaciones contiguas. Tú y tu compañera o compañero, detectives, entrasteis a registrarlas… y las puertas se cerraron.</p>
      <p>Tú eres el <b>jugador 1</b> y estás en la <b>habitación 207</b>. Tu compañero, en la 208, al otro lado del tabique.</p>
      ${M.INTRO_COMUN}`,
    mensajeInicial: 'La puerta de la 207 se cierra con llave a tu espalda. Al otro lado del tabique oyes a tu compañero, en la 208.',
    textoFinal: '<p>Sales al pasillo del Miramar. Si tu compañero sigue dentro, ¡ayúdale! Solo escapáis cuando los dos veáis esta pantalla. El zafiro del Duque, por cierto, nunca llegó a Biarritz.</p>',
  };
})();
