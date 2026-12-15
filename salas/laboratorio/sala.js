/*
 * Sala 4 (gratuita): Laboratorio 9
 *
 * Cadena de puzles:
 *   pizarra («reserva: 19») + interruptores de 16, 8, 4, 2 y 1 ──► 16 + 2 + 1 ──► vuelve la luz
 *   grabadora (la taquilla usa el recuento de la muestra) + microscopio (3 rojas, 7 azules,
 *        2 verdes, 5 amarillas) ──► taquilla 3725 ──► tarjeta (usuario libarra) + foto (Kepler)
 *   terminal: libarra / kepler ──► registro de incidencias + protocolo de anulación
 *   tarjeta ──► lector de la puerta ──► sectores en orden cronológico:
 *        verde (03:09), azul (03:12), rojo (03:14), amarillo (03:17) ──► ¡fuera!
 */
(function () {
  'use strict';

  const BINARIO = [1, 0, 0, 1, 1];
  const VALORES = [16, 8, 4, 2, 1];
  const CODIGO_TAQUILLA = '3725';
  const USUARIO = 'libarra';
  const CONTRASENA = 'kepler';
  const SECTORES = [
    { id: 'rojo', nombre: 'Rojo', color: '#e04848' },
    { id: 'azul', nombre: 'Azul', color: '#3a8fd9' },
    { id: 'verde', nombre: 'Verde', color: '#3dbb6a' },
    { id: 'amarillo', nombre: 'Amarillo', color: '#e8c53a' },
  ];
  const ORDEN_SECTORES = ['verde', 'azul', 'rojo', 'amarillo'];
  const CELULAS = { '#e04848': 3, '#3a8fd9': 7, '#3dbb6a': 2, '#e8c53a': 5 };

  function azar(semilla) {
    let s = semilla;
    return () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0), ((s ^ (s >>> 7)) >>> 0) / 4294967296);
  }

  /* ---------- Escena ---------- */
  const escena = `
<svg viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg" aria-label="Laboratorio 9">
  <defs>
    <linearGradient id="lPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b232c"/><stop offset="1" stop-color="#28323d"/></linearGradient>
    <pattern id="lPaneles" width="150" height="140" patternUnits="userSpaceOnUse"><rect width="150" height="140" fill="none" stroke="#0d1116" stroke-width="3"/><circle cx="8" cy="8" r="2" fill="#4a5563"/><circle cx="142" cy="8" r="2" fill="#4a5563"/><circle cx="8" cy="132" r="2" fill="#4a5563"/><circle cx="142" cy="132" r="2" fill="#4a5563"/></pattern>
    <pattern id="lSuelo" width="60" height="30" patternUnits="userSpaceOnUse"><rect width="60" height="30" fill="#141a20"/><path d="M0 0h60M0 0v30" stroke="#0a0d10" stroke-width="2"/></pattern>
    <pattern id="lPeligro" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="20" fill="#e8c53a"/><rect x="10" width="10" height="20" fill="#1a1a1a"/></pattern>
    <linearGradient id="lAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b7480"/><stop offset="1" stop-color="#363d46"/></linearGradient>
    <radialGradient id="lRoja"><stop offset="0" stop-color="#ff3030" stop-opacity=".5"/><stop offset="1" stop-color="#ff3030" stop-opacity="0"/></radialGradient>
    <radialGradient id="lBlanca"><stop offset="0" stop-color="#dff4ff" stop-opacity=".22"/><stop offset="1" stop-color="#dff4ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="lVineta" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
    <style>
      .alarma { animation: alarma 1.6s ease-in-out infinite; }
      @keyframes alarma { 50% { opacity: .25; } }
      .cursor { animation: cursor 1s steps(1) infinite; }
      @keyframes cursor { 50% { opacity: 0; } }
    </style>
  </defs>

  <rect width="1200" height="560" fill="url(#lPared)"/>
  <rect width="1200" height="560" fill="url(#lPaneles)"/>
  <rect y="560" width="1200" height="115" fill="url(#lSuelo)"/>
  <rect y="550" width="1200" height="12" fill="#0d1116"/>
  <text x="640" y="92" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="64" fill="#e8c53a" opacity=".22" letter-spacing="8">LAB 9</text>
  <g data-si="energia">
    <rect x="200" y="0" width="160" height="12" fill="#e8f6ff"/><rect x="560" y="0" width="160" height="12" fill="#e8f6ff"/><rect x="900" y="0" width="160" height="12" fill="#e8f6ff"/>
    <ellipse cx="280" cy="120" rx="260" ry="220" fill="url(#lBlanca)"/><ellipse cx="640" cy="120" rx="260" ry="220" fill="url(#lBlanca)"/><ellipse cx="980" cy="120" rx="260" ry="220" fill="url(#lBlanca)"/>
  </g>

  <!-- Pizarra -->
  <g data-hotspot="pizarra" aria-label="Pizarra">
    <rect x="36" y="96" width="280" height="200" rx="4" fill="#8a939e"/>
    <rect x="44" y="104" width="264" height="184" fill="#dfe6ea"/>
    <g fill="none" stroke="#2a4a8a" stroke-width="2" stroke-linecap="round">
      <path d="M60 130q20-10 40 0t40 0M60 150h70M150 128l20 20M170 128l-20 20"/>
      <path d="M200 130h80M200 150h50M60 240q30-40 60 0t60 0"/>
    </g>
    <text x="70" y="205" font-family="'Segoe Print', 'Comic Sans MS', cursive" font-size="22" fill="#c02a2a">19</text>
    <circle cx="82" cy="197" r="20" fill="none" stroke="#c02a2a" stroke-width="2"/>
    <text x="118" y="205" font-family="'Segoe Print', 'Comic Sans MS', cursive" font-size="13" fill="#2a4a8a">→ bin!</text>
    <rect x="150" y="288" width="40" height="6" fill="#555"/>
  </g>

  <!-- Panel eléctrico -->
  <g data-hotspot="panel" aria-label="Panel eléctrico">
    <rect x="70" y="340" width="130" height="170" rx="4" fill="url(#lAcero)"/>
    <rect x="70" y="340" width="130" height="16" fill="url(#lPeligro)"/>
    <path d="M135 370l-10 20h10l-6 18 18-24h-10l6-14z" fill="#e8c53a"/>
    <g fill="#1a1d22"><rect x="84" y="430" width="14" height="30" rx="3"/><rect x="104" y="430" width="14" height="30" rx="3"/><rect x="124" y="430" width="14" height="30" rx="3"/><rect x="144" y="430" width="14" height="30" rx="3"/><rect x="164" y="430" width="14" height="30" rx="3"/></g>
    <circle cx="186" cy="372" r="5" fill="#e04848" data-no="energia"/><circle cx="186" cy="372" r="5" fill="#48e07a" data-si="energia"/>
    <path d="M135 510v50" stroke="#0d1116" stroke-width="8"/>
  </g>

  <!-- Mesa -->
  <rect x="340" y="400" width="440" height="16" fill="#c9d1d9"/>
  <rect x="356" y="416" width="12" height="144" fill="#6b7480"/><rect x="752" y="416" width="12" height="144" fill="#6b7480"/>
  <rect x="356" y="500" width="408" height="8" fill="#4a5563"/>

  <!-- Microscopio -->
  <g data-hotspot="microscopio" aria-label="Microscopio">
    <rect x="378" y="388" width="70" height="12" rx="3" fill="#2a2f36"/>
    <path d="M430 388v-60q0-16-16-16" stroke="#e8ecf0" stroke-width="10" fill="none"/>
    <rect x="392" y="360" width="46" height="6" fill="#2a2f36"/>
    <rect x="404" y="300" width="14" height="46" rx="3" fill="#e8ecf0" transform="rotate(-20 411 323)"/>
    <rect x="394" y="290" width="14" height="14" rx="2" fill="#2a2f36" transform="rotate(-20 401 297)"/>
    <rect x="404" y="344" width="10" height="14" fill="#9aa3ad"/>
  </g>

  <!-- Grabadora -->
  <g data-hotspot="grabadora" aria-label="Grabadora">
    <rect x="468" y="368" width="72" height="32" rx="4" fill="#2a2f36"/>
    <circle cx="488" cy="384" r="9" fill="#111"/><circle cx="520" cy="384" r="9" fill="#111"/>
    <circle cx="488" cy="384" r="3" fill="#888"/><circle cx="520" cy="384" r="3" fill="#888"/>
    <circle cx="534" cy="373" r="2.5" fill="#e04848" class="alarma"/>
  </g>

  <!-- Terminal -->
  <g data-hotspot="terminal" aria-label="Terminal">
    <rect x="636" y="384" width="28" height="18" fill="#3a414a"/>
    <rect x="610" y="396" width="80" height="6" rx="2" fill="#3a414a"/>
    <rect x="560" y="270" width="180" height="118" rx="6" fill="#2a2f36"/>
    <rect x="570" y="280" width="160" height="98" fill="#050807"/>
    <g data-si="energia" font-family="Consolas, monospace" font-size="10" fill="#6bff9e">
      <text x="578" y="298">LAB-9 OS v4.2</text>
      <text x="578" y="314">CIERRE TOTAL ACTIVO</text>
      <text x="578" y="330">usuario: _</text>
      <rect x="640" y="322" width="6" height="10" class="cursor"/>
    </g>
    <rect x="580" y="404" width="120" height="10" rx="2" fill="#3a414a"/>
  </g>

  <!-- Taquillas -->
  <g data-hotspot="taquilla" aria-label="Taquillas">
    <rect x="800" y="150" width="80" height="410" fill="url(#lAcero)" stroke="#20262d" stroke-width="3"/>
    <rect x="880" y="150" width="80" height="410" fill="url(#lAcero)" stroke="#20262d" stroke-width="3"/>
    <g stroke="#20262d" stroke-width="3"><path d="M815 180h50M815 190h50M815 200h50M895 180h50M895 190h50M895 200h50"/></g>
    <rect x="815" y="230" width="50" height="14" fill="#dfe6ea"/><text x="840" y="241" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#222">DR. SALAS</text>
    <rect x="895" y="230" width="50" height="14" fill="#dfe6ea"/><text x="920" y="241" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#222">DRA. IBARRA</text>
    <rect x="905" y="330" width="30" height="40" rx="3" fill="#1a1d22"/>
    <g fill="#4a5563"><rect x="909" y="336" width="6" height="5"/><rect x="917" y="336" width="6" height="5"/><rect x="925" y="336" width="6" height="5"/><rect x="909" y="344" width="6" height="5"/><rect x="917" y="344" width="6" height="5"/><rect x="925" y="344" width="6" height="5"/><rect x="909" y="352" width="6" height="5"/><rect x="917" y="352" width="6" height="5"/><rect x="925" y="352" width="6" height="5"/></g>
    <circle cx="920" cy="364" r="2.5" fill="#e04848" data-no="taquilla"/><circle cx="920" cy="364" r="2.5" fill="#48e07a" data-si="taquilla"/>
    <rect x="884" y="154" width="72" height="402" fill="#0a0d10" data-si="taquilla"/>
  </g>

  <!-- Puerta blindada -->
  <g data-hotspot="puerta" aria-label="Puerta blindada">
    <rect x="990" y="104" width="190" height="456" fill="#20262d"/>
    <rect x="1002" y="116" width="166" height="444" fill="url(#lAcero)"/>
    <rect x="1002" y="116" width="166" height="22" fill="url(#lPeligro)"/>
    <rect x="1002" y="520" width="166" height="22" fill="url(#lPeligro)"/>
    <circle cx="1085" cy="210" r="34" fill="#20262d"/><circle cx="1085" cy="210" r="26" fill="#0d1a22"/>
    <path d="M1018 300h134M1018 440h134" stroke="#20262d" stroke-width="4"/>
    <rect x="1040" y="330" width="90" height="90" rx="5" fill="#1a1d22"/>
    <rect x="1050" y="338" width="70" height="8" rx="2" fill="#050505"/>
    <rect x="1050" y="338" width="70" height="8" rx="2" fill="#48e07a" data-si="tarjetaPuesta"/>
    <g opacity=".45" data-no="energia"><circle cx="1066" cy="368" r="9" fill="#e04848"/><circle cx="1104" cy="368" r="9" fill="#3a8fd9"/><circle cx="1066" cy="398" r="9" fill="#3dbb6a"/><circle cx="1104" cy="398" r="9" fill="#e8c53a"/></g>
    <g data-si="energia"><circle cx="1066" cy="368" r="9" fill="#e04848"/><circle cx="1104" cy="368" r="9" fill="#3a8fd9"/><circle cx="1066" cy="398" r="9" fill="#3dbb6a"/><circle cx="1104" cy="398" r="9" fill="#e8c53a"/></g>
  </g>
  <circle cx="1085" cy="78" r="14" fill="#c02020"/>
  <ellipse cx="1085" cy="90" rx="200" ry="140" fill="url(#lRoja)" class="alarma"/>

  <!-- Oscuridad hasta que vuelve la luz -->
  <rect width="1200" height="675" fill="#020408" opacity=".62" pointer-events="none" data-no="energia"/>
  <ellipse cx="1085" cy="90" rx="260" ry="200" fill="url(#lRoja)" class="alarma" pointer-events="none" data-no="energia"/>
  <rect width="1200" height="675" fill="url(#lVineta)" pointer-events="none"/>
</svg>`;

  /* ---------- Vistas ---------- */
  const vistaPizarra = () => `<div style="background:#eef2f4;border:10px solid #8a939e;border-radius:6px;padding:1.2rem;color:#2a4a8a;font-family:'Segoe Print','Comic Sans MS',cursive;margin-bottom:1rem;line-height:1.9">
    <div>Turno noche — recordar:</div>
    <div>• Muestras 9-A a 9-F → nevera 2</div>
    <div>• Si salta el cierre, <b>NO</b> tocar la puerta sin tarjeta N3</div>
    <div style="color:#c02a2a;font-size:1.3rem;margin-top:.6rem">Potencia de reserva = 19</div>
    <div style="color:#c02a2a">(suma exacta con los interruptores del panel ⚡ ni uno más, ni uno menos)</div>
  </div>`;

  function vistaMicroscopio() {
    const r = azar(99);
    const puestas = [];
    let celulas = '';
    Object.entries(CELULAS).forEach(([color, n]) => {
      for (let i = 0; i < n; i++) {
        let x, y, intentos = 0;
        do {
          const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 140;
          x = 200 + Math.cos(a) * d; y = 200 + Math.sin(a) * d;
          intentos++;
        } while (puestas.some(([px, py]) => Math.hypot(px - x, py - y) < 44) && intentos < 400);
        puestas.push([x, y]);
        const rad = 14 + r() * 6;
        celulas += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rad.toFixed(1)}" ry="${(rad * (0.75 + r() * 0.25)).toFixed(1)}" fill="${color}" fill-opacity=".45" stroke="${color}" stroke-width="2.5" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>
                    <circle cx="${(x + 3).toFixed(1)}" cy="${(y - 2).toFixed(1)}" r="4" fill="${color}"/>`;
      }
    });
    return `<svg class="vista" viewBox="0 0 400 400" style="max-width:400px;margin:0 auto 1rem;border-radius:50%" role="img" aria-label="Muestra al microscopio con células de cuatro colores">
      <clipPath id="ocularL"><circle cx="200" cy="200" r="190"/></clipPath>
      <g clip-path="url(#ocularL)"><rect width="400" height="400" fill="#f3f0e0"/>${celulas}</g>
      <circle cx="200" cy="200" r="190" fill="none" stroke="#111" stroke-width="16"/>
    </svg>`;
  }

  const vistaGrabadora = () => `<div class="terminal" style="color:#e8e4d8;text-shadow:none;background:#14181e;border-color:#2a3350">▶ REGISTRO DE VOZ — Dra. L. Ibarra — día 212

«…Otra vez me he dejado la combinación de la taquilla dentro de la taquilla. Ya está: la cambio por el recuento de la muestra que he dejado en el microscopio. Cuatro tipos de célula, cuatro cifras, en el orden de la etiqueta: rojas, azules, verdes y amarillas. Imposible olvidarlo.

Y para el terminal no necesito apuntar nada: mi contraseña es el nombre de quien me espera en casa, durmiendo encima de mi teclado. Lo echo de menos cada noche de turno.»

■ FIN DE LA GRABACIÓN</div>`;

  const vistaTarjeta = () => `<div style="background:linear-gradient(135deg,#dfe6ea,#9aa3ad);color:#1a1d22;border-radius:14px;padding:1.2rem 1.4rem;max-width:340px;margin:0 auto 1rem;font-family:var(--sans);box-shadow:0 10px 30px rgba(0,0,0,.4)">
    <div style="display:flex;justify-content:space-between"><b>LABORATORIO 9</b><span style="background:#c02020;color:#fff;padding:0 .5em;border-radius:4px;font-weight:700">N3</span></div>
    <div style="display:flex;gap:1rem;margin-top:1rem;align-items:center">
      <div style="width:64px;height:76px;background:#6b7480;border-radius:6px"></div>
      <div><div style="font-size:1.1rem"><b>Dra. Lucía Ibarra</b></div><div>Investigadora principal</div><div style="font-family:ui-monospace,Consolas,monospace;margin-top:.3rem">usuario: libarra</div></div>
    </div>
  </div>`;

  const vistaFoto = () => `<svg class="vista" viewBox="0 0 300 330" style="max-width:300px;margin:0 auto 1rem" role="img" aria-label="Foto de la doctora con su gato">
    <rect width="300" height="330" fill="#f4f1ea"/>
    <rect x="18" y="18" width="264" height="230" fill="#8ab4d9"/>
    <rect x="18" y="190" width="264" height="58" fill="#6aa060"/>
    <circle cx="240" cy="60" r="22" fill="#fff3b0"/>
    <path d="M80 248V140q0-40 40-40t40 40v108z" fill="#3a3f47"/><circle cx="120" cy="88" r="26" fill="#d9a87a"/><path d="M94 82q26-34 52 0q-6-26-26-26t-26 26z" fill="#4a2a1a"/>
    <g fill="#e08a2e"><ellipse cx="196" cy="222" rx="38" ry="24"/><circle cx="168" cy="196" r="18"/><path d="M154 186l4-18 10 12zM172 180l10-14 4 18z"/><path d="M232 222q24-6 20-34" stroke="#e08a2e" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <g fill="#222"><circle cx="162" cy="194" r="2"/><circle cx="174" cy="194" r="2"/></g>
    <text x="150" y="290" text-anchor="middle" font-family="'Segoe Print','Comic Sans MS',cursive" font-size="17" fill="#2a4a8a">Kepler y yo — verano del 31</text>
  </svg>`;

  /* ---------- Objetos ---------- */
  const objetos = {
    tarjeta: {
      nombre: 'Tarjeta de acceso N3',
      descripcion: 'La tarjeta de identificación de la Dra. Ibarra.',
      icono: `<svg viewBox="0 0 48 48"><rect x="4" y="12" width="40" height="26" rx="4" fill="#dfe6ea"/><rect x="8" y="17" width="10" height="13" rx="2" fill="#6b7480"/><path d="M22 19h16M22 25h12" stroke="#1a1d22" stroke-width="2"/><rect x="34" y="29" width="7" height="5" rx="1" fill="#c02020"/></svg>`,
      vista: vistaTarjeta,
    },
    foto: {
      nombre: 'Foto',
      descripcion: 'Una foto pegada por dentro de la puerta de la taquilla.',
      icono: `<svg viewBox="0 0 48 48"><rect x="8" y="6" width="32" height="36" fill="#f4f1ea"/><rect x="11" y="9" width="26" height="22" fill="#8ab4d9"/><ellipse cx="28" cy="27" rx="6" ry="4" fill="#e08a2e"/><circle cx="20" cy="22" r="4" fill="#3a3f47"/></svg>`,
      vista: vistaFoto,
    },
  };

  /* ---------- Terminal ---------- */
  function terminal(api) {
    if (!api.flag('energia')) return api.mensaje('La pantalla del terminal está negra. No hay corriente.');
    const login = () => api.abrir('Terminal', `<div class="terminal">LAB-9 OS v4.2
SISTEMA EN MODO DE CIERRE TOTAL

<form id="login">usuario:    <input id="u" autocomplete="off" spellcheck="false" aria-label="Usuario">
contraseña: <input id="p" type="password" autocomplete="off" aria-label="Contraseña">

<button type="submit">Entrar</button> <span class="err" id="e"></span></form></div>`, (c) => {
      c.querySelector('#u').focus();
      c.querySelector('#login').onsubmit = (ev) => {
        ev.preventDefault();
        const u = c.querySelector('#u').value.trim().toLowerCase();
        const p = c.querySelector('#p').value.trim().toLowerCase();
        if (u === USUARIO && p === CONTRASENA) {
          api.set('sesion');
          api.sonido('exito');
          api.mensaje('Acceso concedido. Bienvenida, Dra. Ibarra.');
          menu();
        } else {
          api.sonido('error');
          c.querySelector('#e').textContent = u === USUARIO ? 'Contraseña incorrecta. Recordatorio: «mi compañero de siesta»' : 'Usuario desconocido.';
        }
      };
    });

    const textos = {
      registro: `REGISTRO DE INCIDENCIAS — 14/03 (ordenado por PRIORIDAD)

[P1] 03:20:00  CIERRE TOTAL ACTIVADO
[P1] 03:14:05  SECTOR ROJO       fallo de contención
[P1] 03:17:52  SECTOR AMARILLO   fallo de contención
[P2] 03:09:17  SECTOR VERDE      fallo de contención
[P2] 03:12:40  SECTOR AZUL       fallo de contención
[P3] 02:58:00  Inicio de turno: Dra. L. Ibarra`,
      protocolo: `PROTOCOLO 9-Ω · ANULACIÓN DEL CIERRE TOTAL

1. Inserte una tarjeta de NIVEL 3 en el lector de la puerta.
2. Pulse los botones de sector en el mismo orden
   CRONOLÓGICO en que se produjeron los fallos.

Un error reinicia la secuencia.`,
    };
    const menu = (cual) => api.abrir('Terminal', `<div class="terminal">LAB-9 OS v4.2 · sesión: libarra

<button data-v="registro">Registro de incidencias</button><button data-v="protocolo">Protocolo de cierre</button>

${cual ? textos[cual] : 'Seleccione una opción.'}</div>`, (c) => {
      c.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { api.sonido('tecla'); menu(b.dataset.v); }; });
    });

    if (api.flag('sesion')) menu(); else login();
  }

  /* ---------- Interacciones ---------- */
  const hotspots = {
    pizarra: {
      accion: (api) => api.abrir('Pizarra', vistaPizarra() + '<p class="descripcion">Con la luz roja de emergencia apenas se lee, pero la tinta de rotulador destaca.</p>'),
    },

    panel: {
      accion: (api) => {
        if (api.flag('energia')) return api.mensaje('El panel eléctrico zumba. La energía de reserva está activa.');
        const estado = [0, 0, 0, 0, 0];
        const html = `<p class="descripcion centrar">Panel de energía de reserva. Cada interruptor tiene una placa con su potencia. Abajo, una palanca de conexión.</p>
          <div class="interruptores">${estado.map((_, i) => `<div class="interruptor-caja"><span class="placa">${VALORES[i]}</span><button type="button" class="interruptor" data-i="${i}" aria-label="Interruptor de ${VALORES[i]}" aria-pressed="false"></button></div>`).join('')}</div>
          <p class="descripcion centrar" id="panel-suma">Potencia seleccionada: 0</p>
          <div class="centrar"><button type="button" class="btn" id="conectar">Conectar</button></div>
          <p class="descripcion centrar" id="panel-estado"></p>`;
        api.abrir('Panel eléctrico', html, (c) => {
          c.querySelectorAll('[data-i]').forEach((b) => {
            b.onclick = () => {
              const i = +b.dataset.i;
              estado[i] = 1 - estado[i];
              api.sonido('dial');
              b.classList.toggle('on', !!estado[i]);
              b.setAttribute('aria-pressed', !!estado[i]);
              c.querySelector('#panel-suma').textContent = 'Potencia seleccionada: ' + estado.reduce((t, v, k) => t + v * VALORES[k], 0);
            };
          });
          c.querySelector('#conectar').onclick = () => {
            const est = c.querySelector('#panel-estado');
            if (estado.every((v, i) => v === BINARIO[i])) {
              est.textContent = 'Un zumbido grave recorre las paredes…';
              api.sonido('energia');
              c.querySelector('#conectar').disabled = true;
              setTimeout(() => {
                api.cerrar();
                api.set('energia');
                api.mensaje('¡Los fluorescentes parpadean y se encienden! La energía de reserva está activa. El terminal ha arrancado.');
              }, 900);
            } else {
              est.textContent = '¡Chispazo! «Potencia incorrecta». Los interruptores saltan a cero.';
              api.sonido('chispa');
              estado.fill(0);
              c.querySelectorAll('[data-i]').forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
              c.querySelector('#panel-suma').textContent = 'Potencia seleccionada: 0';
            }
          };
        });
      },
    },

    grabadora: {
      accion: (api) => api.abrir('Grabadora', vistaGrabadora() + '<p class="descripcion">Funciona con pilas. La cinta se rebobina sola al terminar.</p>'),
    },

    microscopio: {
      accion: (api) => {
        if (!api.flag('energia')) return api.mensaje('Está demasiado oscuro: sin la lámpara del microscopio no se ve nada.');
        api.abrir('Microscopio', vistaMicroscopio() + '<p class="descripcion">Etiqueta del portaobjetos: <i>«Muestra 9-B. Recuento: rojas · azules · verdes · amarillas»</i>.</p>');
      },
    },

    taquilla: {
      accion: (api) => {
        if (api.flag('taquilla')) return api.mensaje('La taquilla de la Dra. Ibarra está abierta: una bata, un termo vacío y nada más. La del Dr. Salas está vacía.');
        api.teclado({
          titulo: 'Taquilla de la Dra. Ibarra',
          texto: '<p class="descripcion centrar">La taquilla del Dr. Salas está abierta y vacía. La de la Dra. Ibarra tiene un teclado de 4 cifras.</p>',
          correcto: CODIGO_TAQUILLA,
          alAcertar: () => {
            api.set('taquilla');
            api.anadir('tarjeta');
            api.anadir('foto');
            api.mensaje('La taquilla se abre. Dentro hay una <b>tarjeta de acceso N3</b> y una <b>foto</b> pegada en la puerta.');
          },
        });
      },
    },

    terminal: { accion: terminal },

    puerta: {
      usa: ['tarjeta'],
      accion: (api) => {
        if (!api.flag('energia')) return api.mensaje('La puerta blindada está sellada. Sin energía, su panel de control está muerto.');
        if (!api.flag('tarjetaPuesta')) {
          if (api.usando('tarjeta')) {
            api.set('tarjetaPuesta');
            api.quitar('tarjeta');
            return api.mensaje('Insertas la tarjeta. El lector se pone en verde: «NIVEL 3 VERIFICADO. INTRODUZCA SECUENCIA DE ANULACIÓN».');
          }
          return api.mensaje('Panel de la puerta: un lector de tarjetas y cuatro botones de colores. Pantalla: «INSERTE TARJETA DE NIVEL 3».');
        }
        api.secuencia({
          titulo: 'Puerta blindada',
          texto: '<p class="descripcion centrar">«INTRODUZCA SECUENCIA DE ANULACIÓN»</p>',
          sonidoBoton: 'pitido',
          botones: SECTORES.map((s) => ({ id: s.id, nombre: s.nombre, html: s.nombre, estilo: `background:${s.color};color:#111;border-color:${s.color};min-width:110px;min-height:70px` })),
          correcto: ORDEN_SECTORES,
          vacio: '— — — —',
          error: 'ERROR DE SECUENCIA. Reiniciando…',
          exito: 'ANULACIÓN ACEPTADA. Desbloqueando…',
          alAcertar: () => {
            api.mensaje('Los cerrojos de la puerta blindada se retraen uno a uno con un golpe sordo. Aire del exterior.');
            api.ganar();
          },
        });
      },
    },
  };

  /* ---------- Pistas ---------- */
  const etapas = [
    {
      id: 'energia', hecho: (a) => a.flag('energia'),
      pistas: [
        'Sin energía no funciona casi nada. Mira la pizarra y el panel eléctrico.',
        'La pizarra dice que la potencia de reserva es 19. Cada interruptor del panel tiene una potencia: 16, 8, 4, 2 y 1.',
        'Enciende los interruptores que sumen exactamente 19 y pulsa «Conectar».',
        '19 = 16 + 2 + 1: enciende los interruptores de <b>16, 2 y 1</b>.',
      ],
    },
    {
      id: 'taquilla', hecho: (a) => a.flag('taquilla'), disponible: (a) => a.flag('energia'),
      pistas: [
        'Escucha la grabadora de la mesa: la Dra. Ibarra explica cómo eligió el código de su taquilla.',
        'Mira por el microscopio y cuenta las células de cada color, en el orden de la etiqueta: rojas, azules, verdes, amarillas.',
        '3 rojas, 7 azules, 2 verdes, 5 amarillas. El código es <b>3725</b>.',
      ],
    },
    {
      id: 'sesion', hecho: (a) => a.flag('sesion'), disponible: (a) => a.flag('taquilla'),
      pistas: [
        'Para entrar en el terminal necesitas usuario y contraseña. El usuario está en la tarjeta de acceso.',
        'Escucha la grabadora: la contraseña es el nombre de quien duerme encima de su teclado.',
        'Es su gato. Su nombre aparece en la foto que había en la taquilla: examínala desde el inventario.',
        'Usuario <b>libarra</b>, contraseña <b>kepler</b>.',
      ],
    },
    {
      id: 'tarjeta', hecho: (a) => a.flag('tarjetaPuesta'), disponible: (a) => a.flag('taquilla'),
      pistas: [
        'El protocolo del terminal habla de un lector de tarjetas.',
        'Selecciona la tarjeta de acceso y pulsa la puerta blindada.',
      ],
    },
    {
      id: 'secuencia', hecho: () => false, disponible: (a) => a.flag('tarjetaPuesta') && a.flag('sesion'),
      pistas: [
        'El protocolo pide los sectores en orden cronológico, pero el registro está ordenado por prioridad.',
        'Ordena los fallos de contención por la hora: 03:09, 03:12, 03:14, 03:17.',
        'La secuencia es <b>verde, azul, rojo, amarillo</b>.',
      ],
    },
  ];

  window.SALA = {
    id: 'laboratorio',
    titulo: 'Laboratorio 9',
    subtitulo: 'Sala gratuita · 15 minutos · Dificultad fácil',
    duracion: 15 * 60,
    tresEstrellas: 10 * 60,
    ambiente: (api) => (api.flag('energia') ? 'lab' : 'lab-alarma'),
    sonidoFinal: 'compuerta',
    escena,
    objetos,
    hotspots,
    etapas,
    intro: `<p>Hace seis meses, la estación de investigación Boreal dejó de transmitir. Tu equipo de rescate ha llegado hasta el <b>Laboratorio 9</b>… y en cuanto has cruzado la puerta, el sistema de cierre se ha reactivado.</p>
            <p>La energía de reserva está caída y el oxígeno del módulo durará <b>15 minutos</b>. Averigua qué pasó aquí y anula el cierre.</p>`,
    mensajeInicial: 'La puerta blindada se cierra a tu espalda con un estruendo. Solo te alumbra una luz roja de emergencia que gira sin parar.',
    textoFinal: '<p>La puerta se abre al pasillo helado de la estación. Llevas contigo la tarjeta y los registros de la Dra. Ibarra: ahora sabes que el fallo no fue un accidente.</p>',
  };
})();
