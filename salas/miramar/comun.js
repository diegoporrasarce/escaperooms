/*
 * Sala cooperativa: Hotel Miramar (2 jugadores, cada uno en su ordenador)
 *
 * No hay conexión entre los dos navegadores: cada jugador ve cosas que sirven
 * para los candados del otro y tienen que contárselas (llamada o videollamada).
 * Los objetos viajan por el montaplatos: quien envía lee el número de la
 * etiqueta y quien recibe lo marca en su lado.
 *
 *   207 (jugador 1)                         208 (jugador 2)
 *   ─────────────────────────────────       ──────────────────────────────────
 *   cajón del escritorio  ◄── llave nº 17 ── abrigo del perchero
 *     └► telegrama (cifrado)                carta del restaurante (a oscuras)
 *   maleta: 4 símbolos   ◄── descripción ── pañuelo bordado
 *     └► billete a Biarritz
 *   boiserie del tabique ◄── boceto visto desde la 208 (¡en espejo!)
 *     └► bombilla nº 40 ──────────────────► lámpara ─► se puede leer la carta
 *   registro de huéspedes ── descarte ───► agenda del Duque ─► caja fuerte 316
 *                                              └► horario de trenes
 *   reloj parado 10:35 + billete ─────────► puerta 208: 1105
 *   puerta 207: ZAFIRO ◄── telegrama 3-1 7-1 5-1 6-3 2-3 4-7 + carta
 */
(function () {
  'use strict';

  const trazo = (d) => `<svg viewBox="0 0 40 40" width="54" height="54" aria-hidden="true"><g fill="none" stroke="#2a1a08" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${d.replace(/fill="#f3e7c6"/g, 'fill="#2a1a08"')}</g></svg>`;
  // Símbolos de la maleta. Hay parejas parecidas a propósito (triángulos, rayas).
  const GLIFOS = [
    { id: 'g1', nombre: 'Círculo atravesado por una raya vertical', d: '<circle cx="20" cy="20" r="11"/><path d="M20 4v32"/>' },
    { id: 'g2', nombre: 'Triángulo hacia abajo con un punto', d: '<path d="M8 10h24L20 32z"/><circle cx="20" cy="17" r="2" fill="#f3e7c6"/>' },
    { id: 'g3', nombre: 'Tres rayas iguales', d: '<path d="M8 12h24M8 20h24M8 28h24"/>' },
    { id: 'g4', nombre: 'Zigzag de tres picos', d: '<path d="M4 28l6-14 6 14 6-14 6 14 6-14"/>' },
    { id: 'g5', nombre: 'Rombo con una cruz dentro', d: '<path d="M20 4l15 16-15 16L5 20z"/><path d="M20 12v16M12 20h16"/>' },
    { id: 'g6', nombre: 'Triángulo hacia arriba con un punto', d: '<path d="M8 30h24L20 8z"/><circle cx="20" cy="23" r="2" fill="#f3e7c6"/>' },
    { id: 'g7', nombre: 'Tres rayas, la del medio más corta', d: '<path d="M8 12h24M14 20h12M8 28h24"/>' },
    { id: 'g8', nombre: 'Reloj de arena', d: '<path d="M10 6h20L10 34h20z"/>' },
  ];
  const ORDEN_MALETA = ['g5', 'g2', 'g7', 'g4'];

  // Boiserie del tabique: el boceto, visto desde la 208, numera desde el montaplatos.
  // Desde la 208 el montaplatos queda a la izquierda; desde la 207, a la derecha.
  const BOCETO = { 4: 1, 1: 2, 6: 3, 3: 4 };   // posición contando desde el montaplatos → orden
  const ORDEN_PANELES = ['p3', 'p6', 'p1', 'p4']; // en la 207, de izquierda a derecha

  const LLAVE = '17';
  const BOMBILLA = '40';
  const CAJA = '316';
  const RELOJ = '10:35';
  const TREN = '1105';
  const PALABRA = 'ZAFIRO';

  const CARTA = [
    ['Txangurro al horno', '6,50'],
    ['Merluza en salsa verde', '5,75'],
    ['Zurrukutuna', '2,25'],
    ['Bacalao al pil-pil', '5,25'],
    ['Flan de la casa', '1,50'],
    ['Chipirones en su tinta', '4,80'],
    ['Arroz con leche', '1,75'],
    ['Pimientos rellenos', '3,90'],
  ];
  const TELEGRAMA = '3-1 · 7-1 · 5-1 · 6-3 · 2-3 · 4-7';

  const REGISTRO = [
    ['Sra. Arrieta', '112', 'jueves 13', 'Viaja con un caniche. No fumadora.'],
    ['Sr. Bastida', '305', 'viernes 14', 'Pide ceniceros limpios cada mañana.'],
    ['Sr. Duarte', '318', 'jueves 13', 'Con perro pastor. No fuma, por prescripción médica.'],
    ['Sr. Esnaola', '316', 'jueves 13', 'Con perro. Fuma puros en el salón de lectura.'],
    ['Srta. Gil', '214', 'jueves 13', 'Viaja con su gato. Fuma en pipa (!).'],
    ['Sr. Larrea', '221', 'viernes 14', 'Con perro. Fumador.'],
    ['Sres. Vidal', '207 y 208', 'viernes 14', 'Pagó por adelantado. Pide no ser molestado.'],
    ['Sra. Zubiri', '110', 'sábado 15', 'Viaja con su doncella.'],
  ];

  const HORARIO = [
    ['09:50', 'Biarritz'], ['10:15', 'Madrid'], ['10:40', 'Bilbao'], ['10:50', 'Irún'],
    ['11:05', 'Biarritz'], ['11:30', 'Madrid'], ['12:40', 'Biarritz'],
  ];

  const ico = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
  const OBJ = {
    llavePequena: {
      nombre: 'Llavecita nº 17',
      descripcion: 'Una llave diminuta, de cajón. Lleva colgada una chapa de latón con un número: <b>17</b>.',
      icono: ico('<circle cx="15" cy="20" r="7" fill="none" stroke="#c9a24e" stroke-width="3.5"/><path d="M22 20h17M34 20v6" stroke="#c9a24e" stroke-width="3.5" stroke-linecap="round"/><rect x="10" y="30" width="16" height="12" rx="2" fill="#d9b66a"/><text x="18" y="40" font-size="9" text-anchor="middle" fill="#2a1a08" font-weight="bold">17</text>'),
    },
    bombilla: {
      nombre: 'Bombilla nº 40',
      descripcion: 'Una bombilla de rosca, nueva. En el casquillo, una etiqueta del almacén del hotel: <b>40</b>.',
      icono: ico('<path d="M24 6a12 12 0 0 1 7 22v6H17v-6A12 12 0 0 1 24 6z" fill="#f3e7c6" opacity=".9"/><rect x="17" y="34" width="14" height="8" rx="2" fill="#9a9aa0"/><text x="24" y="24" font-size="9" text-anchor="middle" fill="#2a1a08" font-weight="bold">40</text>'),
    },
  };

  const pergamino = (html) => `<div class="pergamino" style="text-align:left">${html}</div>`;

  const vistaCarta = () => pergamino(`<p style="text-align:center"><b>Restaurante del Hotel Miramar</b><br><i>Carta · junio de 1931</i></p>
    <table>${CARTA.map(([p, pr], i) => `<tr><td>${i + 1}.</td><td>${p}</td><td style="text-align:right">${pr} pts.</td></tr>`).join('')}</table>`);

  const vistaTelegrama = () => `<div class="pergamino telegrama" style="text-align:left">
    <p class="cab" style="text-align:center">TELÉGRAFOS · TELEGRAMA</p>
    <p>DESTINATARIO: SR. VIDAL · HOTEL MIRAMAR · HAB. 207</p>
    <p>TEXTO: CONFIRMO PEDIDO STOP<br>${TELEGRAMA} STOP<br>PIDA A LA CARTA STOP</p></div>`;

  const vistaRegistro = () => pergamino(`<p style="text-align:center"><b>Hotel Miramar · Registro de huéspedes</b><br><i>Semana del 12 al 18 de junio de 1931</i></p>
    <table><tr><th>Huésped</th><th>Hab.</th><th>Llegada</th><th>Observaciones de recepción</th></tr>
    ${REGISTRO.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`);

  const vistaHorario = () => pergamino(`<p style="text-align:center"><b>Compañía del Norte</b><br><i>Salidas de la estación de San Sebastián · días laborables</i></p>
    <table>${HORARIO.map(([h, d]) => `<tr><td><b>${h}</b></td><td>${d}</td></tr>`).join('')}</table>`);

  const vistaBillete = () => `<div class="pergamino billete" style="text-align:left">
    <p style="text-align:center"><b>COMPAÑÍA DEL NORTE</b><br>Billete de 1.ª clase</p>
    <p>De: <b>San Sebastián</b> · A: <b>Biarritz</b><br>Fecha: 16 de junio de 1931 · Hora: <i>(en blanco)</i></p>
    <p class="mano">Al salir pararé el reloj de la habitación. Mi tren será el primero que salga después.</p></div>`;

  const P = window.PINTURA;
  const MANO = '"Segoe Print", "Bradley Hand", "Lucida Handwriting", cursive';
  const cache = {};
  const una = (k, f) => cache[k] || (cache[k] = f());

  // Seda con trama fina, pliegues suaves y dobladillo
  const sedaURL = () => una('seda', () => P.url(P.lienzo(1040, 600, (g, w, h) => {
    g.fillStyle = '#efe5d2'; g.fillRect(0, 0, w, h);
    P.capaRuido(g, 0, 0, w, h, w / 2, h / 2, 3, 'overlay', 0.18);
    for (let y = 0; y < h; y += 3) { g.fillStyle = 'rgba(120,100,70,.05)'; g.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 3) { g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, 0, 1, h); }
    [[0.18, 0.12], [0.46, -0.1], [0.7, 0.14], [0.88, -0.08]].forEach(([t, k]) => {
      const gr = g.createLinearGradient(w * (t - 0.08), 0, w * (t + 0.08), h * 0.15);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.45, k > 0 ? `rgba(255,255,255,${k * 2})` : `rgba(60,40,20,${-k})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    });
    const v = g.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.6); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(80,50,20,.22)');
    g.fillStyle = v; g.fillRect(0, 0, w, h);
  }), true));

  const vistaPanuelo = () => `<svg viewBox="0 0 520 300" style="width:100%;max-width:560px;display:block;margin:0 auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))" role="img" aria-label="Pañuelo de seda con cuatro símbolos bordados en granate y una V en una esquina">
    <defs><filter id="hilo"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="1.6"/><feDropShadow dx=".6" dy=".9" stdDeviation=".5" flood-opacity=".45"/></filter></defs>
    <image href="${sedaURL()}" x="0" y="0" width="520" height="300"/>
    <rect x="12" y="12" width="496" height="276" fill="none" stroke="#7a1420" stroke-width="2.2" stroke-dasharray="3 2.4" filter="url(#hilo)"/>
    <rect x="20" y="20" width="480" height="260" fill="none" stroke="#7a1420" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 3"/>
    ${ORDEN_MALETA.map((id, i) => `<g transform="translate(${60 + i * 110} 90) scale(2.2)" filter="url(#hilo)"><g fill="none" stroke="#7a1420" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1.6 .5">${GLIFOS.find((g) => g.id === id).d.replace(/fill="#f3e7c6"/g, 'fill="#7a1420"')}</g></g>`).join('')}
    <text x="466" y="262" font-family="Georgia" font-style="italic" font-size="30" fill="#7a1420" text-anchor="middle" filter="url(#hilo)">V</text>
  </svg>`;

  // Papel arrugado (para el boceto de la papelera)
  const arrugadoURL = () => una('arrugado', () => P.url(P.lienzo(1040, 560, (g, w, h) => {
    g.drawImage(P.papelViejo(w, h, { semilla: 41, color: '#ece2c8', manchas: 2, tostado: 0.25 }), 0, 0);
    const r = P.azar(77);
    for (let i = 0; i < 46; i++) {
      const x = r() * w, y = r() * h, an = r() * Math.PI, l = 80 + r() * 260;
      const x2 = x + Math.cos(an) * l, y2 = y + Math.sin(an) * l;
      g.strokeStyle = `rgba(90,65,30,${0.08 + r() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      g.strokeStyle = `rgba(255,252,240,${0.2 + r() * 0.3})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + 2, y + 2); g.lineTo(x2 + 2, y2 + 2); g.stroke();
      g.fillStyle = r() < 0.5 ? 'rgba(80,55,20,.05)' : 'rgba(255,250,235,.08)';
      g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.lineTo(x2 + (r() - 0.5) * 160, y2 + (r() - 0.5) * 160); g.fill();
    }
  }), true));

  // Boceto del tabique, visto desde la 208: montaplatos a la izquierda
  const vistaBoceto = () => {
    let p = '';
    for (let k = 1; k <= 6; k++) {
      const x = 150 + (k - 1) * 58;
      p += `<rect x="${x}" y="70" width="48" height="130"/>`;
    }
    let n = '';
    for (let k = 1; k <= 6; k++) {
      const x = 150 + (k - 1) * 58;
      if (BOCETO[k]) n += `<circle cx="${x + 24}" cy="135" r="17"/><text x="${x + 24}" y="144" text-anchor="middle" font-family='${MANO}' font-size="22" fill="#8a2a2a" stroke="none">${BOCETO[k]}</text>`;
    }
    return `<svg viewBox="0 0 520 280" style="width:100%;max-width:560px;display:block;margin:0 auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))" role="img" aria-label="Boceto a lápiz del tabique desde la habitación 208: a la izquierda el montaplatos y luego seis paneles. Contando desde el montaplatos, el cuarto panel lleva un 1, el primero un 2, el sexto un 3 y el tercero un 4.">
      <defs><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="2.4"/></filter></defs>
      <image href="${arrugadoURL()}" x="0" y="0" width="520" height="280"/>
      <g>
        <text x="260" y="36" text-anchor="middle" font-family='${MANO}' font-size="18" fill="#3a3a3e" fill-opacity=".85">El tabique, desde mi lado (208)</text>
        <g fill="none" stroke="#3a3a3e" stroke-opacity=".8" stroke-width="1.8" filter="url(#lapiz)">
          <rect x="40" y="95" width="90" height="80"/>
          <path d="M40 95l90 80M130 95l-90 80" stroke-width="1" stroke-opacity=".4"/>
          ${p}
          <path d="M20 215h480"/>
        </g>
        <text x="85" y="195" text-anchor="middle" font-family='${MANO}' font-size="12" fill="#3a3a3e">montaplatos</text>
        <g fill="none" stroke="#8a2a2a" stroke-opacity=".85" stroke-width="1.8">${n}</g>
        <text x="260" y="250" text-anchor="middle" font-family='${MANO}' font-size="14" fill="#3a3a3e">Pulsar en este orden. El escondite abre del otro lado.</text>
      </g>
    </svg>`;
  };

  // Los documentos se ven en papel envejecido de verdad
  (function estiloPapel() {
    const papel = P.url(P.papelViejo(700, 900, { semilla: 5, color: '#ebdfc2', manchas: 3, tostado: 0.4, pliegues: [[0, 0.33, 1, 0.34], [0, 0.66, 1, 0.65]] }), true);
    const tele = P.url(P.papelViejo(700, 500, { semilla: 9, color: '#e6e4d6', manchas: 1, tostado: 0.25 }), true);
    const billete = P.url(P.papelViejo(600, 300, { semilla: 12, color: '#d8e0c4', manchas: 1, tostado: 0.3 }), true);
    const st = document.createElement('style');
    st.textContent = `
      #modal .pergamino { background: url(${papel}) center/cover; border-radius: 2px; box-shadow: 0 10px 24px rgba(0,0,0,.55), inset 0 0 30px rgba(110,70,20,.25); transform: rotate(-.35deg); color: #2e2214; }
      #modal .pergamino.telegrama { background-image: url(${tele}); font-family: "Courier New", Courier, monospace; letter-spacing: .02em; transform: rotate(.4deg); }
      #modal .pergamino.telegrama .cab { border-bottom: 2px solid #1a2a5a; color: #1a2a5a; font-family: Georgia, serif; font-weight: bold; letter-spacing: .12em; }
      #modal .pergamino.billete { background-image: url(${billete}); border-left: 3px dashed rgba(60,50,30,.5); max-width: 460px; margin-left: auto; margin-right: auto; }
      #modal .pergamino .mano, #modal .pergamino.mano { font-family: ${MANO}; color: #1f2a5a; }
      #modal .pergamino td { border-bottom-color: rgba(46,34,20,.3); }`;
    document.head.appendChild(st);
  })();

  // Montaplatos compartido: envía un objeto y recibe otro marcando su número
  function montaplatos({ envia, recibe }) {
    return {
      usa: [envia.objeto],
      accion: (api) => {
        if (api.usando(envia.objeto)) {
          api.quitar(envia.objeto);
          api.set(envia.flag);
          api.sonido('compuerta');
          return api.mensaje(`Dejas ${envia.texto} en la bandeja y tiras de la cuerda. El montaplatos se pierde hacia la otra habitación. Dile a tu compañero el número de la etiqueta: <b>${envia.numero}</b>.`);
        }
        if (api.flag(recibe.flag)) return api.mensaje('El montaplatos: un hueco en el tabique con una bandeja que sube y baja entre la 207 y la 208. Ahora está vacío.');
        api.teclado({
          titulo: 'Montaplatos',
          texto: `<p class="descripcion centrar">Un hueco en el tabique con una bandeja de madera que va de una habitación a la otra.
            Para <b>enviar</b> algo, pulsa aquí con el objeto en la mano.
            Para <b>recibir</b> lo que te mande tu compañero, marca el número de la etiqueta del paquete.</p>`,
          correcto: recibe.numero,
          alAcertar: () => {
            api.set(recibe.flag);
            api.anadir(recibe.objeto);
            api.sonido('objeto');
            api.mensaje(`La bandeja sube con un traqueteo. Dentro hay ${recibe.texto}.`);
          },
        });
      },
    };
  }

  const INTRO_COMUN = `<p><b>Sala cooperativa para dos.</b> Cada jugador abre su habitación en su propio ordenador y os llamáis por teléfono o videollamada.
    No podéis ver la pantalla del otro: casi todo lo que encontréis sirve para los candados de tu compañero, así que <b>describid con detalle</b> lo que veis.
    Los objetos se pasan por el <b>montaplatos</b> del tabique.</p>`;

  window.MIRAMAR = {
    GLIFOS, ORDEN_MALETA, ORDEN_PANELES, LLAVE, BOMBILLA, CAJA, RELOJ, TREN, PALABRA,
    OBJ, trazo, vistaCarta, vistaTelegrama, vistaRegistro, vistaHorario, vistaBillete, vistaPanuelo, vistaBoceto,
    montaplatos, INTRO_COMUN,
  };
})();
