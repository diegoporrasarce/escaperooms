/* Texturas pintadas por código (canvas) para El Gabinete del Ilusionista */
import * as THREE from '../../js/vendor/three/three.module.js';

function azar(semilla) {
  let s = semilla;
  return () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0), ((s ^ (s >>> 7)) >>> 0) / 4294967296);
}

function lienzo(w, h, dibujar) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  dibujar(c.getContext('2d'), w, h);
  return c;
}
function textura(canvas, repX = 1, repY = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repX !== 1 || repY !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repX, repY); }
  return t;
}

const lienzoMadera = (base, veta, semilla) => lienzo(512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const r = azar(semilla);
  for (let i = 0; i < 90; i++) {
    g.strokeStyle = veta; g.globalAlpha = 0.06 + r() * 0.14; g.lineWidth = 1 + r() * 3;
    g.beginPath();
    const y = r() * h;
    g.moveTo(0, y);
    for (let x = 0; x <= w; x += 24) g.lineTo(x, y + Math.sin(x / 70 + i) * 5 + (r() - 0.5) * 2);
    g.stroke();
  }
  g.globalAlpha = 1;
});

const lienzoParquet = () => lienzo(1024, 1024, (g, w, h) => {
  const r = azar(5);
  const tablaH = 64;
  for (let y = 0; y < h; y += tablaH) {
    let x = -r() * 300;
    while (x < w) {
      const largo = 220 + r() * 260;
      const tono = 38 + r() * 22;
      g.fillStyle = `hsl(25, 45%, ${tono * 0.55}%)`;
      g.fillRect(x, y, largo, tablaH);
      g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 3; g.strokeRect(x, y, largo, tablaH);
      for (let k = 0; k < 6; k++) {
        g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 1;
        g.beginPath(); const yy = y + 8 + r() * (tablaH - 16); g.moveTo(x, yy); g.lineTo(x + largo, yy + (r() - 0.5) * 6); g.stroke();
      }
      x += largo;
    }
  }
});

const lienzoPapel = () => lienzo(256, 256, (g, w, h) => {
  g.fillStyle = '#2c1520'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(217,182,106,.16)'; g.lineWidth = 2;
  const motivo = (cx, cy) => {
    g.beginPath(); g.moveTo(cx, cy - 40); g.quadraticCurveTo(cx + 26, cy, cx, cy + 40); g.quadraticCurveTo(cx - 26, cy, cx, cy - 40); g.stroke();
    g.beginPath(); g.arc(cx, cy, 9, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(cx - 30, cy); g.lineTo(cx + 30, cy); g.stroke();
  };
  motivo(64, 64); motivo(192, 192); motivo(192, -64); motivo(64, 320 - 128);
  g.fillStyle = 'rgba(0,0,0,.18)';
  for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 2, h);
});

const lienzoAlfombra = () => lienzo(1024, 700, (g, w, h) => {
  g.fillStyle = '#5a1018'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c9a24e'; g.lineWidth = 10; g.strokeRect(30, 30, w - 60, h - 60);
  g.lineWidth = 3; g.strokeRect(60, 60, w - 120, h - 120);
  g.fillStyle = '#2a0a10'; g.fillRect(70, 70, w - 140, h - 140);
  g.save(); g.translate(w / 2, h / 2);
  for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.fillStyle = i % 2 ? '#8a1a26' : '#c9a24e'; g.beginPath(); g.ellipse(90, 0, 80, 22, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#c9a24e'; g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fill();
  g.restore();
});

const lienzoCartel = () => lienzo(512, 740, (g, w, h) => {
  const grad = g.createLinearGradient(0, 0, 0, h); grad.addColorStop(0, '#1d0f2e'); grad.addColorStop(1, '#5a1018');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d9b66a'; g.lineWidth = 8; g.strokeRect(18, 18, w - 36, h - 36);
  g.fillStyle = '#d9b66a'; g.textAlign = 'center';
  g.font = 'italic 34px Georgia'; g.fillText('Esta noche', w / 2, 90);
  g.font = 'bold 64px Georgia'; g.fillText('EL GRAN', w / 2, 175); g.fillText('VALTIERI', w / 2, 245);
  g.beginPath(); g.arc(w / 2, 400, 95, 0, Math.PI * 2); g.fillStyle = '#0d0714'; g.fill();
  g.fillStyle = '#111'; g.fillRect(w / 2 - 55, 300, 110, 90); g.fillRect(w / 2 - 85, 385, 170, 14);
  g.fillStyle = '#b3121f'; g.fillRect(w / 2 - 55, 370, 110, 12);
  g.fillStyle = '#f3e7c6'; g.font = 'bold 40px Georgia'; g.fillText('El Gabinete', w / 2, 560); g.fillText('Imposible', w / 2, 610);
  g.font = 'italic 24px Georgia'; g.fillStyle = '#d9b66a'; g.fillText('«Lo verá con sus propios ojos»', w / 2, 665);
  g.font = '20px Georgia'; g.fillText('Teatro Real · 1927', w / 2, 705);
});

const lienzoProyeccion = () => lienzo(768, 560, (g, w, h) => {
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  const grad = g.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 1.6);
  grad.addColorStop(0, 'rgba(255,236,190,.55)'); grad.addColorStop(1, 'rgba(255,236,190,0)');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff1cf'; g.textAlign = 'center';
  g.font = 'italic 40px Georgia'; g.fillText('El gran final', w / 2, 78);
  const orden = ['♥', '♣', '♠', '♦'];
  orden.forEach((p, i) => {
    const x = 120 + i * 176;
    g.font = '36px Georgia'; g.fillStyle = '#fff1cf'; g.fillText(['I', 'II', 'III', 'IV'][i], x, 200);
    g.font = '130px "Segoe UI Symbol", "Noto Sans Symbols", serif';
    g.fillStyle = p === '♥' || p === '♦' ? '#ff8a8a' : '#fff1cf';
    g.fillText(p, x, 350);
  });
  g.font = 'italic 28px Georgia'; g.fillStyle = '#fff1cf'; g.fillText('…y el público aplaude.', w / 2, 480);
});

const lienzoFondoCaja = () => lienzo(512, 512, (g, w, h) => {
  g.drawImage(lienzoMadera('#6b3f22', '#2a160a', 31), 0, 0, w, h);
  g.strokeStyle = 'rgba(30,15,5,.8)'; g.lineWidth = 6; g.strokeRect(24, 24, w - 48, h - 48);
  g.fillStyle = '#ecd08a'; g.strokeStyle = '#ecd08a'; g.textAlign = 'center'; g.font = 'italic bold 38px Georgia';
  ['El público', 'siempre ve el truco', 'desde su butaca.'].forEach((l, i) => g.fillText(l, w / 2 - 50, 150 + i * 50));
  g.font = '26px Georgia'; g.fillText('— V.', w / 2 - 50, 320);
  g.beginPath(); g.arc(w * 0.83, h * 0.78, 34, 0, Math.PI * 2); g.lineWidth = 4; g.stroke();
});

const lienzoCaraCaja = (simbolo, rojo) => lienzo(256, 256, (g, w, h) => {
  g.drawImage(lienzoMadera('#6b3f22', '#2a160a', simbolo.charCodeAt(0)), 0, 0, w, h);
  g.strokeStyle = '#c9a24e'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = rojo ? '#a0141c' : '#1a1008';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '120px "Segoe UI Symbol", "Noto Sans Symbols", Georgia, serif';
  g.fillText(simbolo, w / 2, h / 2 + 6);
});


const lienzoLadrillo = () => lienzo(512, 512, (g, w, h) => {
  g.fillStyle = '#2a1d18'; g.fillRect(0, 0, w, h);
  const r = azar(12);
  const lh = 42, lw = 120;
  for (let f = 0; f * lh < h; f++) {
    const off = f % 2 ? lw / 2 : 0;
    for (let x = -off; x < w; x += lw) {
      const t = 22 + r() * 10;
      g.fillStyle = `hsl(12, 30%, ${t}%)`;
      g.fillRect(x + 3, f * lh + 3, lw - 6, lh - 6);
      g.fillStyle = 'rgba(0,0,0,.15)';
      for (let k = 0; k < 12; k++) g.fillRect(x + 3 + r() * (lw - 8), f * lh + 3 + r() * (lh - 8), 2, 2);
    }
  }
});

const lienzoHormigon = () => lienzo(512, 512, (g, w, h) => {
  g.fillStyle = '#3a3633'; g.fillRect(0, 0, w, h);
  const r = azar(21);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.03 + r() * 0.05})`; g.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2;
  g.strokeRect(0, 0, w, h);
});

const lienzoTablas = () => lienzo(1024, 1024, (g, w, h) => {
  const r = azar(8);
  for (let x = 0; x < w; x += 64) {
    g.fillStyle = `hsl(20, 18%, ${10 + r() * 6}%)`; g.fillRect(x, 0, 64, h);
    g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x, 0, 3, h);
    for (let y = r() * 300; y < h; y += 300 + r() * 300) g.fillRect(x, y, 64, 3);
  }
  g.fillStyle = 'rgba(255,255,255,.5)';
  for (let i = 0; i < 6; i++) { g.save(); g.translate(r() * w, r() * h); g.rotate(r() * 3); g.fillRect(-14, -2, 28, 4); g.fillRect(-2, -14, 4, 28); g.restore(); }
});

const lienzoTelon = () => lienzo(512, 512, (g, w, h) => {
  for (let x = 0; x < w; x++) {
    const v = 0.55 + 0.45 * Math.sin((x / w) * Math.PI * 14);
    g.fillStyle = `rgb(${Math.round(70 + v * 90)}, ${Math.round(8 + v * 12)}, ${Math.round(18 + v * 14)})`;
    g.fillRect(x, 0, 1, h);
  }
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(0,0,0,.35)'); grad.addColorStop(0.15, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(0,0,0,.25)');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c9a24e'; g.fillRect(0, h - 18, w, 10);
});

const lienzoPizarra = (dibujo) => lienzo(1024, 640, (g, w, h) => {
  g.fillStyle = '#1d2b22'; g.fillRect(0, 0, w, h);
  const r = azar(5);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; g.beginPath(); g.ellipse(r() * w, r() * h, 40 + r() * 120, 10 + r() * 30, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = g.fillStyle = 'rgba(240,240,225,.9)'; g.lineWidth = 4; g.lineCap = 'round'; g.textAlign = 'center';
  g.font = 'italic 44px Georgia'; g.fillText('La mujer partida en tres', w / 2, 70);
  g.font = '26px Georgia'; g.fillText('(como lo veo yo, desde bastidores)', w / 2, 110);
  // caja partida
  const x0 = 170, y0 = 230, ancho = 680, alto = 170;
  g.strokeRect(x0, y0, ancho, alto);
  g.beginPath(); g.moveTo(x0 + ancho / 3, y0 - 30); g.lineTo(x0 + ancho / 3, y0 + alto + 30); g.moveTo(x0 + 2 * ancho / 3, y0 - 30); g.lineTo(x0 + 2 * ancho / 3, y0 + alto + 30); g.stroke();
  // cabeza y pies asomando
  g.beginPath(); g.arc(x0 - 40, y0 + alto / 2, 34, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(x0 + ancho, y0 + alto / 2 - 20); g.lineTo(x0 + ancho + 70, y0 + alto / 2 - 30); g.moveTo(x0 + ancho, y0 + alto / 2 + 20); g.lineTo(x0 + ancho + 70, y0 + alto / 2 + 30); g.stroke();
  g.font = '120px "Segoe UI Symbol", "Noto Sans Symbols", serif';
  dibujo.forEach((s, i) => g.fillText(s, x0 + ancho / 6 + (i * ancho) / 3, y0 + alto / 2 + 42));
  g.font = 'italic 34px Georgia';
  g.fillText('¡Ojo! El público lo ve justo al revés.', w / 2, 520);
  g.beginPath(); g.moveTo(w / 2 - 260, 545); g.lineTo(w / 2 + 260, 545); g.stroke();
  g.font = '24px Georgia'; g.fillText('— V.', w - 120, 600);
});

const lienzoCartelSalida = () => lienzo(512, 128, (g, w, h) => {
  g.fillStyle = '#0d2a14'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#3c8a52'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#8ef0a8'; g.font = 'bold 44px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('SALIDA DE ARTISTAS', w / 2, h / 2 + 2);
});

export { azar, lienzo, textura, lienzoMadera, lienzoParquet, lienzoPapel, lienzoAlfombra, lienzoCartel, lienzoProyeccion, lienzoFondoCaja, lienzoCaraCaja, lienzoLadrillo, lienzoHormigon, lienzoTablas, lienzoTelon, lienzoPizarra, lienzoCartelSalida };
