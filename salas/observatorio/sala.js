/*
 * Sala 1 (gratuita): El Observatorio Olvidado
 *
 * Cadena de puzles:
 *   reloj (10:25) ──► cajón del escritorio ──► llave de latón + mapa estelar
 *   mapa (orden de constelaciones) ──► libros de la estantería ──► lente
 *   lente ──► telescopio ──► las estrellas forman el código 7294 ──► caja fuerte ──► pomo
 *   llave ──► armario ──► linterna UV ──► cuadro ──► símbolos luna · estrella · sol
 *   pomo + símbolos ──► puerta ──► ¡fuera!
 */
(function () {
  'use strict';

  const CODIGO_CAJON = '1025';
  const CODIGO_CAJA = '7294';
  const ORDEN_LIBROS = ['casiopea', 'lira', 'orion', 'cisne'];
  const SIMBOLOS = ['sol', 'luna', 'estrella', 'cometa', 'planeta'];
  const COMBINACION = ['luna', 'estrella', 'sol'];

  /* ---------- Utilidades de dibujo ---------- */
  function azar(semilla) {
    let s = semilla;
    return () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0), ((s ^ (s >>> 7)) >>> 0) / 4294967296);
  }

  function estrellasAleatorias(semilla, n, x0, y0, w, h, rmax) {
    const r = azar(semilla);
    let s = '';
    for (let i = 0; i < n; i++) {
      s += `<circle cx="${(x0 + r() * w).toFixed(1)}" cy="${(y0 + r() * h).toFixed(1)}" r="${(r() * rmax + 0.4).toFixed(2)}" fill="#fff" opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`;
    }
    return s;
  }

  // Símbolos en una caja de 40x40
  function simbolo(nombre, color) {
    const c = color;
    switch (nombre) {
      case 'sol': return `<circle cx="20" cy="20" r="7" fill="${c}"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6M8 8l4.2 4.2M27.8 27.8L32 32M8 32l4.2-4.2M27.8 12.2L32 8" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'luna': return `<path d="M26 6A14 14 0 0 0 26 34A16 16 0 0 1 26 6Z" fill="${c}"/>`;
      case 'estrella': return `<polygon points="20,4 23.5,15.2 34.3,15.4 25.7,21.9 28.8,32.1 20,26 11.2,32.1 14.3,21.9 5.7,15.4 16.5,15.2" fill="${c}"/>`;
      case 'cometa': return `<circle cx="27" cy="13" r="6" fill="${c}"/><path d="M22 18L6 34M24.5 21L13 32.5M19 15.5L7.5 27" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'planeta': return `<circle cx="20" cy="20" r="8" fill="${c}"/><ellipse cx="20" cy="20" rx="17" ry="5" fill="none" stroke="${c}" stroke-width="2.6" transform="rotate(-20 20 20)"/>`;
    }
    return '';
  }
  const svgSimbolo = (n, c) => `<svg viewBox="0 0 40 40" aria-hidden="true">${simbolo(n, c)}</svg>`;

  // Libros decorativos de la estantería de la escena
  function librosEscena() {
    const r = azar(11);
    const colores = ['#7a2e2e', '#2e4a7a', '#3d6b42', '#8a6a2e', '#5b3a6e', '#2f5a5a', '#6e4a2c', '#9a4f2a'];
    let s = '';
    [280, 370, 460, 548].forEach((base) => {
      let x = 694;
      while (x < 840) {
        const w = 10 + Math.floor(r() * 9);
        if (x + w > 846) break;
        const h = 52 + Math.floor(r() * 28);
        if (r() < 0.12) { x += w + 4; continue; } // hueco
        const col = colores[Math.floor(r() * colores.length)];
        s += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x}" y="${base - h + 8}" width="${w}" height="3" fill="#d9b66a" opacity=".5"/>`;
        x += w + 1;
      }
    });
    return s;
  }

  function marcasReloj(cx, cy, r) {
    let s = '';
    for (let i = 0; i < 12; i++) {
      s += `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy - r + (i % 3 === 0 ? 8 : 4)}" stroke="#2a2a2a" stroke-width="${i % 3 === 0 ? 2.5 : 1.5}" transform="rotate(${i * 30} ${cx} ${cy})"/>`;
    }
    return s;
  }

  // Agujas paradas a las 10:25
  const ANG_HORA = (10 + 25 / 60) * 30;
  const ANG_MIN = 25 * 6;

  /* ---------- Escena principal ---------- */
  const escena = `
<svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" aria-label="Despacho de Elena Valdés">
  <defs>
    <linearGradient id="gPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171d2d"/><stop offset="1" stop-color="#252d42"/></linearGradient>
    <pattern id="pPapel" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 0v44" stroke="#fff" stroke-opacity=".025" stroke-width="12"/><circle cx="22" cy="22" r="2" fill="#d9b66a" fill-opacity=".07"/></pattern>
    <linearGradient id="gSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a1d"/><stop offset="1" stop-color="#1c130c"/></linearGradient>
    <linearGradient id="gCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b22"/><stop offset="1" stop-color="#1d2b5c"/></linearGradient>
    <linearGradient id="gMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#704b2d"/><stop offset="1" stop-color="#4a2f1b"/></linearGradient>
    <linearGradient id="gMaderaOsc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2f1b"/><stop offset="1" stop-color="#2c1c10"/></linearGradient>
    <linearGradient id="gLaton" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecca80"/><stop offset="1" stop-color="#93702f"/></linearGradient>
    <linearGradient id="gAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#626a76"/><stop offset="1" stop-color="#2b3036"/></linearGradient>
    <radialGradient id="gLampara"><stop offset="0" stop-color="#ffd98a" stop-opacity=".38"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <radialGradient id="gLuna"><stop offset="0" stop-color="#cfd8ff" stop-opacity=".25"/><stop offset="1" stop-color="#cfd8ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="gVineta" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
    <filter id="fUV" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>

  <!-- Pared y suelo -->
  <rect width="1200" height="560" fill="url(#gPared)"/>
  <rect width="1200" height="560" fill="url(#pPapel)"/>
  <rect y="36" width="1200" height="8" fill="#0d121e" opacity=".7"/>
  <rect y="560" width="1200" height="115" fill="url(#gSuelo)"/>
  <path d="M0 592H1200M0 628H1200M0 662H1200M150 560v32M420 560v32M700 560v32M980 560v32M60 592v36M300 592v36M560 592v36M840 592v36M1100 592v36M200 628v34M480 628v34M760 628v34M1040 628v34" stroke="#000" stroke-opacity=".28"/>
  <rect y="546" width="1200" height="16" fill="#26190f"/>
  <ellipse cx="190" cy="230" rx="230" ry="220" fill="url(#gLuna)"/>
  <ellipse cx="600" cy="375" rx="210" ry="170" fill="url(#gLampara)"/>

  <!-- Alfombra -->
  <ellipse cx="560" cy="622" rx="330" ry="40" fill="#4e1a20"/>
  <ellipse cx="560" cy="622" rx="300" ry="31" fill="none" stroke="#d9b66a" stroke-opacity=".35" stroke-width="2" stroke-dasharray="7 6"/>

  <!-- Ventana -->
  <g data-hotspot="ventana" aria-label="Ventana">
    <rect x="62" y="72" width="256" height="296" rx="4" fill="#3b2817"/>
    <rect x="74" y="84" width="232" height="272" fill="url(#gCielo)"/>
    ${estrellasAleatorias(3, 45, 74, 84, 232, 220, 1.2)}
    <circle cx="252" cy="132" r="17" fill="#f3ecd0"/>
    <circle cx="261" cy="126" r="15" fill="#0a0f2b"/>
    <path d="M74 318Q140 286 200 312T306 296V356H74Z" fill="#05070f"/>
    <rect x="186" y="84" width="8" height="272" fill="#3b2817"/>
    <rect x="74" y="216" width="232" height="8" fill="#3b2817"/>
    <rect x="52" y="366" width="276" height="12" rx="2" fill="#4b301b"/>
    <path d="M40 60h40c-8 90 4 200-10 320H40Z" fill="#5c1f27"/>
    <path d="M340 60h-40c8 90-4 200 10 320h30Z" fill="#5c1f27"/>
    <rect x="34" y="54" width="312" height="8" rx="4" fill="url(#gLaton)"/>
  </g>

  <!-- Telescopio -->
  <g data-hotspot="telescopio" aria-label="Telescopio">
    <path d="M215 440L160 600M215 440L272 600M215 440L222 614" stroke="#2c1c10" stroke-width="7" stroke-linecap="round"/>
    <circle cx="215" cy="440" r="10" fill="url(#gLaton)"/>
    <g transform="rotate(-32 215 432)">
      <rect x="96" y="424" width="28" height="16" rx="3" fill="#6b5226"/>
      <rect x="120" y="418" width="190" height="28" rx="5" fill="url(#gLaton)"/>
      <rect x="168" y="416" width="8" height="32" fill="#7a5c28"/>
      <rect x="250" y="416" width="8" height="32" fill="#7a5c28"/>
      <rect x="304" y="410" width="30" height="44" rx="5" fill="#b8924a"/>
      <ellipse cx="335" cy="432" rx="5" ry="18" fill="#0c0c10" data-no="lentePuesta"/>
      <ellipse cx="335" cy="432" rx="5" ry="18" fill="#8fd0ff" data-si="lentePuesta"/>
    </g>
  </g>

  <!-- Cuadro -->
  <g data-hotspot="cuadro" aria-label="Cuadro">
    <path d="M476 92L420 122M476 92L532 122" stroke="#8a6a2e" stroke-width="1.5"/>
    <circle cx="476" cy="92" r="3" fill="url(#gLaton)"/>
    <rect x="378" y="120" width="196" height="156" fill="url(#gLaton)"/>
    <rect x="390" y="132" width="172" height="132" fill="#13204a"/>
    ${estrellasAleatorias(9, 18, 390, 132, 172, 70, 0.9)}
    <circle cx="522" cy="162" r="12" fill="#efe6c4"/>
    <path d="M390 228Q430 198 470 222T562 212V264H390Z" fill="#0b1630"/>
    <path d="M390 246Q450 230 510 248T562 240V264H390Z" fill="#060c18"/>
    <g data-si="uv" filter="url(#fUV)">
      <rect x="390" y="132" width="172" height="132" fill="#6a2cff" opacity=".18"/>
      <g transform="translate(404 170) scale(1)">${simbolo('luna', '#d6b8ff')}</g>
      <g transform="translate(456 170) scale(1)">${simbolo('estrella', '#d6b8ff')}</g>
      <g transform="translate(508 170) scale(1)">${simbolo('sol', '#d6b8ff')}</g>
    </g>
  </g>

  <!-- Reloj de pared -->
  <g data-hotspot="reloj" aria-label="Reloj de pared">
    <circle cx="770" cy="112" r="48" fill="url(#gMaderaOsc)"/>
    <circle cx="770" cy="112" r="40" fill="#efe6cf"/>
    ${marcasReloj(770, 112, 40)}
    <line x1="770" y1="112" x2="770" y2="90" stroke="#1d1d1d" stroke-width="4" stroke-linecap="round" transform="rotate(${ANG_HORA} 770 112)"/>
    <line x1="770" y1="112" x2="770" y2="80" stroke="#1d1d1d" stroke-width="2.5" stroke-linecap="round" transform="rotate(${ANG_MIN} 770 112)"/>
    <circle cx="770" cy="112" r="3.5" fill="url(#gLaton)"/>
  </g>

  <!-- Escritorio -->
  <g data-hotspot="escritorio" aria-label="Escritorio">
    <rect x="366" y="418" width="18" height="142" fill="url(#gMaderaOsc)"/>
    <rect x="616" y="418" width="18" height="142" fill="url(#gMaderaOsc)"/>
    <rect x="360" y="412" width="280" height="76" fill="url(#gMadera)"/>
    <rect x="345" y="398" width="310" height="18" rx="3" fill="#7a5233"/>
    <rect x="440" y="424" width="120" height="50" rx="3" fill="#5a3a22" stroke="#2c1c10" stroke-width="2"/>
    <rect x="485" y="434" width="30" height="6" rx="3" fill="url(#gLaton)"/>
    <g data-no="cajon">
      <path d="M494 454v-5a6 6 0 0 1 12 0v5" stroke="#a7adb4" stroke-width="2.5" fill="none"/>
      <rect x="489" y="453" width="22" height="16" rx="2" fill="#80868d"/>
      <rect x="528" y="428" width="24" height="22" fill="#f2d65c" transform="rotate(7 540 439)"/>
    </g>
    <g data-si="cajon">
      <rect x="432" y="470" width="136" height="16" fill="#2c1c10"/>
      <rect x="432" y="484" width="136" height="6" fill="#5a3a22"/>
    </g>
    <!-- Objetos sobre la mesa -->
    <rect x="372" y="382" width="54" height="8" fill="#2e4a7a"/>
    <rect x="376" y="374" width="48" height="8" fill="#7a2e2e"/>
    <rect x="370" y="390" width="58" height="8" fill="#3d6b42"/>
    <rect x="448" y="390" width="70" height="8" fill="#e9dcc0" transform="rotate(-4 483 394)"/>
    <path d="M532 398h14v-10h-14z" fill="#1a1a22"/>
    <path d="M544 390l18-26" stroke="#ddd" stroke-width="1.5"/>
    <ellipse cx="602" cy="396" rx="22" ry="5" fill="url(#gLaton)"/>
    <path d="M602 396L592 352" stroke="#93702f" stroke-width="4"/>
    <path d="M566 354h52l-10-24h-32z" fill="#2f5a3a"/>
    <ellipse cx="592" cy="355" rx="24" ry="3" fill="#ffe7a8" opacity=".8"/>
  </g>

  <!-- Estantería -->
  <g data-hotspot="estanteria" aria-label="Estantería">
    <rect x="680" y="186" width="180" height="374" fill="url(#gMaderaOsc)"/>
    <rect x="690" y="196" width="160" height="354" fill="#170f09"/>
    ${librosEscena()}
    <rect x="686" y="280" width="168" height="8" fill="#6e4a2c"/>
    <rect x="686" y="370" width="168" height="8" fill="#6e4a2c"/>
    <rect x="686" y="460" width="168" height="8" fill="#6e4a2c"/>
    <rect x="686" y="546" width="168" height="8" fill="#6e4a2c"/>
    <g data-si="estanteria">
      <rect x="745" y="318" width="54" height="50" fill="#050302" stroke="url(#gLaton)" stroke-width="2"/>
      <polygon points="745,318 733,312 733,372 745,368" fill="#3d2414"/>
    </g>
    <rect x="676" y="178" width="188" height="10" rx="2" fill="#5a3a22"/>
  </g>

  <!-- Armario bajo -->
  <g data-hotspot="armario" aria-label="Armario bajo">
    <rect x="878" y="418" width="122" height="142" fill="url(#gMadera)"/>
    <rect x="872" y="410" width="134" height="10" rx="2" fill="#7a5233"/>
    <g data-no="armario">
      <rect x="886" y="428" width="51" height="122" fill="none" stroke="#3a2414" stroke-width="2"/>
      <rect x="941" y="428" width="51" height="122" fill="none" stroke="#3a2414" stroke-width="2"/>
      <circle cx="939" cy="484" r="5" fill="url(#gLaton)"/>
      <rect x="937.6" y="484" width="2.8" height="8" fill="#1a1008"/>
    </g>
    <g data-si="armario">
      <rect x="886" y="428" width="106" height="122" fill="#0f0905"/>
      <polygon points="886,428 864,420 864,560 886,550" fill="#5a3a22"/>
      <rect x="886" y="488" width="106" height="4" fill="#3a2414"/>
    </g>
  </g>

  <!-- Caja fuerte -->
  <g data-hotspot="caja" aria-label="Caja fuerte">
    <rect x="898" y="336" width="84" height="74" rx="4" fill="url(#gAcero)"/>
    <rect x="906" y="344" width="68" height="58" rx="3" fill="none" stroke="#1d2126" stroke-width="2"/>
    <g fill="#1d2126">
      <rect x="914" y="356" width="7" height="6"/><rect x="924" y="356" width="7" height="6"/><rect x="934" y="356" width="7" height="6"/>
      <rect x="914" y="366" width="7" height="6"/><rect x="924" y="366" width="7" height="6"/><rect x="934" y="366" width="7" height="6"/>
      <rect x="914" y="376" width="7" height="6"/><rect x="924" y="376" width="7" height="6"/><rect x="934" y="376" width="7" height="6"/>
    </g>
    <circle cx="958" cy="378" r="9" fill="#23272d" stroke="#8b9096" stroke-width="2"/>
    <circle cx="958" cy="354" r="3" fill="#e04848" data-no="caja"/>
    <circle cx="958" cy="354" r="3" fill="#48e07a" data-si="caja"/>
  </g>

  <!-- Puerta -->
  <g data-hotspot="puerta" aria-label="Puerta">
    <rect x="1018" y="118" width="154" height="442" fill="#2a1c12"/>
    <rect x="1030" y="130" width="130" height="430" fill="url(#gMadera)"/>
    <rect x="1046" y="148" width="98" height="150" fill="none" stroke="#3a2414" stroke-width="3"/>
    <rect x="1046" y="390" width="98" height="150" fill="none" stroke="#3a2414" stroke-width="3"/>
    <circle cx="1054" cy="340" r="6" fill="#120b06" data-no="pomo"/>
    <g data-si="pomo"><circle cx="1054" cy="340" r="12" fill="url(#gLaton)"/><circle cx="1050" cy="336" r="4" fill="#fff4d0" opacity=".5"/></g>
    <rect x="1078" y="312" width="58" height="22" rx="4" fill="url(#gLaton)"/>
    <circle cx="1090" cy="323" r="5" fill="#3a2414"/><circle cx="1107" cy="323" r="5" fill="#3a2414"/><circle cx="1124" cy="323" r="5" fill="#3a2414"/>
  </g>

  <rect width="1200" height="675" fill="url(#gVineta)" pointer-events="none"/>
</svg>`;

  /* ---------- Vistas de detalle ---------- */
  function vistaReloj() {
    const cx = 150, cy = 150, r = 120;
    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      nums += `<text x="${(cx + Math.cos(a) * 95).toFixed(1)}" y="${(cy + Math.sin(a) * 95 + 9).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#2a2a2a">${i}</text>`;
    }
    return `<svg class="vista" viewBox="0 0 300 300" style="max-width:300px;margin:0 auto 1rem" role="img" aria-label="Reloj parado">
      <circle cx="${cx}" cy="${cy}" r="${r + 18}" fill="#3a2414"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#efe6cf"/>
      ${marcasReloj(cx, cy, r)}
      ${nums}
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 58}" stroke="#1d1d1d" stroke-width="9" stroke-linecap="round" transform="rotate(${ANG_HORA} ${cx} ${cy})"/>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 92}" stroke="#1d1d1d" stroke-width="5" stroke-linecap="round" transform="rotate(${ANG_MIN} ${cx} ${cy})"/>
      <circle cx="${cx}" cy="${cy}" r="7" fill="#b8924a"/>
    </svg>`;
  }

  function vistaMapa() {
    const tinta = '#4a3a28';
    const constelacion = (puntos, lineas, etiqueta, ex, ey) => {
      let s = lineas.map(([a, b]) => `<line x1="${puntos[a][0]}" y1="${puntos[a][1]}" x2="${puntos[b][0]}" y2="${puntos[b][1]}" stroke="${tinta}" stroke-width="1.2" stroke-dasharray="3 2"/>`).join('');
      s += puntos.map(([x, y, g]) => `<circle cx="${x}" cy="${y}" r="${g ? 4.5 : 3}" fill="${tinta}"/>`).join('');
      s += `<text x="${ex}" y="${ey}" font-family="Georgia, serif" font-size="15" fill="${tinta}">${etiqueta}</text>`;
      return s;
    };
    return `<svg class="vista" viewBox="0 0 440 320" role="img" aria-label="Mapa estelar con cuatro constelaciones numeradas">
      <rect width="440" height="320" rx="6" fill="#e9dcc0"/>
      <rect x="10" y="10" width="420" height="300" rx="4" fill="none" stroke="#b8a580" stroke-width="2"/>
      <text x="220" y="40" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="${tinta}">Diario de observación — E. V.</text>
      ${constelacion([[40, 95], [65, 72], [88, 98], [112, 70], [138, 92]], [[0, 1], [1, 2], [2, 3], [3, 4]], 'I · Casiopea', 40, 130)}
      ${constelacion([[230, 70, 1], [242, 92], [258, 94], [253, 122], [237, 120]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]], 'II · Lira', 222, 148)}
      ${constelacion([[335, 65, 1], [395, 72], [355, 110], [365, 112], [375, 114], [338, 158], [398, 154, 1]], [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]], 'III · Orión', 330, 185)}
      ${constelacion([[95, 200], [95, 285], [55, 232], [135, 242], [95, 237, 1]], [[0, 4], [4, 1], [2, 4], [4, 3]], 'IV · Cisne', 60, 305)}
      ${constelacion([[220, 220], [245, 210], [270, 228], [290, 255], [320, 250], [345, 268]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]], 'Draco', 196, 256)}
      <text x="410" y="300" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#7a6648">«Cada noche, en su orden.»</text>
    </svg>`;
  }

  // Dígitos de 5x7 formados por estrellas
  const DIGITOS = {
    7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
    9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
    4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  };
  function vistaTelescopio() {
    const r = azar(42);
    let estrellas = estrellasAleatorias(5, 170, 0, 0, 400, 400, 1.1);
    const paso = 11, hueco = 20, anchoDig = 4 * paso;
    const total = CODIGO_CAJA.length * anchoDig + (CODIGO_CAJA.length - 1) * hueco;
    let x0 = 200 - total / 2;
    for (const ch of CODIGO_CAJA) {
      DIGITOS[ch].forEach((fila, f) => {
        [...fila].forEach((v, c) => {
          if (v !== '1') return;
          const x = x0 + c * paso + (r() - 0.5) * 3, y = 165 + f * paso + (r() - 0.5) * 3;
          estrellas += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6 + r() * 1.2).toFixed(2)}" fill="#fff8e0" filter="url(#brillo)"/>`;
        });
      });
      x0 += anchoDig + hueco;
    }
    return `<svg class="vista" viewBox="0 0 400 400" style="max-width:420px;margin:0 auto 1rem;background:#000;border-radius:50%" role="img" aria-label="Cielo a través del telescopio">
      <defs>
        <radialGradient id="cieloT"><stop offset="0" stop-color="#16214d"/><stop offset=".85" stop-color="#060a1c"/><stop offset="1" stop-color="#000"/></radialGradient>
        <filter id="brillo" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <clipPath id="ocular"><circle cx="200" cy="200" r="190"/></clipPath>
      </defs>
      <g clip-path="url(#ocular)">
        <rect width="400" height="400" fill="url(#cieloT)"/>
        <g transform="rotate(-9 200 200)">${estrellas}</g>
      </g>
      <circle cx="200" cy="200" r="190" fill="none" stroke="#000" stroke-width="14" opacity=".7"/>
    </svg>`;
  }

  function vistaCuadro(uv) {
    return `<svg class="vista" viewBox="0 0 400 300" role="img" aria-label="Cuadro de un paisaje nocturno">
      <defs><filter id="fUV2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <rect width="400" height="300" fill="#b8924a"/>
      <rect x="18" y="18" width="364" height="264" fill="#13204a"/>
      ${estrellasAleatorias(9, 40, 18, 18, 364, 140, 1.4)}
      <circle cx="320" cy="80" r="24" fill="#efe6c4"/>
      <path d="M18 200Q100 140 180 190T382 170V282H18Z" fill="#0b1630"/>
      <path d="M18 236Q130 206 250 240T382 226V282H18Z" fill="#060c18"/>
      <text x="370" y="272" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#8a7a5a">E. Valdés</text>
      ${uv ? `<g filter="url(#fUV2)">
        <rect x="18" y="18" width="364" height="264" fill="#6a2cff" opacity=".22"/>
        <text x="200" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#e2ccff">I · II · III</text>
        <g transform="translate(70 92) scale(1.9)">${simbolo('luna', '#e2ccff')}</g>
        <g transform="translate(162 92) scale(1.9)">${simbolo('estrella', '#e2ccff')}</g>
        <g transform="translate(254 92) scale(1.9)">${simbolo('sol', '#e2ccff')}</g>
      </g>` : ''}
    </svg>`;
  }

  /* ---------- Objetos del inventario ---------- */
  const objetos = {
    llave: {
      nombre: 'Llave de latón',
      descripcion: 'Una llave pequeña y antigua. Tiene grabada una «A».',
      icono: `<svg viewBox="0 0 48 48"><circle cx="14" cy="24" r="8" fill="none" stroke="#d9b66a" stroke-width="4"/><path d="M22 24h20M36 24v7M41 24v5" stroke="#d9b66a" stroke-width="4" stroke-linecap="round"/></svg>`,
    },
    mapa: {
      nombre: 'Mapa estelar',
      descripcion: 'Una hoja del diario de observación de Elena. Hay constelaciones numeradas con cuidado.',
      icono: `<svg viewBox="0 0 48 48"><path d="M8 10l10-3 12 4 10-3v30l-10 3-12-4-10 3z" fill="#e9dcc0"/><path d="M18 7v30M30 11v30" stroke="#b8a580"/><circle cx="13" cy="18" r="1.6" fill="#4a3a28"/><circle cx="24" cy="24" r="1.6" fill="#4a3a28"/><circle cx="35" cy="17" r="1.6" fill="#4a3a28"/><path d="M13 18l11 6 11-7" stroke="#4a3a28" stroke-width="1" stroke-dasharray="2 1.5" fill="none"/></svg>`,
      vista: vistaMapa,
    },
    lente: {
      nombre: 'Lente de telescopio',
      descripcion: 'Una lente pulida, grande y pesada. Parece del tamaño exacto de un objetivo.',
      icono: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#8fd0ff" opacity=".6" stroke="#b8924a" stroke-width="4"/><path d="M15 17a12 12 0 0 1 8-6" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`,
    },
    linterna: {
      nombre: 'Linterna UV',
      descripcion: 'Una linterna de luz ultravioleta. Al encenderla emite un tenue brillo violeta.',
      icono: `<svg viewBox="0 0 48 48"><path d="M30 8l10 10-4 4-10-10z" fill="#b48cff" opacity=".5"/><rect x="10" y="18" width="22" height="10" rx="3" fill="#3d4456" transform="rotate(-45 21 23)"/><rect x="24" y="12" width="9" height="13" rx="2" fill="#2a2f3d" transform="rotate(-45 28.5 18.5)"/><circle cx="34" cy="14" r="3" fill="#d6b8ff"/></svg>`,
    },
    pomo: {
      nombre: 'Pomo de bronce',
      descripcion: 'El pomo de una puerta. En la base tiene grabado: «Despacho».',
      icono: `<svg viewBox="0 0 48 48"><rect x="20" y="26" width="8" height="14" rx="2" fill="#93702f"/><circle cx="24" cy="20" r="12" fill="#d9b66a"/><circle cx="20" cy="16" r="4" fill="#fff4d0" opacity=".5"/></svg>`,
    },
  };

  /* ---------- Interacciones ---------- */
  const hotspots = {
    ventana: {
      accion: (api) => api.mensaje('La noche está despejada. Perfecta para observar las estrellas… si el telescopio funcionara.'),
    },

    reloj: {
      accion: (api) => api.abrir('Reloj de pared', vistaReloj() + '<p class="descripcion">El reloj está parado. Nadie le ha dado cuerda en años, pero alguien quiso que no se olvidara esta hora.</p>'),
    },

    escritorio: {
      accion: (api) => {
        if (api.flag('cajon')) return api.mensaje('El cajón del escritorio está abierto y vacío. Sobre la mesa solo quedan libros de astronomía y un tintero seco.');
        api.teclado({
          titulo: 'Cajón del escritorio',
          texto: `<div class="nota">«El día que te fuiste,<br>el tiempo se detuvo.»<br><span style="float:right">— E.</span><br></div>
                  <p class="descripcion centrar">El cajón tiene un candado de 4 dígitos.</p>`,
          correcto: CODIGO_CAJON,
          alAcertar: () => {
            api.set('cajon');
            api.anadir('llave');
            api.anadir('mapa');
            api.mensaje('¡Clic! El cajón se abre. Dentro hay una <b>llave de latón</b> y un <b>mapa estelar</b> doblado. Puedes examinarlos desde el inventario.');
          },
        });
      },
    },

    estanteria: {
      accion: (api) => {
        if (api.flag('estanteria')) return api.mensaje('El compartimento secreto de la estantería está vacío.');
        const libros = [
          { id: 'orion', t: 'Orión', c: '#7a2e2e', h: 190 },
          { id: 'draco', t: 'Draco', c: '#3d6b42', h: 170 },
          { id: 'lira', t: 'Lira', c: '#2e4a7a', h: 182 },
          { id: 'casiopea', t: 'Casiopea', c: '#5b3a6e', h: 196 },
          { id: 'perseo', t: 'Perseo', c: '#8a6a2e', h: 176 },
          { id: 'cisne', t: 'Cisne', c: '#2f5a5a', h: 186 },
        ];
        const html = `<p class="descripcion">En la balda del medio hay seis libros con nombres de constelaciones. Uno de ellos se mueve un poco al tocarlo… como una palanca.</p>
          <div class="libros">${libros.map((l) => `<button type="button" class="libro" data-l="${l.id}" style="background:${l.c};height:${l.h}px">${l.t}</button>`).join('')}</div>
          <p class="descripcion centrar" id="libros-estado">Pulsa los libros para empujarlos.</p>`;
        api.abrir('Estantería', html, (c) => {
          let pulsados = [];
          let bloqueado = false;
          const estado = c.querySelector('#libros-estado');
          c.querySelectorAll('.libro').forEach((b) => {
            b.onclick = () => {
              if (bloqueado || b.classList.contains('pulsado')) return;
              b.classList.add('pulsado');
              api.sonido('dial');
              pulsados.push(b.dataset.l);
              const i = pulsados.length - 1;
              if (pulsados[i] !== ORDEN_LIBROS[i]) {
                bloqueado = true;
                estado.textContent = 'Se oye un chasquido y los libros vuelven a su sitio.';
                api.sonido('error');
                setTimeout(() => {
                  c.querySelectorAll('.libro').forEach((x) => x.classList.remove('pulsado'));
                  pulsados = [];
                  bloqueado = false;
                }, 700);
                return;
              }
              estado.textContent = pulsados.length === 1 ? 'El libro se hunde con un leve clic…' : `Clic… (${pulsados.length})`;
              if (pulsados.length === ORDEN_LIBROS.length) {
                bloqueado = true;
                api.sonido('exito');
                setTimeout(() => {
                  api.cerrar();
                  api.set('estanteria');
                  api.anadir('lente');
                  api.mensaje('Un panel de la estantería se desliza y deja a la vista un hueco. Dentro, envuelta en terciopelo, hay una <b>lente de telescopio</b>.');
                }, 600);
              }
            };
          });
        });
      },
    },

    armario: {
      usa: ['llave'],
      accion: (api) => {
        if (api.flag('armario')) return api.mensaje('El armario está vacío, salvo por unas cajas de placas fotográficas antiguas.');
        if (api.usando('llave')) {
          api.set('armario');
          api.quitar('llave');
          api.anadir('linterna');
          return api.mensaje('La llave encaja. Dentro del armario encuentras una <b>linterna UV</b> y una nota: «Lo que pinto de día, solo se ve de noche».');
        }
        api.mensaje('El armario está cerrado con llave. La cerradura es pequeña y de latón.');
      },
    },

    telescopio: {
      usa: ['lente'],
      accion: (api) => {
        if (api.usando('lente')) {
          api.set('lentePuesta');
          api.quitar('lente');
          return api.mensaje('Encajas la lente en el objetivo del telescopio. Encaja a la perfección. Ahora sí podrás mirar.');
        }
        if (!api.flag('lentePuesta')) return api.mensaje('Un telescopio refractor de latón, apuntando al cielo. Le falta la lente del objetivo: así no se ve nada.');
        api.abrir('A través del telescopio', vistaTelescopio() + '<p class="descripcion">Ajustas el enfoque. Algunas estrellas brillan más que las demás… y no parecen estar colocadas al azar.</p>');
      },
    },

    caja: {
      accion: (api) => {
        if (api.flag('caja')) return api.mensaje('La caja fuerte está abierta y vacía.');
        api.teclado({
          titulo: 'Caja fuerte',
          texto: '<p class="descripcion centrar">Una caja fuerte con teclado. En la puerta hay una placa grabada:<br><i>«Mi código está escrito en el cielo.»</i></p>',
          correcto: CODIGO_CAJA,
          alAcertar: () => {
            api.set('caja');
            api.anadir('pomo');
            api.mensaje('La luz se pone verde y la caja fuerte se abre. Dentro solo hay un <b>pomo de bronce</b>… ¡el de la puerta!');
          },
        });
      },
    },

    cuadro: {
      usa: ['linterna'],
      accion: (api) => {
        if (api.usando('linterna') && !api.flag('uv')) {
          api.set('uv');
          return api.abrir('Cuadro bajo luz ultravioleta', vistaCuadro(true) + '<p class="descripcion">Al iluminar el cuadro con la linterna UV aparecen tres símbolos pintados con tinta invisible, numerados en orden.</p>');
        }
        if (api.flag('uv')) return api.abrir('Cuadro', vistaCuadro(true) + '<p class="descripcion">Los símbolos de tinta invisible siguen brillando débilmente.</p>');
        api.abrir('Cuadro', vistaCuadro(false) + '<p class="descripcion">Un paisaje nocturno firmado por Elena Valdés. La pintura tiene zonas con un brillo extraño, como si estuviera retocada.</p>');
      },
    },

    puerta: {
      usa: ['pomo'],
      accion: (api) => {
        if (!api.flag('pomo')) {
          if (api.usando('pomo')) {
            api.set('pomo');
            api.quitar('pomo');
            return api.mensaje('Encajas el pomo en la puerta. Ahora solo queda la cerradura de tres diales con símbolos.');
          }
          return api.mensaje('La puerta está cerrada. ¡Ni siquiera tiene pomo, solo un agujero! Además tiene una cerradura con tres diales.');
        }
        const pos = [0, 0, 0];
        const html = `<p class="descripcion centrar">Tres diales de latón con símbolos celestes. Gíralos y prueba a abrir.</p>
          <div class="diales">${pos.map((_, i) => `<div class="dial"><button type="button" class="flecha" data-d="${i}" aria-label="Girar dial ${i + 1}">▲</button><div class="cara" id="dial-${i}"></div></div>`).join('')}</div>
          <div class="centrar"><button type="button" class="btn" id="abrir-puerta">Girar el pomo</button></div>
          <p class="descripcion centrar" id="puerta-estado"></p>`;
        api.abrir('Puerta', html, (c) => {
          const pinta = () => pos.forEach((p, i) => {
            const cara = c.querySelector('#dial-' + i);
            cara.innerHTML = svgSimbolo(SIMBOLOS[p], '#2c1c10');
            cara.setAttribute('aria-label', SIMBOLOS[p]);
          });
          c.querySelectorAll('[data-d]').forEach((b) => {
            b.onclick = () => { const i = +b.dataset.d; pos[i] = (pos[i] + 1) % SIMBOLOS.length; api.sonido('dial'); pinta(); };
          });
          c.querySelector('#abrir-puerta').onclick = () => {
            const ok = pos.every((p, i) => SIMBOLOS[p] === COMBINACION[i]);
            const est = c.querySelector('#puerta-estado');
            if (!ok) { est.textContent = 'El pomo no cede. La combinación no es correcta.'; api.sonido('error'); return; }
            api.sonido('exito');
            est.textContent = 'Clac. La cerradura cede…';
            c.querySelector('#abrir-puerta').disabled = true;
            setTimeout(() => {
              api.cerrar();
              api.mensaje('La puerta se abre con un crujido. Aire fresco. ¡Lo has conseguido!');
              api.ganar();
            }, 700);
          };
          pinta();
        });
      },
    },
  };

  /* ---------- Pistas por etapas ---------- */
  const etapas = [
    {
      id: 'cajon', hecho: (a) => a.flag('cajon'),
      pistas: [
        'El escritorio tiene un cajón con candado de 4 dígitos. Lee bien la nota pegada: habla de cuándo «el tiempo se detuvo».',
        '¿Hay algo en la sala que se haya parado? Mira el reloj de pared.',
        'El reloj marca las 10:25. El código del cajón es <b>1025</b>.',
      ],
    },
    {
      id: 'libros', hecho: (a) => a.flag('estanteria'), disponible: (a) => a.flag('cajon'),
      pistas: [
        'Examina el mapa estelar del inventario. Algunas constelaciones están numeradas… y en la estantería hay libros con esos nombres.',
        'Empuja los libros siguiendo los números romanos del mapa. Draco y Perseo no están numerados.',
        'El orden es: <b>Casiopea, Lira, Orión, Cisne</b>.',
      ],
    },
    {
      id: 'lente', hecho: (a) => a.flag('lentePuesta'), disponible: (a) => a.tiene('lente'),
      pistas: [
        'A uno de los aparatos de la sala le falta una pieza del tamaño de esa lente.',
        'Selecciona la lente en el inventario y pulsa sobre el telescopio.',
      ],
    },
    {
      id: 'caja', hecho: (a) => a.flag('caja'), disponible: (a) => a.flag('lentePuesta'),
      pistas: [
        'La caja fuerte dice que su código «está escrito en el cielo». Mira por el telescopio.',
        'Las estrellas más brillantes que ves por el telescopio forman cuatro números.',
        'El código de la caja fuerte es <b>7294</b>.',
      ],
    },
    {
      id: 'armario', hecho: (a) => a.flag('armario'), disponible: (a) => a.flag('cajon'),
      pistas: [
        'La llave de latón es pequeña. Busca una cerradura de su tamaño.',
        'Selecciona la llave en el inventario y pulsa sobre el armario bajo, junto a la estantería.',
      ],
    },
    {
      id: 'cuadro', hecho: (a) => a.flag('uv'), disponible: (a) => a.flag('armario'),
      pistas: [
        '«Lo que pinto de día, solo se ve de noche.» ¿Quién pintaba en esta sala?',
        'Selecciona la linterna UV y pulsa sobre el cuadro.',
      ],
    },
    {
      id: 'pomo', hecho: (a) => a.flag('pomo'), disponible: (a) => a.flag('caja'),
      pistas: [
        'A la puerta le falta algo para poder abrirla.',
        'Selecciona el pomo de bronce y pulsa sobre la puerta.',
      ],
    },
    {
      id: 'puerta', hecho: () => false, disponible: (a) => a.flag('pomo') && a.flag('uv'),
      pistas: [
        'Los diales de la puerta tienen símbolos celestes. ¿Dónde has visto símbolos numerados?',
        'El cuadro bajo luz UV muestra el orden: I, II, III.',
        'La combinación es <b>luna, estrella, sol</b>.',
      ],
    },
    {
      id: 'puerta-sin-uv', hecho: () => false, disponible: (a) => a.flag('pomo'),
      pistas: [
        'La puerta necesita una combinación de tres símbolos. Te falta descubrirla: ¿has encontrado ya todo lo que hay en el armario bajo?',
      ],
    },
  ];

  window.SALA = {
    id: 'observatorio',
    titulo: 'El Observatorio Olvidado',
    subtitulo: 'Sala gratuita · 15 minutos · Dificultad fácil',
    ambiente: 'noche',
    sonidoFinal: 'puerta',
    duracion: 15 * 60,
    tresEstrellas: 10 * 60,
    escena,
    objetos,
    hotspots,
    etapas,
    intro: `<p>Hace treinta años, la astrónoma <b>Elena Valdés</b> desapareció sin dejar rastro. Su despacho en lo alto del observatorio quedó cerrado desde entonces.</p>
            <p>Esta noche has conseguido colarte para descubrir qué escondía… pero la puerta se ha cerrado a tu espalda. El vigilante hace su ronda en <b>15 minutos</b>.</p>`,
    mensajeInicial: 'La puerta se cierra de golpe a tu espalda. El despacho huele a polvo y a papel viejo. Echa un vistazo: pulsa sobre cualquier cosa que te llame la atención.',
    textoFinal: '<p>Sales al pasillo con el diario de Elena bajo el brazo. Entre sus páginas, una última anotación: «Si has llegado hasta aquí, sigue las estrellas». Parece que esta historia no ha hecho más que empezar…</p>',
  };
})();
