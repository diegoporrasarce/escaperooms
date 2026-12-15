/*
 * Sala 3 (gratuita): Expreso de Medianoche
 *
 * Cadena de puzles:
 *   abrigo ──► billete (tren 407 · vagón 7 · compartimento C · asiento 14)
 *   etiqueta de la maleta (C = 3) ──► maleta 7314 ──► destornillador + cuaderno telegráfico
 *   destornillador ──► rejilla de ventilación ──► llave triangular
 *   llave triangular ──► caja del revisor (tapa)
 *   lámpara en Morse + cuaderno ──► NOCHE ──► caja del revisor ──► horario
 *   horario + billete (tren 407 sale a las 22:40) ──► freno de emergencia 2240 ──► ¡fuera!
 */
(function () {
  'use strict';

  const CODIGO_MALETA = '7314';
  const PALABRA_CAJA = 'NOCHE';
  const CODIGO_FRENO = '2240';
  const MORSE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--',
    N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  };

  /* ---------- Escena ---------- */
  function colinas(y0, amp, color, semilla) {
    let d = `M345 ${y0}`;
    for (let x = 345, i = 0; x <= 345 + 1020; x += 60, i++) {
      const h = amp * (0.4 + 0.6 * Math.abs(Math.sin((i + semilla) * 1.7)));
      d += ` Q${x + 30} ${y0 - h} ${x + 60} ${y0}`;
    }
    return `<path d="${d} V370 H345Z" fill="${color}"/>`;
  }
  function postes() {
    let s = '';
    for (let x = 345; x < 345 + 1020; x += 170) {
      s += `<rect x="${x}" y="190" width="6" height="180" fill="#05060a"/><rect x="${x - 16}" y="198" width="38" height="5" fill="#05060a"/>`;
    }
    s += `<path d="M345 205 Q430 222 515 205 T685 205 T855 205 T1025 205 T1195 205 T1365 205" stroke="#05060a" stroke-width="1.5" fill="none"/>`;
    return s;
  }
  function estrellas() {
    let s = '', k = 17;
    for (let i = 0; i < 40; i++) {
      k = (k * 9301 + 49297) % 233280;
      const x = 345 + (k / 233280) * 510;
      k = (k * 9301 + 49297) % 233280;
      const y = 125 + (k / 233280) * 120;
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i % 5 ? 0.9 : 1.5}" fill="#fff" opacity=".7"/>`;
    }
    return s;
  }

  const escena = `
<svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" aria-label="Compartimento C del vagón 7">
  <defs>
    <linearGradient id="ePared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e1d14"/><stop offset="1" stop-color="#5a2a1b"/></linearGradient>
    <linearGradient id="eCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081a"/><stop offset="1" stop-color="#1a2448"/></linearGradient>
    <linearGradient id="eTerciopelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5a3a"/><stop offset="1" stop-color="#1c3a25"/></linearGradient>
    <linearGradient id="eLaton" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecca80"/><stop offset="1" stop-color="#93702f"/></linearGradient>
    <linearGradient id="eCuero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a32"/><stop offset="1" stop-color="#5a3518"/></linearGradient>
    <radialGradient id="eLuz"><stop offset="0" stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <radialGradient id="eVineta" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
    <pattern id="eAlfombra" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#4a1018"/><path d="M20 4l16 16-16 16L4 20z" fill="none" stroke="#c9a45c" stroke-opacity=".25"/></pattern>
    <clipPath id="eVentana"><rect x="345" y="122" width="510" height="248" rx="18"/></clipPath>
    <style>
      .lejos { animation: avanza 40s linear infinite; }
      .cerca { animation: avanza 9s linear infinite; }
      .postes { animation: avanza 2.2s linear infinite; }
      @keyframes avanza { to { transform: translateX(-510px); } }
      .vaiven { animation: vaiven 3.2s ease-in-out infinite; transform-origin: 600px 675px; }
      @keyframes vaiven { 50% { transform: translateY(1.5px) rotate(.08deg); } }
      .parpadeo { animation: parpadeo 6s steps(1) infinite; }
      @keyframes parpadeo { 0%, 100% { opacity: 1; } 91% { opacity: .35; } 93% { opacity: 1; } 95% { opacity: .5; } 96% { opacity: 1; } }
    </style>
  </defs>

  <g class="vaiven">
  <rect width="1200" height="560" fill="url(#ePared)"/>
  <path d="M60 0v560M300 0v560M900 0v560M1150 0v560" stroke="#000" stroke-opacity=".25" stroke-width="3"/>
  <rect y="0" width="1200" height="40" fill="#241009"/>
  <rect y="38" width="1200" height="6" fill="url(#eLaton)" opacity=".7"/>
  <rect y="560" width="1200" height="115" fill="url(#eAlfombra)"/>
  <rect y="556" width="1200" height="8" fill="#241009"/>
  <ellipse cx="290" cy="180" rx="180" ry="150" fill="url(#eLuz)" class="parpadeo"/>

  <!-- Ventanilla con paisaje en movimiento -->
  <g data-hotspot="ventanilla" aria-label="Ventanilla">
    <rect x="330" y="108" width="540" height="276" rx="26" fill="#2a1209"/>
    <g clip-path="url(#eVentana)">
      <rect x="345" y="122" width="510" height="248" fill="url(#eCielo)"/>
      ${estrellas()}
      <circle cx="760" cy="165" r="20" fill="#f3ecd0"/>
      <g class="lejos">${colinas(300, 60, '#121a33', 0)}</g>
      <g class="cerca">${colinas(335, 40, '#0a0f1f', 3)}</g>
      <g class="postes">${postes()}</g>
      <rect x="345" y="122" width="510" height="248" fill="#9ab" opacity=".05"/>
    </g>
    <rect x="345" y="122" width="510" height="248" rx="18" fill="none" stroke="url(#eLaton)" stroke-width="4"/>
    <rect x="330" y="372" width="540" height="14" rx="3" fill="#3a1a0e"/>
  </g>

  <!-- Portaequipajes -->
  <rect x="300" y="64" width="600" height="6" fill="url(#eLaton)"/>
  <rect x="300" y="84" width="600" height="4" fill="url(#eLaton)"/>
  <path d="M320 64v24M880 64v24" stroke="#93702f" stroke-width="4"/>
  <path d="M640 62q0-26 40-26t40 26z" fill="#2a2a2e"/><rect x="630" y="60" width="100" height="6" rx="3" fill="#1a1a1e"/>

  <!-- Lámpara -->
  <g data-hotspot="lampara" aria-label="Lámpara de pared">
    <path d="M300 150h-26v18" stroke="url(#eLaton)" stroke-width="5" fill="none"/>
    <circle cx="300" cy="150" r="7" fill="url(#eLaton)"/>
    <path d="M258 168h32l-6 30h-20z" fill="#ffe7a8" class="parpadeo"/>
    <path d="M258 168h32" stroke="url(#eLaton)" stroke-width="3"/>
  </g>

  <!-- Caja del revisor -->
  <g data-hotspot="caja" aria-label="Caja del revisor">
    <rect x="44" y="190" width="86" height="104" rx="5" fill="#3a3f47"/>
    <rect x="52" y="198" width="70" height="88" rx="3" fill="#2b3036" stroke="#1a1d22" stroke-width="2"/>
    <text x="87" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="#c9a45c">REVISOR</text>
    <g data-no="tapa"><circle cx="87" cy="256" r="10" fill="url(#eLaton)"/><path d="M87 250l5.5 9.5h-11z" fill="#1a1008"/></g>
    <g data-si="tapa"><rect x="58" y="236" width="58" height="26" rx="3" fill="#111"/><g fill="#c9a45c"><rect x="62" y="242" width="8" height="14"/><rect x="72" y="242" width="8" height="14"/><rect x="82" y="242" width="8" height="14"/><rect x="92" y="242" width="8" height="14"/><rect x="102" y="242" width="8" height="14"/></g></g>
    <circle cx="116" cy="206" r="3" fill="#e04848" data-no="caja"/><circle cx="116" cy="206" r="3" fill="#48e07a" data-si="caja"/>
  </g>

  <!-- Abrigo colgado -->
  <g data-hotspot="abrigo" aria-label="Abrigo colgado">
    <path d="M195 112v16" stroke="url(#eLaton)" stroke-width="5" stroke-linecap="round"/>
    <path d="M195 128q-30 8-42 30l-10 230h104l-10-230q-12-22-42-30z" fill="#26262c"/>
    <path d="M195 130l-14 60 14 190M195 130l14 60-14 190" stroke="#121216" stroke-width="2" fill="none"/>
    <rect x="152" y="280" width="30" height="5" fill="#121216"/><rect x="208" y="280" width="30" height="5" fill="#121216"/>
    <path d="M214 276l6-14" stroke="#efe2c2" stroke-width="5" data-no="billete"/>
  </g>

  <!-- Banco de terciopelo -->
  <rect x="250" y="396" width="700" height="80" rx="16" fill="url(#eTerciopelo)"/>
  <path d="M367 400v72M483 400v72M600 400v72M717 400v72M833 400v72" stroke="#132a1a" stroke-width="2"/>
  <rect x="240" y="472" width="720" height="40" rx="10" fill="#2f5a3a"/>
  <rect x="250" y="510" width="700" height="48" fill="#2a1209"/>

  <!-- Rejilla de ventilación -->
  <g data-hotspot="rejilla" aria-label="Rejilla de ventilación">
    <rect x="530" y="518" width="140" height="34" rx="3" fill="#6b6f74" data-no="rejilla"/>
    <g data-no="rejilla" stroke="#2b2e33" stroke-width="3"><path d="M545 524v22M562 524v22M579 524v22M596 524v22M613 524v22M630 524v22M647 524v22"/></g>
    <g data-no="rejilla" fill="#ccc"><circle cx="536" cy="523" r="2"/><circle cx="664" cy="523" r="2"/><circle cx="536" cy="547" r="2"/><circle cx="664" cy="547" r="2"/></g>
    <rect x="530" y="518" width="140" height="34" rx="3" fill="#050505" data-si="rejilla"/>
  </g>

  <!-- Maleta -->
  <g data-hotspot="maleta" aria-label="Maleta">
    <rect x="690" y="404" width="160" height="76" rx="8" fill="url(#eCuero)"/>
    <path d="M745 404v-12h50v12" stroke="#3a2010" stroke-width="6" fill="none"/>
    <path d="M720 404v76M820 404v76" stroke="#3a2010" stroke-width="5"/>
    <rect x="756" y="418" width="28" height="14" rx="2" fill="url(#eLaton)"/>
    <path d="M840 420l18 20" stroke="#ccc"/><rect x="852" y="436" width="20" height="28" rx="2" fill="#efe2c2" transform="rotate(12 862 450)"/>
    <rect x="690" y="404" width="160" height="10" rx="4" fill="#2a1508" data-si="maleta"/>
  </g>

  <!-- Freno de emergencia -->
  <g data-hotspot="freno" aria-label="Freno de emergencia">
    <rect x="892" y="96" width="52" height="92" rx="4" fill="#8a1c1c"/>
    <rect x="898" y="102" width="40" height="80" rx="3" fill="#b32424"/>
    <text x="918" y="118" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="9" fill="#fff">FRENO</text>
    <rect x="910" y="128" width="16" height="40" rx="3" fill="#f2f2f2"/>
    <rect x="898" y="102" width="40" height="80" rx="3" fill="#cde" opacity=".25"/>
  </g>

  <!-- Puerta del compartimento -->
  <g data-hotspot="puerta" aria-label="Puerta del compartimento">
    <rect x="960" y="92" width="184" height="468" fill="#2a1209"/>
    <rect x="970" y="102" width="164" height="458" fill="#5a2a1b"/>
    <rect x="988" y="122" width="128" height="170" rx="6" fill="#1b2230"/>
    <rect x="988" y="122" width="128" height="170" rx="6" fill="#ffd98a" opacity=".08"/>
    <path d="M988 250h128" stroke="#111" stroke-width="2"/>
    <circle cx="1052" cy="170" r="10" fill="#ffe7a8" opacity=".35"/>
    <rect x="988" y="122" width="128" height="170" rx="6" fill="none" stroke="url(#eLaton)" stroke-width="3"/>
    <text x="1052" y="320" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#c9a45c">C</text>
    <rect x="990" y="360" width="34" height="8" rx="4" fill="url(#eLaton)"/>
    <rect x="988" y="400" width="128" height="130" rx="4" fill="none" stroke="#3a1a0e" stroke-width="3"/>
  </g>
  </g>

  <rect width="1200" height="675" fill="url(#eVineta)" pointer-events="none"/>
</svg>`;

  /* ---------- Vistas ---------- */
  const vistaBillete = () => `<div style="background:#efe2c2;color:#2b1a10;border-radius:8px;padding:1.2rem 1.4rem;font-family:Georgia,serif;border:2px dashed #8a6a2e;margin-bottom:1rem">
    <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #8a6a2e;padding-bottom:.5rem;margin-bottom:.8rem">
      <b style="font-size:1.3rem;letter-spacing:.08em">EXPRESO DE MEDIANOCHE</b><span>Tren nº <b>407</b></span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;text-align:center">
      <div><small>VAGÓN</small><div style="font-size:2rem">7</div></div>
      <div><small>COMPARTIMENTO</small><div style="font-size:2rem">C</div></div>
      <div><small>ASIENTO</small><div style="font-size:2rem">14</div></div>
    </div>
    <div style="margin-top:.8rem;display:flex;justify-content:space-between;font-size:.9rem"><span>Destino: <i>— ilegible —</i></span><span>1ª clase · Coche-cama</span></div>
  </div>`;

  const vistaCuaderno = () => `<div class="pergamino" style="font-family:ui-monospace,Consolas,monospace">
    <h3 style="font-family:Georgia,serif">Código telegráfico</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:.25rem .8rem;font-size:1rem">
      ${Object.entries(MORSE).map(([l, c]) => `<div><b>${l}</b> ${c.replace(/\./g, '•').replace(/-/g, '—')}</div>`).join('')}
    </div>
    <p style="font-family:Georgia,serif;font-style:italic;margin:.8rem 0 0">Punto: destello corto. Raya: destello largo. Entre letras, una pausa; al acabar la palabra, una pausa larga.</p>
  </div>`;

  const vistaHorario = () => `<div class="pergamino">
    <h3>Horario de salidas — Estación Central</h3>
    <table>
      <tr><td><b>Tren</b></td><td><b>Servicio</b></td><td><b>Salida</b></td></tr>
      <tr><td>403</td><td>Rápido del Norte</td><td>20:30</td></tr>
      <tr><td>405</td><td>Correo</td><td>21:15</td></tr>
      <tr><td>407</td><td>Expreso de Medianoche</td><td>22:40</td></tr>
      <tr><td>409</td><td>Regional</td><td>23:05</td></tr>
      <tr><td>411</td><td>Mercancías</td><td>23:50</td></tr>
    </table>
    <p style="margin:.8rem 0 0;font-style:italic">Nota a mano: «Precintos de emergencia: código = hora de salida del tren (HHMM)».</p>
  </div>`;

  /* ---------- Objetos ---------- */
  const objetos = {
    billete: {
      nombre: 'Billete de tren',
      descripcion: 'Tu billete. No recuerdas haberlo comprado.',
      icono: `<svg viewBox="0 0 48 48"><rect x="4" y="14" width="40" height="22" rx="3" fill="#efe2c2"/><path d="M30 14v22" stroke="#8a6a2e" stroke-dasharray="2 2"/><path d="M9 21h16M9 27h12" stroke="#6b5a44" stroke-width="2"/><text x="37" y="29" font-size="9" text-anchor="middle" font-family="Georgia" fill="#2b1a10">407</text></svg>`,
      vista: vistaBillete,
    },
    destornillador: {
      nombre: 'Destornillador',
      descripcion: 'Un destornillador de mango de madera.',
      icono: `<svg viewBox="0 0 48 48"><rect x="6" y="20" width="18" height="9" rx="4" fill="#8a5a32" transform="rotate(-35 15 24)"/><path d="M21 19L40 6" stroke="#b9c2cc" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    },
    cuaderno: {
      nombre: 'Cuaderno telegráfico',
      descripcion: 'Un cuaderno de bolsillo de telegrafista, muy usado.',
      icono: `<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="3" fill="#2e4a7a"/><rect x="14" y="10" width="20" height="28" fill="#efe2c2"/><path d="M17 16h3M23 16h8M17 22h8M27 22h3M17 28h3M22 28h3M27 28h3" stroke="#2b1a10" stroke-width="2"/></svg>`,
      vista: vistaCuaderno,
    },
    llave: {
      nombre: 'Llave triangular',
      descripcion: 'Una llave de revisor con la punta hueca en forma de triángulo.',
      icono: `<svg viewBox="0 0 48 48"><rect x="8" y="10" width="14" height="28" rx="4" fill="#9aa3ad"/><rect x="22" y="20" width="16" height="8" fill="#9aa3ad"/><path d="M38 17l7 7-7 7z" fill="#6b6f74"/></svg>`,
    },
    horario: {
      nombre: 'Horario de salidas',
      descripcion: 'El horario oficial de la estación de salida.',
      icono: `<svg viewBox="0 0 48 48"><rect x="8" y="6" width="32" height="36" rx="2" fill="#efe2c2"/><path d="M13 13h22M13 19h22M13 25h22M13 31h22" stroke="#6b5a44" stroke-width="1.5"/><path d="M28 10v28" stroke="#6b5a44"/></svg>`,
      vista: vistaHorario,
    },
  };

  /* ---------- Lámpara Morse ---------- */
  function lamparaMorse(api) {
    const html = `<div class="lampara-morse" id="morse"></div>
      <p class="descripcion centrar">La lámpara parpadea… pero no al azar. Destellos cortos y largos que se repiten una y otra vez.</p>`;
    api.abrir('Lámpara de pared', html, (c) => {
      const luz = c.querySelector('#morse');
      const U = 260; // unidad de tiempo en ms
      const pasos = [];
      [...PALABRA_CAJA].forEach((letra, i) => {
        [...MORSE[letra]].forEach((s, j) => {
          pasos.push([true, s === '.' ? U : U * 3]);
          if (j < MORSE[letra].length - 1) pasos.push([false, U]);
        });
        pasos.push([false, i < PALABRA_CAJA.length - 1 ? U * 3 : U * 9]);
      });
      let i = 0, t = null;
      const paso = () => {
        const [on, dur] = pasos[i];
        luz.classList.toggle('on', on);
        if (on) api.sonido('pitido', dur / 1000);
        i = (i + 1) % pasos.length;
        t = setTimeout(paso, dur);
      };
      t = setTimeout(paso, 600);
      return () => clearTimeout(t);
    });
  }

  /* ---------- Interacciones ---------- */
  const hotspots = {
    ventanilla: {
      accion: (api) => api.mensaje('Afuera, colinas negras y postes que pasan cada vez más deprisa. Ni una luz, ni un pueblo. El tren no aminora.'),
    },

    abrigo: {
      accion: (api) => {
        if (api.flag('billete')) return api.mensaje('El abrigo no tiene nada más en los bolsillos. Solo una pelusa y un botón suelto.');
        api.set('billete');
        api.anadir('billete');
        api.mensaje('En el bolsillo del abrigo encuentras un <b>billete de tren</b>. Examínalo desde el inventario.');
      },
    },

    maleta: {
      accion: (api) => {
        if (api.flag('maleta')) return api.mensaje('La maleta está abierta. Solo quedan unas camisas dobladas.');
        api.teclado({
          titulo: 'Maleta',
          texto: `<div class="nota" style="background:#efe2c2">Si me pierdo, devuélvanme a mi sitio:<br><b>vagón, compartimento y asiento</b>.<br><small>(Las letras, por su posición: A=1, B=2…)</small></div>
                  <p class="descripcion centrar">La maleta tiene un cierre de combinación de 4 cifras.</p>`,
          correcto: CODIGO_MALETA,
          alAcertar: () => {
            api.set('maleta');
            api.anadir('destornillador');
            api.anadir('cuaderno');
            api.mensaje('Los cierres saltan. Dentro hay un <b>destornillador</b> y un <b>cuaderno telegráfico</b>.');
          },
        });
      },
    },

    rejilla: {
      usa: ['destornillador'],
      accion: (api) => {
        if (api.flag('rejilla')) return api.mensaje('El conducto de ventilación está vacío. Solo sale aire frío.');
        if (api.usando('destornillador')) {
          api.set('rejilla');
          api.quitar('destornillador');
          api.anadir('llave');
          return api.mensaje('Desatornillas la rejilla. Dentro del conducto, alguien escondió una <b>llave triangular</b>.');
        }
        api.mensaje('Una rejilla de ventilación bajo el asiento, sujeta con cuatro tornillos. Detrás brilla algo metálico.');
      },
    },

    lampara: { accion: (api) => lamparaMorse(api) },

    caja: {
      usa: ['llave'],
      accion: (api) => {
        if (!api.flag('tapa')) {
          if (api.usando('llave')) {
            api.set('tapa');
            api.quitar('llave');
            return api.mensaje('La llave triangular encaja. La tapa se abre y deja a la vista una cerradura de cinco letras.');
          }
          return api.mensaje('Una caja metálica: «Uso exclusivo del revisor». Tiene una cerradura con forma de triángulo.');
        }
        if (api.flag('caja')) return api.mensaje('La caja del revisor está vacía.');
        api.clave({
          titulo: 'Caja del revisor',
          texto: '<p class="descripcion centrar">Cinco ruedas con letras. Encima, una plaquita: <i>«La señal del maquinista»</i>.</p>',
          correcto: PALABRA_CAJA,
          max: 5,
          placeholder: '_ _ _ _ _',
          error: 'La caja sigue cerrada.',
          alAcertar: () => {
            api.set('caja');
            api.anadir('horario');
            api.mensaje('La caja del revisor se abre. Dentro hay un <b>horario de salidas</b> lleno de anotaciones.');
          },
        });
      },
    },

    freno: {
      accion: (api) => api.teclado({
        titulo: 'Freno de emergencia',
        texto: '<p class="descripcion centrar">La palanca está protegida por una tapa de cristal con un precinto numérico: <i>«Solo personal autorizado»</i>.</p>',
        correcto: CODIGO_FRENO,
        alAcertar: () => {
          api.mensaje('Tiras de la palanca con todas tus fuerzas. Chirridos, chispas… y el tren se detiene en mitad de la noche.');
          api.ganar();
        },
      }),
    },

    puerta: {
      accion: (api) => api.mensaje('La puerta del compartimento está bloqueada desde fuera. Por el cristal ves un pasillo vacío, con las luces temblando.'),
    },
  };

  /* ---------- Pistas ---------- */
  const etapas = [
    {
      id: 'billete', hecho: (a) => a.flag('billete'),
      pistas: ['¿Has registrado la ropa? Hay un abrigo colgado junto a la caja del revisor.'],
    },
    {
      id: 'maleta', hecho: (a) => a.flag('maleta'), disponible: (a) => a.flag('billete'),
      pistas: [
        'La etiqueta de la maleta pide el vagón, el compartimento y el asiento. Todo está en el billete.',
        'Vagón 7, compartimento C, asiento 14. La C es la tercera letra del alfabeto.',
        'El código de la maleta es <b>7314</b>.',
      ],
    },
    {
      id: 'rejilla', hecho: (a) => a.flag('rejilla'), disponible: (a) => a.flag('maleta'),
      pistas: [
        '¿Hay algo en la sala sujeto con tornillos?',
        'Selecciona el destornillador y pulsa la rejilla de ventilación bajo el asiento.',
      ],
    },
    {
      id: 'tapa', hecho: (a) => a.flag('tapa'), disponible: (a) => a.flag('rejilla'),
      pistas: [
        'Busca una cerradura con forma de triángulo.',
        'Selecciona la llave triangular y pulsa la caja del revisor, a la izquierda.',
      ],
    },
    {
      id: 'morse', hecho: (a) => a.flag('caja'), disponible: (a) => a.flag('tapa'),
      pistas: [
        'Algo en el compartimento está «hablando» con luz. Y tienes un cuaderno de telegrafista.',
        'La lámpara de pared emite una palabra en código Morse. Usa el cuaderno para descifrarla.',
        'La lámpara dice: — • / — — — / — • — • / • • • • / •. La palabra es <b>NOCHE</b>.',
      ],
    },
    {
      id: 'freno', hecho: () => false, disponible: (a) => a.flag('caja'),
      pistas: [
        'El horario dice cómo se forma el código de los precintos de emergencia.',
        'Tu billete es del tren 407. Búscalo en el horario.',
        'El tren 407 salió a las 22:40. El código del freno es <b>2240</b>.',
      ],
    },
  ];

  window.SALA = {
    id: 'expreso',
    titulo: 'Expreso de Medianoche',
    subtitulo: 'Sala gratuita · 15 minutos · Dificultad fácil',
    duracion: 15 * 60,
    tresEstrellas: 10 * 60,
    ambiente: 'tren',
    sonidoFinal: 'freno',
    escena,
    objetos,
    hotspots,
    etapas,
    intro: `<p>Te despiertas en el compartimento C de un tren nocturno. No recuerdas haber subido. La puerta está bloqueada y el revisor no responde.</p>
            <p>Según los rumores, el <b>Expreso de Medianoche</b> tiene una última parada que no aparece en ningún mapa… y nadie vuelve de ella. Llegarás en <b>15 minutos</b>. Detén el tren antes.</p>`,
    mensajeInicial: 'El traqueteo del tren te despierta. Afuera todo está oscuro. La lámpara de la pared parpadea de una forma extraña…',
    textoFinal: '<p>El tren se detiene con un último chirrido. Abres la ventanilla y saltas a la vía. A lo lejos, las luces de una estación que no existe se apagan una a una.</p>',
  };
})();
