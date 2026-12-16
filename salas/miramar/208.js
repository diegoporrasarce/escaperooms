/* Hotel Miramar · Jugador 2 · Habitación 208 (ver comun.js). Es el reflejo de la 207. */
(function () {
  'use strict';
  const M = window.MIRAMAR;

  // Boiserie: el montaplatos queda a la IZQUIERDA de los paneles
  const paneles = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 352 + i * 86;
    return `<rect x="${x}" y="190" width="72" height="210" rx="3" fill="url(#bPanel)" stroke="#0c1a1a" stroke-width="3"/>
      <rect x="${x + 10}" y="202" width="52" height="186" rx="2" fill="none" stroke="#c9a24e" stroke-opacity=".3" stroke-width="2"/>`;
  }).join('');

  const escena = `
<svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" aria-label="Habitación 208 del Hotel Miramar">
  <defs>
    <linearGradient id="bPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12302e"/><stop offset="1" stop-color="#1a3e3a"/></linearGradient>
    <pattern id="bPapel" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M24 0v48" stroke="#d9b66a" stroke-opacity=".06" stroke-width="10"/></pattern>
    <linearGradient id="bSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2418"/><stop offset="1" stop-color="#110c07"/></linearGradient>
    <linearGradient id="bPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a30"/><stop offset="1" stop-color="#3a2e1c"/></linearGradient>
    <linearGradient id="bMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e4a2c"/><stop offset="1" stop-color="#432a17"/></linearGradient>
    <linearGradient id="bMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a3a"/><stop offset=".6" stop-color="#1a2f5a"/><stop offset="1" stop-color="#0a1428"/></linearGradient>
    <radialGradient id="bLampara" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="bVineta" cx=".5" cy=".45" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  </defs>

  <rect width="1200" height="560" fill="url(#bPared)"/>
  <rect width="1200" height="560" fill="url(#bPapel)"/>
  <rect y="430" width="1200" height="130" fill="#0c2422" opacity=".6"/>
  <rect y="560" width="1200" height="115" fill="url(#bSuelo)"/>
  <rect y="556" width="1200" height="8" fill="#0c1a1a"/>

  <!-- puerta (pared izquierda) -->
  <g data-hotspot="puerta" aria-label="Puerta de la habitación">
    <path d="M30 120h140v440H30z" fill="url(#bMadera)" stroke="#1a0c06" stroke-width="6"/>
    <rect x="48" y="140" width="104" height="160" rx="3" fill="none" stroke="#1a0c06" stroke-width="4"/>
    <rect x="48" y="320" width="104" height="210" rx="3" fill="none" stroke="#1a0c06" stroke-width="4"/>
    <rect x="66" y="160" width="68" height="34" rx="3" fill="#c9a24e"/>
    <text x="100" y="184" text-anchor="middle" font-family="Georgia" font-size="22" font-weight="bold" fill="#2a1a08">208</text>
    <rect x="112" y="330" width="40" height="56" rx="4" fill="#c9a24e"/>
    <g fill="#2a1a08"><circle cx="124" cy="346" r="3"/><circle cx="140" cy="346" r="3"/><circle cx="124" cy="362" r="3"/><circle cx="140" cy="362" r="3"/></g>
  </g>

  <!-- perchero con abrigo -->
  <g data-hotspot="perchero" aria-label="Perchero con un abrigo">
    <rect x="200" y="200" width="8" height="360" fill="#3a2414"/>
    <path d="M180 210h48" stroke="#3a2414" stroke-width="6" stroke-linecap="round"/>
    <path d="M190 214q-18 40-14 160h64q4-120-14-160z" fill="#2a2a34"/>
    <path d="M204 214v150" stroke="#14141a" stroke-width="2"/>
    <rect x="182" y="320" width="18" height="22" fill="#20202a"/>
    <ellipse cx="204" cy="560" rx="30" ry="6" fill="#000" opacity=".4"/>
  </g>

  <!-- montaplatos (a la izquierda del tabique) -->
  <g data-hotspot="montaplatos" aria-label="Montaplatos">
    <rect x="232" y="228" width="108" height="110" fill="#0a1212" stroke="#c9a24e" stroke-width="5"/>
    <rect x="242" y="290" width="88" height="10" fill="#6e4a2c"/>
    <path d="M286 238v50" stroke="#d9c9a0" stroke-width="2"/>
    <circle cx="222" cy="290" r="6" fill="#c9a24e"/>
    <text x="286" y="360" text-anchor="middle" font-family="Georgia" font-size="13" fill="#d9b66a">SERVICIO</text>
  </g>

  <!-- boiserie del tabique -->
  <g data-hotspot="paneles" aria-label="Paneles de madera del tabique">
    <rect x="342" y="178" width="530" height="234" fill="#000" opacity=".25"/>
    ${paneles}
  </g>

  <!-- ventana (pared derecha) -->
  <g data-hotspot="ventana" aria-label="Ventana">
    <rect x="970" y="110" width="190" height="290" fill="url(#bMar)" stroke="#d9c9a0" stroke-width="10"/>
    <path d="M1065 110v290M970 255h190" stroke="#d9c9a0" stroke-width="6"/>
    <circle cx="1010" cy="160" r="16" fill="#f3ecd0" opacity=".85"/>
    <path d="M950 95h230v18H950z" fill="#0c1a1a"/>
    <path d="M954 110q30 150 0 300h34q-20-150 0-300z" fill="#1f5a54"/>
    <path d="M1176 110q-30 150 0 300h-34q20-150 0-300z" fill="#1f5a54"/>
  </g>

  <!-- escritorio con la agenda y papelera -->
  <g data-hotspot="agenda" aria-label="Escritorio con una agenda">
    <rect x="880" y="440" width="270" height="20" fill="url(#bMadera)"/>
    <rect x="892" y="460" width="246" height="56" fill="#4a2e18"/>
    <rect x="896" y="516" width="14" height="50" fill="#3a2414"/><rect x="1120" y="516" width="14" height="50" fill="#3a2414"/>
    <path d="M960 438l10-14h70l10 14z" fill="#1a1a1e"/>
    <path d="M1005 424v14" stroke="#7a1420" stroke-width="3"/>
  </g>
  <g data-hotspot="papelera" aria-label="Papelera">
    <path d="M1050 600l8-62h56l8 62z" fill="#3a3a30" stroke="#1a1a14" stroke-width="3"/>
    <circle cx="1076" cy="538" r="12" fill="#efe6cf"/><circle cx="1094" cy="536" r="9" fill="#e4dac0"/>
  </g>

  <!-- caja fuerte -->
  <g data-hotspot="caja" aria-label="Caja fuerte">
    <rect x="760" y="470" width="100" height="90" rx="4" fill="#3a3e44" stroke="#14161a" stroke-width="4"/>
    <circle cx="810" cy="512" r="20" fill="#2a2c30" stroke="#9aa0a8" stroke-width="3"/>
    <path d="M810 496v8" stroke="#d9d9d9" stroke-width="3"/>
    <g data-si="caja"><path d="M760 470l-40 20v80l40-10" fill="#2a2c30" stroke="#14161a" stroke-width="3"/></g>
  </g>

  <!-- cama con el pañuelo -->
  <g data-hotspot="cama" aria-label="Cama">
    <rect x="380" y="586" width="430" height="70" rx="8" fill="#e8dcc0"/>
    <rect x="380" y="610" width="430" height="46" fill="#1f5a54"/>
    <rect x="660" y="572" width="120" height="30" rx="12" fill="#f4efe4"/>
  </g>
  <g data-hotspot="panuelo" aria-label="Pañuelo bordado sobre la almohada">
    <path d="M690 578l34-8 30 10-32 10z" fill="#f4efe4" stroke="#7a1420" stroke-width="2"/>
  </g>

  <!-- mesilla con lámpara y carta -->
  <g data-hotspot="lampara" aria-label="Lámpara de la mesilla">
    <rect x="590" y="452" width="8" height="64" fill="#c9a24e"/>
    <path d="M566 456h56l-14-40h-28z" fill="#c8b890" opacity=".85"/>
    <g data-si="luz"><circle cx="594" cy="470" r="150" fill="url(#bLampara)" pointer-events="none"/></g>
  </g>
  <g data-hotspot="mesilla" aria-label="Mesilla de noche">
    <rect x="530" y="516" width="130" height="50" fill="url(#bMadera)" stroke="#1a0c06" stroke-width="3"/>
    <circle cx="595" cy="540" r="4" fill="#c9a24e"/>
  </g>
  <g data-hotspot="carta" aria-label="Carta del restaurante sobre la mesilla">
    <path d="M618 514l8-14h30l-2 14z" fill="#efe2c2"/>
  </g>

  <!-- oscuridad: la 208 está en penumbra hasta que la lámpara se enciende -->
  <g data-no="luz"><rect width="1200" height="675" fill="#000" opacity=".38" pointer-events="none"/></g>
  <rect width="1200" height="675" fill="url(#bVineta)" pointer-events="none"/>
</svg>`;

  const objetos = Object.assign({}, M.OBJ, {
    horario: {
      nombre: 'Horario de trenes',
      descripcion: 'El horario de salidas de la estación de San Sebastián.',
      icono: '<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="2" fill="#efe2c2"/><path d="M14 14h20M14 20h20M14 26h20M14 32h20" stroke="#5a4a3a" stroke-width="2"/></svg>',
      vista: M.vistaHorario,
    },
  });

  const hotspots = {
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
      accion: (api) => api.abrir('Agenda del Duque', `<div class="pergamino" style="text-align:left;font-family:'Comic Sans MS',cursive">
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
    version: 1,
    titulo: 'Hotel Miramar · Habitación 208',
    subtitulo: 'Sala cooperativa · 2 jugadores · Jugador 2 · 60 minutos',
    duracion: 60 * 60,
    tresEstrellas: 40 * 60,
    ambiente: 'noche',
    sonidoFinal: 'puerta',
    escena,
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
