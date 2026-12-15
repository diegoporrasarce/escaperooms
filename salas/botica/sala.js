/*
 * Sala 2 (gratuita): La Botica del Alquimista
 *
 * Cadena de puzles:
 *   balanza (pesas IV · I · VII) ──► cajón del mostrador 417 ──► yesquero
 *   vidriera (PLUMBUM, FERRUM, AURUM, ARGENTUM) + recetario (metal ↔ planeta)
 *        ──► cofre: Saturno, Marte, Sol, Luna ──► receta + frasco vacío
 *   yesquero ──► chimenea encendida
 *   receta ──► caldero: Sal, Sal, Azufre, Azufre, Azufre, Mercurio ──► frasco ──► elixir
 *   estantería de frascos ──► pergamino en blanco
 *   elixir + pergamino (combinar) ──► palabra AZOTH ──► puerta
 */
(function () {
  'use strict';

  const CODIGO_CAJON = '417';
  const PLANETAS = [
    { id: 'saturno', nombre: 'Saturno', g: '♄' },
    { id: 'jupiter', nombre: 'Júpiter', g: '♃' },
    { id: 'marte', nombre: 'Marte', g: '♂︎' },
    { id: 'sol', nombre: 'Sol', g: '☉' },
    { id: 'venus', nombre: 'Venus', g: '♀︎' },
    { id: 'mercurio', nombre: 'Mercurio', g: '☿' },
    { id: 'luna', nombre: 'Luna', g: '☽' },
  ];
  const COMBINACION_COFRE = ['saturno', 'marte', 'sol', 'luna'];
  const INGREDIENTES = [
    { id: 'sal', nombre: 'Sal', color: '#f2efe6' },
    { id: 'azufre', nombre: 'Azufre', color: '#e8cf3a' },
    { id: 'mercurio', nombre: 'Mercurio', color: '#b9c2cc' },
    { id: 'vitriolo', nombre: 'Vitriolo', color: '#3a8fd9' },
    { id: 'agua', nombre: 'Agua de rosas', color: '#f0a8c0' },
  ];
  const RECETA = ['sal', 'sal', 'azufre', 'azufre', 'azufre', 'mercurio'];
  const PALABRA = 'AZOTH';

  const frasco = (color, w = 40) => `<svg viewBox="0 0 40 52" width="${w}" aria-hidden="true">
    <rect x="13" y="2" width="14" height="6" rx="2" fill="#7a5233"/>
    <path d="M15 8h10v8c8 3 12 9 12 17a17 17 0 0 1-34 0c0-8 4-14 12-17z" fill="#cfe3e8" fill-opacity=".25" stroke="#cfe3e8" stroke-opacity=".6"/>
    <path d="M5 32h30a15 15 0 0 1-30 0z" fill="${color}"/></svg>`;

  /* ---------- Escena ---------- */
  function frascosEscena() {
    const colores = ['#7a2e8a', '#2e8a5a', '#c9402e', '#e8cf3a', '#3a8fd9', '#d98a2e', '#a0d9c0', '#8a2e3a'];
    let s = '', k = 0;
    [200, 300, 400, 500].forEach((base) => {
      for (let x = 58; x < 250; x += 34) {
        const c = colores[k++ % colores.length];
        const h = 34 + ((k * 7) % 3) * 8;
        s += `<rect x="${x + 8}" y="${base - h - 8}" width="10" height="7" rx="2" fill="#7a5233"/>
              <rect x="${x}" y="${base - h}" width="26" height="${h}" rx="7" fill="#cfe3e8" fill-opacity=".18" stroke="#cfe3e8" stroke-opacity=".35"/>
              <rect x="${x + 2}" y="${base - h * 0.6}" width="22" height="${h * 0.6 - 2}" rx="5" fill="${c}" opacity=".85"/>
              <rect x="${x + 5}" y="${base - h + 8}" width="16" height="7" fill="#efe2c2" opacity=".8"/>`;
      }
    });
    return s;
  }

  const escena = `
<svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" aria-label="La botica del maestro Tomás de Arcos">
  <defs>
    <linearGradient id="bPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a221d"/><stop offset="1" stop-color="#3a2e25"/></linearGradient>
    <pattern id="bPiedra" width="80" height="44" patternUnits="userSpaceOnUse"><rect width="80" height="44" fill="none"/><path d="M0 43.5h80M40 0v22M0 22h80M20 22v22M60 22v22" stroke="#000" stroke-opacity=".22" stroke-width="2"/></pattern>
    <linearGradient id="bSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3424"/><stop offset="1" stop-color="#21160e"/></linearGradient>
    <linearGradient id="bMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e4a2c"/><stop offset="1" stop-color="#432a17"/></linearGradient>
    <linearGradient id="bLaton" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecca80"/><stop offset="1" stop-color="#93702f"/></linearGradient>
    <linearGradient id="bRayo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".22"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></linearGradient>
    <radialGradient id="bFuego"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="bVineta" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
    <style>
      .llama { transform-origin: 610px 540px; animation: llama .5s ease-in-out infinite alternate; }
      @keyframes llama { to { transform: scale(1.06, .92); } }
      .burbuja { animation: burbuja 1.6s ease-in infinite; }
      @keyframes burbuja { from { transform: translateY(0); opacity: .9; } to { transform: translateY(-26px); opacity: 0; } }
    </style>
  </defs>

  <rect width="1200" height="560" fill="url(#bPared)"/>
  <rect width="1200" height="560" fill="url(#bPiedra)"/>
  <rect y="560" width="1200" height="115" fill="url(#bSuelo)"/>
  <path d="M0 594H1200M0 632H1200M100 560v34M380 560v34M760 560v34M1060 560v34M240 594v38M620 594v38M900 594v38" stroke="#000" stroke-opacity=".3"/>
  <path d="M320 270L270 560H520L450 270Z" fill="url(#bRayo)"/>
  <ellipse cx="610" cy="470" rx="280" ry="220" fill="url(#bFuego)" data-si="fuego"/>

  <!-- Estantería de frascos -->
  <g data-hotspot="frascos" aria-label="Estantería de frascos">
    <rect x="38" y="100" width="232" height="460" fill="url(#bMadera)"/>
    <rect x="48" y="110" width="212" height="440" fill="#1c130c"/>
    ${frascosEscena()}
    <rect x="44" y="200" width="220" height="9" fill="#7a5233"/>
    <rect x="44" y="300" width="220" height="9" fill="#7a5233"/>
    <rect x="44" y="400" width="220" height="9" fill="#7a5233"/>
    <rect x="44" y="500" width="220" height="9" fill="#7a5233"/>
    <rect x="32" y="92" width="244" height="12" rx="2" fill="#5a3a22"/>
  </g>

  <!-- Vidriera -->
  <g data-hotspot="vidriera" aria-label="Vidriera">
    <path d="M302 276V128A78 78 0 0 1 458 128V276Z" fill="#2a1c12"/>
    <clipPath id="bArco"><path d="M312 268V130A68 68 0 0 1 448 130V268Z"/></clipPath>
    <g clip-path="url(#bArco)">
      <rect x="312" y="60" width="34" height="210" fill="#8a8f96"/>
      <rect x="346" y="60" width="34" height="210" fill="#a5532e"/>
      <rect x="380" y="60" width="34" height="210" fill="#e0ad3e"/>
      <rect x="414" y="60" width="34" height="210" fill="#d6dde4"/>
      <path d="M346 60v210M380 60v210M414 60v210M312 160h136M312 210h136" stroke="#1a120b" stroke-width="3"/>
      <rect x="312" y="60" width="136" height="210" fill="#fff" opacity=".12"/>
    </g>
    <rect x="296" y="274" width="168" height="10" rx="2" fill="#5a4a3e"/>
  </g>

  <!-- Atril con recetario -->
  <g data-hotspot="recetario" aria-label="Atril con recetario">
    <path d="M385 440V556M360 560h50" stroke="#432a17" stroke-width="8" stroke-linecap="round"/>
    <path d="M335 438L435 418L440 446L340 466Z" fill="#5a3a22"/>
    <path d="M340 432L386 422L388 446L342 456Z" fill="#efe2c2"/>
    <path d="M386 422L432 412L436 436L388 446Z" fill="#e6d6b0"/>
    <path d="M348 438l30-6M349 444l30-6M392 428l30-6M393 434l30-6" stroke="#6b5a44" stroke-width="1.2"/>
  </g>

  <!-- Chimenea y caldero -->
  <g data-hotspot="chimenea" aria-label="Chimenea y caldero">
    <rect x="470" y="226" width="280" height="334" fill="#4d4038"/>
    <rect x="470" y="226" width="280" height="334" fill="url(#bPiedra)"/>
    <rect x="454" y="206" width="312" height="24" rx="3" fill="#5e5047"/>
    <path d="M520 560V350A90 70 0 0 1 700 350V560Z" fill="#0e0907"/>
    <path d="M560 548l40-14 40 12 30-4" stroke="#3b2414" stroke-width="12" stroke-linecap="round"/>
    <g data-si="fuego" class="llama">
      <path d="M560 545Q575 480 600 500Q605 455 625 495Q645 470 660 545Z" fill="#ff7a1a"/>
      <path d="M580 545Q592 505 608 515Q615 490 628 515Q640 500 645 545Z" fill="#ffd25a"/>
    </g>
    <path d="M610 230V400" stroke="#222" stroke-width="3" stroke-dasharray="6 3"/>
    <path d="M552 410h116l-8 54a50 34 0 0 1-100 0z" fill="#1a1a1c" stroke="#333" stroke-width="2"/>
    <ellipse cx="610" cy="410" rx="58" ry="10" fill="#2b2a22"/>
    <ellipse cx="610" cy="410" rx="52" ry="7" fill="#3a4a2a" data-no="elixirHecho"/>
    <ellipse cx="610" cy="410" rx="52" ry="7" fill="#f0c94a" data-si="elixirHecho"/>
    <g data-si="fuego" fill="#d8e0b0" opacity=".8">
      <circle class="burbuja" cx="592" cy="404" r="3"/>
      <circle class="burbuja" cx="622" cy="404" r="2.5" style="animation-delay:.6s"/>
      <circle class="burbuja" cx="607" cy="404" r="2" style="animation-delay:1.1s"/>
    </g>
    <!-- objetos sobre la repisa -->
    <rect x="480" y="182" width="18" height="24" rx="4" fill="#2e8a5a" opacity=".85"/>
    <path d="M700 206h44v-8a22 18 0 0 0-44 0z" fill="#d9cfb8"/>
    <circle cx="714" cy="192" r="4" fill="#2a1c12"/><circle cx="730" cy="192" r="4" fill="#2a1c12"/>
  </g>

  <!-- Cofre -->
  <g data-hotspot="cofre" aria-label="Cofre">
    <rect x="540" y="590" width="140" height="62" rx="4" fill="url(#bMadera)"/>
    <path d="M540 594a70 26 0 0 1 140 0" fill="#5a3a22"/>
    <path d="M540 600h140M572 572v80M648 572v80" stroke="#2c2c2c" stroke-width="5"/>
    <rect x="596" y="598" width="28" height="24" rx="3" fill="url(#bLaton)" data-no="cofre"/>
    <rect x="596" y="598" width="28" height="24" rx="3" fill="#3a2a14" data-si="cofre"/>
  </g>

  <!-- Retrato -->
  <g data-hotspot="retrato" aria-label="Retrato del maestro">
    <ellipse cx="840" cy="168" rx="62" ry="82" fill="url(#bLaton)"/>
    <ellipse cx="840" cy="168" rx="52" ry="72" fill="#2a2a20"/>
    <path d="M792 238q48-70 96 0" fill="#1a1a14"/>
    <path d="M806 236q34-26 68 0" fill="#e9e2d0"/>
    <ellipse cx="840" cy="160" rx="22" ry="28" fill="#c9a07a"/>
    <path d="M818 150q22-30 44 0q-4-26-22-26t-22 26z" fill="#4a4a48"/>
    <path d="M826 176q14 18 28 0" fill="#6a6a66"/>
    <rect x="812" y="254" width="56" height="12" rx="2" fill="url(#bLaton)"/>
  </g>

  <!-- Balanza -->
  <g data-hotspot="balanza" aria-label="Balanza">
    <rect x="862" y="388" width="36" height="10" rx="2" fill="url(#bLaton)"/>
    <rect x="877" y="300" width="6" height="90" fill="url(#bLaton)"/>
    <path d="M820 312L940 304" stroke="url(#bLaton)" stroke-width="5" stroke-linecap="round"/>
    <circle cx="880" cy="308" r="6" fill="#b8924a"/>
    <path d="M822 314l-16 50M822 314l16 50M938 306l-16 44M938 306l16 44" stroke="#93702f" stroke-width="1.5"/>
    <path d="M800 364h44a22 6 0 0 1-44 0z" fill="url(#bLaton)"/>
    <path d="M916 350h44a22 6 0 0 1-44 0z" fill="url(#bLaton)"/>
    <rect x="810" y="352" width="8" height="12" fill="#555"/><rect x="820" y="356" width="6" height="8" fill="#555"/><rect x="828" y="348" width="9" height="16" fill="#555"/>
    <path d="M928 350q10-18 20 0z" fill="#a8884e"/>
  </g>

  <!-- Mostrador -->
  <g data-hotspot="mostrador" aria-label="Mostrador">
    <rect x="770" y="404" width="226" height="156" fill="url(#bMadera)"/>
    <rect x="760" y="396" width="246" height="12" rx="2" fill="#7a5233"/>
    <rect x="820" y="424" width="126" height="46" rx="3" fill="#5a3a22" stroke="#2c1c10" stroke-width="2"/>
    <rect x="868" y="440" width="30" height="6" rx="3" fill="url(#bLaton)"/>
    <g data-no="cajon"><rect x="872" y="450" width="22" height="12" rx="2" fill="#80868d"/></g>
    <g data-si="cajon"><rect x="814" y="466" width="138" height="12" fill="#2c1c10"/></g>
    <path d="M780 490h206M780 524h206" stroke="#2c1c10" stroke-opacity=".5"/>
  </g>

  <!-- Puerta -->
  <g data-hotspot="puerta" aria-label="Puerta">
    <path d="M1012 560V200A78 78 0 0 1 1168 200V560Z" fill="#241710"/>
    <path d="M1024 560V204A66 66 0 0 1 1156 204V560Z" fill="url(#bMadera)"/>
    <path d="M1058 150v410M1090 138v422M1122 150v410" stroke="#2c1c10" stroke-width="2" opacity=".6"/>
    <rect x="1024" y="250" width="132" height="12" fill="#2c2c2c"/>
    <rect x="1024" y="470" width="132" height="12" fill="#2c2c2c"/>
    <rect x="1036" y="340" width="108" height="40" rx="4" fill="url(#bLaton)"/>
    <g fill="#3a2414"><rect x="1044" y="350" width="14" height="20" rx="2"/><rect x="1063" y="350" width="14" height="20" rx="2"/><rect x="1082" y="350" width="14" height="20" rx="2"/><rect x="1101" y="350" width="14" height="20" rx="2"/><rect x="1120" y="350" width="14" height="20" rx="2"/></g>
    <circle cx="1140" cy="410" r="9" fill="#2c2c2c"/>
  </g>

  <rect width="1200" height="675" fill="url(#bVineta)" pointer-events="none"/>
</svg>`;

  /* ---------- Vistas ---------- */
  const vistaBalanza = () => `<svg class="vista" viewBox="0 0 420 260" role="img" aria-label="Balanza con tres pesas">
    <rect width="420" height="260" fill="#2a221d"/>
    <rect x="195" y="70" width="12" height="170" fill="#b8924a"/>
    <rect x="160" y="236" width="82" height="16" rx="3" fill="#93702f"/>
    <path d="M60 86L350 74" stroke="#d9b66a" stroke-width="8" stroke-linecap="round"/>
    <circle cx="201" cy="80" r="10" fill="#ecca80"/>
    <path d="M64 88l-40 110M64 88l40 110M346 76l-38 96M346 76l38 96" stroke="#93702f" stroke-width="2"/>
    <path d="M14 198h100a50 12 0 0 1-100 0z" fill="#d9b66a"/>
    <path d="M298 172h96a48 12 0 0 1-96 0z" fill="#d9b66a"/>
    <g font-family="Georgia, serif" font-size="13" text-anchor="middle" fill="#f3e7c6">
      <rect x="22" y="168" width="26" height="30" fill="#5c5f63"/><text x="35" y="188">IV</text>
      <rect x="54" y="180" width="18" height="18" fill="#5c5f63"/><text x="63" y="194">I</text>
      <rect x="78" y="160" width="32" height="38" fill="#5c5f63"/><text x="94" y="184">VII</text>
    </g>
    <path d="M318 172q28-48 56 0z" fill="#a8884e"/>
    <text x="346" y="160" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#3b2b17">Theriaca</text>
  </svg>`;

  const vistaVidriera = () => `<svg class="vista" viewBox="0 0 360 380" style="max-width:360px;margin:0 auto 1rem" role="img" aria-label="Vidriera con cuatro lingotes y palabras en latín">
    <clipPath id="arcoV"><path d="M20 370V150A160 140 0 0 1 340 150V370Z"/></clipPath>
    <rect width="360" height="380" fill="#1a120b"/>
    <g clip-path="url(#arcoV)">
      ${[['#8a8f96', 'PLUMBUM'], ['#a5532e', 'FERRUM'], ['#e0ad3e', 'AURUM'], ['#d6dde4', 'ARGENTUM']].map(([c, t], i) => `
        <rect x="${20 + i * 80}" y="0" width="80" height="380" fill="${c}"/>
        <rect x="${34 + i * 80}" y="210" width="52" height="26" rx="3" fill="#000" opacity=".25"/>
        <text x="${60 + i * 80}" y="${300}" text-anchor="middle" font-family="Georgia, serif" font-size="${t.length > 6 ? 12 : 14}" font-weight="bold" fill="#1a120b">${t}</text>
        <text x="${60 + i * 80}" y="${130}" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#1a120b">${['I', 'II', 'III', 'IV'][i]}</text>`).join('')}
      <path d="M100 0v380M180 0v380M260 0v380M20 170h320M20 260h320" stroke="#1a120b" stroke-width="5"/>
      <rect width="360" height="380" fill="#fff" opacity=".1"/>
    </g>
    <path d="M20 370V150A160 140 0 0 1 340 150V370Z" fill="none" stroke="#5a4a3e" stroke-width="10"/>
  </svg>`;

  const vistaRecetario = () => `<div class="pergamino">
    <h3>Correspondencias de los metales y los astros</h3>
    <table>
      ${[['Plomo', 'Saturno', '♄'], ['Estaño', 'Júpiter', '♃'], ['Hierro', 'Marte', '♂︎'], ['Oro', 'Sol', '☉'], ['Cobre', 'Venus', '♀︎'], ['Azogue', 'Mercurio', '☿'], ['Plata', 'Luna', '☽']]
        .map(([m, p, g]) => `<tr><td>${m}</td><td>${p}</td><td class="glifo">${g}</td></tr>`).join('')}
    </table>
    <p style="margin:.8rem 0 0;text-align:center;font-style:italic">«Lo que la luz atraviesa, los astros lo cierran.»</p>
    <p style="margin:.4rem 0 0;text-align:center;font-size:.9rem">Los nombres de los metales en la lengua de los sabios los guardo junto a mis frascos.</p>
  </div>`;

  const vistaReceta = () => `<div class="pergamino">
    <h3>Elixir revelador</h3>
    <p>Con el caldero ya hirviendo, échense <b>dos medidas de Sal</b>, luego <b>tres de Azufre</b> y por último <b>una de Mercurio</b>, siempre en este orden.</p>
    <p>Ni una gota de Vitriolo, que todo lo echa a perder.</p>
    <p style="text-align:right;font-style:italic">— T. de A.</p>
  </div>`;

  const vistaPergamino = (revelado) => `<div class="pergamino" style="min-height:160px">
    ${revelado
      ? `<p style="color:#7a4a10">Quien haya llegado hasta aquí ha aprendido el oficio. La puerta solo se abre con el nombre del disolvente universal:</p>
         <p style="text-align:center;font-size:2rem;letter-spacing:.4em;color:#9a5a10;text-shadow:0 0 10px rgba(240,180,60,.6)">A Z O T H</p>`
      : '<p style="text-align:center;color:#a8987a;margin-top:3rem">El pergamino está en blanco… aunque tiene un tacto extraño, como encerado.</p>'}
  </div>`;

  /* ---------- Objetos ---------- */
  const objetos = {
    yesquero: {
      nombre: 'Yesquero',
      descripcion: 'Pedernal, eslabón de acero y un poco de yesca seca. Suficiente para encender un buen fuego.',
      icono: `<svg viewBox="0 0 48 48"><path d="M8 30q0-12 14-12h6v10H18q-4 0-4 4v4H8z" fill="#9aa3ad"/><path d="M28 30l8-14 6 4-6 12z" fill="#6b6f74"/><path d="M33 14l2-5M38 15l4-3M37 10l1-5" stroke="#ffb347" stroke-width="2" stroke-linecap="round"/></svg>`,
    },
    receta: {
      nombre: 'Receta arrancada',
      descripcion: 'Una página arrancada del recetario del maestro.',
      icono: `<svg viewBox="0 0 48 48"><path d="M10 6h26l2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4H10z" fill="#efe2c2"/><path d="M15 14h16M15 20h16M15 26h12M15 32h14" stroke="#6b5a44" stroke-width="1.5"/></svg>`,
      vista: vistaReceta,
    },
    frasco: {
      nombre: 'Frasco vacío',
      descripcion: 'Un frasco de cristal tallado, limpio y con tapón de corcho.',
      icono: frasco('transparent', 48).replace('width="48"', ''),
    },
    elixir: {
      nombre: 'Elixir revelador',
      descripcion: 'Un líquido dorado y espeso que desprende un brillo tenue. Huele a cera caliente.',
      icono: frasco('#f0c94a', 48).replace('width="48"', ''),
    },
    pergamino: {
      nombre: 'Pergamino en blanco',
      descripcion: '',
      icono: `<svg viewBox="0 0 48 48"><rect x="10" y="10" width="28" height="28" fill="#efe2c2"/><ellipse cx="10" cy="24" rx="4" ry="14" fill="#d9c9a0"/><ellipse cx="38" cy="24" rx="4" ry="14" fill="#d9c9a0"/></svg>`,
      vista: () => vistaPergamino(false),
    },
    revelado: {
      nombre: 'Pergamino revelado',
      descripcion: '',
      icono: `<svg viewBox="0 0 48 48"><rect x="10" y="10" width="28" height="28" fill="#f3d98a"/><ellipse cx="10" cy="24" rx="4" ry="14" fill="#d9b66a"/><ellipse cx="38" cy="24" rx="4" ry="14" fill="#d9b66a"/><path d="M16 20h16M16 26h16M16 32h10" stroke="#9a5a10" stroke-width="2"/></svg>`,
      vista: () => vistaPergamino(true),
    },
  };

  /* ---------- Interacciones ---------- */
  const hotspots = {
    balanza: {
      accion: (api) => api.abrir('Balanza', vistaBalanza() + '<p class="descripcion">Una balanza de latón muy precisa. En el platillo izquierdo hay tres pesas grabadas con números romanos; en el derecho, un saquito de triaca.</p>'),
    },

    mostrador: {
      accion: (api) => {
        if (api.flag('cajon')) return api.mensaje('El cajón del mostrador está abierto. Solo quedan unas cuantas monedas de cobre sin valor.');
        api.teclado({
          titulo: 'Cajón del mostrador',
          texto: '<p class="descripcion centrar">El cajón tiene una cerradura de tres ruedas numeradas. En la madera alguien grabó con una navaja:<br><i>«Las pesas nunca mienten.»</i></p>',
          correcto: CODIGO_CAJON,
          alAcertar: () => {
            api.set('cajon');
            api.anadir('yesquero');
            api.mensaje('El cajón se abre. Entre monedas viejas encuentras un <b>yesquero</b>.');
          },
        });
      },
    },

    vidriera: {
      accion: (api) => api.abrir('Vidriera', vistaVidriera() + '<p class="descripcion">Cuatro paños de cristal de colores, numerados, cada uno con una palabra en latín. La luz los atraviesa y tiñe el suelo.</p>'),
    },

    recetario: {
      accion: (api) => api.abrir('Recetario del maestro', vistaRecetario() + '<p class="descripcion">El libro está abierto por una página muy manoseada. Le faltan varias hojas, arrancadas con prisa.</p>'),
    },

    cofre: {
      accion: (api) => {
        if (api.flag('cofre')) return api.mensaje('El cofre está abierto y vacío.');
        api.diales({
          titulo: 'Cofre',
          texto: '<p class="descripcion centrar">Un cofre de roble con una cerradura de cuatro diales. Cada dial lleva grabados los símbolos de los astros.</p>',
          opciones: PLANETAS.map((p) => ({ id: p.id, nombre: p.nombre, html: `<span class="glifo">${p.g}</span>` })),
          correcto: COMBINACION_COFRE,
          boton: 'Abrir el cofre',
          error: 'La tapa no cede.',
          alAcertar: () => {
            api.set('cofre');
            api.anadir('receta');
            api.anadir('frasco');
            api.mensaje('El cofre se abre con un chasquido. Dentro hay una <b>receta arrancada</b> del recetario y un <b>frasco vacío</b>.');
          },
        });
      },
    },

    chimenea: {
      usa: ['yesquero', 'frasco'],
      accion: (api) => {
        if (!api.flag('fuego')) {
          if (api.usando('yesquero')) {
            api.set('fuego');
            api.sonido('fuego');
            api.quitar('yesquero');
            return api.mensaje('Golpeas el pedernal: saltan chispas y la leña prende. Poco a poco, el caldero empieza a calentarse.');
          }
          if (api.usando('frasco')) return api.mensaje('El caldero solo tiene un líquido verdoso y frío. No merece la pena embotellarlo.');
          return api.mensaje('La chimenea está apagada, con leña seca preparada. Sobre ella cuelga un caldero con un líquido verdoso y frío.');
        }
        if (api.flag('elixirHecho')) {
          if (api.flag('elixirCogido')) return api.mensaje('El caldero sigue burbujeando suavemente. Ya tienes el elixir que necesitabas.');
          if (api.usando('frasco')) {
            api.set('elixirCogido');
            api.quitar('frasco');
            api.anadir('elixir');
            return api.mensaje('Llenas el frasco con el líquido dorado. Ya tienes un <b>elixir revelador</b>.');
          }
          return api.mensaje('El líquido del caldero brilla con un tono dorado. Necesitarías un recipiente para llevártelo.');
        }
        if (api.usando('frasco')) return api.mensaje('El caldero solo tiene un líquido verdoso. Todavía no es nada que merezca la pena embotellar.');
        api.secuencia({
          titulo: 'Caldero',
          texto: '<p class="descripcion centrar">El caldero hierve. Junto a la chimenea hay cinco tarros de ingredientes con su cucharón.</p>',
          sonidoBoton: 'burbuja',
          botones: INGREDIENTES.map((i) => ({ id: i.id, nombre: i.nombre, html: `${frasco(i.color, 34)}<span>${i.nombre}</span>` })),
          correcto: RECETA,
          vacio: 'Aún no has echado nada.',
          error: '¡Puaj! La mezcla se vuelve negra y apesta. Vacías el caldero y vuelves a empezar.',
          exito: 'El líquido se vuelve dorado y empieza a brillar…',
          alAcertar: () => {
            api.set('elixirHecho');
            api.sonido('burbuja');
            api.mensaje('La mezcla del caldero se ha vuelto de un dorado brillante. Necesitas algo para guardarla.');
          },
        });
      },
    },

    frascos: {
      accion: (api) => {
        const tarros = [
          { id: 'gemma', t: 'Sal Gemma', c: '#f2efe6', d: 'Sal de roca, en grandes cristales.' },
          { id: 'sulphur', t: 'Sulphur', c: '#e8cf3a', d: 'Azufre en polvo. Huele a huevo podrido.' },
          { id: 'mandragora', t: 'Mandragora', c: '#5a7a3a', d: 'Raíces secas con una forma inquietantemente humana.' },
          { id: 'oblivionis', t: 'Pulvis Oblivionis', c: '#3a2a4a', d: '' },
          { id: 'vitae', t: 'Aqua Vitae', c: '#d9f0f0', d: 'Aguardiente. Muy fuerte.' },
          { id: 'cinnabaris', t: 'Cinnabaris', c: '#c9402e', d: 'Cinabrio molido, de un rojo intenso.' },
        ];
        const html = `<p class="descripcion">Decenas de frascos con etiquetas en latín. En la balda más accesible hay seis tarros más gastados que el resto.</p>
          <div class="secuencia">${tarros.map((t) => `<button type="button" class="boton-sec" data-t="${t.id}">${frasco(t.c, 40)}<span style="font-size:.8rem">${t.t}</span></button>`).join('')}</div>
          <p class="descripcion centrar" id="tarro-estado">Pulsa un tarro para examinarlo.</p>
          <p class="descripcion">Clavada en el lateral de la estantería hay una hoja amarillenta:</p>
          <div class="pergamino">
            <h3>Los metales en la lengua de los sabios</h3>
            <table>
              ${[['Argentum', 'Plata'], ['Aurum', 'Oro'], ['Cuprum', 'Cobre'], ['Ferrum', 'Hierro'], ['Hydrargyrum', 'Azogue'], ['Plumbum', 'Plomo'], ['Stannum', 'Estaño']]
                .map(([l, c]) => `<tr><td><i>${l}</i></td><td>${c}</td></tr>`).join('')}
            </table>
          </div>`;
        api.abrir('Estantería de frascos', html, (c) => {
          const est = c.querySelector('#tarro-estado');
          c.querySelectorAll('[data-t]').forEach((b) => {
            b.onclick = () => {
              const t = tarros.find((x) => x.id === b.dataset.t);
              api.sonido('dial');
              if (t.id !== 'oblivionis') { est.textContent = `«${t.t}»: ${t.d}`; return; }
              if (api.flag('pergamino')) { est.textContent = '«Pulvis Oblivionis»: el tarro está vacío.'; return; }
              api.set('pergamino');
              api.anadir('pergamino');
              est.innerHTML = '«Pulvis Oblivionis»: no hay polvo dentro… sino un <b>pergamino enrollado</b>. Te lo guardas.';
            };
          });
        });
      },
    },

    retrato: {
      accion: (api) => api.mensaje('«Maestro Tomás de Arcos, boticario. 1652». Bajo el retrato, un lema: <i>«Solve et coagula»</i>. Sus ojos parecen seguirte por la sala.'),
    },

    puerta: {
      accion: (api) => api.clave({
        titulo: 'Puerta de la botica',
        texto: '<p class="descripcion centrar">Una puerta de roble reforzada con hierro. La cerradura tiene cinco ruedas con letras.</p>',
        correcto: PALABRA,
        max: 5,
        placeholder: '_ _ _ _ _',
        etiqueta: 'Palabra de cinco letras',
        boton: 'Girar las ruedas',
        error: 'Las ruedas giran, pero la puerta sigue cerrada.',
        exito: 'Las cinco ruedas encajan. La cerradura se abre…',
        alAcertar: () => {
          api.mensaje('La pesada puerta de roble se abre. Sales a la calle con la fórmula del maestro.');
          api.ganar();
        },
      }),
    },
  };

  function combinar(a, b, api) {
    const par = [a, b].sort().join('+');
    if (par === 'elixir+pergamino') {
      api.sonido('burbuja');
      api.quitar('elixir');
      api.quitar('pergamino');
      api.anadir('revelado');
      api.mensaje('Viertes el elixir sobre el pergamino. La cera se funde y aparecen unas letras doradas. Ya tienes el <b>pergamino revelado</b>: examínalo.');
      return true;
    }
    return false;
  }

  /* ---------- Pistas ---------- */
  const etapas = [
    {
      id: 'cajon', hecho: (a) => a.flag('cajon'),
      pistas: [
        'El cajón del mostrador dice que «las pesas nunca mienten». Busca unas pesas en la sala.',
        'Mira la balanza: las pesas del platillo izquierdo tienen números romanos.',
        'IV, I, VII. El código del cajón es <b>417</b>.',
      ],
    },
    {
      id: 'cofre', hecho: (a) => a.flag('cofre'),
      pistas: [
        'El cofre tiene símbolos de astros. El recetario relaciona cada astro con un metal.',
        'La vidriera muestra cuatro metales en latín, numerados del I al IV. En la estantería de frascos hay una hoja que los traduce al castellano.',
        'Con cada metal ya en castellano, busca su astro en el recetario del atril.',
        'Plumbum = plomo (Saturno), Ferrum = hierro (Marte), Aurum = oro (Sol), Argentum = plata (Luna). Combinación: <b>Saturno, Marte, Sol, Luna</b>.',
      ],
    },
    {
      id: 'fuego', hecho: (a) => a.flag('fuego'), disponible: (a) => a.flag('cajon'),
      pistas: [
        'El yesquero sirve para encender fuego. ¿Hay algo frío en la sala?',
        'Selecciona el yesquero y pulsa la chimenea.',
      ],
    },
    {
      id: 'caldero', hecho: (a) => a.flag('elixirHecho'), disponible: (a) => a.flag('fuego') && a.flag('cofre'),
      pistas: [
        'La receta arrancada del cofre explica cómo preparar algo en el caldero. Examínala.',
        'Pulsa el caldero y añade los ingredientes en el orden exacto de la receta.',
        'Orden: <b>Sal, Sal, Azufre, Azufre, Azufre, Mercurio</b>.',
      ],
    },
    {
      id: 'elixir', hecho: (a) => a.flag('elixirCogido'), disponible: (a) => a.flag('elixirHecho'),
      pistas: [
        'Necesitas un recipiente para llevarte lo que hay en el caldero.',
        'Selecciona el frasco vacío y pulsa la chimenea.',
      ],
    },
    {
      id: 'pergamino', hecho: (a) => a.flag('pergamino'), disponible: (a) => a.flag('elixirCogido'),
      pistas: [
        'El elixir «revela» algo. ¿Has examinado bien todos los frascos de la estantería?',
        'Uno de los tarros, el del «polvo del olvido», no contiene lo que dice su etiqueta.',
        'Abre la estantería de frascos y pulsa <b>Pulvis Oblivionis</b>.',
      ],
    },
    {
      id: 'revelar', hecho: (a) => a.tiene('revelado') || a.flag('revelado'), disponible: (a) => a.tiene('elixir') && a.tiene('pergamino'),
      pistas: [
        'El pergamino parece encerado. El elixir huele a cera caliente…',
        'Selecciona el elixir y, con él en la mano, pulsa el pergamino del inventario para combinarlos.',
      ],
    },
    {
      id: 'puerta', hecho: () => false, disponible: (a) => a.tiene('revelado'),
      pistas: [
        'Examina el pergamino revelado: te da la palabra para las ruedas de la puerta.',
        'La palabra es <b>AZOTH</b>.',
      ],
    },
  ];

  window.SALA = {
    id: 'botica',
    titulo: 'La Botica del Alquimista',
    subtitulo: 'Sala gratuita · 15 minutos · Dificultad fácil',
    duracion: 15 * 60,
    tresEstrellas: 10 * 60,
    ambiente: (api) => (api.flag('fuego') ? 'botica-fuego' : 'botica'),
    sonidoFinal: 'puerta',
    escena,
    objetos,
    hotspots,
    combinar,
    etapas,
    intro: `<p>Toledo, 1653. El maestro boticario <b>Tomás de Arcos</b> murió hace un mes y se llevó a la tumba su fórmula más preciada. Dicen que la escondió en su propia botica.</p>
            <p>Has entrado de noche para encontrarla, pero la puerta se ha cerrado tras de ti. La ronda de los alguaciles pasa en <b>15 minutos</b>.</p>
            <p>En esta sala algunos objetos se pueden <b>combinar</b>: con uno en la mano, pulsa otro del inventario.</p>`,
    mensajeInicial: 'La puerta se cierra con un golpe seco. Huele a hierbas, azufre y cera. La luz de la luna entra por una vidriera de colores.',
    textoFinal: '<p>Bajo el pergamino revelado, en letra diminuta, está la fórmula del maestro. Sales a las calles de Toledo justo cuando las campanas tocan a maitines.</p>',
  };
})();
