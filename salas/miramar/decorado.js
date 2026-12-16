/*
 * Hotel Miramar · decorado: muebles y objetos pintados con pintura.js
 * y el montaje de cada pared (fondo + objetos + luz) como SVG.
 */
(function () {
  'use strict';
  const P = window.PINTURA;
  const { lienzo, madera, gradMetal, esfera, bisel, rectRed, rellenar, volumenV, volumenH, azar, capaRuido, LATON, ACERO } = P;
  const PI = Math.PI;
  const SERIF = 'Georgia, "Times New Roman", serif';
  const MANO = '"Segoe Print", "Bradley Hand", "Lucida Handwriting", cursive';

  const sombraTexto = (g, fn) => { g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 2; g.shadowOffsetY = 1; fn(); g.restore(); };

  /* ======================================================================
   * Paredes
   * ==================================================================== */
  // Pared de hotel: papel pintado, friso de madera, zócalo y suelo en perspectiva
  function pared(g, w, h, o) {
    const zy = o.zocaloY || 640, sy = o.sueloY || 930;
    g.drawImage(P.papelPintado(w, zy, o.papel), 0, 0);
    // cornisa
    const cor = madera(w, 52, { color: o.madera, semilla: 41, arcos: 0 });
    g.drawImage(cor, 0, 0);
    volumenV(g, 0, 0, w, 52, 0.6);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 52, w, 6);
    // friso (boiserie baja)
    const fr = madera(w, sy - zy, { color: o.madera, tabla: 0, semilla: 42, aranazos: 30 });
    g.drawImage(fr, 0, zy);
    const n = Math.round(w / 330), pw = w / n;
    for (let i = 0; i < n; i++) {
      const x = i * pw + 26, y = zy + 52, ww = pw - 52, hh = sy - zy - 110;
      bisel(g, x, y, ww, hh, 14, 0.16, 0.5, true);
      bisel(g, x + 22, y + 22, ww - 44, hh - 44, 10, 0.14, 0.4);
    }
    // barandilla
    const ba = madera(w, 30, { color: o.madera, semilla: 43, arcos: 0 });
    g.drawImage(ba, 0, zy - 8); volumenV(g, 0, zy - 8, w, 30, 0.7);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, zy + 22, w, 6);
    // rodapié
    const ro = madera(w, 40, { color: o.madera, semilla: 44, arcos: 0 });
    g.drawImage(ro, 0, sy - 40); volumenV(g, 0, sy - 40, w, 40, 0.6);
    suelo(g, w, h, sy, o.suelo || '#5a3418');
  }

  function suelo(g, w, h, sy, color) {
    const vx = w / 2, vy = 420, k = (h - vy) / (sy - vy);
    const tex = madera(260, h - sy + 10, { color, vertical: true, semilla: 61, arcos: 0 });
    const ancho = 150;
    for (let x = -ancho * 6, i = 0; x < w + ancho * 6; x += ancho, i++) {
      const xa = x, xb = x + ancho;
      const ba = vx + (xa - vx) * k, bb = vx + (xb - vx) * k;
      g.save();
      g.beginPath(); g.moveTo(xa, sy); g.lineTo(xb, sy); g.lineTo(bb, h); g.lineTo(ba, h); g.closePath(); g.clip();
      const minx = Math.min(xa, ba), maxx = Math.max(xb, bb);
      g.drawImage(tex, 0, (i * 37) % 10, 260, h - sy, minx, sy, maxx - minx, h - sy);
      g.fillStyle = i % 3 === 0 ? 'rgba(0,0,0,.12)' : i % 3 === 1 ? 'rgba(255,220,180,.04)' : 'rgba(0,0,0,.04)';
      g.fill();
      g.restore();
      g.strokeStyle = 'rgba(8,3,1,.7)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(xa, sy); g.lineTo(ba, h); g.stroke();
    }
    // juntas transversales
    const r = azar(5);
    for (let i = 0; i < 60; i++) {
      const t = r(), y = sy + (h - sy) * t * t;
      const xa = r() * w;
      g.fillStyle = 'rgba(8,3,1,.55)'; g.fillRect(xa, y, 150 * (1 + t * 0.3), 1.5);
    }
    // sombra de contacto con la pared y brillo del barniz
    const gr = g.createLinearGradient(0, sy, 0, h);
    gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(0.15, 'rgba(0,0,0,.1)'); gr.addColorStop(0.6, 'rgba(255,230,200,.04)'); gr.addColorStop(1, 'rgba(0,0,0,.3)');
    g.fillStyle = gr; g.fillRect(0, sy, w, h - sy);
  }

  // Pared entera de boiserie (el tabique)
  function paredBoiserie(g, w, h, o) {
    const sy = o.sueloY || 930;
    g.drawImage(madera(w, sy, { color: o.madera, vertical: true, semilla: 71, aranazos: 60 }), 0, 0);
    const cor = madera(w, 52, { color: o.madera, semilla: 41, arcos: 0 });
    g.drawImage(cor, 0, 0); volumenV(g, 0, 0, w, 52, 0.6);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 52, w, 6);
    // paneles altos de adorno (encima de los del acertijo)
    (o.altos || []).forEach(([x, y, ww, hh]) => { bisel(g, x, y, ww, hh, 12, 0.15, 0.5, true); bisel(g, x + 18, y + 18, ww - 36, hh - 36, 8, 0.12, 0.35); });
    const ro = madera(w, 40, { color: o.madera, semilla: 44, arcos: 0 });
    g.drawImage(ro, 0, sy - 40); volumenV(g, 0, sy - 40, w, 40, 0.6);
    suelo(g, w, h, sy, o.suelo || '#5a3418');
  }

  /* ======================================================================
   * Objetos
   * ==================================================================== */
  function aplique(encendido) {
    return lienzo(150, 280, (g, w) => {
      // placa
      g.fillStyle = gradMetal(g, 45, 0, 105, 0); g.beginPath(); g.ellipse(75, 200, 26, 44, 0, 0, PI * 2); g.fill();
      g.strokeStyle = 'rgba(40,25,5,.6)'; g.lineWidth = 2; g.beginPath(); g.ellipse(75, 200, 20, 36, 0, 0, PI * 2); g.stroke();
      // brazo
      g.lineCap = 'round';
      g.strokeStyle = '#3a2808'; g.lineWidth = 12;
      g.beginPath(); g.moveTo(75, 215); g.bezierCurveTo(140, 200, 120, 130, 75, 120); g.stroke();
      g.strokeStyle = gradMetal(g, 60, 0, 140, 0); g.lineWidth = 8;
      g.beginPath(); g.moveTo(75, 215); g.bezierCurveTo(140, 200, 120, 130, 75, 120); g.stroke();
      esfera(g, 75, 116, 11, '#fff2c0', '#c9a24e', '#3a2808');
      // tulipa
      const tul = () => { g.beginPath(); g.moveTo(52, 110); g.bezierCurveTo(30, 80, 18, 40, 22, 18); g.quadraticCurveTo(75, 34, 128, 18); g.bezierCurveTo(132, 40, 120, 80, 98, 110); g.closePath(); };
      tul();
      const gr = g.createLinearGradient(20, 0, 130, 0);
      if (encendido) { gr.addColorStop(0, '#f6d9a0'); gr.addColorStop(0.45, '#fff8e8'); gr.addColorStop(1, '#e8b870'); }
      else { gr.addColorStop(0, '#8a8478'); gr.addColorStop(0.45, '#d8d2c4'); gr.addColorStop(1, '#6a645a'); }
      g.fillStyle = gr; g.fill();
      g.save(); tul(); g.clip();
      for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(120,80,30,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(30 + i * 11, 20); g.quadraticCurveTo(40 + i * 9, 70, 55 + i * 5, 112); g.stroke(); }
      if (encendido) { const h2 = g.createRadialGradient(75, 40, 0, 75, 40, 60); h2.addColorStop(0, 'rgba(255,255,240,.95)'); h2.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = h2; g.fillRect(0, 0, w, 120); }
      g.restore();
      g.strokeStyle = encendido ? 'rgba(255,240,200,.8)' : 'rgba(255,255,255,.5)'; g.lineWidth = 3;
      g.beginPath(); g.ellipse(75, 20, 53, 7, 0, 0, PI * 2); g.stroke();
    });
  }

  function panel(w, h, semilla, color) {
    return lienzo(w, h, (g) => {
      g.drawImage(madera(w, h, { color, vertical: true, semilla, aranazos: 6 }), 0, 0);
      bisel(g, 0, 0, w, h, 10, 0.22, 0.55);
      g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2; g.strokeRect(20, 20, w - 40, h - 40);
      const cmp = madera(w - 52, h - 52, { color, vertical: true, semilla: semilla + 5 });
      g.drawImage(cmp, 26, 26);
      bisel(g, 26, 26, w - 52, h - 52, 16, 0.2, 0.5);
      g.strokeStyle = 'rgba(255,230,190,.12)'; g.lineWidth = 1.5; g.strokeRect(48, 48, w - 96, h - 96);
    });
  }
  // Panel abierto como una portezuela (bisagras a la izquierda); el lienzo tiene 70 px más a la izquierda
  function panelAbierto(w, h, color) {
    return lienzo(w + 70, h, (g) => {
      const x0 = 70;
      // hueco
      g.fillStyle = '#0c0603'; g.fillRect(x0, 0, w, h);
      g.drawImage(madera(w - 30, h - 30, { color: '#3a2412', vertical: true, semilla: 88 }), x0 + 15, 15);
      const sg = g.createLinearGradient(x0, 0, x0 + w, 0); sg.addColorStop(0, 'rgba(0,0,0,.85)'); sg.addColorStop(0.5, 'rgba(0,0,0,.45)'); sg.addColorStop(1, 'rgba(0,0,0,.75)');
      g.fillStyle = sg; g.fillRect(x0, 0, w, h);
      bisel(g, x0, 0, w, h, 15, 0.12, 0.7, true);
      // repisa
      g.fillStyle = '#4a2c16'; g.fillRect(x0 + 15, h * 0.62, w - 30, 10); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x0 + 15, h * 0.62 + 10, w - 30, 14);
      // hoja abierta, casi de canto
      const tex = madera(80, h, { color, vertical: true, semilla: 89 });
      rellenar(g, tex, () => { g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 - 62, 26); g.lineTo(x0 - 62, h - 26); g.lineTo(x0, h); g.closePath(); }, x0 - 70, 0);
      const ho = g.createLinearGradient(x0 - 62, 0, x0, 0); ho.addColorStop(0, 'rgba(255,230,200,.12)'); ho.addColorStop(1, 'rgba(0,0,0,.35)');
      g.fillStyle = ho; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 - 62, 26); g.lineTo(x0 - 62, h - 26); g.lineTo(x0, h); g.closePath(); g.fill();
      g.fillStyle = gradMetal(g, x0 - 4, 0, x0 + 4, 0); g.fillRect(x0 - 3, 40, 6, 46); g.fillRect(x0 - 3, h - 86, 6, 46);
    });
  }

  function montaplatos(texto) {
    return lienzo(320, 420, (g, w) => {
      // marco de latón
      g.fillStyle = gradMetal(g, 0, 0, 0, 330, ['#3e2a0c', '#a07a30', '#e8c878', '#c39a46', '#8a6524', '#5a3e12', '#2e1e08']);
      rectRed(g, 10, 10, 300, 320, 6); g.fill();
      bisel(g, 10, 10, 300, 320, 8, 0.35, 0.5);
      // hueco del montacargas
      g.fillStyle = '#060302'; g.fillRect(34, 34, 252, 272);
      const fo = g.createLinearGradient(0, 34, 0, 306); fo.addColorStop(0, '#1a0e06'); fo.addColorStop(0.5, '#0a0503'); fo.addColorStop(1, '#1e1208');
      g.fillStyle = fo; g.fillRect(44, 44, 232, 252);
      // cuerdas
      [62, 258].forEach((x) => { g.strokeStyle = '#8a7350'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 34); g.lineTo(x, 306); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1; g.setLineDash([3, 4]); g.stroke(); g.setLineDash([]); });
      // bandeja
      const tex = madera(260, 60, { color: '#7a4a26', semilla: 93 });
      rellenar(g, tex, () => { g.beginPath(); g.moveTo(50, 230); g.lineTo(270, 230); g.lineTo(286, 262); g.lineTo(34, 262); g.closePath(); }, 30, 220);
      g.fillStyle = 'rgba(255,230,190,.1)'; g.fillRect(50, 230, 220, 3);
      const fr = madera(252, 20, { color: '#5a321a', semilla: 94 }); g.drawImage(fr, 34, 262); volumenV(g, 34, 262, 252, 20, 0.6);
      // persiana de lamas recogida arriba
      for (let i = 0; i < 6; i++) { const y = 34 + i * 14; const la = madera(252, 14, { color: '#6a3c1e', semilla: 95 + i }); g.drawImage(la, 34, y); volumenV(g, 34, y, 252, 14, 0.7); }
      g.fillStyle = gradMetal(g, 150, 0, 170, 0); rectRed(g, 145, 112, 30, 10, 3); g.fill();
      // placa esmaltada
      g.fillStyle = gradMetal(g, 0, 345, 0, 395); rectRed(g, 70, 345, 180, 50, 8); g.fill();
      g.fillStyle = '#f2ead6'; rectRed(g, 78, 352, 164, 36, 5); g.fill();
      g.fillStyle = '#1a2a5a'; g.font = `bold 22px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(texto || 'SERVICIO', 160, 371);
      [82, 238].forEach((x) => esfera(g, x, 370, 3.5, '#fff', '#c9a24e', '#3a2808'));
      void w;
    });
  }

  // Vista nocturna de la bahía para las ventanas
  function vistaBahia(w, h, semilla) {
    const r = azar(semilla || 3);
    return lienzo(w, h, (g) => {
      const hz = h * 0.56;
      const cielo = g.createLinearGradient(0, 0, 0, hz);
      cielo.addColorStop(0, '#02050f'); cielo.addColorStop(0.6, '#0a1634'); cielo.addColorStop(1, '#1c2c52');
      g.fillStyle = cielo; g.fillRect(0, 0, w, hz);
      for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; const s = r() * 1.6; g.fillRect(r() * w, r() * hz * 0.8, s, s); }
      // nubes iluminadas por la luna
      g.save(); g.globalAlpha = 0.5; capaRuido(g, 0, hz * 0.15, w, hz * 0.6, 7, 5, semilla + 3, 'screen', 0.25); g.restore();
      const mx = w * 0.7, my = h * 0.17;
      P.halo(g, mx, my, h * 0.35, '200,215,255', 0.35);
      esfera(g, mx, my, h * 0.035, '#ffffff', '#f2f0e0', '#c8c4b0');
      // monte (Igueldo) con luces
      g.fillStyle = '#04070f';
      g.beginPath(); g.moveTo(0, hz - h * 0.12); g.bezierCurveTo(w * 0.08, hz - h * 0.15, w * 0.16, hz - h * 0.08, w * 0.24, hz); g.lineTo(0, hz); g.fill();
      for (let i = 0; i < 8; i++) P.halo(g, w * (0.02 + r() * 0.16), hz - h * (0.02 + r() * 0.07), 5, '255,215,150', 0.8);
      // isla con faro
      g.beginPath(); g.moveTo(w * 0.47, hz); g.bezierCurveTo(w * 0.5, hz - h * 0.045, w * 0.58, hz - h * 0.05, w * 0.62, hz); g.fill();
      P.halo(g, w * 0.545, hz - h * 0.048, 18, '255,240,200', 0.9);
      // mar
      const mar = g.createLinearGradient(0, hz, 0, h);
      mar.addColorStop(0, '#16264a'); mar.addColorStop(0.3, '#0b1630'); mar.addColorStop(1, '#03060f');
      g.fillStyle = mar; g.fillRect(0, hz, w, h - hz);
      for (let y = hz + 2; y < h; y += 2 + (y - hz) * 0.03) {
        const t = (y - hz) / (h - hz);
        for (let k = 0; k < 6; k++) {
          const dx = (r() - 0.5) * (30 + t * 160);
          g.fillStyle = `rgba(230,235,255,${(0.5 - t * 0.35) * r()})`;
          g.fillRect(mx + dx, y, 4 + r() * 14 * (1 + t * 2), 1 + t * 1.5);
        }
        g.fillStyle = `rgba(120,150,200,${0.05 * r()})`; g.fillRect(r() * w, y, 30 + r() * 80, 1);
      }
      // paseo de la Concha: luces en curva y sus reflejos
      for (let i = 0; i < 26; i++) {
        const t = i / 25, x = w * (0.24 + t * 0.22), y = hz + h * 0.004 + t * h * 0.012;
        P.halo(g, x, y, 6, '255,210,140', 0.9);
        g.fillStyle = 'rgba(255,200,120,.22)'; g.fillRect(x - 0.8, y + 3, 1.6, 10 + r() * 22);
      }
    });
  }

  function ventana(w, h, semilla) {
    return lienzo(w, h, (g) => {
      const m = 34; // marco
      g.drawImage(vistaBahia(w - m * 2, h - m * 2 - 30, semilla), m, m);
      // reflejos del cristal
      g.save(); g.globalCompositeOperation = 'screen';
      [[0.15, 0.1], [0.62, 0.05]].forEach(([a, b]) => {
        const gr = g.createLinearGradient(w * a, 0, w * a + 160, h * 0.4); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(200,215,255,${b})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.fillRect(m, m, w - 2 * m, h - 2 * m);
      });
      g.restore();
      const crema = (x, y, ww, hh, f = 0.4) => {
        const gr = g.createLinearGradient(x, y, x + ww, y + hh);
        gr.addColorStop(0, '#efe8d6'); gr.addColorStop(1, '#cfc6b0');
        g.fillStyle = gr; g.fillRect(x, y, ww, hh);
        bisel(g, x, y, ww, hh, Math.min(6, ww / 4, hh / 4), 0.3, f);
      };
      crema(0, 0, w, m); crema(0, 0, m, h); crema(w - m, 0, m, h); crema(0, h - m - 30, w, m);
      // alféizar
      crema(-10, h - 30, w + 20, 30, 0.6);
      // parteluz y travesaños de las dos hojas
      crema(w / 2 - 12, 0, 24, h - 30);
      [0.36, 0.66].forEach((t) => { crema(m, (h - 30) * t - 8, w / 2 - m - 12, 16, 0.35); crema(w / 2 + 12, (h - 30) * t - 8, w / 2 - m - 12, 16, 0.35); });
      // falleba (sin manilla)
      g.fillStyle = gradMetal(g, w / 2 - 6, 0, w / 2 + 6, 0); g.fillRect(w / 2 - 5, h * 0.25, 10, h * 0.4);
      esfera(g, w / 2, h * 0.47, 9, '#fff2c0', '#a07a30', '#2e1e08');
      g.fillStyle = '#1a1208'; g.fillRect(w / 2 - 3, h * 0.465, 6, 6);
    });
  }

  function cortina(w, h, color, semilla) {
    return lienzo(w, h, (g) => {
      const r = azar(semilla);
      const forma = () => { g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.bezierCurveTo(w * 0.9, h * 0.45, w * 0.72, h * 0.6, w * 0.8, h); g.lineTo(0, h); g.closePath(); };
      g.save(); forma(); g.clip();
      g.fillStyle = color; g.fillRect(0, 0, w, h);
      // pliegues verticales
      const n = 7, ph = r() * 6;
      for (let x = 0; x < w; x += 2) {
        const v = Math.sin((x / w) * n * PI + ph) * 0.6 + Math.sin((x / w) * n * 2.3 * PI + ph * 2) * 0.25;
        g.fillStyle = v > 0 ? `rgba(255,200,190,${v * 0.13})` : `rgba(0,0,0,${-v * 0.45})`;
        g.fillRect(x, 0, 2, h);
      }
      capaRuido(g, 0, 0, w, h, w / 2, h / 2, semilla, 'overlay', 0.15);
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(0.2, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.25)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.restore();
      // alzapaños con borla
      const y = h * 0.6, x = w * 0.78;
      g.strokeStyle = gradMetal(g, 0, y - 8, 0, y + 8); g.lineWidth = 9; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(x * 0.6, y + 16, x, y); g.stroke();
      esfera(g, x + 4, y + 6, 12, '#fff0c0', '#c9a24e', '#4a3210');
      for (let i = 0; i < 16; i++) { g.strokeStyle = i % 2 ? '#a07a30' : '#e8c878'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 4 + (i - 8) * 1.2, y + 14); g.lineTo(x + 4 + (i - 8) * 2.2, y + 62); g.stroke(); }
    });
  }

  function galeria(w, color) {
    return lienzo(w, 90, (g) => {
      g.fillStyle = color; g.fillRect(0, 0, w, 70);
      for (let x = 0; x < w; x += 2) { const v = Math.sin(x / 26); g.fillStyle = v > 0 ? `rgba(255,200,190,${v * 0.1})` : `rgba(0,0,0,${-v * 0.35})`; g.fillRect(x, 0, 2, 70); }
      volumenV(g, 0, 0, w, 70, 0.5);
      for (let x = 4; x < w; x += 9) { g.strokeStyle = x % 18 ? '#a07a30' : '#e0c070'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 68); g.lineTo(x + 1, 88); g.stroke(); }
      g.fillStyle = gradMetal(g, 0, 0, 0, 10); g.fillRect(0, 0, w, 8);
    });
  }

  function puerta(o) {
    const w = 470, h = 880;
    return lienzo(w, h, (g) => {
      const a = 34; // jambas
      g.drawImage(madera(w, h, { color: o.madera, vertical: true, semilla: 120 }), 0, 0);
      bisel(g, 0, 0, w, h, 10, 0.25, 0.6);
      bisel(g, a - 10, a - 10, w - 2 * a + 20, h - a + 10, 8, 0.2, 0.5, true);
      const hx = a, hy = a, hw = w - 2 * a, hh = h - a;
      g.drawImage(madera(hw, hh, { color: o.madera, vertical: true, semilla: 121, nudos: 0.4 }), hx, hy);
      g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(hx, hy, hw, hh);
      // cuarterones
      const cols = [hx + 34, hx + hw / 2 + 14], cw = hw / 2 - 48;
      [[40, 170], [250, 300], [590, 230]].forEach(([y, alto]) => cols.forEach((x) => {
        bisel(g, x, hy + y, cw, alto, 12, 0.22, 0.6, true);
        g.drawImage(madera(cw - 40, alto - 40, { color: o.madera, vertical: true, semilla: y + x }), x + 20, hy + y + 20);
        bisel(g, x + 20, hy + y + 20, cw - 40, alto - 40, 14, 0.24, 0.55);
      }));
      // número
      const ny = hy + 120;
      g.fillStyle = gradMetal(g, w / 2 - 60, 0, w / 2 + 60, 0); g.beginPath(); g.ellipse(w / 2, ny, 62, 30, 0, 0, PI * 2); g.fill();
      g.strokeStyle = 'rgba(40,25,5,.7)'; g.lineWidth = 2; g.beginPath(); g.ellipse(w / 2, ny, 54, 23, 0, 0, PI * 2); g.stroke();
      g.font = `bold 34px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = 'rgba(255,240,200,.55)'; g.fillText(o.numero, w / 2 + 1, ny + 2);
      g.fillStyle = '#2a1a06'; g.fillText(o.numero, w / 2, ny + 1);
      // bocallave y pomo
      const px = w - a - 62, py = hy + 470;
      g.fillStyle = gradMetal(g, px - 22, 0, px + 22, 0); rectRed(g, px - 22, py - 60, 44, 150, 18); g.fill();
      bisel(g, px - 22, py - 60, 44, 150, 4, 0.3, 0.4);
      esfera(g, px, py, 26, '#fff6d0', '#c9a24e', '#3a2808');
      g.fillStyle = '#120a04'; g.beginPath(); g.arc(px, py + 58, 6, 0, PI * 2); g.fill(); g.fillRect(px - 3, py + 58, 6, 16);
      // cerradura añadida
      const cy = py + 120;
      if (o.cerradura === 'letras') {
        g.fillStyle = gradMetal(g, px - 120, 0, px + 40, 0); rectRed(g, px - 150, cy, 190, 74, 6); g.fill();
        bisel(g, px - 150, cy, 190, 74, 5, 0.35, 0.5);
        const letras = 'AAAAAA';
        for (let i = 0; i < 6; i++) {
          const x = px - 140 + i * 29;
          g.fillStyle = gradMetal(g, 0, cy + 10, 0, cy + 64, ['#1a1208', '#6a4c18', '#e8c878', '#fff0c0', '#c39a46', '#5a3e12', '#1a1208']);
          g.fillRect(x, cy + 10, 25, 54);
          g.fillStyle = '#20140a'; g.font = `bold 20px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(letras[i], x + 12.5, cy + 38);
          g.globalAlpha = 0.35; g.font = `bold 12px ${SERIF}`;
          g.fillText(String.fromCharCode(((letras.charCodeAt(i) - 66 + 26) % 26) + 65), x + 12.5, cy + 17);
          g.fillText(String.fromCharCode(((letras.charCodeAt(i) - 64) % 26) + 65), x + 12.5, cy + 58);
          g.globalAlpha = 1;
        }
      } else {
        g.fillStyle = gradMetal(g, px - 70, 0, px + 40, 0); rectRed(g, px - 92, cy, 132, 176, 8); g.fill();
        bisel(g, px - 92, cy, 132, 176, 5, 0.35, 0.5);
        const t = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''];
        t.forEach((d, i) => {
          if (!d) return;
          const bx = px - 66 + (i % 3) * 40, by = cy + 26 + Math.floor(i / 3) * 40;
          esfera(g, bx, by, 15, '#fff6d0', '#b8923e', '#3a2808');
          g.fillStyle = '#2a1a06'; g.font = `bold 15px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d, bx, by + 1);
        });
      }
    });
  }

  function escritorio(o) {
    const w = 760, h = 340;
    return lienzo(w, h, (g) => {
      const tex = madera(w, h, { color: o.madera, semilla: 130, aranazos: 20 });
      // patas torneadas
      [[40, 1], [w - 100, -1]].forEach(([x]) => {
        rellenar(g, tex, () => { g.beginPath(); g.moveTo(x, 120); g.lineTo(x + 60, 120); g.quadraticCurveTo(x + 52, 220, x + 40, h); g.lineTo(x + 22, h); g.quadraticCurveTo(x + 8, 220, x, 120); g.closePath(); });
        volumenH(g, x, 120, 60, h - 120, 0.6);
      });
      // faldón
      g.drawImage(tex, 0, 0, w, 100, 20, 30, w - 40, 100); bisel(g, 20, 30, w - 40, 100, 6, 0.2, 0.5);
      // tablero
      g.drawImage(madera(w, 34, { color: o.madera, semilla: 131 }), 0, 0); volumenV(g, 0, 0, w, 34, 0.55);
      g.fillStyle = 'rgba(255,235,210,.18)'; g.fillRect(0, 0, w, 3);
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(20, 34, w - 40, 8);
      // cajones laterales falsos y cajón central con cerradura
      [[50, 170], [w - 220, 170]].forEach(([x, ww]) => { bisel(g, x, 48, ww, 70, 5, 0.18, 0.5); g.drawImage(madera(ww - 10, 60, { color: o.madera, semilla: x }), x + 5, 53); });
      const cx = w / 2 - 150;
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(cx - 3, 45, 306, 78);
      g.drawImage(madera(300, 72, { color: o.madera, semilla: 133 }), cx, 48); bisel(g, cx, 48, 300, 72, 6, 0.25, 0.55);
      g.fillStyle = gradMetal(g, w / 2 - 16, 0, w / 2 + 16, 0); g.beginPath(); g.ellipse(w / 2, 84, 15, 22, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#0a0602'; g.beginPath(); g.arc(w / 2, 79, 4, 0, PI * 2); g.fill(); g.fillRect(w / 2 - 2, 79, 4, 13);
      [cx + 50, cx + 250].forEach((x) => esfera(g, x, 84, 8, '#fff2c0', '#b8923e', '#2e1e08'));
    });
  }
  // Cajón abierto (se coloca sobre el central del escritorio)
  function cajonAbierto(o) {
    return lienzo(340, 140, (g) => {
      g.fillStyle = '#120904'; g.fillRect(14, 0, 312, 50);
      const fondo = madera(300, 50, { color: '#a07048', semilla: 140 });
      g.drawImage(fondo, 20, 6); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(20, 6, 300, 50);
      // laterales
      g.fillStyle = '#5a3418'; g.beginPath(); g.moveTo(14, 0); g.lineTo(20, 6); g.lineTo(20, 56); g.lineTo(6, 62); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(326, 0); g.lineTo(320, 6); g.lineTo(320, 56); g.lineTo(334, 62); g.closePath(); g.fill();
      g.drawImage(madera(328, 80, { color: o.madera, semilla: 141 }), 6, 58);
      bisel(g, 6, 58, 328, 80, 6, 0.28, 0.55);
      g.fillStyle = gradMetal(g, 155, 0, 185, 0); g.beginPath(); g.ellipse(170, 98, 16, 24, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#0a0602'; g.beginPath(); g.arc(170, 93, 4, 0, PI * 2); g.fill(); g.fillRect(168, 93, 4, 13);
      [60, 280].forEach((x) => esfera(g, x, 98, 9, '#fff2c0', '#b8923e', '#2e1e08'));
    });
  }

  // Libro tumbado visto un poco desde arriba
  function libro(o) {
    const w = o.w || 270, h = o.h || 86;
    return lienzo(w, h, (g) => {
      const pr = 22;
      // canto de las hojas
      g.fillStyle = '#e8dcbc'; g.beginPath(); g.moveTo(8, h - 26); g.lineTo(w - 8, h - 26); g.lineTo(w - 8, h - 8); g.lineTo(8, h - 8); g.fill();
      for (let y = h - 25; y < h - 8; y += 2) { g.fillStyle = 'rgba(120,90,50,.25)'; g.fillRect(8, y, w - 16, 1); }
      // tapas
      g.fillStyle = o.color; g.fillRect(2, h - 10, w - 4, 10);
      const tapa = () => { g.beginPath(); g.moveTo(pr, 0); g.lineTo(w - pr, 0); g.lineTo(w, h - 28); g.lineTo(0, h - 28); g.closePath(); };
      tapa(); g.fillStyle = o.color; g.fill();
      g.save(); tapa(); g.clip(); capaRuido(g, 0, 0, w, h, w / 3, h / 3, 7, 'overlay', 0.35);
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.restore();
      // dorados
      g.strokeStyle = 'rgba(230,190,100,.75)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(pr + 10, 6); g.lineTo(w - pr - 10, 6); g.lineTo(w - 12, h - 34); g.lineTo(12, h - 34); g.closePath(); g.stroke();
      if (o.titulo) {
        g.save(); g.translate(w / 2, h * 0.36); g.scale(1, 0.6);
        g.fillStyle = '#e8c878'; g.font = `bold ${o.tam || 22}px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.titulo, 0, 0);
        g.restore();
      }
      if (o.cinta) { g.fillStyle = '#7a1420'; g.fillRect(w * 0.7, h - 12, 8, 12); }
    });
  }

  function lamparaBanquero(encendida) {
    return lienzo(250, 280, (g, w) => {
      // base
      g.fillStyle = gradMetal(g, 40, 0, 210, 0); g.beginPath(); g.ellipse(125, 262, 80, 16, 0, 0, PI * 2); g.fill();
      g.fillStyle = gradMetal(g, 55, 0, 195, 0); g.fillRect(50, 246, 150, 16); g.beginPath(); g.ellipse(125, 246, 75, 12, 0, 0, PI * 2); g.fill();
      // columna
      g.fillStyle = gradMetal(g, 117, 0, 133, 0); g.fillRect(117, 110, 16, 140);
      esfera(g, 125, 175, 12, '#fff2c0', '#c9a24e', '#3a2808');
      // pantalla de cristal verde
      const sh = () => { g.beginPath(); g.moveTo(14, 108); g.quadraticCurveTo(20, 40, 125, 34); g.quadraticCurveTo(230, 40, 236, 108); g.closePath(); };
      sh();
      const gr = g.createLinearGradient(0, 34, 0, 110);
      gr.addColorStop(0, '#3a9a68'); gr.addColorStop(0.35, '#1c6a42'); gr.addColorStop(1, '#073a20');
      g.fillStyle = gr; g.fill();
      g.save(); sh(); g.clip();
      const br = g.createLinearGradient(14, 0, 236, 0); br.addColorStop(0, 'rgba(0,0,0,.4)'); br.addColorStop(0.3, 'rgba(255,255,255,.25)'); br.addColorStop(0.4, 'rgba(255,255,255,0)'); br.addColorStop(1, 'rgba(0,0,0,.5)');
      g.fillStyle = br; g.fillRect(0, 0, w, 120); g.restore();
      g.fillStyle = gradMetal(g, 14, 0, 236, 0); g.fillRect(12, 104, 226, 8);
      if (encendida) {
        g.fillStyle = '#fff4d0'; g.beginPath(); g.ellipse(125, 112, 108, 8, 0, 0, PI * 2); g.fill();
        P.halo(g, 125, 116, 120, '255,230,170', 0.6);
      }
      // cadenita
      g.strokeStyle = '#c9a24e'; g.lineWidth = 2; g.setLineDash([3, 2]); g.beginPath(); g.moveTo(160, 112); g.lineTo(160, 160); g.stroke(); g.setLineDash([]);
      esfera(g, 160, 164, 5, '#fff2c0', '#c9a24e', '#3a2808');
    });
  }

  function comoda(o) {
    const w = 640, h = 340;
    return lienzo(w, h, (g) => {
      // mármol
      g.fillStyle = '#e8e2d6'; g.fillRect(0, 0, w, 26);
      capaRuido(g, 0, 0, w, 26, w / 30, 3, 9, 'multiply', 0.3);
      const r = azar(4);
      for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(90,90,100,.35)'; g.lineWidth = 0.8; g.beginPath(); const x = r() * w; g.moveTo(x, 0); g.bezierCurveTo(x + 30, 8, x - 20, 18, x + 40, 26); g.stroke(); }
      volumenV(g, 0, 0, w, 26, 0.4);
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(10, 26, w - 20, 8);
      g.drawImage(madera(w - 30, h - 60, { color: o.madera, semilla: 150 }), 15, 30);
      volumenH(g, 15, 30, w - 30, h - 60, 0.35);
      for (let i = 0; i < 3; i++) {
        const y = 46 + i * 82;
        g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(33, y - 3, w - 66, 76);
        g.drawImage(madera(w - 70, 70, { color: o.madera, semilla: 151 + i }), 35, y);
        bisel(g, 35, y, w - 70, 70, 6, 0.24, 0.55);
        [w * 0.28, w * 0.72].forEach((x) => {
          g.strokeStyle = gradMetal(g, x - 25, 0, x + 25, 0); g.lineWidth = 5; g.beginPath(); g.arc(x, y + 30, 22, 0.15, PI - 0.15); g.stroke();
          esfera(g, x - 22, y + 32, 6, '#fff2c0', '#c9a24e', '#3a2808'); esfera(g, x + 22, y + 32, 6, '#fff2c0', '#c9a24e', '#3a2808');
        });
      }
      // patas de bola
      [30, w - 70].forEach((x) => { esfera(g, x + 20, h - 14, 20, '#8a5a34', o.madera, '#1a0c04'); });
    });
  }

  function reloj(horas, minutos, tam = 1) {
    const w = 240 * tam, h = 270 * tam;
    return lienzo(w, h, (g) => {
      g.scale(tam, tam);
      const tex = madera(240, 270, { color: '#4a2210', vertical: true, semilla: 160 });
      // caja en forma de sombrero de Napoleón
      const caja = () => { g.beginPath(); g.moveTo(10, 250); g.lineTo(10, 170); g.bezierCurveTo(10, 120, 60, 110, 80, 70); g.bezierCurveTo(95, 30, 145, 30, 160, 70); g.bezierCurveTo(180, 110, 230, 120, 230, 170); g.lineTo(230, 250); g.closePath(); };
      rellenar(g, tex, caja);
      g.save(); caja(); g.clip(); volumenH(g, 10, 0, 220, 260, 0.55); volumenV(g, 0, 30, 240, 230, 0.35); g.restore();
      g.strokeStyle = 'rgba(255,220,180,.2)'; g.lineWidth = 2; caja(); g.stroke();
      // zócalo y patas
      g.fillStyle = gradMetal(g, 0, 248, 0, 262); g.fillRect(4, 248, 232, 12);
      [24, 216].forEach((x) => esfera(g, x, 264, 8, '#fff2c0', '#c9a24e', '#3a2808'));
      // bisel de latón y esfera
      const cx = 120, cy = 140, R = 62;
      g.fillStyle = gradMetal(g, cx - R - 10, cy - R, cx + R + 10, cy + R); g.beginPath(); g.arc(cx, cy, R + 10, 0, PI * 2); g.fill();
      g.strokeStyle = 'rgba(40,25,5,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R + 4, 0, PI * 2); g.stroke();
      const es = g.createRadialGradient(cx - 10, cy - 10, 5, cx, cy, R);
      es.addColorStop(0, '#fbf5e6'); es.addColorStop(1, '#d8ccb0');
      g.fillStyle = es; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.fill();
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.clip(); capaRuido(g, cx - R, cy - R, 2 * R, 2 * R, 30, 30, 5, 'multiply', 0.12); g.restore();
      // minutero de puntos y números romanos
      for (let i = 0; i < 60; i++) {
        const a = (i * PI) / 30; g.fillStyle = '#2a1a08';
        const rr = i % 5 ? 1.2 : 2.4; g.beginPath(); g.arc(cx + Math.sin(a) * (R - 6), cy - Math.cos(a) * (R - 6), rr, 0, PI * 2); g.fill();
      }
      const ROM = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      g.fillStyle = '#1a1008'; g.font = `13px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      ROM.forEach((t, i) => {
        const a = (i * PI) / 6; g.save(); g.translate(cx + Math.sin(a) * (R - 20), cy - Math.cos(a) * (R - 20)); g.rotate(a); g.fillText(t, 0, 0); g.restore();
      });
      g.font = `italic 7px ${SERIF}`; g.fillText('Miramar · S. Sebastián', cx, cy + 26);
      // agujas
      const aguja = (ang, largo, ancho) => {
        g.save(); g.translate(cx, cy); g.rotate(ang);
        g.fillStyle = '#121010'; g.beginPath(); g.moveTo(-ancho, 8); g.lineTo(0, -largo); g.lineTo(ancho, 8); g.closePath(); g.fill();
        g.beginPath(); g.arc(0, -largo * 0.62, ancho * 1.6, 0, PI * 2); g.lineWidth = 1.4; g.strokeStyle = '#121010'; g.stroke();
        g.restore();
      };
      g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 3; g.shadowOffsetX = 2; g.shadowOffsetY = 2;
      aguja(((horas % 12) + minutos / 60) * PI / 6, R * 0.55, 3.6);
      aguja(minutos * PI / 30, R * 0.85, 2.6);
      g.restore();
      esfera(g, cx, cy, 4, '#fff2c0', '#c9a24e', '#3a2808');
      // cristal abombado
      const cr = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      cr.addColorStop(0, 'rgba(255,255,255,.35)'); cr.addColorStop(0.3, 'rgba(255,255,255,0)'); cr.addColorStop(0.8, 'rgba(255,255,255,0)'); cr.addColorStop(1, 'rgba(255,255,255,.12)');
      g.fillStyle = cr; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.fill();
    });
  }

  function jarron(o = {}) {
    return lienzo(200, 300, (g) => {
      const r = azar(o.semilla || 8);
      // hojas
      for (let i = 0; i < 9; i++) {
        const a = -PI / 2 + (r() - 0.5) * 2.4, x = 100 + Math.cos(a) * 60, y = 110 + Math.sin(a) * 40;
        g.save(); g.translate(x, y); g.rotate(a + PI / 2);
        const gr = g.createLinearGradient(-14, 0, 14, 0); gr.addColorStop(0, '#163a1a'); gr.addColorStop(0.5, '#3a7a3a'); gr.addColorStop(1, '#10280f');
        g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 13, 30, 0, 0, PI * 2); g.fill(); g.restore();
      }
      // hortensias: bolas de florecillas
      const colores = o.flores || [['#e9b4c8', '#b06a8a'], ['#b8b8e8', '#6a6aa8'], ['#e2a8c0', '#9a5a7a']];
      [[70, 90, 42], [128, 80, 44], [100, 50, 40]].forEach(([cx, cy, R], k) => {
        const [c1, c2] = colores[k % colores.length];
        esfera(g, cx, cy, R, c1, c2, '#3a1a2a');
        for (let i = 0; i < 110; i++) {
          const a = r() * PI * 2, d = Math.sqrt(r()) * R * 0.95, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
          const luz = 1 - ((x - cx + R) / (2 * R)) * 0.4 - ((y - cy + R) / (2 * R)) * 0.4;
          g.fillStyle = luz > 0.62 ? c1 : c2; g.globalAlpha = 0.85;
          for (let p = 0; p < 4; p++) { g.beginPath(); g.ellipse(x + Math.cos(p * PI / 2) * 3, y + Math.sin(p * PI / 2) * 3, 3.2, 2.2, p * PI / 2, 0, PI * 2); g.fill(); }
          g.globalAlpha = 1; g.fillStyle = 'rgba(255,255,240,.7)'; g.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
        }
      });
      // jarrón de porcelana azul
      const pf = () => { g.beginPath(); g.moveTo(72, 140); g.bezierCurveTo(70, 160, 40, 190, 44, 240); g.bezierCurveTo(48, 280, 76, 292, 100, 292); g.bezierCurveTo(124, 292, 152, 280, 156, 240); g.bezierCurveTo(160, 190, 130, 160, 128, 140); g.closePath(); };
      pf(); g.fillStyle = o.porcelana || '#2a4a8a'; g.fill();
      g.save(); pf(); g.clip();
      g.strokeStyle = 'rgba(240,240,255,.55)'; g.lineWidth = 2;
      for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(100, 230, 18 + i * 9, PI * 1.1, PI * 1.9); g.stroke(); }
      g.beginPath(); g.moveTo(44, 200); g.lineTo(156, 200); g.moveTo(44, 268); g.lineTo(156, 268); g.stroke();
      volumenH(g, 40, 140, 120, 160, 0.6);
      const br = g.createRadialGradient(80, 210, 2, 80, 210, 30); br.addColorStop(0, 'rgba(255,255,255,.7)'); br.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = br; g.fillRect(40, 170, 80, 80);
      g.restore();
      g.fillStyle = '#e8e8f0'; g.beginPath(); g.ellipse(100, 140, 29, 6, 0, 0, PI * 2); g.fill();
    });
  }

  function maleta(abierta) {
    const w = 440, h = abierta ? 380 : 260;
    return lienzo(w, h, (g) => {
      const y0 = h - 250;
      if (abierta) {
        // tapa levantada, con forro
        g.fillStyle = '#4a2a14'; rectRed(g, 10, 0, 420, 150, 14); g.fill();
        g.fillStyle = '#7a1a26'; rectRed(g, 24, 14, 392, 126, 8); g.fill();
        capaRuido(g, 24, 14, 392, 126, 60, 20, 3, 'overlay', 0.4);
        for (let x = 40; x < 410; x += 18) { g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 18); g.lineTo(x, 136); g.stroke(); }
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(24, 110, 392, 30);
        // interior con ropa
        g.fillStyle = '#2a160a'; g.fillRect(14, 140, 412, 40);
        g.fillStyle = '#efeae0'; rectRed(g, 40, 136, 220, 40, 6); g.fill(); volumenV(g, 40, 136, 220, 40, 0.4);
        g.strokeStyle = 'rgba(0,0,0,.15)'; g.beginPath(); g.moveTo(150, 136); g.lineTo(150, 176); g.stroke();
        g.fillStyle = '#1a2a4a'; rectRed(g, 270, 140, 130, 34, 6); g.fill(); volumenV(g, 270, 140, 130, 34, 0.4);
        g.fillStyle = '#8a1a20'; g.beginPath(); g.moveTo(140, 140); g.lineTo(160, 140); g.lineTo(156, 176); g.lineTo(144, 176); g.fill();
      }
      // cuerpo
      const cuerpo = () => rectRed(g, 10, y0 + 40, 420, 205, 16);
      cuerpo(); g.fillStyle = '#6e4220'; g.fill();
      g.save(); cuerpo(); g.clip();
      capaRuido(g, 0, y0, w, 260, 90, 50, 5, 'overlay', 0.5);
      capaRuido(g, 0, y0, w, 260, 8, 5, 6, 'multiply', 0.35);
      volumenV(g, 0, y0 + 40, w, 205, 0.55); volumenH(g, 10, y0, 420, 260, 0.3);
      g.restore();
      // pespuntes
      g.strokeStyle = 'rgba(230,210,170,.6)'; g.lineWidth = 1.5; g.setLineDash([6, 4]); rectRed(g, 20, y0 + 50, 400, 185, 10); g.stroke();
      if (!abierta) { g.beginPath(); g.moveTo(14, y0 + 92); g.lineTo(426, y0 + 92); g.stroke(); }
      g.setLineDash([]);
      if (!abierta) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(12, y0 + 88, 416, 3); }
      // cantoneras
      [[10, y0 + 40, 1, 1], [430, y0 + 40, -1, 1], [10, y0 + 245, 1, -1], [430, y0 + 245, -1, -1]].forEach(([x, y, sx, sy]) => {
        g.fillStyle = gradMetal(g, x, y, x + sx * 34, y + sy * 34);
        g.beginPath(); g.moveTo(x + sx * 16, y); g.lineTo(x + sx * 40, y); g.lineTo(x, y + sy * 40); g.lineTo(x, y + sy * 16); g.quadraticCurveTo(x, y, x + sx * 16, y); g.fill();
      });
      // correas
      [110, 330].forEach((x) => {
        g.fillStyle = '#4a2a12'; g.fillRect(x - 14, y0 + 40, 28, 205); volumenH(g, x - 14, y0 + 40, 28, 205, 0.4);
        g.strokeStyle = 'rgba(230,210,170,.4)'; g.setLineDash([4, 3]); g.strokeRect(x - 10, y0 + 42, 20, 201); g.setLineDash([]);
        g.fillStyle = gradMetal(g, x - 16, 0, x + 16, 0); g.fillRect(x - 17, y0 + 150, 34, 7); g.fillRect(x - 17, y0 + 150, 5, 30); g.fillRect(x + 12, y0 + 150, 5, 30); g.fillRect(x - 17, y0 + 173, 34, 7);
      });
      if (!abierta) {
        // asa
        g.lineWidth = 16; g.strokeStyle = '#3a200c'; g.beginPath(); g.moveTo(170, y0 + 42); g.bezierCurveTo(175, y0 - 6, 265, y0 - 6, 270, y0 + 42); g.stroke();
        g.lineWidth = 10; g.strokeStyle = '#6e4220'; g.stroke();
        [170, 270].forEach((x) => { g.fillStyle = gradMetal(g, x - 12, 0, x + 12, 0); g.fillRect(x - 12, y0 + 36, 24, 14); });
      }
      // cierre de ruedas de símbolos
      const lx = 160, ly = y0 + 78;
      g.fillStyle = gradMetal(g, lx, 0, lx + 120, 0); rectRed(g, lx, ly, 120, 46, 6); g.fill(); bisel(g, lx, ly, 120, 46, 4, 0.35, 0.5);
      for (let i = 0; i < 4; i++) {
        const x = lx + 12 + i * 25;
        g.fillStyle = gradMetal(g, 0, ly + 8, 0, ly + 38, ['#1a1208', '#6a4c18', '#e8c878', '#fff0c0', '#c39a46', '#5a3e12', '#1a1208']);
        g.fillRect(x, ly + 8, 20, 30);
        g.strokeStyle = '#2a1a08'; g.lineWidth = 1.5; g.beginPath();
        if (i % 2) { g.moveTo(x + 4, ly + 18); g.lineTo(x + 16, ly + 18); g.lineTo(x + 10, ly + 30); g.closePath(); } else { g.arc(x + 10, ly + 23, 6, 0, PI * 2); }
        g.stroke();
      }
    });
  }

  function portamaletas(o) {
    return lienzo(500, 230, (g) => {
      const tex = madera(500, 230, { color: o.madera, semilla: 170 });
      const pata = (x0, x1) => rellenar(g, tex, () => { g.beginPath(); g.moveTo(x0 - 10, 20); g.lineTo(x0 + 10, 20); g.lineTo(x1 + 10, 230); g.lineTo(x1 - 10, 230); g.closePath(); });
      pata(40, 120); pata(120, 40); pata(380, 460); pata(460, 380);
      volumenH(g, 0, 0, 500, 230, 0.2);
      g.drawImage(madera(480, 22, { color: o.madera, semilla: 171 }), 10, 8); volumenV(g, 10, 8, 480, 22, 0.6);
      [140, 250, 360].forEach((x) => { g.fillStyle = '#2a1a10'; g.fillRect(x - 15, 6, 30, 26); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x - 15, 6, 30, 3); });
      [80, 420].forEach((x) => esfera(g, x, 125, 7, '#fff2c0', '#c9a24e', '#3a2808'));
    });
  }

  function cama(o) {
    const w = 1080, h = 560;
    return lienzo(w, h, (g) => {
      // cabecero
      const tex = madera(w, 340, { color: o.madera, vertical: true, semilla: 180 });
      const cab = () => { g.beginPath(); g.moveTo(60, 340); g.lineTo(60, 90); g.bezierCurveTo(300, 70, 380, 0, 540, 0); g.bezierCurveTo(700, 0, 780, 70, 1020, 90); g.lineTo(1020, 340); g.closePath(); };
      rellenar(g, tex, cab);
      g.save(); cab(); g.clip(); volumenV(g, 0, 0, w, 340, 0.4);
      g.restore();
      bisel(g, 160, 110, 760, 200, 14, 0.2, 0.55, true);
      g.drawImage(madera(720, 160, { color: o.madera, vertical: true, semilla: 181 }), 180, 130); bisel(g, 180, 130, 720, 160, 12, 0.22, 0.5);
      // talla central
      g.save(); g.translate(540, 70); g.globalAlpha = 0.6; P.motivoDamasco(g, 0, 0, 0.32, 'rgba(20,8,2,.6)'); g.restore();
      [60, 1020].forEach((x) => { g.drawImage(madera(46, 360, { color: o.madera, vertical: true, semilla: x }), x - 23, 60); volumenH(g, x - 23, 60, 46, 360, 0.6); esfera(g, x, 54, 26, '#a0703a', o.madera, '#140802'); });
      // colchón visto desde los pies (perspectiva)
      const col = () => { g.beginPath(); g.moveTo(80, 300); g.lineTo(1000, 300); g.lineTo(1080, h); g.lineTo(0, h); g.closePath(); };
      col(); g.fillStyle = o.colcha; g.fill();
      g.save(); col(); g.clip();
      g.globalAlpha = 0.5; for (let y = 300, f = 0; y < h; y += 46 + f * 6, f++) for (let x = -40; x < w + 40; x += 120 + f * 10) P.motivoDamasco(g, x + (f % 2) * 60, y, 0.22 + f * 0.02, o.colchaMotivo || 'rgba(255,220,160,.25)');
      g.globalAlpha = 1;
      capaRuido(g, 0, 300, w, h - 300, 80, 40, 9, 'overlay', 0.25);
      for (let i = 0; i < 9; i++) { const x = 100 + i * 110; g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 14; g.beginPath(); g.moveTo(x, 330); g.quadraticCurveTo(x + 20, 450, x + (x - 540) * 0.08, h); g.stroke(); }
      const gr = g.createLinearGradient(0, 300, 0, h); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(0.3, 'rgba(255,255,255,.05)'); gr.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = gr; g.fillRect(0, 300, w, h - 300);
      g.restore();
      // embozo de la sábana
      g.fillStyle = '#efe9dc'; g.beginPath(); g.moveTo(74, 380); g.lineTo(1006, 380); g.lineTo(1014, 420); g.lineTo(66, 420); g.closePath(); g.fill();
      volumenV(g, 66, 380, 948, 40, 0.4);
      g.strokeStyle = 'rgba(0,0,0,.12)'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(70, 412); g.lineTo(1010, 412); g.stroke(); g.setLineDash([]);
      // almohadas
      [[300, 320], [780, 320]].forEach(([cx, cy]) => {
        const alm = () => { g.beginPath(); g.moveTo(cx - 200, cy + 40); g.bezierCurveTo(cx - 230, cy - 20, cx - 200, cy - 60, cx - 170, cy - 56); g.bezierCurveTo(cx - 60, cy - 70, cx + 60, cy - 70, cx + 170, cy - 56); g.bezierCurveTo(cx + 200, cy - 60, cx + 230, cy - 20, cx + 200, cy + 40); g.bezierCurveTo(cx + 80, cy + 60, cx - 80, cy + 60, cx - 200, cy + 40); g.closePath(); };
        alm(); g.fillStyle = '#f4f0e6'; g.fill();
        g.save(); alm(); g.clip();
        const s = g.createRadialGradient(cx - 40, cy - 30, 20, cx, cy, 240); s.addColorStop(0, 'rgba(255,255,255,.4)'); s.addColorStop(1, 'rgba(60,50,40,.55)'); g.fillStyle = s; g.fillRect(cx - 240, cy - 80, 480, 160);
        for (let i = 0; i < 5; i++) { g.strokeStyle = 'rgba(80,70,60,.18)'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 150 + i * 70, cy - 50); g.quadraticCurveTo(cx - 130 + i * 70, cy, cx - 160 + i * 75, cy + 40); g.stroke(); }
        g.restore();
      });
    });
  }

  function marco(w, h, pintar) {
    return lienzo(w, h, (g) => {
      const m = Math.max(14, Math.min(w, h) * 0.09);
      g.fillStyle = gradMetal(g, 0, 0, w, h, ['#3e2a0c', '#8a6524', '#d8b868', '#f0d890', '#a07a30', '#5a3e12', '#2e1e08']); g.fillRect(0, 0, w, h);
      bisel(g, 0, 0, w, h, m * 0.4, 0.35, 0.55);
      bisel(g, m * 0.45, m * 0.45, w - m * 0.9, h - m * 0.9, m * 0.3, 0.3, 0.5, true);
      capaRuido(g, 0, 0, w, h, w / 4, h / 4, 3, 'overlay', 0.25);
      g.save(); g.beginPath(); g.rect(m, m, w - 2 * m, h - 2 * m); g.clip(); g.translate(m, m); pintar(g, w - 2 * m, h - 2 * m); g.restore();
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(m, m, w - 2 * m, 4); g.fillRect(m, m, 4, h - 2 * m);
    });
  }
  // Óleo de una marina
  function oleoMarina(g, w, h, semilla) {
    const r = azar(semilla || 2);
    const cielo = g.createLinearGradient(0, 0, 0, h * 0.6); cielo.addColorStop(0, '#6a7a8a'); cielo.addColorStop(1, '#d8c8a0'); g.fillStyle = cielo; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${200 + r() * 55},${190 + r() * 50},${160 + r() * 60},${0.15 + r() * 0.2})`; g.fillRect(r() * w, r() * h * 0.6, 8 + r() * 24, 3 + r() * 4); }
    const mar = g.createLinearGradient(0, h * 0.6, 0, h); mar.addColorStop(0, '#3a5a6a'); mar.addColorStop(1, '#1a2a30'); g.fillStyle = mar; g.fillRect(0, h * 0.6, w, h * 0.4);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < 0.2 ? '240,235,220' : '30,60,70'},${0.2 + r() * 0.3})`; g.fillRect(r() * w, h * 0.6 + r() * h * 0.4, 6 + r() * 16, 2 + r() * 2); }
    // velero
    const bx = w * 0.62, by = h * 0.68;
    g.fillStyle = '#2a1a10'; g.beginPath(); g.moveTo(bx - 26, by); g.lineTo(bx + 26, by); g.lineTo(bx + 18, by + 8); g.lineTo(bx - 18, by + 8); g.fill();
    g.fillStyle = '#efe6d0'; g.beginPath(); g.moveTo(bx, by - 2); g.lineTo(bx, by - 60); g.lineTo(bx + 24, by - 4); g.fill();
    g.beginPath(); g.moveTo(bx - 3, by - 2); g.lineTo(bx - 3, by - 48); g.lineTo(bx - 22, by - 4); g.fill();
    capaRuido(g, 0, 0, w, h, w / 3, h / 3, 4, 'overlay', 0.3);
  }
  function tarjetaTarifa(g, w, h) {
    g.drawImage(P.papelViejo(w, h, { semilla: 21, manchas: 2 }), 0, 0);
    g.fillStyle = '#2a1a10'; g.textAlign = 'center';
    g.font = `bold ${w * 0.1}px ${SERIF}`; g.fillText('HOTEL MIRAMAR', w / 2, h * 0.16);
    g.font = `italic ${w * 0.075}px ${SERIF}`; g.fillText('San Sebastián', w / 2, h * 0.25);
    g.strokeStyle = '#5a3a20'; g.beginPath(); g.moveTo(w * 0.2, h * 0.3); g.lineTo(w * 0.8, h * 0.3); g.stroke();
    g.font = `${w * 0.075}px ${SERIF}`;
    ['Temporada de 1931', 'Habitación con vistas', '12 ptas. la noche', 'Desayuno incluido', 'Se ruega silencio', 'después de las 23 h.'].forEach((t, i) => g.fillText(t, w / 2, h * (0.4 + i * 0.1)));
  }

  function perchero(o) {
    return lienzo(340, 860, (g) => {
      const tex = madera(60, 860, { color: '#3a1e0c', vertical: true, semilla: 190 });
      // patas
      g.strokeStyle = '#2a1408'; g.lineWidth = 14; g.lineCap = 'round';
      [[170, 760, 60, 850], [170, 760, 280, 850], [170, 760, 170, 856]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, d - 10, c, d); g.stroke(); });
      rellenar(g, tex, () => { g.beginPath(); g.rect(158, 40, 24, 760); }, 140, 0);
      volumenH(g, 158, 40, 24, 760, 0.6);
      esfera(g, 170, 34, 16, '#8a5a30', '#4a2610', '#120602');
      // abrigo
      const ab = () => { g.beginPath(); g.moveTo(140, 130); g.bezierCurveTo(90, 140, 60, 170, 56, 240); g.bezierCurveTo(48, 420, 40, 560, 56, 690); g.lineTo(280, 690); g.bezierCurveTo(296, 560, 290, 420, 282, 240); g.bezierCurveTo(278, 170, 248, 140, 200, 130); g.closePath(); };
      ab(); g.fillStyle = o.abrigo || '#2e2a2a'; g.fill();
      g.save(); ab(); g.clip();
      capaRuido(g, 40, 120, 260, 580, 130, 290, 4, 'overlay', 0.35);
      for (let i = 0; i < 7; i++) { const x = 70 + i * 32; const v = i % 2 ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.05)'; g.strokeStyle = v; g.lineWidth = 18; g.beginPath(); g.moveTo(x + 10, 220); g.quadraticCurveTo(x - 6, 450, x + (i - 3) * 5, 700); g.stroke(); }
      volumenH(g, 40, 120, 260, 580, 0.5);
      // solapas
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(150, 132); g.lineTo(120, 260); g.lineTo(168, 330); g.lineTo(170, 150); g.fill();
      g.beginPath(); g.moveTo(190, 132); g.lineTo(222, 260); g.lineTo(172, 330); g.lineTo(170, 150); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2; g.beginPath(); g.moveTo(170, 330); g.lineTo(170, 690); g.stroke();
      [380, 460, 540].forEach((y) => esfera(g, 182, y, 7, '#6a5a50', '#2a2220', '#0a0808'));
      // bolsillo
      g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(206, 500); g.lineTo(262, 494); g.stroke();
      g.restore();
      // sombrero
      const so = () => { g.beginPath(); g.ellipse(170, 108, 92, 16, 0, 0, PI * 2); };
      so(); g.fillStyle = '#3a3230'; g.fill();
      g.beginPath(); g.moveTo(112, 106); g.bezierCurveTo(108, 50, 130, 40, 170, 46); g.bezierCurveTo(210, 40, 232, 50, 228, 106); g.closePath();
      const sg = g.createLinearGradient(110, 0, 230, 0); sg.addColorStop(0, '#1a1614'); sg.addColorStop(0.4, '#4a423e'); sg.addColorStop(1, '#141010'); g.fillStyle = sg; g.fill();
      g.fillStyle = '#121010'; g.fillRect(112, 88, 116, 14);
      g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(150, 52); g.quadraticCurveTo(170, 64, 190, 52); g.stroke();
    });
  }

  function cajaFuerte(abierta) {
    const w = 400, h = 500;
    return lienzo(w, h, (g) => {
      // cuerpo
      g.fillStyle = '#18221c'; rectRed(g, 10, 10, 380, 450, 10); g.fill();
      capaRuido(g, 10, 10, 380, 450, 60, 70, 13, 'overlay', 0.3);
      volumenH(g, 10, 10, 380, 450, 0.5);
      g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(12, 12, 376, 4);
      // ruedas
      [60, 340].forEach((x) => { esfera(g, x, 472, 22, '#8a8a90', '#3a3a40', '#0a0a0c'); });
      if (abierta) {
        g.fillStyle = '#060806'; g.fillRect(42, 42, 316, 386);
        const fo = g.createLinearGradient(0, 42, 0, 428); fo.addColorStop(0, '#1a201c'); fo.addColorStop(1, '#0a0c0a'); g.fillStyle = fo; g.fillRect(54, 54, 292, 362);
        g.fillStyle = '#28302a'; g.fillRect(54, 230, 292, 10); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(54, 240, 292, 16);
        // puerta abierta de canto, a la derecha
        g.fillStyle = '#1e2a22'; g.beginPath(); g.moveTo(358, 42); g.lineTo(398, 20); g.lineTo(398, 452); g.lineTo(358, 428); g.closePath(); g.fill();
        volumenH(g, 358, 20, 40, 432, 0.6);
        return;
      }
      // puerta con filete dorado
      g.fillStyle = '#1e2a22'; rectRed(g, 42, 42, 316, 386, 6); g.fill();
      bisel(g, 42, 42, 316, 386, 8, 0.15, 0.6);
      g.strokeStyle = '#c9a24e'; g.lineWidth = 2; rectRed(g, 62, 62, 276, 346, 6); g.stroke();
      g.lineWidth = 1; rectRed(g, 70, 70, 260, 330, 4); g.stroke();
      [[70, 70], [330, 70], [70, 400], [330, 400]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 10, 0, PI * 2); g.stroke(); });
      g.fillStyle = '#d8b868'; g.font = `italic bold 22px ${SERIF}`; g.textAlign = 'center'; g.fillText('Hijos de Arrizabalaga', 200, 110);
      g.font = `14px ${SERIF}`; g.fillText('CAJAS DE CAUDALES · EIBAR', 200, 132);
      // teclado de latón
      g.fillStyle = gradMetal(g, 130, 0, 270, 0); rectRed(g, 140, 160, 120, 160, 8); g.fill(); bisel(g, 140, 160, 120, 160, 5, 0.35, 0.5);
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].forEach((d, i) => {
        if (!d) return;
        const bx = 165 + (i % 3) * 35, by = 183 + Math.floor(i / 3) * 37;
        esfera(g, bx, by, 13, '#fff6d0', '#b8923e', '#3a2808');
        g.fillStyle = '#2a1a06'; g.font = `bold 13px ${SERIF}`; g.textBaseline = 'middle'; g.fillText(d, bx, by + 1);
      });
      g.textBaseline = 'alphabetic';
      // manilla
      g.fillStyle = gradMetal(g, 0, 345, 0, 375, ACERO); rectRed(g, 120, 352, 160, 18, 9); g.fill();
      esfera(g, 200, 361, 20, '#ffffff', '#9a9aa0', '#2a2a30');
    });
  }

  function mesilla(o) {
    return lienzo(300, 360, (g) => {
      g.drawImage(madera(300, 28, { color: o.madera, semilla: 200 }), 0, 0); volumenV(g, 0, 0, 300, 28, 0.55);
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(10, 28, 280, 8);
      g.drawImage(madera(260, 300, { color: o.madera, vertical: true, semilla: 201 }), 20, 30); volumenH(g, 20, 30, 260, 300, 0.4);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(38, 48, 224, 84);
      g.drawImage(madera(220, 80, { color: o.madera, semilla: 202 }), 40, 50); bisel(g, 40, 50, 220, 80, 6, 0.24, 0.55);
      esfera(g, 150, 90, 10, '#fff2c0', '#c9a24e', '#3a2808');
      bisel(g, 40, 150, 220, 160, 10, 0.18, 0.5, true);
      [30, 250].forEach((x) => { g.drawImage(madera(20, 40, { color: o.madera, vertical: true, semilla: x }), x, 320); volumenH(g, x, 320, 20, 40, 0.6); });
    });
  }

  function lamparaMesilla(encendida, conBombilla) {
    return lienzo(260, 380, (g) => {
      // pie de cerámica
      const pie = () => { g.beginPath(); g.moveTo(110, 220); g.bezierCurveTo(70, 260, 70, 340, 100, 360); g.lineTo(160, 360); g.bezierCurveTo(190, 340, 190, 260, 150, 220); g.closePath(); };
      pie(); g.fillStyle = '#2a5a52'; g.fill();
      g.save(); pie(); g.clip(); volumenH(g, 70, 220, 120, 140, 0.6);
      const br = g.createRadialGradient(105, 280, 2, 105, 280, 26); br.addColorStop(0, 'rgba(255,255,255,.6)'); br.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = br; g.fillRect(70, 240, 80, 80);
      g.restore();
      g.fillStyle = gradMetal(g, 80, 0, 180, 0); g.beginPath(); g.ellipse(130, 362, 52, 10, 0, 0, PI * 2); g.fill();
      g.fillStyle = gradMetal(g, 124, 0, 136, 0); g.fillRect(124, 150, 12, 74);
      // portalámparas y bombilla
      g.fillStyle = gradMetal(g, 116, 0, 144, 0); g.fillRect(116, 150, 28, 26);
      if (conBombilla) { esfera(g, 130, 140, 16, '#fffaf0', encendida ? '#ffe8b0' : '#d8d0c0', encendida ? '#e8b060' : '#8a8478'); }
      // pantalla plisada (el borde inferior queda a la vista desde abajo)
      const pa = () => { g.beginPath(); g.moveTo(80, 20); g.lineTo(180, 20); g.lineTo(240, 150); g.lineTo(20, 150); g.closePath(); };
      pa();
      const gr = g.createLinearGradient(20, 0, 240, 0);
      if (encendida) { gr.addColorStop(0, '#e8c088'); gr.addColorStop(0.5, '#fff2d0'); gr.addColorStop(1, '#d8a868'); }
      else { gr.addColorStop(0, '#6a6052'); gr.addColorStop(0.5, '#b8ac94'); gr.addColorStop(1, '#5a5244'); }
      g.fillStyle = gr; g.fill();
      g.save(); pa(); g.clip();
      for (let i = 0; i < 30; i++) { const t = i / 29; g.strokeStyle = `rgba(0,0,0,${encendida ? 0.08 : 0.14})`; g.lineWidth = 2; g.beginPath(); g.moveTo(80 + t * 100, 20); g.lineTo(20 + t * 220, 150); g.stroke(); }
      g.restore();
      g.fillStyle = encendida ? '#fff8e0' : '#2a241c'; g.beginPath(); g.ellipse(130, 150, 110, 12, 0, 0, PI * 2); g.fill();
      g.strokeStyle = '#7a1420'; g.lineWidth = 4; g.beginPath(); g.moveTo(20, 150); g.lineTo(240, 150); g.stroke();
      g.beginPath(); g.moveTo(80, 20); g.lineTo(180, 20); g.stroke();
      if (encendida) { P.halo(g, 130, 155, 130, '255,225,160', 0.55); P.halo(g, 130, 20, 70, '255,235,190', 0.5); }
    });
  }

  function cartaMenu() {
    return lienzo(150, 190, (g) => {
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.moveTo(10, 182); g.lineTo(150, 186); g.lineTo(140, 190); g.lineTo(6, 190); g.fill();
      const pv = P.papelViejo(130, 176, { semilla: 30, color: '#efe6cc', manchas: 1, tostado: 0.2 });
      g.save(); g.beginPath(); g.moveTo(14, 8); g.lineTo(140, 2); g.lineTo(144, 180); g.lineTo(10, 184); g.closePath(); g.clip(); g.drawImage(pv, 12, 4); g.restore();
      g.strokeStyle = '#8a6a2a'; g.lineWidth = 2; g.strokeRect(22, 16, 112, 156);
      g.fillStyle = '#1a2a4a'; g.textAlign = 'center';
      g.font = `italic 11px ${SERIF}`; g.fillText('Restaurante', 78, 40);
      g.font = `bold 15px ${SERIF}`; g.fillText('MIRAMAR', 78, 58);
      g.fillStyle = 'rgba(40,30,20,.55)';
      for (let i = 0; i < 9; i++) g.fillRect(34, 76 + i * 10, 60 + (i * 37) % 30, 2.4);
      volumenH(g, 10, 2, 134, 186, 0.25);
    });
  }

  function papelera() {
    return lienzo(220, 250, (g) => {
      const cesto = () => { g.beginPath(); g.moveTo(14, 60); g.lineTo(206, 60); g.lineTo(184, 246); g.lineTo(36, 246); g.closePath(); };
      cesto(); g.fillStyle = '#8a6a3a'; g.fill();
      g.save(); cesto(); g.clip();
      for (let y = 60; y < 250; y += 12) for (let x = 0; x < 220; x += 16) {
        const o = (y / 12) % 2 ? 8 : 0;
        g.fillStyle = 'rgba(255,230,180,.2)'; g.beginPath(); g.ellipse(x + o, y + 6, 7, 4, 0.3, 0, PI * 2); g.fill();
        g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + o + 6, y, 2, 12);
      }
      volumenH(g, 14, 60, 192, 190, 0.6);
      g.restore();
      g.fillStyle = '#6a4a22'; g.beginPath(); g.ellipse(110, 60, 98, 14, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#1a1008'; g.beginPath(); g.ellipse(110, 62, 88, 9, 0, 0, PI * 2); g.fill();
      // bola de papel arrugado
      const r = azar(14);
      g.save(); g.beginPath(); g.arc(110, 44, 36, 0, PI * 2); g.clip();
      g.fillStyle = '#e8dcc0'; g.fillRect(70, 4, 80, 80);
      for (let i = 0; i < 26; i++) {
        g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.5)';
        g.beginPath(); const x = 74 + r() * 72, y = 8 + r() * 72; g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 40, y + (r() - 0.5) * 40); g.lineTo(x + (r() - 0.5) * 30, y + (r() - 0.5) * 30); g.fill();
      }
      const s = g.createRadialGradient(96, 30, 4, 110, 44, 38); s.addColorStop(0, 'rgba(255,255,255,.2)'); s.addColorStop(1, 'rgba(0,0,0,.4)'); g.fillStyle = s; g.fillRect(70, 4, 80, 80);
      g.restore();
    });
  }

  function panuelo() {
    return lienzo(220, 110, (g) => {
      const f = () => { g.beginPath(); g.moveTo(10, 40); g.lineTo(150, 14); g.lineTo(212, 60); g.lineTo(70, 100); g.closePath(); };
      f(); g.fillStyle = '#e4d2b0'; g.fill();
      g.save(); f(); g.clip();
      capaRuido(g, 0, 0, 220, 110, 110, 55, 2, 'overlay', 0.25);
      const s = g.createLinearGradient(10, 14, 212, 100); s.addColorStop(0, 'rgba(255,255,255,.35)'); s.addColorStop(0.5, 'rgba(0,0,0,.05)'); s.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = s; g.fillRect(0, 0, 220, 110);
      g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 3; g.beginPath(); g.moveTo(80, 28); g.lineTo(140, 80); g.stroke();
      g.restore();
      g.strokeStyle = '#7a1420'; g.lineWidth = 3.5; g.setLineDash([4, 2]);
      g.beginPath(); g.moveTo(20, 42); g.lineTo(150, 18); g.lineTo(204, 60); g.lineTo(72, 96); g.closePath(); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#7a1420'; g.font = `italic 16px ${SERIF}`; g.fillText('V', 170, 66);
    });
  }

  function tintero() {
    return lienzo(150, 100, (g) => {
      g.fillStyle = gradMetal(g, 0, 0, 150, 0); g.beginPath(); g.ellipse(75, 88, 70, 10, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#1a1a2a'; rectRed(g, 45, 40, 60, 46, 8); g.fill(); volumenH(g, 45, 40, 60, 46, 0.6);
      g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(52, 46, 6, 34);
      g.fillStyle = gradMetal(g, 55, 0, 95, 0); g.fillRect(55, 30, 40, 12);
      g.strokeStyle = '#d8d0c0'; g.lineWidth = 3; g.beginPath(); g.moveTo(80, 34); g.lineTo(130, 0); g.stroke();
    });
  }

  function telefono() {
    return lienzo(170, 170, (g) => {
      g.fillStyle = '#121212'; g.beginPath(); g.moveTo(30, 160); g.lineTo(140, 160); g.lineTo(120, 90); g.lineTo(50, 90); g.closePath(); g.fill();
      volumenH(g, 30, 90, 110, 70, 0.5);
      esfera(g, 85, 125, 26, '#5a5a5a', '#202020', '#050505');
      g.fillStyle = '#e8e0d0'; g.beginPath(); g.arc(85, 125, 9, 0, PI * 2); g.fill();
      for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * 0.5; g.fillStyle = '#0a0a0a'; g.beginPath(); g.arc(85 + Math.cos(a) * 18, 125 + Math.sin(a) * 18, 3.5, 0, PI * 2); g.fill(); }
      g.lineWidth = 14; g.strokeStyle = '#141414'; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 70); g.quadraticCurveTo(85, 50, 140, 70); g.stroke();
      g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(36, 64); g.quadraticCurveTo(85, 46, 134, 64); g.stroke();
      [[30, 70], [140, 70]].forEach(([x, y]) => { esfera(g, x, y + 8, 16, '#4a4a4a', '#181818', '#050505'); });
    });
  }

  /* ======================================================================
   * Montaje de una pared como SVG
   *   def = { id, fondo(g,w,h), luz:{ambiente, luces, vineta}, objetos:[...] , halos(g) }
   *   objeto = { x, y, c (canvas), hotspot, etiqueta, si, no, sombra:{}|false, clase }
   * ==================================================================== */
  const W = 1920, H = 1080;
  function montarPared(def) {
    const mapa = P.mapaLuz(W, H, def.luz.ambiente, def.luz.luces, def.luz.vineta);
    const fondo = lienzo(W, H, (g) => {
      def.fondo(g, W, H);
      def.objetos.forEach((o) => { if (o.sombra !== false && !o.si && !o.no) P.sombra(g, o.c, o.x, o.y, o.sombra || {}); });
      g.globalCompositeOperation = 'multiply'; g.drawImage(mapa, 0, 0); g.globalCompositeOperation = 'source-over';
      if (def.halos) def.halos(g);
      P.grano(g, W, H, 9);
    });
    let svg = `<image href="${P.url(fondo, true)}" x="0" y="0" width="${W}" height="${H}"/>`;
    def.objetos.forEach((o) => {
      if (o.luz !== false) P.aplicarLuz(o.c, mapa, o.x, o.y);
      if (o.despues) o.despues(o.c.getContext('2d'));
      const attrs = `x="${o.x}" y="${o.y}" width="${o.c.width}" height="${o.c.height}" href="${P.url(o.c)}"`;
      const hs = o.hotspot ? ` data-hotspot="${o.hotspot}" aria-label="${o.etiqueta || o.hotspot}"` : ' pointer-events="none"';
      const cl = o.clase ? ` class="${o.clase}"` : '';
      const img = `<image ${attrs}${hs}${cl}/>`;
      const cond = (o.si ? ` data-si="${o.si}"` : '') + (o.no ? ` data-no="${o.no}"` : '');
      svg += cond ? `<g${cond}>${img}</g>` : img;
    });
    if (def.extra) svg += def.extra;
    return `<g data-vista="${def.id}">${svg}</g>`;
  }

  // Flechas para girar entre paredes y lógica de la vista actual
  const FLECHAS = `
    <g data-hotspot="irIzq" aria-label="Girar a la izquierda" class="flecha-pared">
      <rect x="0" y="380" width="110" height="320" fill="transparent"/>
      <circle cx="56" cy="540" r="38" fill="rgba(10,6,4,.55)" stroke="rgba(233,210,160,.55)" stroke-width="2"/>
      <path d="M66 516l-22 24 22 24" fill="none" stroke="#efe0bc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-hotspot="irDer" aria-label="Girar a la derecha" class="flecha-pared">
      <rect x="1810" y="380" width="110" height="320" fill="transparent"/>
      <circle cx="1864" cy="540" r="38" fill="rgba(10,6,4,.55)" stroke="rgba(233,210,160,.55)" stroke-width="2"/>
      <path d="M1854 516l22 24-22 24" fill="none" stroke="#efe0bc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;

  function escena(paredes, titulo, capasExtra) {
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-label="${titulo}">
      <style>
        [data-vista]{display:none} [data-vista].vista-activa{display:inline}
        .pulsado{transform:translateY(4px);filter:brightness(.8)!important;transition:transform .08s,filter .08s}
        .flecha-pared{opacity:.75} .flecha-pared:hover{opacity:1}
      </style>
      ${paredes.join('')}
      ${capasExtra || ''}
      ${FLECHAS}
      <text class="nombre-pared" x="960" y="1052" text-anchor="middle" font-family="Georgia" font-size="28" fill="rgba(239,224,188,.75)" pointer-events="none"></text>
    </svg>`;
  }

  // Gestión de la pared visible (no se guarda: al recargar se empieza mirando al tabique)
  function navegador(nombres) {
    let actual = 0;
    const pintar = () => {
      document.querySelectorAll('[data-vista]').forEach((el) => el.classList.toggle('vista-activa', +el.dataset.vista === actual));
      document.querySelectorAll('[data-pared]').forEach((el) => { el.style.display = +el.dataset.pared === actual ? '' : 'none'; });
      const t = document.querySelector('.nombre-pared'); if (t) t.textContent = nombres[actual];
    };
    const girar = (d) => { actual = (actual + d + nombres.length) % nombres.length; pintar(); };
    window.addEventListener('keydown', (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !document.getElementById('modal').hidden) return;
      if (!document.getElementById('intro').hidden || !document.getElementById('final').hidden) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); girar(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); girar(1); }
    });
    return {
      hotspots: {
        irIzq: { pasaje: true, accion: (api) => { girar(-1); api.sonido('pasos'); } },
        irDer: { pasaje: true, accion: (api) => { girar(1); api.sonido('pasos'); } },
      },
      pintar,
      ir: (i) => { actual = i; pintar(); },
      actual: () => actual,
    };
  }

  // Animación de un objeto pulsado (paneles)
  function pulsar(id) {
    const el = document.querySelector(`[data-hotspot="${id}"]`);
    if (!el) return;
    el.classList.add('pulsado');
    setTimeout(() => el.classList.remove('pulsado'), 220);
  }

  window.DECORADO = {
    W, H, SERIF, MANO, sombraTexto,
    pared, paredBoiserie, suelo,
    aplique, panel, panelAbierto, montaplatos, vistaBahia, ventana, cortina, galeria, puerta, escritorio, cajonAbierto, libro,
    lamparaBanquero, comoda, reloj, jarron, maleta, portamaletas, cama, marco, oleoMarina, tarjetaTarifa, perchero, cajaFuerte,
    mesilla, lamparaMesilla, cartaMenu, papelera, panuelo, tintero, telefono,
    montarPared, escena, navegador, pulsar,
  };
})();
