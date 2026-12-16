/* Hotel Miramar · Jugador 1 · Habitación 207 (ver comun.js) */
(function () {
  'use strict';
  const M = window.MIRAMAR;

  // Boiserie: seis paneles en el tabique; el montaplatos queda a la DERECHA
  const paneles = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 330 + i * 86;
    return `<rect x="${x}" y="190" width="72" height="210" rx="3" fill="url(#aPanel)" stroke="#2a120c" stroke-width="3"/>
      <rect x="${x + 10}" y="202" width="52" height="186" rx="2" fill="none" stroke="#c9a24e" stroke-opacity=".35" stroke-width="2"/>`;
  }).join('');

  const escena = `
<svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" aria-label="Habitación 207 del Hotel Miramar">
  <defs>
    <linearGradient id="aPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1a22"/><stop offset="1" stop-color="#5e2630"/></linearGradient>
    <pattern id="aPapel" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M30 6c8 10 8 18 0 24c-8-6-8-14 0-24z" fill="#d9b66a" opacity=".08"/><circle cx="0" cy="45" r="3" fill="#d9b66a" opacity=".07"/><circle cx="60" cy="45" r="3" fill="#d9b66a" opacity=".07"/></pattern>
    <linearGradient id="aSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418"/><stop offset="1" stop-color="#160c07"/></linearGradient>
    <linearGradient id="aPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3a24"/><stop offset="1" stop-color="#4a2414"/></linearGradient>
    <linearGradient id="aMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#4a2a16"/></linearGradient>
    <linearGradient id="aMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a3a"/><stop offset=".6" stop-color="#1a2f5a"/><stop offset="1" stop-color="#0a1428"/></linearGradient>
    <radialGradient id="aLuz" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".22"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="aVineta" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
  </defs>

  <rect width="1200" height="560" fill="url(#aPared)"/>
  <rect width="1200" height="560" fill="url(#aPapel)"/>
  <rect y="430" width="1200" height="130" fill="#3a1418" opacity=".55"/>
  <rect y="560" width="1200" height="115" fill="url(#aSuelo)"/>
  <rect y="556" width="1200" height="8" fill="#2a120c"/>

  <!-- ventana al mar (pared izquierda) -->
  <g data-hotspot="ventana" aria-label="Ventana">
    <rect x="40" y="110" width="190" height="290" fill="url(#aMar)" stroke="#d9c9a0" stroke-width="10"/>
    <path d="M135 110v290M40 255h190" stroke="#d9c9a0" stroke-width="6"/>
    <circle cx="190" cy="160" r="16" fill="#f3ecd0" opacity=".85"/>
    <path d="M45 330q40-8 80 0t100 0" stroke="#8aa0d0" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M20 95h230v18H20z" fill="#2a120c"/>
    <path d="M24 110q30 150 0 300h34q-20-150 0-300z" fill="#7a1420"/>
    <path d="M246 110q-30 150 0 300h-34q20-150 0-300z" fill="#7a1420"/>
  </g>

  <!-- cuadro con la tarifa (pista falsa) -->
  <g data-hotspot="tarifa" aria-label="Cuadro con la tarifa">
    <rect x="270" y="110" width="44" height="60" fill="#efe2c2" stroke="#c9a24e" stroke-width="4"/>
    <path d="M278 126h28M278 136h22M278 146h26" stroke="#5a4a3a" stroke-width="2"/>
  </g>

  <!-- boiserie del tabique -->
  <g data-hotspot="paneles" aria-label="Paneles de madera del tabique">
    <rect x="318" y="178" width="530" height="234" fill="#2a120c" opacity=".4"/>
    ${paneles}
  </g>
  <g data-si="paneles">
    <rect x="598" y="230" width="52" height="130" fill="#120806" stroke="#c9a24e" stroke-width="2"/>
  </g>

  <!-- montaplatos (a la derecha del tabique) -->
  <g data-hotspot="montaplatos" aria-label="Montaplatos">
    <rect x="868" y="228" width="120" height="110" fill="#1a0c08" stroke="#c9a24e" stroke-width="5"/>
    <rect x="878" y="290" width="100" height="10" fill="#7a4a2a"/>
    <path d="M928 238v50" stroke="#d9c9a0" stroke-width="2"/>
    <circle cx="1000" cy="290" r="6" fill="#c9a24e"/>
    <text x="928" y="360" text-anchor="middle" font-family="Georgia" font-size="13" fill="#d9b66a">SERVICIO</text>
  </g>

  <!-- puerta (pared derecha) -->
  <g data-hotspot="puerta" aria-label="Puerta de la habitación">
    <path d="M1030 120h140v440h-140z" fill="url(#aMadera)" stroke="#2a120c" stroke-width="6"/>
    <rect x="1048" y="140" width="104" height="160" rx="3" fill="none" stroke="#2a120c" stroke-width="4"/>
    <rect x="1048" y="320" width="104" height="210" rx="3" fill="none" stroke="#2a120c" stroke-width="4"/>
    <rect x="1066" y="160" width="68" height="34" rx="3" fill="#c9a24e"/>
    <text x="1100" y="184" text-anchor="middle" font-family="Georgia" font-size="22" font-weight="bold" fill="#2a1a08">207</text>
    <rect x="1048" y="330" width="40" height="70" rx="4" fill="#c9a24e"/>
    <g font-family="Georgia" font-size="11" fill="#2a1a08" text-anchor="middle"><text x="1068" y="348">A·Z</text></g>
    <path d="M1054 356h28M1054 368h28M1054 380h28" stroke="#2a1a08" stroke-width="2"/>
  </g>

  <!-- escritorio con registro y cajón -->
  <g data-hotspot="escritorio" aria-label="Escritorio con cajón">
    <rect x="40" y="440" width="250" height="20" fill="url(#aMadera)"/>
    <rect x="52" y="460" width="226" height="56" fill="#5a321c"/>
    <rect x="110" y="472" width="110" height="32" rx="3" fill="#6b3f22" stroke="#2a120c" stroke-width="3"/>
    <circle cx="165" cy="488" r="5" fill="#c9a24e"/>
    <rect x="54" y="516" width="14" height="50" fill="#4a2a16"/><rect x="262" y="516" width="14" height="50" fill="#4a2a16"/>
  </g>
  <g data-hotspot="registro" aria-label="Libro de registro del hotel">
    <path d="M70 438l12-18h88l12 18z" fill="#1a3a2a"/>
    <path d="M80 424h88" stroke="#d9b66a" stroke-width="2"/>
  </g>
  <g data-hotspot="lamparaEscritorio" aria-label="Lámpara del escritorio">
    <rect x="230" y="370" width="6" height="70" fill="#c9a24e"/>
    <path d="M208 374h50l-12-34h-26z" fill="#2e6a4a"/>
    <ellipse cx="233" cy="430" rx="40" ry="8" fill="#ffe2a8" opacity=".18"/>
  </g>

  <!-- cómoda con el reloj -->
  <g data-hotspot="comoda" aria-label="Cómoda">
    <rect x="420" y="450" width="320" height="110" fill="url(#aMadera)" stroke="#2a120c" stroke-width="3"/>
    <path d="M430 486h300M430 522h300" stroke="#2a120c" stroke-width="3"/>
    <circle cx="540" cy="470" r="4" fill="#c9a24e"/><circle cx="620" cy="470" r="4" fill="#c9a24e"/>
    <circle cx="540" cy="505" r="4" fill="#c9a24e"/><circle cx="620" cy="505" r="4" fill="#c9a24e"/>
  </g>
  <g data-hotspot="reloj" aria-label="Reloj de sobremesa">
    <path d="M555 450v-48q25-26 50 0v48z" fill="#3a1a0c" stroke="#c9a24e" stroke-width="3"/>
    <circle cx="580" cy="420" r="16" fill="#efe6cf" stroke="#c9a24e" stroke-width="2"/>
    <path d="M580 420l9 4M580 420l-3 14" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"/>
  </g>
  <g data-hotspot="jarron" aria-label="Jarrón con flores">
    <path d="M680 450q-14-24 0-40h22q14 16 0 40z" fill="#2a4a7a"/>
    <circle cx="684" cy="398" r="8" fill="#e8a0b0"/><circle cx="698" cy="392" r="8" fill="#f3e7c6"/><circle cx="692" cy="404" r="7" fill="#e8a0b0"/>
  </g>

  <!-- maleta del Duque sobre el portamaletas -->
  <g data-hotspot="maleta" aria-label="Maleta">
    <rect x="790" y="590" width="200" height="12" fill="#4a2a16"/>
    <rect x="800" y="602" width="10" height="40" fill="#4a2a16"/><rect x="970" y="602" width="10" height="40" fill="#4a2a16"/>
    <rect x="796" y="510" width="188" height="80" rx="8" fill="#6a4a2a" stroke="#2a1408" stroke-width="3"/>
    <path d="M870 510v-12h40v12" fill="none" stroke="#2a1408" stroke-width="5"/>
    <rect x="860" y="540" width="60" height="20" rx="3" fill="#c9a24e"/>
    <path d="M866 545v10M878 545v10M890 545v10M902 545v10M914 545v10" stroke="#2a1408" stroke-width="2"/>
    <g data-si="maleta"><path d="M796 510l20-46h150l18 46" fill="#5a3a20" stroke="#2a1408" stroke-width="3"/></g>
  </g>

  <!-- cama (primer plano izquierdo) -->
  <g data-hotspot="cama" aria-label="Cama">
    <rect x="300" y="586" width="430" height="70" rx="8" fill="#e8dcc0"/>
    <rect x="300" y="610" width="430" height="46" fill="#7a1420"/>
    <rect x="320" y="572" width="120" height="30" rx="12" fill="#f4efe4"/>
  </g>

  <rect width="1200" height="675" fill="url(#aLuz)" pointer-events="none"/>
  <rect width="1200" height="675" fill="url(#aVineta)" pointer-events="none"/>
</svg>`;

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

  const hotspots = {
    ventana: { accion: (api) => api.mensaje('La bahía de la Concha, de noche. Las luces del paseo se reflejan en el agua. La ventana no se abre: le han quitado la manilla.') },
    tarifa: { accion: (api) => api.mensaje('Una tarifa enmarcada: «Habitación 207 · Temporada 1931 · 12 pesetas la noche, desayuno incluido». Nada más.') },
    cama: { accion: (api) => api.mensaje('La cama está sin deshacer. Bajo la almohada no hay nada… salvo una pluma de ganso.') },
    jarron: { accion: (api) => api.mensaje('Un jarrón azul con hortensias. Dentro solo hay agua.') },
    comoda: { accion: (api) => api.mensaje('Los cajones de la cómoda están vacíos y huelen a lavanda. Sobre ella, un reloj de sobremesa y un jarrón.') },
    lamparaEscritorio: { accion: (api) => api.mensaje('Una lámpara de banquero con pantalla verde. Funciona perfectamente.') },
    reloj: {
      accion: (api) => api.abrir('Reloj de sobremesa', `<svg viewBox="0 0 200 200" style="width:200px;display:block;margin:0 auto" role="img" aria-label="Esfera de reloj con las agujas en las diez y treinta y cinco">
        <circle cx="100" cy="100" r="90" fill="#efe6cf" stroke="#c9a24e" stroke-width="8"/>
        ${[...Array(12)].map((_, i) => { const a = (i * Math.PI) / 6; return `<text x="${100 + Math.sin(a) * 70}" y="${106 - Math.cos(a) * 70}" text-anchor="middle" font-family="Georgia" font-size="16" fill="#2a1a08">${['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i]}</text>`; }).join('')}
        <path d="M100 100L${100 + Math.sin(((10 + 35 / 60) * Math.PI) / 6) * 42} ${100 - Math.cos(((10 + 35 / 60) * Math.PI) / 6) * 42}" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
        <path d="M100 100L${100 + Math.sin((35 * Math.PI) / 30) * 62} ${100 - Math.cos((35 * Math.PI) / 30) * 62}" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="5" fill="#c9a24e"/></svg>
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
    paneles: {
      accion: (api) => {
        if (api.flag('paneles')) return api.mensaje('El cuarto panel del tabique se ha abierto como una portezuela. El hueco de detrás está vacío.');
        api.secuencia({
          titulo: 'Paneles del tabique',
          texto: `<style>#modal .secuencia{flex-wrap:nowrap;gap:.35rem}#modal .boton-sec{padding:.35rem;min-width:0;flex:1 1 0}</style><p class="descripcion centrar">Seis paneles de madera en el tabique que da a la 208. Al empujarlos, ceden un poco con un clic. A su derecha está el montaplatos.</p>
            <div style="display:flex;justify-content:flex-end;max-width:560px;margin:0 auto .5rem"><span style="border:2px solid var(--oro);padding:.2rem .6rem;font-size:.85rem">montaplatos →</span></div>`,
          botones: [1, 2, 3, 4, 5, 6].map((n) => ({ id: 'p' + n, nombre: 'clic', html: '<svg viewBox="0 0 40 90" width="44" aria-hidden="true"><rect x="2" y="2" width="36" height="86" rx="2" fill="#6b3a24" stroke="#c9a24e" stroke-opacity=".5" stroke-width="2"/></svg>' })),
          correcto: M.ORDEN_PANELES,
          alFinal: true,
          vacio: 'Aún no has empujado ningún panel.',
          error: 'Al cuarto empujón todos los paneles vuelven a su sitio con un chasquido.',
          exito: 'Algo se desengancha detrás de la madera…',
          alAcertar: () => {
            api.set('paneles');
            api.anadir('bombilla');
            api.mensaje('Uno de los paneles se abre como una portezuela. En el escondite hay una <b>bombilla</b> nueva, con una etiqueta. Aquí todas las lámparas funcionan…');
          },
        });
      },
    },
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
    version: 1,
    titulo: 'Hotel Miramar · Habitación 207',
    subtitulo: 'Sala cooperativa · 2 jugadores · Jugador 1 · 60 minutos',
    duracion: 60 * 60,
    tresEstrellas: 40 * 60,
    ambiente: 'noche',
    sonidoFinal: 'puerta',
    escena,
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
