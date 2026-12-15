/*
 * Sonido de Cerrojo: todo se sintetiza con Web Audio (sin archivos externos).
 *   Sonido.sfx(nombre, duracion?)  efecto puntual
 *   Sonido.ambiente(nombre|null)   bucle de fondo (cambia solo si es distinto)
 *   Sonido.silencio(bool) / Sonido.silenciado()
 */
(function () {
  'use strict';

  const CLAVE = 'cerrojo:silencio';
  let ctx = null, master, busSfx, busAmb, ruidoBuf = null;
  let silenciado = localStorage.getItem(CLAVE) === '1';
  let amb = null, ambNombre = null;

  function iniciar() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = silenciado ? 0 : 1;
      master.connect(ctx.destination);
      busSfx = ctx.createGain(); busSfx.gain.value = 0.7; busSfx.connect(master);
      busAmb = ctx.createGain(); busAmb.gain.value = 0.45; busAmb.connect(master);
      const n = ctx.sampleRate * 2;
      ruidoBuf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = ruidoBuf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
    return ctx;
  }

  /* ---------- Bloques básicos ---------- */
  function envolvente(g, t, vol, ataque, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  function tono(freq, dur, o = {}) {
    const t = ctx.currentTime + (o.retardo || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.tipo || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (o.hasta) osc.frequency.exponentialRampToValueAtTime(o.hasta, t + dur);
    envolvente(g, t, o.vol || 0.15, o.ataque || 0.005, dur);
    let salida = g;
    if (o.filtro) {
      const f = ctx.createBiquadFilter();
      f.type = o.filtro; f.frequency.value = o.ff || 1000; f.Q.value = o.q || 1;
      g.connect(f); salida = f;
    }
    osc.connect(g);
    salida.connect(o.bus || busSfx);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  function ruido(dur, o = {}) {
    const t = ctx.currentTime + (o.retardo || 0);
    const src = ctx.createBufferSource();
    src.buffer = ruidoBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = o.filtro || 'lowpass';
    f.frequency.setValueAtTime(o.ff || 1000, t);
    if (o.ffHasta) f.frequency.exponentialRampToValueAtTime(o.ffHasta, t + dur);
    f.Q.value = o.q || 1;
    const g = ctx.createGain();
    envolvente(g, t, o.vol || 0.1, o.ataque || 0.005, dur);
    src.connect(f); f.connect(g); g.connect(o.bus || busSfx);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  const notas = (lista, paso, o) => lista.forEach((f, i) => tono(f, o.dur || 0.25, { ...o, retardo: (o.retardo || 0) + i * paso }));

  /* ---------- Efectos ---------- */
  const SFX = {
    click: () => { ruido(0.04, { filtro: 'highpass', ff: 2500, vol: 0.12 }); tono(900, 0.03, { vol: 0.04 }); },
    tecla: () => tono(1250, 0.045, { tipo: 'square', vol: 0.035, filtro: 'lowpass', ff: 3000 }),
    dial: () => { ruido(0.03, { filtro: 'bandpass', ff: 3200, q: 4, vol: 0.18 }); tono(320, 0.04, { tipo: 'triangle', vol: 0.08 }); },
    abrir: () => ruido(0.2, { filtro: 'bandpass', ff: 700, ffHasta: 2600, q: 1.5, vol: 0.05, ataque: 0.05 }),
    objeto: () => notas([660, 880, 1320], 0.07, { tipo: 'sine', vol: 0.12, dur: 0.3 }),
    usar: () => { tono(220, 0.16, { tipo: 'triangle', hasta: 330, vol: 0.12 }); ruido(0.05, { filtro: 'bandpass', ff: 2000, vol: 0.12, retardo: 0.12 }); },
    nope: () => tono(320, 0.14, { tipo: 'sine', hasta: 200, vol: 0.09 }),
    exito: () => {
      ruido(0.06, { filtro: 'lowpass', ff: 1500, vol: 0.25 });
      notas([523, 659, 784], 0.06, { tipo: 'triangle', vol: 0.1, dur: 0.45, retardo: 0.05 });
    },
    error: () => { tono(190, 0.14, { tipo: 'square', vol: 0.06, filtro: 'lowpass', ff: 1200 }); tono(140, 0.2, { tipo: 'square', vol: 0.06, filtro: 'lowpass', ff: 1200, retardo: 0.15 }); },
    pista: () => { tono(880, 0.3, { hasta: 1320, vol: 0.08 }); tono(1760, 0.4, { vol: 0.04, retardo: 0.15 }); },
    tic: () => ruido(0.025, { filtro: 'highpass', ff: 4500, vol: 0.12 }),
    alerta: () => { tono(880, 0.12, { vol: 0.1 }); tono(880, 0.12, { vol: 0.1, retardo: 0.2 }); },
    victoria: () => {
      notas([523, 659, 784, 1047], 0.12, { tipo: 'triangle', vol: 0.12, dur: 0.3 });
      [523, 659, 784, 1047].forEach((f) => tono(f, 1.6, { tipo: 'sine', vol: 0.07, ataque: 0.05, retardo: 0.5 }));
    },
    // Específicos de salas
    puerta: () => { tono(110, 0.9, { tipo: 'sawtooth', hasta: 75, vol: 0.06, filtro: 'lowpass', ff: 700, ataque: 0.1 }); ruido(0.25, { filtro: 'lowpass', ff: 220, vol: 0.4, retardo: 0.8 }); },
    fuego: () => ruido(1.2, { filtro: 'lowpass', ff: 300, ffHasta: 2200, vol: 0.25, ataque: 0.15 }),
    burbuja: () => [0, 0.12, 0.3].forEach((r) => tono(260 + Math.random() * 200, 0.09, { hasta: 700, vol: 0.08, retardo: r })),
    freno: () => {
      tono(1900, 2.2, { tipo: 'sawtooth', hasta: 1100, vol: 0.04, filtro: 'bandpass', ff: 1800, q: 6, ataque: 0.1 });
      ruido(2.4, { filtro: 'bandpass', ff: 3000, ffHasta: 800, q: 2, vol: 0.12, ataque: 0.1 });
    },
    energia: () => { ruido(0.08, { filtro: 'lowpass', ff: 800, vol: 0.4 }); tono(40, 1.6, { tipo: 'sawtooth', hasta: 120, vol: 0.1, filtro: 'lowpass', ff: 500, ataque: 0.2 }); },
    chispa: () => { ruido(0.12, { filtro: 'highpass', ff: 3000, vol: 0.25 }); ruido(0.08, { filtro: 'highpass', ff: 5000, vol: 0.15, retardo: 0.09 }); },
    compuerta: () => { ruido(1.4, { filtro: 'bandpass', ff: 4000, ffHasta: 400, q: 1, vol: 0.15, ataque: 0.05 }); ruido(0.3, { filtro: 'lowpass', ff: 160, vol: 0.5, retardo: 1.2 }); },
    pitido: (dur) => tono(700, dur || 0.2, { vol: 0.07, ataque: 0.01 }),
    pasos: () => [0, 0.32, 0.64].forEach((r) => ruido(0.09, { filtro: 'lowpass', ff: 380, vol: 0.28, retardo: r })),
    proyector: () => { ruido(0.05, { filtro: 'bandpass', ff: 2500, vol: 0.2 }); tono(110, 1.2, { tipo: 'sawtooth', vol: 0.03, filtro: 'lowpass', ff: 400, ataque: 0.2, retardo: 0.05 }); },
    cajaMusica: () => {
      // Melodía original de caja de música (pentatónica)
      const m = [1319, 1175, 988, 1175, 1319, 1568, 1319, 988, 880, 988, 1175, 988, 784, 880, 988];
      m.forEach((f, i) => { tono(f, 0.9, { vol: 0.06, ataque: 0.003, retardo: i * 0.22 }); tono(f * 2, 0.4, { vol: 0.015, ataque: 0.003, retardo: i * 0.22 }); });
    },
    madera: () => { ruido(0.12, { filtro: 'lowpass', ff: 700, vol: 0.3 }); tono(160, 0.15, { tipo: 'triangle', vol: 0.08 }); },
  };

  /* ---------- Ambientes ---------- */
  // Cada ambiente devuelve una función que lo detiene.
  function bucleRuido(o) {
    const src = ctx.createBufferSource();
    src.buffer = ruidoBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = o.filtro || 'lowpass'; f.frequency.value = o.ff || 400; f.Q.value = o.q || 1;
    const g = ctx.createGain(); g.gain.value = o.vol || 0.1;
    src.connect(f); f.connect(g); g.connect(busAmb);
    let lfo = null;
    if (o.lfo) {
      lfo = ctx.createOscillator(); lfo.frequency.value = o.lfo;
      const lg = ctx.createGain(); lg.gain.value = (o.vol || 0.1) * 0.7;
      lfo.connect(lg); lg.connect(g.gain); lfo.start();
    }
    src.start();
    return () => { src.stop(); if (lfo) lfo.stop(); };
  }
  function bucleTono(freq, vol, tipo) {
    const o = ctx.createOscillator(); o.type = tipo || 'sine'; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.value = vol;
    o.connect(g); g.connect(busAmb); o.start();
    return () => o.stop();
  }
  function cada(minMs, maxMs, fn) {
    let t;
    const sig = () => { t = setTimeout(() => { fn(); sig(); }, minMs + Math.random() * (maxMs - minMs)); };
    sig();
    return () => clearTimeout(t);
  }

  const AMBIENTES = {
    noche: () => [
      bucleRuido({ ff: 350, vol: 0.06, lfo: 0.07 }),
      cada(1800, 5000, () => {
        const n = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n; i++) tono(4300 + Math.random() * 300, 0.04, { vol: 0.02, retardo: i * 0.09, bus: busAmb });
      }),
    ],
    botica: () => [
      bucleRuido({ ff: 260, vol: 0.05, lfo: 0.05 }),
      cada(5000, 11000, () => tono(1200 + Math.random() * 400, 0.5, { vol: 0.008, bus: busAmb, ataque: 0.2 })),
    ],
    'botica-fuego': () => [
      bucleRuido({ ff: 260, vol: 0.12, lfo: 0.3 }),
      cada(80, 600, () => ruido(0.02 + Math.random() * 0.03, { filtro: 'highpass', ff: 1500 + Math.random() * 3000, vol: 0.03 + Math.random() * 0.07, bus: busAmb })),
      cada(2500, 6000, () => [0, 0.15].forEach((r) => tono(240 + Math.random() * 150, 0.08, { hasta: 520, vol: 0.03, retardo: r, bus: busAmb }))),
    ],
    tren: () => [
      bucleRuido({ ff: 140, vol: 0.22, lfo: 0.4 }),
      bucleRuido({ filtro: 'bandpass', ff: 900, q: 0.8, vol: 0.02 }),
      (() => {
        const golpe = (r) => ruido(0.07, { filtro: 'lowpass', ff: 260, vol: 0.35, retardo: r, bus: busAmb });
        const t = setInterval(() => { golpe(0); golpe(0.16); golpe(0.62); golpe(0.78); }, 1300);
        return () => clearInterval(t);
      })(),
    ],
    'lab-alarma': () => [
      bucleTono(48, 0.06, 'sine'),
      bucleRuido({ ff: 500, vol: 0.03 }),
      (() => {
        const t = setInterval(() => { tono(660, 0.35, { tipo: 'triangle', vol: 0.025, bus: busAmb }); tono(520, 0.35, { tipo: 'triangle', vol: 0.025, retardo: 0.4, bus: busAmb }); }, 1600);
        return () => clearInterval(t);
      })(),
    ],
    gabinete: () => [
      bucleRuido({ filtro: 'bandpass', ff: 1800, q: 0.7, vol: 0.012 }),
      bucleRuido({ ff: 200, vol: 0.04, lfo: 0.05 }),
      (() => {
        let par = false;
        const t = setInterval(() => { par = !par; ruido(0.03, { filtro: 'bandpass', ff: par ? 3200 : 2600, q: 6, vol: 0.09, bus: busAmb }); }, 1000);
        return () => clearInterval(t);
      })(),
      cada(150, 900, () => ruido(0.01, { filtro: 'highpass', ff: 4000, vol: 0.02 + Math.random() * 0.03, bus: busAmb })),
    ],
    lab: () => [
      bucleTono(120, 0.012, 'sawtooth'),
      bucleTono(60, 0.04, 'sine'),
      bucleRuido({ ff: 900, vol: 0.035, lfo: 0.1 }),
      cada(6000, 14000, () => [0, 0.12, 0.24].forEach((r) => tono(1800, 0.05, { tipo: 'square', vol: 0.008, retardo: r, bus: busAmb }))),
    ],
  };

  /* ---------- API pública ---------- */
  function sfx(nombre, dur) {
    if (silenciado || !SFX[nombre] || !iniciar()) return;
    try { SFX[nombre](dur); } catch (e) { /* audio no disponible */ }
  }

  function ambiente(nombre) {
    if (nombre === ambNombre) return;
    if (amb) { amb.forEach((parar) => { try { parar(); } catch (e) { /* ya parado */ } }); amb = null; }
    ambNombre = nombre;
    if (!nombre || silenciado || !AMBIENTES[nombre] || !iniciar()) return;
    amb = AMBIENTES[nombre]();
  }

  function silencio(v) {
    silenciado = v;
    localStorage.setItem(CLAVE, v ? '1' : '0');
    const actual = ambNombre;
    if (v) { ambiente(null); ambNombre = actual; }
    if (ctx) master.gain.setTargetAtTime(v ? 0 : 1, ctx.currentTime, 0.05);
    if (!v && actual) { ambNombre = null; ambiente(actual); }
  }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  window.Sonido = { sfx, ambiente, silencio, silenciado: () => silenciado };
})();
