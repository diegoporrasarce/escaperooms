/*
 * Hotel Miramar · pintura realista por código (canvas 2D)
 * Texturas (madera, papel pintado, papel viejo, metal), luz y sombras.
 * Todo se pinta al cargar la página: no hay imágenes externas.
 */
(function () {
  'use strict';

  function azar(semilla) {
    let s = (semilla >>> 0) || 1;
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function lienzo(w, h, pintar) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h));
    const g = c.getContext('2d');
    if (pintar) pintar(g, c.width, c.height);
    return c;
  }

  // Rejilla de ruido gris (cols × filas) para estirarla: ruido «de valor» barato
  function rejilla(cols, filas, semilla, min = 0, max = 255) {
    return lienzo(cols, filas, (g, w, h) => {
      const r = azar(semilla);
      const im = g.createImageData(w, h);
      const d = im.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = min + r() * (max - min);
        d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
      }
      g.putImageData(im, 0, 0);
    });
  }

  // Estira una rejilla de ruido sobre un rectángulo con un modo de fusión
  function capaRuido(g, x, y, w, h, cols, filas, semilla, modo, alfa) {
    g.save();
    g.globalCompositeOperation = modo; g.globalAlpha = alfa;
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(rejilla(Math.max(2, Math.round(cols)), Math.max(2, Math.round(filas)), semilla), x, y, w, h);
    g.restore();
  }

  // Manchas suaves en varias escalas (fbm barato)
  function manchas(g, w, h, semilla, escalas, modo, alfa) {
    escalas.forEach((s, i) => capaRuido(g, 0, 0, w, h, w / s, h / s, semilla + i * 101, modo, alfa));
  }

  /* ---------- Madera ---------- */
  function madera(w, h, o = {}) {
    const vertical = !!o.vertical;
    const L = vertical ? h : w, T = vertical ? w : h;
    const r = azar(o.semilla || 7);
    const base = o.color || '#6b3a20';
    const tabla = o.tabla || T;
    const c = lienzo(L, T, (g) => {
      g.fillStyle = base; g.fillRect(0, 0, L, T);
      for (let y0 = 0; y0 < T; y0 += tabla) {
        const th = Math.min(tabla, T - y0);
        g.save(); g.beginPath(); g.rect(0, y0, L, th); g.clip();
        // cada tabla con su tono
        g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${0.05 + r() * 0.16})` : `rgba(255,225,190,${0.03 + r() * 0.08})`;
        g.fillRect(0, y0, L, th);
        // vetas: ruido muy estirado a lo largo
        const s = (o.semilla || 7) * 31 + y0;
        capaRuido(g, 0, y0, L, th, L / 300, Math.max(3, th / 14), s + 1, 'soft-light', 0.55);
        capaRuido(g, 0, y0, L, th, L / 90, Math.max(4, th / 3), s + 2, 'overlay', 0.25);
        capaRuido(g, 0, y0, L, th, L / 18, Math.min(900, Math.max(6, th / 0.9)), s + 3, 'multiply', 0.22 * (o.fibra || 1));
        // líneas de veta onduladas
        const n = Math.round(th / 2.2);
        for (let i = 0; i < n; i++) {
          const yy = y0 + r() * th, a = 1 + r() * 4, f = 0.002 + r() * 0.006, ph = r() * 9;
          g.strokeStyle = `rgba(30,12,4,${0.04 + r() * 0.14})`;
          g.lineWidth = 0.4 + r() * 1.4;
          g.beginPath();
          for (let x = 0; x <= L; x += 16) {
            const yv = yy + Math.sin(x * f + ph) * a + Math.sin(x * f * 3.7 + ph * 2) * a * 0.3;
            x ? g.lineTo(x, yv) : g.moveTo(x, yv);
          }
          g.stroke();
        }
        // dibujo de «catedral»: parábolas anidadas
        const arcos = o.arcos != null ? o.arcos : 1 + Math.floor(r() * 2);
        for (let k = 0; k < arcos; k++) {
          const cx = r() * L, cy = y0 + th * (0.25 + r() * 0.5), curv = (0.0006 + r() * 0.0012) * (r() < 0.5 ? 1 : -1);
          const sep = 2.5 + r() * 3;
          for (let j = 0; j < 9; j++) {
            g.strokeStyle = `rgba(40,16,4,${0.1 - j * 0.008})`;
            g.lineWidth = 1 + r();
            g.beginPath();
            for (let x = cx - 420; x <= cx + 420; x += 10) {
              const yv = cy + j * sep * Math.sign(curv) * -1 + (x - cx) * (x - cx) * curv / (1 + j * 0.35);
              x === cx - 420 ? g.moveTo(x, yv) : g.lineTo(x, yv);
            }
            g.stroke();
          }
        }
        // nudos
        if (o.nudos && r() < o.nudos) {
          const kx = r() * L, ky = y0 + th * (0.3 + r() * 0.4), kr = 6 + r() * 10;
          const gr = g.createRadialGradient(kx, ky, 0, kx, ky, kr * 2.2);
          gr.addColorStop(0, 'rgba(25,10,3,.75)'); gr.addColorStop(0.5, 'rgba(40,16,5,.35)'); gr.addColorStop(1, 'rgba(40,16,5,0)');
          g.fillStyle = gr; g.beginPath(); g.ellipse(kx, ky, kr * 3, kr * 1.3, 0, 0, Math.PI * 2); g.fill();
          for (let j = 1; j < 6; j++) {
            g.strokeStyle = `rgba(30,12,4,${0.2 - j * 0.03})`; g.lineWidth = 1;
            g.beginPath(); g.ellipse(kx, ky, kr * (1 + j * 0.9) * 1.8, kr * (0.6 + j * 0.35), 0, 0, Math.PI * 2); g.stroke();
          }
        }
        // barniz: brillo suave
        const br = g.createLinearGradient(0, y0, 0, y0 + th);
        br.addColorStop(0, 'rgba(255,240,220,.06)'); br.addColorStop(0.5, 'rgba(255,240,220,0)'); br.addColorStop(1, 'rgba(0,0,0,.08)');
        g.fillStyle = br; g.fillRect(0, y0, L, th);
        g.restore();
        if (o.tabla && y0 > 0) {
          g.fillStyle = 'rgba(10,4,1,.75)'; g.fillRect(0, y0 - 1, L, 2.5);
          g.fillStyle = 'rgba(255,230,200,.07)'; g.fillRect(0, y0 + 1.5, L, 1.5);
        }
      }
      // arañazos finos
      for (let i = 0; i < (o.aranazos || 0); i++) {
        g.strokeStyle = `rgba(255,235,210,${0.04 + r() * 0.06})`; g.lineWidth = 0.6;
        const x = r() * L, y = r() * T, len = 20 + r() * 90, an = (r() - 0.5) * 0.6;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * len, y + Math.sin(an) * len); g.stroke();
      }
    });
    if (!vertical) return c;
    return lienzo(w, h, (g) => { g.translate(w, 0); g.rotate(Math.PI / 2); g.drawImage(c, 0, 0); });
  }

  /* ---------- Papel pintado (damasco) ---------- */
  function motivoDamasco(g, cx, cy, s, color) {
    g.save(); g.translate(cx, cy); g.scale(s, s);
    g.fillStyle = color; g.strokeStyle = color;
    for (const lado of [1, -1]) {
      g.save(); g.scale(lado, 1);
      // ojiva central
      g.beginPath();
      g.moveTo(0, -95); g.bezierCurveTo(30, -60, 48, -20, 40, 20); g.bezierCurveTo(34, 52, 14, 74, 0, 92);
      g.lineTo(0, 74); g.bezierCurveTo(10, 58, 24, 40, 26, 18); g.bezierCurveTo(30, -14, 18, -46, 0, -70); g.closePath(); g.fill();
      // hojas laterales en voluta
      g.beginPath();
      g.moveTo(40, 10); g.bezierCurveTo(70, -10, 96, 4, 92, 30); g.bezierCurveTo(88, 52, 64, 52, 62, 36);
      g.bezierCurveTo(61, 26, 72, 22, 78, 30); g.bezierCurveTo(76, 16, 58, 14, 44, 26); g.closePath(); g.fill();
      g.beginPath();
      g.moveTo(30, -50); g.bezierCurveTo(52, -78, 82, -70, 80, -48); g.bezierCurveTo(78, -34, 62, -34, 60, -44);
      g.bezierCurveTo(66, -50, 58, -60, 46, -54); g.bezierCurveTo(40, -50, 36, -46, 34, -40); g.closePath(); g.fill();
      // pétalos de abajo
      g.beginPath(); g.ellipse(22, 70, 7, 20, -0.6, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    // flor central
    g.beginPath(); g.ellipse(0, -8, 9, 26, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(0, -40, 6, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(0, 112, 5, 12, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  function papelPintado(w, h, o = {}) {
    const base = o.color || '#5a1e26', motivo = o.motivo || 'rgba(255,215,160,.13)';
    return lienzo(w, h, (g) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      // rayas verticales muy sutiles
      for (let x = 0; x < w; x += 24) { g.fillStyle = (x / 24) % 2 ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.02)'; g.fillRect(x, 0, 24, h); }
      const dx = o.paso || 230, dy = dx * 1.4;
      for (let y = -dy, f = 0; y < h + dy; y += dy / 2, f++) {
        for (let x = (f % 2 ? dx / 2 : 0) - dx; x < w + dx; x += dx) motivoDamasco(g, x, y, dx / 260, motivo);
      }
      // relieve del papel y manchas del tiempo
      manchas(g, w, h, o.semilla || 3, [220, 90, 30], 'soft-light', 0.35);
      capaRuido(g, 0, 0, w, h, w / 1.5, h / 1.5, (o.semilla || 3) + 50, 'overlay', 0.12);
      // juntas de los rollos
      for (let x = o.rollo || 530; x < w; x += o.rollo || 530) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 1.5, h); }
    });
  }

  /* ---------- Papel viejo ---------- */
  function papelViejo(w, h, o = {}) {
    const r = azar(o.semilla || 11);
    return lienzo(w, h, (g) => {
      g.fillStyle = o.color || '#e9dcbc'; g.fillRect(0, 0, w, h);
      manchas(g, w, h, o.semilla || 11, [Math.max(w, h) / 3, Math.max(w, h) / 9, 14], 'multiply', 0.12);
      capaRuido(g, 0, 0, w, h, w / 1.2, h / 1.2, (o.semilla || 11) + 7, 'overlay', 0.1);
      // fibras
      for (let i = 0; i < w * h / 900; i++) {
        g.strokeStyle = `rgba(120,90,50,${0.03 + r() * 0.05})`; g.lineWidth = 0.5;
        const x = r() * w, y = r() * h, an = r() * Math.PI;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * 6, y + Math.sin(an) * 6); g.stroke();
      }
      // manchas de humedad
      for (let i = 0; i < (o.manchas != null ? o.manchas : 3); i++) {
        const x = r() * w, y = r() * h, rr = 20 + r() * Math.min(w, h) * 0.25;
        const gr = g.createRadialGradient(x, y, rr * 0.7, x, y, rr);
        gr.addColorStop(0, 'rgba(150,110,50,.04)'); gr.addColorStop(0.92, 'rgba(140,95,40,.14)'); gr.addColorStop(1, 'rgba(140,95,40,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
      }
      // bordes tostados
      const b = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
      b.addColorStop(0, 'rgba(110,70,20,0)'); b.addColorStop(1, `rgba(110,70,20,${o.tostado != null ? o.tostado : 0.35})`);
      g.fillStyle = b; g.fillRect(0, 0, w, h);
      // pliegues
      (o.pliegues || []).forEach(([x0, y0, x1, y1]) => {
        g.strokeStyle = 'rgba(90,60,20,.22)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0 * w, y0 * h); g.lineTo(x1 * w, y1 * h); g.stroke();
        g.strokeStyle = 'rgba(255,250,235,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0 * w + 2, y0 * h + 2); g.lineTo(x1 * w + 2, y1 * h + 2); g.stroke();
      });
    });
  }

  /* ---------- Metales y volúmenes ---------- */
  const LATON = ['#3e2a0c', '#8a6524', '#e8c878', '#fff0c0', '#c39a46', '#6a4c18', '#2e1e08'];
  const ACERO = ['#1a1a1c', '#4a4a50', '#a8a8b0', '#eeeef2', '#7a7a82', '#3a3a40', '#121214'];
  function gradMetal(g, x0, y0, x1, y1, tonos = LATON) {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    const pos = [0, 0.18, 0.38, 0.47, 0.62, 0.84, 1];
    tonos.forEach((c, i) => gr.addColorStop(pos[i], c));
    return gr;
  }
  function esfera(g, cx, cy, r, claro, medio, oscuro) {
    const gr = g.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.05, cx, cy, r);
    gr.addColorStop(0, claro); gr.addColorStop(0.45, medio); gr.addColorStop(1, oscuro);
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  }
  // Moldura/bisel: marco con luz arriba-izquierda
  function bisel(g, x, y, w, h, a, luz = 0.18, sombra = 0.45, hundido = false) {
    const L = `rgba(255,236,205,${luz})`, S = `rgba(0,0,0,${sombra})`;
    const [arriba, abajo] = hundido ? [S, L] : [L, S];
    g.fillStyle = arriba;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w - a, y + a); g.lineTo(x + a, y + a); g.lineTo(x + a, y + h - a); g.lineTo(x, y + h); g.closePath(); g.fill();
    g.fillStyle = abajo;
    g.beginPath(); g.moveTo(x + w, y + h); g.lineTo(x, y + h); g.lineTo(x + a, y + h - a); g.lineTo(x + w - a, y + h - a); g.lineTo(x + w - a, y + a); g.lineTo(x + w, y); g.closePath(); g.fill();
  }
  function rectRed(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  // Pinta una textura (canvas) recortada a un trazado
  function rellenar(g, tex, trazar, x = 0, y = 0) {
    g.save(); trazar(); g.clip(); g.drawImage(tex, x, y); g.restore();
  }
  // Volumen cilíndrico horizontal (luz por arriba)
  function volumenV(g, x, y, w, h, fuerza = 0.5) {
    const gr = g.createLinearGradient(x, y, x, y + h);
    gr.addColorStop(0, `rgba(255,240,220,${fuerza * 0.35})`); gr.addColorStop(0.35, 'rgba(255,240,220,0)');
    gr.addColorStop(0.7, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${fuerza})`);
    g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(x, y, w, h); g.restore();
  }
  function volumenH(g, x, y, w, h, fuerza = 0.5) {
    const gr = g.createLinearGradient(x, y, x + w, y);
    gr.addColorStop(0, `rgba(0,0,0,${fuerza})`); gr.addColorStop(0.3, `rgba(255,240,220,${fuerza * 0.25})`);
    gr.addColorStop(0.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${fuerza})`);
    g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(x, y, w, h); g.restore();
  }

  /* ---------- Luz ----------
   * Un «mapa de luz» se multiplica sobre la pared y sobre cada objeto,
   * así todo queda iluminado por las mismas lámparas. */
  function mapaLuz(w, h, ambiente, luces, vineta = 0.55) {
    return lienzo(w, h, (g) => {
      g.fillStyle = ambiente; g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      luces.forEach((l) => {
        const gr = g.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
        const [cr, cg, cb] = l.color;
        const k = l.i;
        gr.addColorStop(0, `rgba(${cr},${cg},${cb},${k})`);
        gr.addColorStop(0.35, `rgba(${cr},${cg},${cb},${k * 0.55})`);
        gr.addColorStop(0.7, `rgba(${cr},${cg},${cb},${k * 0.18})`);
        gr.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        g.save();
        if (l.ey) { g.translate(l.x, l.y); g.scale(1, l.ey); g.translate(-l.x, -l.y); }
        g.fillStyle = gr; g.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
        g.restore();
      });
      g.globalCompositeOperation = 'multiply';
      const v = g.createRadialGradient(w / 2, h * 0.45, h * 0.35, w / 2, h * 0.5, w * 0.62);
      v.addColorStop(0, '#fff'); v.addColorStop(1, `rgb(${Math.round(255 * (1 - vineta))},${Math.round(255 * (1 - vineta))},${Math.round(255 * (1 - vineta))})`);
      g.fillStyle = v; g.fillRect(0, 0, w, h);
    });
  }
  function aplicarLuz(c, mapa, x, y) {
    const copia = lienzo(c.width, c.height, (g) => g.drawImage(c, 0, 0));
    const g = c.getContext('2d');
    g.save();
    g.globalCompositeOperation = 'multiply';
    g.drawImage(mapa, -x, -y);
    g.globalCompositeOperation = 'destination-in';
    g.drawImage(copia, 0, 0);
    g.restore();
    return c;
  }
  // Solo la sombra de un objeto (para pintarla en la pared)
  function sombra(g, c, x, y, o = {}) {
    g.save();
    g.shadowColor = `rgba(0,0,0,${o.alfa != null ? o.alfa : 0.6})`;
    g.shadowBlur = o.blur != null ? o.blur : 26;
    g.shadowOffsetX = 20000 + (o.dx != null ? o.dx : 8);
    g.shadowOffsetY = o.dy != null ? o.dy : 14;
    g.drawImage(c, x - 20000, y);
    g.restore();
  }
  function halo(g, x, y, r, color, alfa) {
    g.save(); g.globalCompositeOperation = 'screen';
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${color},${alfa})`); gr.addColorStop(0.25, `rgba(${color},${alfa * 0.45})`); gr.addColorStop(1, `rgba(${color},0)`);
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
  }
  // Grano de película final
  function grano(g, w, h, semilla, alfa = 0.06) {
    capaRuido(g, 0, 0, w, h, w / 1.3, h / 1.3, semilla, 'overlay', alfa);
  }

  const url = (c, jpg) => (jpg ? c.toDataURL('image/jpeg', 0.9) : c.toDataURL('image/png'));

  window.PINTURA = {
    azar, lienzo, rejilla, capaRuido, manchas, madera, papelPintado, papelViejo, motivoDamasco,
    LATON, ACERO, gradMetal, esfera, bisel, rectRed, rellenar, volumenV, volumenH,
    mapaLuz, aplicarLuz, sombra, halo, grano, url,
  };
})();
