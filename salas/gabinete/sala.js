/*
 * Sala premium 3D: El Gabinete del Ilusionista (seis estancias)
 *
 * Diseño no lineal: tras el telón se abren tres misterios que se resuelven en cualquier orden
 * y que convergen en la puerta de la calle (llave + palabra, en el foso).
 *
 *   Prólogo (camerino y taller, en paralelo):
 *     · butaca roja: anamorfosis 4072 ─► taller            · escalera de la biblioteca ─► fusible
 *     · maniquí (a oscuras) ─► llave pequeña ─► baúl ─► caja rompecabezas ─► llave del escenario
 *     · escritorio ─► periódico (tres testigos, uno miente) + diario escrito en espejo (léelo en el espejo)
 *     · fusible ─► luz del taller ─► tablón, pizarra, banco (testigo), armario, mujer partida
 *   El telón (física): manivela de la mujer partida (pizarra vista por el público) + contrapeso:
 *     telón 95 kg (albarán) − 3 ladrillos de 10 kg = 65 ─► sacos de 25 y 40
 *   Misterio A (lógica): orden de salida + taquillas (tablón, diario, 4 carteles) ─► 5638 ─► varita ─► gabinete ─► llave de la calle
 *   Misterio B (testigos): regidor (atril), maquinista (banco), acomodadora (patio) ─► solo con el II miente uno ─► foso
 *   Misterio C (perspectiva): programa dibujado desde el escenario ─► butaca C-9 ─► palco ─► prismáticos 5318 ─► luz negra ─► ESFINGE
 *   Pistas falsas: 1927 por todas partes, sacos numerados del foso, butaca C-4, escotillones I y III.
 */
import * as THREE from '../../js/vendor/three/three.module.js';
import {
  azar, textura, lienzoMadera, lienzoParquet, lienzoPapel, lienzoAlfombra, lienzoCartel, lienzoProyeccion,
  lienzoFondoCaja, lienzoCaraCaja, lienzoLadrillo, lienzoHormigon, lienzoTablas, lienzoTelon, lienzoPizarra, lienzoCartelSalida, lienzoPosterFinal,
  lienzoNumerosSuelo, lienzoLetraFila, lienzoNumeroSaco, lienzoLetraUV, lienzoPlaquita, lienzoRotulo, lienzoPrograma,
  lienzoCartelArtista, lienzoKg,
} from './texturas.js';

const CODIGO = '4072';
const PALOS = [
  { id: 'picas', g: '♠︎', c: '#151515', nombre: 'Picas' },
  { id: 'corazones', g: '♥︎', c: '#b3121f', nombre: 'Corazones' },
  { id: 'treboles', g: '♣︎', c: '#151515', nombre: 'Tréboles' },
  { id: 'diamantes', g: '♦︎', c: '#b3121f', nombre: 'Diamantes' },
];
const ORDEN_PALOS = ['corazones', 'treboles', 'picas', 'diamantes'];
const SIMBOLOS = [
  { id: 'sol', g: '☀︎', nombre: 'Sol' },
  { id: 'estrella', g: '★', nombre: 'Estrella' },
  { id: 'luna', g: '☾', nombre: 'Luna' },
  { id: 'corona', g: '♛︎', nombre: 'Corona' },
];
const DIBUJO_PIZARRA = ['☀', '★', '☾'];          // como lo ve el mago, desde bastidores
const ORDEN_SIERRA = ['luna', 'estrella', 'sol'];   // como lo ve el público
const CUERDAS = [
  { id: 'azul', c: '#1f4fa8', t: '#fff', nombre: 'Azul' },
  { id: 'rosa', c: '#f2a0b8', t: '#2a0a14', nombre: 'Rosa' },
  { id: 'blanco', c: '#e8e4d8', t: '#222', nombre: 'Blanca' },
  { id: 'rojo', c: '#a3121f', t: '#fff', nombre: 'Roja' },
  { id: 'amarillo', c: '#e8b830', t: '#2a1a00', nombre: 'Amarilla' },
  { id: 'verde', c: '#1f7a3a', t: '#fff', nombre: 'Verde' },
];
const ORDEN_CUERDAS = ['rojo', 'verde', 'rosa', 'amarillo'];
// Carteles de la compañía: cada uno con un dato del orden de la función o de las taquillas
const CARTELES = [
  { nombre: 'Ruiz', oficio: 'el ventrílocuo, y Don Braulio', dibujo: 'ventrilocuo', lema: 'Salen a escena justo antes\nque la bailarina.', sala: 'escenario', pos: [0.2, 1.9, -3.022], ry: Math.PI },
  { nombre: 'Marga', oficio: 'la equilibrista', dibujo: 'equilibrista', lema: '¡La que abre la función\ncada noche!', sala: 'taller', pos: [4.022, 1.75, -1.6], ry: Math.PI / 2 },
  { nombre: 'Lola', oficio: 'la bailarina', dibujo: 'bailarina', lema: 'Gira como la de tu\ncaja de música.', nota: 'Lola: estreno 1927', sala: 'camerino', pos: [-2.4, 1.75, 2.985], ry: Math.PI },
  { nombre: 'Valtieri', oficio: 'el gran ilusionista', dibujo: 'mago', lema: 'El Gabinete Imposible', nota: 'Al ventrílocuo, la taquilla par más baja.\nQue no se queje. — V.', sala: 'escenario', pos: [-2.985, 1.85, -6.7], ry: Math.PI / 2 },
];
const lienzoCartelDe = (c) => lienzoCartelArtista(c.nombre, c.oficio, c.dibujo, c.lema, c.nota);
const imgCartel = (c) => lienzoCartelDe(c).toDataURL();

// Primer acto
const CODIGO_TALLER = '4072';          // anamorfosis, desde la butaca
const CODIGO_TAQUILLAS = '5638';       // lógica: taquillas en el orden de salida
// Telón: pesa 95 kg (albarán del taller); el carro ya lleva 3 ladrillos de 10 kg; caben 2 sacos
const PESO_TELON = 95, LADRILLOS = 3;
const SACOS = [15, 20, 25, 35, 40];    // solo 25 + 40 completan 95 con 2 sacos
const SACOS_BUENOS = [25, 40];
// Escotillones: el regidor dice «delante del gabinete» (II), el maquinista «no el de la tramoya» (I o II),
// la acomodadora «el de mi izquierda» desde la fila C (III). Solo con II miente exactamente uno.
const ESCOTILLONES = [0.3, 2.5, 4.7];
const ESCOTILLON_BUENO = 1;

const PUNTOS = {
  escalera: { pos: [3.05, 2.72, -1.25], mira: [3.85, 2.2, -1.95], suelo: [2.55, -0.95] },
  butaca: { pos: [2.65, 1.12, 2.25], mira: [-1.6, 0, -1.6], suelo: [2.15, 0.5] },
};
const INICIO = { pos: [0, 1.6, 1.7], mira: [0, 1.45, -3] };

// Segundo acto
const SUELO = { calle: 0, foso: -3.4, patio: -1.4, palco: 1.4 };
const CODIGO_CONTRAPESOS = '2794';   // del saco que cuelga más arriba al que cuelga más abajo
const CODIGO_JOYERO = '5318';        // plaquita de la bambalina
const PALABRA = 'ESFINGE';
const CONTRAPESOS = [
  { n: '2', x: -1.6, z: -4.4, y: -0.95 },
  { n: '7', x: 5.6, z: -9.4, y: -1.5 },
  { n: '9', x: 0.3, z: -9.9, y: -2.05 },
  { n: '4', x: 4.4, z: -4.9, y: -2.6 },
];
const FILAS = 'ABCDEF', POR_FILA = 12;
const BUTACA = { fila: 2, num: 9 };  // fila C, butaca 9 (en el plano, dibujado desde el escenario, es la 4.ª por la izquierda)
const MARCA_PLANO = { fila: 2, col: 13 - BUTACA.num };
// Butacas numeradas como las ve el público mirando al escenario: la 1 a la izquierda (x grande)
const xButaca = (n) => (n <= POR_FILA / 2 ? 6.9 - (n - 1) * 0.6 : 1.1 - (n - 7) * 0.6);
const zFila = (f) => -13.4 - f * 1.05;
// Letras de tinta invisible (solo se ven con la luz negra en la mano)
const LETRAS = [
  { l: 'E', n: 1, pos: [0.7, 3.185, 1.0], rot: [Math.PI / 2, 0, 0] },        // camerino: techo
  { l: 'S', n: 2, pos: [8.6, 0.012, -0.8], rot: [-Math.PI / 2, 0, 0] },      // taller: suelo
  { l: 'F', n: 3, pos: [2.5, 1.3, -8.74], rot: [0, 0, 0] },                  // escenario: espalda del gabinete
  { l: 'I', n: 4, pos: [5.335, -2.2, -7], rot: [0, -Math.PI / 2, 0] },       // foso: pilar
  { l: 'N', n: 5, pos: [7.0, 1.14, -16.5], rot: [Math.PI / 2, 0, 0] },       // patio: bajo el palco
  { l: 'G', n: 6, pos: [6.13, 1.85, -17.6], rot: [0, Math.PI / 2, 0] },      // palco: antepecho
  { l: 'E', n: 7, pos: [-2.92, 0.6, -5.2], rot: [0, Math.PI / 2, 0] },       // bastidores: salida de artistas
];

/* ======================================================================
 * Estado 3D compartido
 * ==================================================================== */
let ctxSala = null;           // { contenedor, activar, api, jugando }
let escena, camara, renderer, raycaster;
let yaw = 0, pitch = 0, puntoActual = 'libre';
let animando = null;          // desplazamiento de cámara en curso
const piezas = {};
const marcadores = {};
let hover = null;
let etiqueta, btnBajar, mira, aviso, fundido, capaUV, capaPrismaticos;
const grupos = {};            // una por habitación: solo se dibujan las que se ven
let escenaReal = null;
let grupoLetras = null;
let sueloActual = 0;          // altura del suelo donde estás
let enMano = null;            // 'prismaticos' | 'luzNegra' | null
let butacaApuntada = null;    // { fila, num } de la última butaca apuntada
let sombras = 3;              // cuadros en los que hay que recalcular las sombras
const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const flag = (k) => !!(ctxSala && ctxSala.api.flag(k));

function anguloHacia(desde, hacia) {
  const d = v3(hacia).sub(v3(desde)).normalize();
  return { yaw: Math.atan2(-d.x, -d.z), pitch: Math.asin(d.y) };
}
function aplicarCamara() {
  const dir = new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  camara.lookAt(camara.position.clone().add(dir));
}

/* ---------- Animaciones suaves de piezas (puertas, telón…) ---------- */
const anims = new Map();
let primerRender = true;
function hacia(obj, prop, eje, valor) {
  if (primerRender) { obj[prop][eje] = valor; return; }
  if (Math.abs(obj[prop][eje] - valor) > 1e-3) anims.set(obj.uuid + prop + eje, { obj, prop, eje, valor });
}
function animarPiezas(dt) {
  for (const [k, a] of anims) {
    const actual = a.obj[a.prop][a.eje];
    const paso = (a.valor - actual) * Math.min(1, dt * 3.2);
    if (Math.abs(a.valor - actual) < 0.002) { a.obj[a.prop][a.eje] = a.valor; anims.delete(k); } else a.obj[a.prop][a.eje] = actual + paso;
  }
}

/* ======================================================================
 * Construcción
 * ==================================================================== */
const M = {};
function texRep(canvas) {
  const t = textura(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function materiales() {
  M.madera = new THREE.MeshStandardMaterial({ map: textura(lienzoMadera('#6e4426', '#2b170a', 1)), roughness: 0.7 });
  M.maderaOsc = new THREE.MeshStandardMaterial({ map: textura(lienzoMadera('#3a2214', '#120804', 2)), roughness: 0.75 });
  M.laton = new THREE.MeshStandardMaterial({ color: '#c9a24e', metalness: 0.85, roughness: 0.32 });
  M.hierro = new THREE.MeshStandardMaterial({ color: '#2b2b2e', metalness: 0.6, roughness: 0.5 });
  M.terciopelo = new THREE.MeshStandardMaterial({ color: '#6e1420', roughness: 1 });
  M.negro = new THREE.MeshStandardMaterial({ color: '#111114', roughness: 0.55 });
  M.lacado = new THREE.MeshStandardMaterial({ color: '#0c0b10', roughness: 0.25, metalness: 0.2 });
  M.blanco = new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: 0.8 });
  M.papel = new THREE.MeshStandardMaterial({ map: texRep(lienzoPapel()), roughness: 0.95, shadowSide: THREE.DoubleSide });
  M.ladrillo = new THREE.MeshStandardMaterial({ map: texRep(lienzoLadrillo()), roughness: 0.95, shadowSide: THREE.DoubleSide });
  M.ladrilloOsc = new THREE.MeshStandardMaterial({ map: texRep(lienzoLadrillo()), color: '#55505e', roughness: 0.95, shadowSide: THREE.DoubleSide });
  M.parquet = new THREE.MeshStandardMaterial({ map: texRep(lienzoParquet()), roughness: 0.6 });
  M.hormigon = new THREE.MeshStandardMaterial({ map: texRep(lienzoHormigon()), roughness: 0.9 });
  M.tablas = new THREE.MeshStandardMaterial({ map: texRep(lienzoTablas()), roughness: 0.8 });
  M.techo = new THREE.MeshStandardMaterial({ color: '#1a1214', roughness: 1, shadowSide: THREE.DoubleSide });
  M.techoTaller = new THREE.MeshStandardMaterial({ color: '#1c1a19', roughness: 1, shadowSide: THREE.DoubleSide });
  M.techoNegro = new THREE.MeshStandardMaterial({ color: '#060508', roughness: 1, shadowSide: THREE.DoubleSide });
  M.telon = new THREE.MeshStandardMaterial({ map: texRep(lienzoTelon()), roughness: 0.95, side: THREE.DoubleSide });
  M.telon.map.repeat.set(5, 1);
  M.moqueta = new THREE.MeshStandardMaterial({ color: '#3a0d14', roughness: 1 });
  M.saco = new THREE.MeshStandardMaterial({ color: '#8a7650', roughness: 1 });
  M.cuerda = new THREE.MeshStandardMaterial({ color: '#b8a678', roughness: 1 });
}

function caja(w, h, d, mat, x, y, z, padre) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  padre.add(m); return m;
}
function cil(rt, rb, h, mat, x, y, z, padre, seg = 24) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  padre.add(m); return m;
}
function plano(w, h, mat, padre) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.receiveShadow = true; padre.add(m); return m;
}
// Plano con la textura repetida a escala real (metros por repetición)
function planoUV(w, h, mat, escala) {
  const g = new THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / escala[0], uv.getY(i) * h / escala[1]);
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true; m.castShadow = true;
  return m;
}
function sueloTecho(x0, x1, z0, z1, y, mat, escala, techo) {
  const p = planoUV(x1 - x0, z1 - z0, mat, escala);
  p.rotation.x = techo ? Math.PI / 2 : -Math.PI / 2;
  p.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
  escena.add(p);
  return p;
}

/*
 * Pared recta. eje 'x': va a lo largo de x en z = fijo; eje 'z': a lo largo de z en x = fijo.
 * normal (+1/-1) indica hacia dónde mira (hacia el interior de la habitación).
 * huecos: [{ c, w, h }] para las puertas.
 */
function muro(eje, fijo, a, b, normal, o) {
  const yb = o.yBase || 0, alto = o.alto;
  const huecos = (o.huecos || []).slice().sort((p, q) => p.c - q.c);
  const tramos = [];
  let p = a;
  for (const h of huecos) { tramos.push([p, h.c - h.w / 2]); p = h.c + h.w / 2; }
  tramos.push([p, b]);
  const colocar = (m, centro, y) => {
    if (eje === 'x') { m.position.set(centro, y, fijo); m.rotation.y = normal > 0 ? 0 : Math.PI; }
    else { m.position.set(fijo, y, centro); m.rotation.y = normal > 0 ? Math.PI / 2 : -Math.PI / 2; }
    escena.add(m);
  };
  const listón = (len, c, h, y, grosor, mat) => {
    const d = fijo + normal * 0.02;
    if (eje === 'x') caja(len, h, grosor, mat, c, y, d, escena);
    else caja(grosor, h, len, mat, d, y, c, escena);
  };
  for (const [p0, p1] of tramos) {
    if (p1 - p0 < 0.01) continue;
    colocar(planoUV(p1 - p0, alto - yb, o.mat, o.escala), (p0 + p1) / 2, (yb + alto) / 2);
    if (o.zocalo) {
      const len = p1 - p0, c = (p0 + p1) / 2;
      listón(len, c, 0.9, 0.45, 0.04, M.maderaOsc);
      listón(len, c, 0.05, 0.92, 0.07, M.madera);
      listón(len, c, 0.14, alto - 0.07, 0.1, M.maderaOsc);
    }
  }
  for (const h of huecos) colocar(planoUV(h.w, alto - h.h, o.mat, o.escala), h.c, (h.h + alto) / 2);
}

/* ---------- Puertas entre habitaciones ---------- */
function puertaEntre(eje, fijo, c, ancho, alto, id, nombre) {
  const g = new THREE.Group(); escena.add(g);
  const jamba = (pos) => (eje === 'x'
    ? caja(0.1, alto + 0.1, 0.28, M.maderaOsc, pos, (alto + 0.1) / 2, fijo, g)
    : caja(0.28, alto + 0.1, 0.1, M.maderaOsc, fijo, (alto + 0.1) / 2, pos, g));
  jamba(c - ancho / 2 - 0.05); jamba(c + ancho / 2 + 0.05);
  if (eje === 'x') caja(ancho + 0.2, 0.1, 0.28, M.maderaOsc, c, alto + 0.05, fijo, g);
  else caja(0.28, 0.1, ancho + 0.2, M.maderaOsc, fijo, alto + 0.05, c, g);

  const piv = new THREE.Group(); g.add(piv);
  const hoja = new THREE.Group(); piv.add(hoja);
  const w = ancho - 0.04, h = alto - 0.02;
  if (eje === 'x') {
    piv.position.set(c - ancho / 2, 0, fijo);
    caja(w, h, 0.06, M.madera, w / 2 + 0.02, h / 2, 0, hoja);
    for (const s of [-1, 1]) {
      caja(w * 0.7, h * 0.32, 0.02, M.maderaOsc, w / 2, h * 0.72, s * 0.035, hoja);
      caja(w * 0.7, h * 0.32, 0.02, M.maderaOsc, w / 2, h * 0.28, s * 0.035, hoja);
      const pomo = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), M.laton); pomo.position.set(w - 0.1, 1.02, s * 0.08); hoja.add(pomo);
    }
  } else {
    piv.position.set(fijo, 0, c - ancho / 2);
    caja(0.06, h, w, M.madera, 0, h / 2, w / 2 + 0.02, hoja);
    for (const s of [-1, 1]) {
      caja(0.02, h * 0.32, w * 0.7, M.maderaOsc, s * 0.035, h * 0.72, w / 2, hoja);
      caja(0.02, h * 0.32, w * 0.7, M.maderaOsc, s * 0.035, h * 0.28, w / 2, hoja);
      const pomo = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), M.laton); pomo.position.set(s * 0.08, 1.02, w - 0.1); hoja.add(pomo);
    }
  }
  registrar(hoja, id, nombre);
  return { piv, hoja };
}

/* ---------- Hotspots ---------- */
const hotspotsMalla = [];
function registrar(grupo, id, nombre) {
  grupo.userData.hotspot = id;
  grupo.userData.nombre = nombre;
  grupo.userData.mallas = [];
  grupo.traverse((o) => {
    if (o.isMesh && o.material && o.material.emissive) {
      o.material = o.material.clone();
      o.userData.emisivo = o.material.emissive.clone();
      grupo.userData.mallas.push(o);
    }
  });
  hotspotsMalla.push(grupo);
  return grupo;
}
function resaltar(grupo, on) {
  if (!grupo || !grupo.userData.mallas) return;
  grupo.userData.mallas.forEach((m) => {
    if (on) m.material.emissive.setRGB(0.16, 0.11, 0.03); else m.material.emissive.copy(m.userData.emisivo);
  });
}

/* ======================================================================
 * Habitación 1: el camerino (x -4..4, z -3..3)
 * ==================================================================== */
function construirCamerino() {
  sueloTecho(-4, 4, -3, 3, 0, M.parquet, [2.67, 2.67]);
  sueloTecho(-4, 4, -3, 3, 3.2, M.techo, [8, 6], true);
  const pared = { alto: 3.2, mat: M.papel, escala: [0.8, 0.8], zocalo: true };
  muro('x', -3, -4, 4, 1, { ...pared, huecos: [{ c: 2.6, w: 1.3, h: 2.3 }] });
  muro('x', 3, -4, 4, -1, pared);
  muro('z', -4, -3, 3, 1, pared);
  muro('z', 4, -3, 3, -1, { ...pared, huecos: [{ c: 0.3, w: 1.3, h: 2.3 }] });
  const alfombra = plano(3.4, 2.3, new THREE.MeshStandardMaterial({ map: textura(lienzoAlfombra()), roughness: 1 }), escena);
  alfombra.rotation.x = -Math.PI / 2; alfombra.position.set(0, 0.006, 0.3);

  // lámpara de techo
  const g = new THREE.Group(); g.position.set(0, 2.72, 0.2); escena.add(g);
  cil(0.006, 0.006, 0.48, M.hierro, 0, 0.24, 0, g, 6);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.02, 8, 40), M.laton); aro.rotation.x = Math.PI / 2; g.add(aro);
  const llamaMat = new THREE.MeshBasicMaterial({ color: '#ffcf4a' });
  piezas.llamas = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, x = Math.cos(a) * 0.34, z = Math.sin(a) * 0.34;
    cil(0.018, 0.018, 0.12, M.blanco, x, 0.07, z, g, 10);
    const llama = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), llamaMat);
    llama.scale.y = 1.8; llama.position.set(x, 0.15, z); g.add(llama); piezas.llamas.push(llama);
  }
  const luz = new THREE.PointLight('#ffb86b', 26, 14, 1.6);
  luz.position.set(0, 2.72, 0.2); luz.castShadow = true;
  luz.shadow.mapSize.set(1024, 1024); luz.shadow.bias = -0.002; luz.shadow.radius = 4;
  escena.add(luz); piezas.luzTecho = luz;

  construirEscritorio();
  construirEstanteria();
  construirButaca();
  construirBaul();
  construirChistera();
  construirCartelYEspejo();
  construirAnamorfosis();

  // puertas
  piezas.puertaTaller = puertaEntre('z', 4, 0.3, 1.3, 2.3, 'puertaTaller', 'Puerta del taller');
  caja(0.05, 0.13, 0.1, M.laton, -0.06, 1.05, 1.08, piezas.puertaTaller.hoja); // candado de palos (lado del camerino)
  piezas.puertaEscenario = puertaEntre('x', -3, 2.6, 1.3, 2.3, 'puertaEscenario', 'Puerta del escenario');
  caja(0.08, 0.16, 0.02, M.laton, 1.12, 0.95, 0.045, piezas.puertaEscenario.hoja); // cerradura grande
}

function construirEscritorio() {
  const g = new THREE.Group(); g.position.set(-3.55, 0, 0); escena.add(g);
  caja(0.85, 0.05, 1.7, M.madera, 0, 0.76, 0, g);
  caja(0.8, 0.73, 0.45, M.maderaOsc, 0, 0.365, 0.62, g);
  caja(0.8, 0.73, 0.45, M.maderaOsc, 0, 0.365, -0.62, g);
  for (const z of [0.62, -0.62]) for (const y of [0.18, 0.42, 0.62]) caja(0.02, 0.012, 0.08, M.laton, 0.41, y, z, g);
  const papel = new THREE.MeshStandardMaterial({ color: '#e8dcc0', roughness: 0.9 });
  caja(0.22, 0.004, 0.3, papel, 0.12, 0.787, 0.28, g).rotation.y = 0.3;
  caja(0.2, 0.004, 0.28, papel, 0.05, 0.79, 0.4, g).rotation.y = -0.2;
  caja(0.2, 0.06, 0.28, M.terciopelo, -0.15, 0.815, -0.6, g);
  caja(0.19, 0.05, 0.26, new THREE.MeshStandardMaterial({ color: '#1f3a5a', roughness: 0.8 }), -0.15, 0.87, -0.6, g);
  cil(0.07, 0.08, 0.02, M.laton, -0.2, 0.795, 0.62, g);
  cil(0.01, 0.01, 0.36, M.laton, -0.2, 0.98, 0.62, g, 8);
  const pantalla = cil(0.05, 0.13, 0.12, new THREE.MeshStandardMaterial({ color: '#1f6a3a', roughness: 0.5, emissive: '#0c3a18' }), -0.2, 1.16, 0.62, g);
  pantalla.castShadow = false;
  const luz = new THREE.PointLight('#ffc477', 2.2, 3.5, 1.8); luz.position.set(-3.75, 1.08, 0.62); escena.add(luz);
  registrar(g, 'escritorio', 'Escritorio');

  // linterna mágica
  const l = new THREE.Group(); l.position.set(-3.42, 0.785, -0.12); escena.add(l);
  caja(0.26, 0.24, 0.22, new THREE.MeshStandardMaterial({ color: '#3a2a20', metalness: 0.5, roughness: 0.5 }), 0, 0.12, 0, l);
  cil(0.05, 0.05, 0.12, M.laton, 0, 0.3, 0, l, 16);
  cil(0.065, 0.065, 0.03, M.laton, 0, 0.37, 0, l, 16);
  const tubo = cil(0.05, 0.06, 0.18, M.laton, 0.21, 0.14, 0, l, 20); tubo.rotation.z = Math.PI / 2;
  const lente = new THREE.Mesh(new THREE.CircleGeometry(0.048, 24), new THREE.MeshStandardMaterial({ color: '#334', emissive: '#000', roughness: 0.1 }));
  lente.position.set(0.301, 0.14, 0); lente.rotation.y = Math.PI / 2; l.add(lente); piezas.lente = lente;
  caja(0.02, 0.1, 0.16, M.negro, -0.06, 0.14, 0, l);
  [[-0.1, -0.08], [0.1, -0.08], [-0.1, 0.08], [0.1, 0.08]].forEach(([x, z]) => cil(0.012, 0.012, 0.03, M.laton, x, -0.002, z, l, 8));
  registrar(l, 'linterna', 'Linterna mágica');

  // proyección en la pared derecha (junto a la puerta del taller)
  const imgMat = new THREE.MeshBasicMaterial({ map: textura(lienzoProyeccion()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 });
  const img = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.02), imgMat);
  img.position.set(3.975, 1.6, 1.75); img.rotation.y = -Math.PI / 2;
  const pg = new THREE.Group(); pg.add(img); escena.add(pg);
  const ori = new THREE.Vector3(-3.12, 0.925, -0.12);
  const esquinas = [[-0.7, 0.51], [0.7, 0.51], [0.7, -0.51], [-0.7, -0.51]].map(([dz, dy]) => new THREE.Vector3(3.97, 1.6 + dy, 1.75 + dz));
  const pos = [];
  for (let i = 0; i < 4; i++) { const a = esquinas[i], b = esquinas[(i + 1) % 4]; pos.push(ori.x, ori.y, ori.z, a.x, a.y, a.z, b.x, b.y, b.z); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const haz = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#ffe8b0', transparent: true, opacity: 0.04, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  haz.raycast = () => {}; pg.add(haz);
  registrar(pg, 'proyeccion', 'Imagen proyectada');
  piezas.proyeccion = pg;
}

function construirEstanteria() {
  const g = new THREE.Group(); escena.add(g);
  const x = 3.8, z0 = -1.6;
  caja(0.4, 2.2, 0.04, M.maderaOsc, x, 1.1, z0 - 0.78, g);
  caja(0.4, 2.2, 0.04, M.maderaOsc, x, 1.1, z0 + 0.78, g);
  caja(0.02, 2.2, 1.6, M.maderaOsc, 3.99, 1.1, z0, g);
  [0.03, 0.5, 0.95, 1.4, 1.85, 2.2].forEach((y) => caja(0.4, 0.03, 1.56, M.madera, x, y, z0, g));
  caja(0.03, 0.15, 1.66, M.maderaOsc, 3.59, 2.28, z0, g);
  const r = azar(77);
  const colores = ['#6e1420', '#1f3a5a', '#2f5a3a', '#5a3a1a', '#3a2a4a', '#7a5a2a', '#222'];
  [0.045, 0.515, 0.965, 1.415, 1.865].forEach((base, fila) => {
    let z = z0 - 0.74;
    while (z < z0 + 0.72) {
      const t = 0.03 + r() * 0.04;
      if (fila === 3 && z > -1.28 && z < -0.86) { z += 0.02; continue; }
      if (r() < 0.08) { z += 0.06; continue; }
      const h = 0.22 + r() * 0.16;
      const m = new THREE.MeshStandardMaterial({ color: colores[Math.floor(r() * colores.length)], roughness: 0.8 });
      const libro = caja(0.26 + r() * 0.06, h, t, m, x + 0.02, base + h / 2, z + t / 2, g);
      if (r() < 0.15) libro.rotation.x = (r() - 0.5) * 0.25;
      z += t + 0.003;
    }
  });
  registrar(g, 'estanteria', 'Estantería');

  const mv = new THREE.Group(); mv.position.set(3.84, 2.225, -1.95); escena.add(mv);
  const fu = cil(0.022, 0.022, 0.12, new THREE.MeshStandardMaterial({ color: '#d8cfb8', roughness: 0.4 }), 0, 0.022, 0, mv, 12); fu.rotation.x = Math.PI / 2;
  for (const z of [-0.07, 0.07]) { const c = cil(0.025, 0.025, 0.03, M.laton, 0, 0.022, z, mv, 12); c.rotation.x = Math.PI / 2; }
  const polvo = plano(0.36, 0.5, new THREE.MeshStandardMaterial({ color: '#6a5a48', transparent: true, opacity: 0.35, roughness: 1 }), escena);
  polvo.rotation.x = -Math.PI / 2; polvo.position.set(3.82, 2.217, -1.7);
  registrar(mv, 'fusibleArriba', 'Fusible');
  piezas.manivela = mv;

  // escalera de biblioteca
  const es = new THREE.Group(); escena.add(es);
  const ang = Math.atan2(0.42, 2.25), largo = Math.hypot(0.42, 2.25);
  for (const z of [-1.47, -1.03]) { const riel = cil(0.022, 0.022, largo, M.madera, 3.35, (largo / 2) * Math.cos(ang), z, es, 10); riel.rotation.z = -ang; }
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    const pelda = cil(0.015, 0.015, 0.44, M.madera, 3.14 + 0.42 * t, 2.25 * t, -1.25, es, 8);
    pelda.rotation.x = Math.PI / 2;
  }
  registrar(es, 'escalera', 'Escalera de biblioteca');

  // caja de música
  const cm = new THREE.Group(); cm.position.set(3.76, 1.415, -1.07); escena.add(cm);
  const madClara = new THREE.MeshStandardMaterial({ map: textura(lienzoMadera('#a8723e', '#4a2a10', 9)), roughness: 0.5 });
  caja(0.17, 0.1, 0.24, madClara, 0, 0.05, 0, cm);
  caja(0.175, 0.012, 0.245, M.laton, 0, 0.1, 0, cm);
  const bisagra = new THREE.Group(); bisagra.position.set(0.085, 0.106, 0); cm.add(bisagra);
  caja(0.17, 0.02, 0.24, madClara, -0.085, 0.01, 0, bisagra);
  piezas.tapaMusica = bisagra;
  const bailarina = new THREE.Group(); bailarina.position.set(0, 0.11, 0); cm.add(bailarina);
  cil(0.025, 0.025, 0.006, M.laton, 0, 0, 0, bailarina, 16);
  const vestido = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.04, 16), new THREE.MeshStandardMaterial({ color: '#f2a0b8', roughness: 0.6 })); vestido.position.y = 0.025; bailarina.add(vestido);
  cil(0.004, 0.004, 0.03, M.blanco, 0, 0.055, 0, bailarina, 6);
  const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.007, 10, 10), M.blanco); cabeza.position.y = 0.075; bailarina.add(cabeza);
  bailarina.visible = false; piezas.bailarina = bailarina;
  const agujero = new THREE.Mesh(new THREE.CircleGeometry(0.008, 12), M.negro); agujero.position.set(0, 0.05, 0.1205); cm.add(agujero);
  registrar(cm, 'cajaMusica', 'Caja de música');
}

function construirButaca() {
  const g = new THREE.Group();
  const p = PUNTOS.butaca;
  g.position.set(p.pos[0], 0, p.pos[2]);
  const d = v3(p.mira).sub(v3(p.pos));
  g.rotation.y = Math.atan2(-d.x, -d.z);
  escena.add(g);
  caja(0.82, 0.2, 0.76, M.terciopelo, 0, 0.42, 0, g);
  caja(0.82, 0.8, 0.18, M.terciopelo, 0, 0.88, 0.32, g);
  caja(0.14, 0.32, 0.76, M.terciopelo, -0.41, 0.6, 0, g);
  caja(0.14, 0.32, 0.76, M.terciopelo, 0.41, 0.6, 0, g);
  [[-0.35, -0.3], [0.35, -0.3], [-0.35, 0.3], [0.35, 0.3]].forEach(([x, z]) => cil(0.03, 0.02, 0.32, M.maderaOsc, x, 0.16, z, g, 8));
  registrar(g, 'butaca', 'Butaca');
}

function construirBaul() {
  const g = new THREE.Group(); g.position.set(-3.05, 0, 2.3); g.rotation.y = Math.PI / 2; escena.add(g);
  caja(1.0, 0.5, 0.6, M.maderaOsc, 0, 0.25, 0, g);
  [-0.35, 0.35].forEach((x) => caja(0.06, 0.51, 0.61, M.laton, x, 0.25, 0, g));
  const bis = new THREE.Group(); bis.position.set(0, 0.5, -0.3); g.add(bis);
  caja(1.02, 0.12, 0.62, M.maderaOsc, 0, 0.06, 0.31, bis);
  [-0.35, 0.35].forEach((x) => caja(0.06, 0.125, 0.625, M.laton, x, 0.06, 0.31, bis));
  piezas.tapaBaul = bis;
  piezas.candado = caja(0.07, 0.08, 0.03, M.laton, 0, 0.44, 0.32, g);
  caja(0.9, 0.02, 0.5, M.terciopelo, 0, 0.12, 0, g);
  const cr = new THREE.Group(); cr.position.set(0, 0.2, 0); g.add(cr);
  caja(0.24, 0.14, 0.16, new THREE.MeshStandardMaterial({ map: textura(lienzoMadera('#6b3f22', '#2a160a', 31)), roughness: 0.55 }), 0, 0, 0, cr);
  piezas.cajaEnBaul = cr;
  registrar(g, 'baul', 'Baúl de mago');
}

function construirChistera() {
  const g = new THREE.Group(); g.position.set(0.7, 0, -2.4); escena.add(g);
  cil(0.32, 0.32, 0.03, M.maderaOsc, 0, 0.72, 0, g, 32);
  cil(0.04, 0.05, 0.7, M.maderaOsc, 0, 0.36, 0, g, 12);
  cil(0.22, 0.25, 0.03, M.maderaOsc, 0, 0.015, 0, g, 24);
  cil(0.2, 0.2, 0.01, M.negro, 0, 0.74, 0, g, 32);
  cil(0.11, 0.115, 0.19, M.negro, 0, 0.84, 0, g, 32);
  cil(0.116, 0.116, 0.035, M.terciopelo, 0, 0.765, 0, g, 32);
  const varita = cil(0.008, 0.008, 0.34, M.negro, 0.18, 0.745, 0.1, g, 8); varita.rotation.z = Math.PI / 2; varita.rotation.y = 0.5;
  registrar(g, 'chistera', 'Chistera');
}

function construirCartelYEspejo() {
  const cg = new THREE.Group(); cg.position.set(-0.6, 1.78, -2.97); escena.add(cg);
  caja(0.98, 1.38, 0.04, M.laton, 0, 0, 0, cg);
  const c = plano(0.9, 1.3, new THREE.MeshStandardMaterial({ map: textura(lienzoCartel()), roughness: 0.8 }), cg); c.position.z = 0.021;
  registrar(cg, 'cartel', 'Cartel');

  const eg = new THREE.Group(); eg.position.set(0, 1.65, 2.97); eg.rotation.y = Math.PI; escena.add(eg);
  caja(1.0, 1.6, 0.05, M.laton, 0, 0, 0, eg);
  const espejo = plano(0.88, 1.48, new THREE.MeshStandardMaterial({ color: '#c8d4dc', metalness: 1, roughness: 0.06 }), eg);
  espejo.position.z = 0.027; piezas.espejo = espejo;
  registrar(eg, 'espejo', 'Espejo');
}

/* ---------- Anamorfosis: el código solo se lee desde la butaca ---------- */
const TRAZOS = {
  4: [[[0.72, 0], [0.72, 1], [0, 0.32], [1, 0.32]]],
  0: [Array.from({ length: 33 }, (_, i) => [0.5 + 0.5 * Math.cos((i / 32) * Math.PI * 2), 0.5 + 0.5 * Math.sin((i / 32) * Math.PI * 2)])],
  7: [[[0, 1], [1, 1], [0.36, 0]]],
  2: [[[0.02, 0.76], [0.14, 0.94], [0.5, 1], [0.86, 0.94], [0.98, 0.74], [0.88, 0.52], [0, 0], [1, 0]]],
};
function impacto(E, d) {
  let mejor = null;
  const prueba = (t, n) => { if (t > 0.1 && (!mejor || t < mejor.t)) mejor = { t, n }; };
  if (d.y < 0) prueba((0.01 - E.y) / d.y, new THREE.Vector3(0, 1, 0));
  for (const [eje, base, n] of [['z', -3, new THREE.Vector3(0, 0, 1)], ['x', -4, new THREE.Vector3(1, 0, 0)]]) {
    if (d[eje] >= 0) continue;
    for (const [off, yMin, yMax] of [[0.043, 0, 0.92], [0.003, 0.92, 3.2]]) {
      const t = (base + off - E[eje]) / d[eje];
      const y = E.y + d.y * t;
      if (y >= yMin && y <= yMax) prueba(t, n);
    }
  }
  if (!mejor) return null;
  const p = E.clone().addScaledVector(d, mejor.t);
  if (p.x < -4.01 || p.x > 4 || p.z < -3.01 || p.z > 3 || p.y < -0.01) return null;
  return { p, n: mejor.n, dist: mejor.t };
}
function construirAnamorfosis() {
  const E = v3(PUNTOS.butaca.pos);
  const f = v3(PUNTOS.butaca.mira).sub(E).normalize();
  const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize();
  const u = new THREE.Vector3().crossVectors(r, f).normalize();
  const W = 0.07, H = 0.13, G = 0.032;
  const total = CODIGO.length * W + (CODIGO.length - 1) * G;
  const manchas = [];
  [...CODIGO].forEach((dig, i) => {
    const x0 = -total / 2 + i * (W + G);
    for (const trazo of TRAZOS[dig]) {
      for (let k = 0; k < trazo.length - 1; k++) {
        const [ax, ay] = trazo[k], [bx, by] = trazo[k + 1];
        const pasos = Math.max(2, Math.ceil(Math.hypot((bx - ax) * W, (by - ay) * H) / 0.0035));
        for (let s = 0; s <= pasos; s++) {
          const px = ax + (bx - ax) * (s / pasos), py = ay + (by - ay) * (s / pasos);
          const dir = f.clone().addScaledVector(r, x0 + px * W).addScaledVector(u, -H / 2 + py * H).normalize();
          const h = impacto(E, dir);
          if (h) manchas.push({ ...h, rad: h.dist * 0.0085 });
        }
      }
    }
  });
  const rr = azar(404);
  for (let i = 0; i < 260; i++) {
    const dir = f.clone().addScaledVector(r, (rr() - 0.5) * 0.62).addScaledVector(u, (rr() - 0.5) * 0.34).normalize();
    const h = impacto(E, dir);
    if (h) manchas.push({ ...h, rad: h.dist * (0.002 + rr() * 0.006) });
  }
  const mat = new THREE.MeshStandardMaterial({ color: '#e8c06a', emissive: '#4a3208', roughness: 0.55, metalness: 0.2 });
  const im = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), mat, manchas.length);
  const q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), z = new THREE.Vector3(0, 0, 1);
  manchas.forEach((mc, i) => {
    q.setFromUnitVectors(z, mc.n);
    m4.compose(mc.p.clone().addScaledVector(mc.n, 0.002), q, new THREE.Vector3(mc.rad, mc.rad, 1));
    im.setMatrixAt(i, m4);
  });
  im.instanceMatrix.needsUpdate = true;
  im.raycast = () => {};
  escena.add(im);
}

/* ======================================================================
 * Habitación 2: el taller (x 4..10, z -3..3)
 * ==================================================================== */
function construirTaller() {
  sueloTecho(4, 10, -3, 3, 0, M.hormigon, [2, 2]);
  sueloTecho(4, 10, -3, 3, 3.0, M.techoTaller, [6, 6], true);
  const pared = { alto: 3.0, mat: M.ladrillo, escala: [1.6, 1.6] };
  muro('x', -3, 4, 10, 1, pared);
  muro('x', 3, 4, 10, -1, pared);
  muro('z', 10, -3, 3, -1, pared);
  muro('z', 4, -3, 3, 1, { ...pared, huecos: [{ c: 0.3, w: 1.3, h: 2.3 }] });

  // luces: emergencia (roja, débil) y lámpara colgante (apagada hasta poner el fusible)
  const emerg = new THREE.PointLight('#ff3a2a', 1.6, 6, 2); emerg.position.set(9.55, 2.5, -2.6); escena.add(emerg);
  const bombillaR = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), new THREE.MeshBasicMaterial({ color: '#ff5040' }));
  bombillaR.position.copy(emerg.position); escena.add(bombillaR);
  piezas.emergencia = emerg;
  cil(0.005, 0.005, 0.4, M.hierro, 7, 2.8, 0, escena, 6);
  const tulipa = cil(0.04, 0.22, 0.14, M.hierro, 7, 2.55, 0, escena, 20); tulipa.castShadow = false;
  piezas.bombilla = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), new THREE.MeshBasicMaterial({ color: '#3a3328' }));
  piezas.bombilla.position.set(7, 2.46, 0); escena.add(piezas.bombilla);
  const relleno = new THREE.PointLight('#ffd9a0', 0, 7, 1.6); relleno.position.set(7.5, 2.3, 0); escena.add(relleno); piezas.rellenoTaller = relleno;
  const foco = new THREE.SpotLight('#ffd9a0', 0, 12, 1.45, 0.7, 1.3);
  foco.position.set(7, 2.44, 0); foco.target.position.set(7, 0, 0);
  foco.castShadow = true; foco.shadow.mapSize.set(512, 512); foco.shadow.bias = -0.002;
  escena.add(foco, foco.target); piezas.focoTaller = foco;

  // banco de trabajo con tornillo
  const b = new THREE.Group(); b.position.set(7, 0, -2.6); escena.add(b);
  caja(3.0, 0.08, 0.8, M.madera, 0, 0.9, 0, b);
  [[-1.4, -0.32], [1.4, -0.32], [-1.4, 0.32], [1.4, 0.32]].forEach(([x, z]) => caja(0.08, 0.86, 0.08, M.maderaOsc, x, 0.43, z, b));
  caja(2.9, 0.04, 0.7, M.maderaOsc, 0, 0.25, 0, b);
  caja(0.3, 0.04, 0.08, M.hierro, -0.6, 0.96, 0.1, b); // martillo
  cil(0.015, 0.015, 0.3, M.madera, -0.55, 0.955, 0.2, b, 8).rotation.z = Math.PI / 2;
  caja(0.5, 0.01, 0.12, M.hierro, 0.2, 0.945, -0.1, b).rotation.y = 0.2; // serrucho
  caja(0.2, 0.15, 0.25, M.hierro, 1.25, 1.02, 0.28, b); // tornillo de banco
  caja(0.2, 0.12, 0.06, M.hierro, 1.25, 1.02, 0.44, b);
  const barra = new THREE.Group(); barra.position.set(1.25, 1.0, 0.5); b.add(barra);
  const eje = cil(0.012, 0.012, 0.46, M.hierro, 0, 0, 0, barra, 10); eje.rotation.z = Math.PI / 2;
  [-0.23, 0.23].forEach((x) => { const bola = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), M.hierro); bola.position.x = x; barra.add(bola); });
  piezas.barraTornillo = barra;
  registrar(b, 'banco', 'Banco de trabajo');

  // pizarra
  const pz = new THREE.Group(); escena.add(pz);
  caja(0.04, 1.6, 2.6, M.madera, 9.97, 1.75, 0, pz);
  const tabla = plano(2.4, 1.5, new THREE.MeshStandardMaterial({ map: textura(lienzoPizarra(DIBUJO_PIZARRA)), roughness: 0.9 }), pz);
  tabla.position.set(9.945, 1.75, 0); tabla.rotation.y = -Math.PI / 2;
  registrar(pz, 'pizarra', 'Pizarra');

  // cuadro eléctrico (pared sur, junto a la puerta)
  const cu = new THREE.Group(); cu.position.set(5.2, 1.5, 2.93); escena.add(cu);
  caja(0.55, 0.75, 0.12, M.hierro, 0, 0, 0, cu);
  caja(0.5, 0.7, 0.02, new THREE.MeshStandardMaterial({ color: '#3a3a3e', metalness: 0.5, roughness: 0.5 }), -0.1, 0, -0.16, cu).rotation.y = 0.5;
  [-0.15, 0, 0.15].forEach((x, i) => {
    caja(0.07, 0.16, 0.03, M.negro, x, 0.1, -0.06, cu);
    const f = cil(0.022, 0.022, 0.12, new THREE.MeshStandardMaterial({ color: '#d8cfb8', roughness: 0.4 }), x, 0.1, -0.08, cu, 10);
    if (i === 1) piezas.fusibleCuadro = f;
  });
  const rayo = plano(0.12, 0.12, new THREE.MeshBasicMaterial({ color: '#e8c040' }), cu); rayo.position.set(0, -0.22, -0.062); rayo.rotation.y = Math.PI;
  registrar(cu, 'cuadro', 'Cuadro eléctrico');

  // armario de atrezo con candado
  const ar = new THREE.Group(); ar.position.set(9.67, 0, 2.25); escena.add(ar);
  caja(0.62, 2.2, 1.4, M.maderaOsc, 0, 1.1, 0, ar);
  const hojas = [];
  for (const s of [-1, 1]) {
    const pv = new THREE.Group(); pv.position.set(-0.32, 0, s * 0.69); ar.add(pv);
    caja(0.03, 2.08, 0.68, M.madera, 0, 1.1, -s * 0.34, pv);
    caja(0.02, 0.14, 0.03, M.laton, -0.03, 1.1, -s * 0.62, pv);
    hojas.push(pv);
  }
  piezas.hojasArmario = hojas;
  piezas.candadoArmario = caja(0.05, 0.12, 0.1, M.laton, -0.37, 1.1, 0, ar);
  registrar(ar, 'armario', 'Armario de atrezo');

  // caja de la mujer partida
  const sg = new THREE.Group(); sg.position.set(7, 0, 0.8); escena.add(sg);
  for (const x of [-0.75, 0.75]) { caja(0.08, 0.8, 0.5, M.maderaOsc, x, 0.4, 0, sg); }
  const segMat = [new THREE.MeshStandardMaterial({ color: '#141018', roughness: 0.4 }), new THREE.MeshStandardMaterial({ color: '#7a0f1c', roughness: 0.4 })];
  [-0.67, 0, 0.67].forEach((x, i) => {
    caja(0.64, 0.55, 0.6, segMat[i % 2], x, 1.08, 0, sg);
    caja(0.66, 0.03, 0.62, M.laton, x, 1.37, 0, sg);
  });
  const tapa = new THREE.Group(); tapa.position.set(0, 1.385, -0.3); sg.add(tapa);
  caja(0.62, 0.03, 0.6, segMat[1], 0, 0.015, 0.3, tapa);
  piezas.tapaSierra = tapa;
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), M.blanco); cab.position.set(-1.1, 1.1, 0); sg.add(cab);
  caja(0.22, 0.08, 0.1, M.negro, 1.12, 1.05, -0.1, sg); caja(0.22, 0.08, 0.1, M.negro, 1.12, 1.05, 0.1, sg);
  const est = new THREE.MeshBasicMaterial({ color: '#d9b66a' });
  [-0.67, 0, 0.67].forEach((x) => { for (const z of [-0.305, 0.305]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.05, 5), est); e.position.set(x, 1.08, z); e.rotation.y = z > 0 ? 0 : Math.PI; sg.add(e); } });
  registrar(sg, 'sierra', 'Caja de la mujer partida');

  // maniquí con chaqueta
  const mq = new THREE.Group(); mq.position.set(9.3, 0, -1.95); mq.rotation.y = -0.8; escena.add(mq);
  cil(0.2, 0.22, 0.04, M.hierro, 0, 0.02, 0, mq, 16);
  cil(0.02, 0.02, 1.0, M.hierro, 0, 0.52, 0, mq, 8);
  const chaqueta = new THREE.MeshStandardMaterial({ color: '#1b2238', roughness: 0.9 });
  cil(0.2, 0.16, 0.7, chaqueta, 0, 1.35, 0, mq, 16);
  cil(0.06, 0.05, 0.6, chaqueta, -0.24, 1.35, 0, mq, 10);
  cil(0.06, 0.05, 0.6, chaqueta, 0.24, 1.35, 0, mq, 10);
  cil(0.05, 0.05, 0.08, M.blanco, 0, 1.74, 0, mq, 10);
  const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshStandardMaterial({ color: '#d8c8a8', roughness: 0.7 })); cabeza.position.y = 1.88; mq.add(cabeza);
  caja(0.08, 0.06, 0.02, M.laton, 0.08, 1.25, 0.17, mq);
  registrar(mq, 'maniqui', 'Maniquí');

  // tablón de avisos (pared sur)
  const tb = new THREE.Group(); tb.position.set(7.6, 1.7, 2.955); escena.add(tb);
  caja(1.3, 0.9, 0.03, new THREE.MeshStandardMaterial({ color: '#8a6a3a', roughness: 1 }), 0, 0, 0, tb);
  [[-0.38, 0.18, 0.05], [0.05, 0.2, -0.04], [0.42, 0.12, 0.08], [-0.25, -0.22, -0.06], [0.3, -0.24, 0.03]].forEach(([x, y, r]) => {
    const h = plano(0.3, 0.34, new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: 1 }), tb);
    h.position.set(x, y, -0.018); h.rotation.set(0, Math.PI, r);
  });
  registrar(tb, 'tablon', 'Tablón de avisos');

  // cajas apiladas de decorado
  caja(0.7, 0.6, 0.6, M.madera, 4.75, 0.3, -2.5, escena);
  caja(0.5, 0.45, 0.5, M.madera, 4.8, 0.83, -2.5, escena).rotation.y = 0.3;
}

/* ======================================================================
 * Habitación 3: el escenario (x -3..8, z -16..-3)
 * ==================================================================== */
function construirEscenario() {
  sueloTecho(-3, 8, -11, -3, 0, M.tablas, [4, 4]);
  sueloTecho(-3, 8, -20, -3, 6, M.techoNegro, [11, 17], true);
  const frente = planoUV(11, 1.4, M.maderaOsc, [2, 1.4]); frente.position.set(2.5, -0.7, -11); frente.rotation.y = Math.PI; escena.add(frente);
  const pared = { alto: 6, yBase: -1.4, mat: M.ladrilloOsc, escala: [2.2, 2.2] };
  muro('x', -3, -3, 8, -1, { ...pared, huecos: [{ c: 2.6, w: 1.3, h: 2.3 }] });
  muro('x', -20, -3, 8, 1, pared);
  muro('z', -3, -20, -3, 1, pared);
  muro('z', 8, -20, -3, -1, pared);

  // luz de trabajo entre bastidores
  cil(0.005, 0.005, 2.2, M.hierro, 1.5, 4.9, -5.2, escena, 6);
  piezas.bombillaEsc = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), new THREE.MeshBasicMaterial({ color: '#ffe2a8' }));
  piezas.bombillaEsc.position.set(1.5, 3.75, -5.2); escena.add(piezas.bombillaEsc);
  const trabajo = new THREE.SpotLight('#ffd9a0', 40, 12, 1.25, 0.9, 1.5);
  trabajo.position.set(1.5, 3.7, -5.2); trabajo.target.position.set(1.5, 0, -5.2);
  trabajo.castShadow = true; trabajo.shadow.mapSize.set(512, 512); trabajo.shadow.bias = -0.002;
  escena.add(trabajo, trabajo.target);

  // telón
  const tg = new THREE.Group(); tg.position.set(2.5, 0, -7.5); escena.add(tg);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(11, 5.7), M.telon); tela.position.y = 2.85; tela.castShadow = true; tg.add(tela);
  registrar(tg, 'telon', 'Telón');
  piezas.telon = tg;
  caja(11, 0.6, 0.12, M.terciopelo, 2.5, 5.7, -7.6, escena); // bambalina fija
  // plaquita diminuta en el frente de la bambalina: solo se lee con prismáticos
  const plaq = plano(0.26, 0.05, new THREE.MeshBasicMaterial({ map: textura(lienzoPlaquita(CODIGO_JOYERO)) }), escena);
  plaq.position.set(4.4, 5.5, -7.675); plaq.rotation.y = Math.PI;

  // tramoya: cuerdas de colores (pared este)
  const tr = new THREE.Group(); escena.add(tr);
  caja(0.06, 2.4, 2.2, M.madera, 7.96, 1.5, -5.2, tr);
  caja(0.12, 0.08, 2.2, M.hierro, 7.9, 2.65, -5.2, tr);
  CUERDAS.forEach((c, i) => {
    const mat = new THREE.MeshStandardMaterial({ color: c.c, roughness: 0.7, emissive: c.c, emissiveIntensity: 0.35 });
    const z = -6.1 + i * 0.36;
    cil(0.032, 0.032, 2.1, mat, 7.85, 1.6, z, tr, 10);
    caja(0.03, 0.16, 0.2, new THREE.MeshBasicMaterial({ color: c.c }), 7.9, 0.82, z, tr);
    const asa = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 8, 16), mat); asa.position.set(7.85, 0.5, z); asa.rotation.y = Math.PI / 2; tr.add(asa);
  });
  registrar(tr, 'tramoya', 'Cuerdas de la tramoya');
  // aplique de pared sobre la tramoya
  caja(0.12, 0.06, 0.12, M.laton, 7.92, 2.95, -4.6, escena);
  const aplique = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), new THREE.MeshBasicMaterial({ color: '#ffd9a0' }));
  aplique.position.set(7.85, 2.88, -4.6); escena.add(aplique);
  const luzTramoya = new THREE.PointLight('#ffc98a', 5, 4.5, 1.6); luzTramoya.position.set(7.6, 2.8, -4.6); escena.add(luzTramoya);

  // panel de los escotillones (junto a la tramoya): tres palancas
  const pl = new THREE.Group(); pl.position.set(7.88, 1.2, -3.85); escena.add(pl);
  caja(0.1, 0.5, 0.48, M.hierro, 0, 0, 0, pl);
  piezas.palancasEsc = [-0.15, 0, 0.15].map((z, i) => {
    const pv = new THREE.Group(); pv.position.set(-0.07, 0.02, z); pl.add(pv);
    const b = cil(0.012, 0.012, 0.3, M.laton, 0, 0.13, 0, pv, 8); b.rotation.z = 0.25;
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), M.negro); bola.position.set(-0.035, 0.27, 0); pv.add(bola);
    const n = plano(0.09, 0.09, new THREE.MeshBasicMaterial({ map: textura(lienzoLetraFila(['I', 'II', 'III'][i])) }), pl);
    n.position.set(-0.052, -0.17, z); n.rotation.y = -Math.PI / 2;
    return pv;
  });
  registrar(pl, 'panelEscotillones', 'Panel de los escotillones');

  // carro del contrapeso del telón: tres ladrillos de 10 kg, dos ganchos libres y el freno
  const cp = new THREE.Group(); cp.position.set(7.72, 0, -6.95); escena.add(cp);
  for (const z of [-0.2, 0.2]) caja(0.05, 3.4, 0.05, M.hierro, 0.1, 1.7, z, cp);
  caja(0.3, 0.04, 0.36, M.hierro, 0, 0.3, 0, cp);
  const kg10 = new THREE.MeshBasicMaterial({ map: textura(lienzoKg('10 kg', '#2b2b2e')) });
  for (let i = 0; i < LADRILLOS; i++) {
    caja(0.24, 0.1, 0.3, M.hierro, 0, 0.375 + i * 0.105, 0, cp);
    const e = plano(0.16, 0.08, kg10, cp); e.position.set(-0.121, 0.375 + i * 0.105, 0); e.rotation.y = -Math.PI / 2;
  }
  caja(0.04, 0.5, 0.04, M.hierro, 0, 0.92, 0, cp);
  for (const z of [-0.09, 0.09]) { const g = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 14, Math.PI * 1.3), M.laton); g.position.set(-0.03, 1.15, z); g.rotation.y = Math.PI / 2; cp.add(g); }
  piezas.sacosCargados = new THREE.Group(); cp.add(piezas.sacosCargados);
  for (const z of [-0.09, 0.09]) cil(0.11, 0.13, 0.34, M.saco, -0.03, 0.95, z, piezas.sacosCargados, 12);
  caja(0.08, 0.1, 0.1, M.laton, -0.05, 1.55, 0.2, cp);   // casquillo del freno
  piezas.manivelaFreno = new THREE.Group(); piezas.manivelaFreno.position.set(-0.1, 1.55, 0.2); cp.add(piezas.manivelaFreno);
  cil(0.01, 0.01, 0.12, M.laton, -0.06, 0, 0, piezas.manivelaFreno, 8).rotation.z = Math.PI / 2;
  cil(0.014, 0.014, 0.08, M.madera, -0.12, 0.04, 0, piezas.manivelaFreno, 8);
  const placa = plano(0.3, 0.12, new THREE.MeshBasicMaterial({ map: textura(lienzoRotulo('CONTRAPESO')) }), cp);
  placa.position.set(-0.02, 1.85, 0); placa.rotation.y = -Math.PI / 2;
  const lt = new THREE.PointLight('#ffd9a0', 5, 3.2, 1.6); lt.position.set(-0.7, 2.1, 0); cp.add(lt);
  const bomb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), new THREE.MeshBasicMaterial({ color: '#fff0c8' })); bomb.position.set(-0.25, 2.1, 0); cp.add(bomb);
  registrar(cp, 'contrapesoTelon', 'Contrapeso del telón');

  // sacos de lastre junto a la pared del camerino, cada uno con su peso pintado
  piezas.sacosFila = {};
  SACOS.forEach((kg, i) => {
    const g = new THREE.Group(); g.position.set(4.3 + i * 0.7, 0, -3.3); escena.add(g);
    cil(0.17, 0.21, 0.5, M.saco, 0, 0.25, 0, g, 14);
    const e = plano(0.22, 0.11, new THREE.MeshBasicMaterial({ map: textura(lienzoKg(kg + ' kg')), transparent: true }), g);
    e.position.set(0, 0.28, -0.2); e.rotation.y = Math.PI;
    registrar(g, 'sacosTelon', 'Saco de lastre');
    piezas.sacosFila[kg] = g;
  });

  // atril del regidor
  const at = new THREE.Group(); at.position.set(0.4, 0, -6.9); escena.add(at);
  cil(0.03, 0.03, 1.1, M.hierro, 0, 0.55, 0, at, 8);
  const tabla = caja(0.5, 0.03, 0.36, M.madera, 0, 1.12, 0, at); tabla.rotation.x = -0.5;
  const hoja = plano(0.3, 0.38, new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: 1 }), at);
  hoja.position.set(0, 1.145, 0.01); hoja.rotation.x = -Math.PI / 2 + 0.5;
  registrar(at, 'atril', 'Atril del regidor');

  // baúl de vestuario
  const bv = new THREE.Group(); bv.position.set(-2.45, 0, -6.6); escena.add(bv);
  caja(0.95, 0.5, 0.6, M.madera, 0, 0.25, 0, bv);
  caja(0.97, 0.06, 0.62, M.maderaOsc, 0, 0.53, 0, bv);
  caja(0.04, 0.1, 0.62, M.laton, -0.3, 0.3, 0, bv); caja(0.04, 0.1, 0.62, M.laton, 0.3, 0.3, 0, bv);
  registrar(bv, 'baulVestuario', 'Baúl de vestuario');

  // salida de artistas (tapiada)
  const sa = new THREE.Group(); escena.add(sa);
  caja(0.06, 2.2, 1.1, M.maderaOsc, -2.96, 1.1, -5.2, sa);
  for (const s of [-1, 1]) { const c = caja(0.03, 0.03, 1.4, M.hierro, -2.9, 1.1, -5.2, sa); c.rotation.x = s * 0.9; }
  caja(0.08, 0.14, 0.1, M.hierro, -2.88, 1.1, -5.2, sa);
  const cartel = plano(1.2, 0.3, new THREE.MeshBasicMaterial({ map: textura(lienzoCartelSalida()) }), sa);
  cartel.position.set(-2.95, 2.5, -5.2); cartel.rotation.y = Math.PI / 2;
  registrar(sa, 'salida', 'Salida de artistas');

  // decorados entre bastidores
  caja(0.9, 0.8, 0.8, M.madera, -2.4, 0.4, -3.7, escena);
  caja(0.7, 0.6, 0.7, M.madera, -2.3, 1.1, -3.75, escena).rotation.y = 0.4;
  const rollo = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 10, 24), new THREE.MeshStandardMaterial({ color: '#8a7a5a', roughness: 1 }));
  rollo.rotation.x = Math.PI / 2; rollo.position.set(6.6, 0.06, -6.6); escena.add(rollo);

  // gabinete imposible (en el escenario, tras el telón)
  const gb = new THREE.Group(); gb.position.set(2.5, 0, -9.3); gb.rotation.y = Math.PI; escena.add(gb);
  caja(1.2, 0.08, 1.0, M.lacado, 0, 0.04, 0, gb);
  caja(1.2, 0.08, 1.0, M.lacado, 0, 2.2, 0, gb);
  caja(0.06, 2.2, 1.0, M.lacado, -0.6, 1.1, 0, gb);
  caja(0.06, 2.2, 1.0, M.lacado, 0.6, 1.1, 0, gb);
  caja(1.2, 2.2, 0.06, M.lacado, 0, 1.1, -0.5, gb);
  caja(1.26, 0.05, 1.06, M.laton, 0, 2.26, 0, gb);
  const estrella = new THREE.MeshBasicMaterial({ color: '#d9b66a' });
  const puertas = [];
  for (const s of [-1, 1]) {
    const pv = new THREE.Group(); pv.position.set(s * 0.6, 0, 0.5); gb.add(pv);
    caja(0.6, 2.06, 0.04, M.lacado, -s * 0.3, 1.12, 0.02, pv);
    for (let k = 0; k < 3; k++) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.06, 5), estrella); e.position.set(-s * 0.3, 0.6 + k * 0.55, 0.045); pv.add(e); }
    puertas.push(pv);
  }
  piezas.puertasGabinete = puertas;
  const tp = new THREE.Group(); tp.position.set(0, 0.09, -0.45); gb.add(tp);
  caja(1.04, 0.02, 0.9, M.maderaOsc, 0, 0, 0.45, tp);
  piezas.trampilla = tp;
  piezas.agujero = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 0.9), new THREE.MeshBasicMaterial({ color: '#000' }));
  piezas.agujero.rotation.x = -Math.PI / 2; piezas.agujero.position.set(0, 0.085, 0); piezas.agujero.visible = false; gb.add(piezas.agujero);
  registrar(gb, 'gabinete', 'Gabinete imposible');

  // tres escotillones delante del gabinete
  piezas.escotillones = ESCOTILLONES.map((x, i) => {
    const g = new THREE.Group(); escena.add(g);
    const pv = new THREE.Group(); pv.position.set(x - 0.4, 0.016, -10.35); g.add(pv);
    caja(0.8, 0.03, 0.6, M.maderaOsc, 0.4, 0, 0, pv);
    caja(0.06, 0.01, 0.06, M.laton, 0.7, 0.02, 0, pv);
    const hueco = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ color: '#000' }));
    hueco.rotation.x = -Math.PI / 2; hueco.position.set(x, 0.006, -10.35); hueco.visible = false; g.add(hueco);
    const n = plano(0.2, 0.2, new THREE.MeshBasicMaterial({ map: textura(lienzoLetraFila(['I', 'II', 'III'][i])) }), g);
    n.rotation.x = -Math.PI / 2; n.position.set(x, 0.007, -9.92);
    registrar(g, 'escotillon' + i, 'Escotillón ' + ['I', 'II', 'III'][i]);
    return { pv, hueco };
  });

  // candilejas y foco cenital sobre el gabinete
  piezas.candilejas = new THREE.MeshBasicMaterial({ color: '#3a2a10' });
  for (let x = -2.6; x <= 7.6; x += 0.5) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), piezas.candilejas); c.position.set(x, 0.04, -10.92); escena.add(c); }
  const foco = new THREE.SpotLight('#fff0d0', 0, 16, 0.5, 0.5, 1.2);
  foco.position.set(2.5, 5.6, -13.0); foco.target.position.set(2.5, 0.9, -9.3);
  foco.castShadow = true; foco.shadow.mapSize.set(512, 512);
  escena.add(foco, foco.target); piezas.focoEscena = foco;

}

function construirCarteles() {
  CARTELES.forEach((c, i) => {
    const g = new THREE.Group(); g.position.set(...c.pos); g.rotation.y = c.ry; grupos[c.sala].add(g);
    caja(0.7, 1.0, 0.03, M.laton, 0, 0, 0, g);
    const lam = plano(0.64, 0.925, new THREE.MeshStandardMaterial({ map: textura(lienzoCartelDe(c)), roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0.4 }), g);
    lam.position.z = 0.017;
    lam.material.emissiveMap = lam.material.map;
    registrar(g, 'cartel' + i, 'Cartel: ' + c.nombre);
  });
}

/* ======================================================================
 * Habitación 4: el foso, bajo el escenario (x -3..8, z -11..-3, suelo -3.4)
 * ==================================================================== */
function construirFoso() {
  const Y = SUELO.foso, T = -0.03;
  sueloTecho(-3, 8, -11, -3, Y, M.hormigon, [2, 2]);
  sueloTecho(-3, 8, -11, -3, T, M.tablas, [4, 4], true);
  for (let z = -10.2; z <= -3.5; z += 1.35) caja(11, 0.22, 0.16, M.maderaOsc, 2.5, T - 0.11, z, escena).castShadow = false;
  const pared = { alto: T, yBase: Y, mat: M.ladrilloOsc, escala: [1.6, 1.6] };
  muro('x', -3, -3, 8, -1, pared);
  muro('x', -11, -3, 8, 1, pared);
  muro('z', -3, -11, -3, 1, pared);
  muro('z', 8, -11, -3, -1, pared);
  [[-0.5, -7], [5.5, -7]].forEach(([x, z]) => caja(0.32, T - Y, 0.32, M.maderaOsc, x, (Y + T) / 2, z, escena));

  // luces: bombilla de trabajo azulada, lámpara del regidor y piloto rojo sobre la puerta de la calle
  cil(0.005, 0.005, 0.5, M.hierro, 1, T - 0.25, -6.2, escena, 6);
  const bomb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), new THREE.MeshBasicMaterial({ color: '#d8e2ff' }));
  bomb.position.set(1, -0.55, -6.2); escena.add(bomb);
  const l1 = new THREE.PointLight('#b8c6ff', 22, 14, 1.3); l1.position.set(1, -0.65, -6.2); escena.add(l1);
  const l1b = new THREE.PointLight('#b8c6ff', 12, 10, 1.4); l1b.position.set(5.5, -0.7, -8.6); escena.add(l1b);
  const bomb2 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), bomb.material); bomb2.position.set(5.5, -0.6, -8.6); escena.add(bomb2);
  const l2 = new THREE.PointLight('#ffc070', 4, 4.5, 1.7); l2.position.set(6.7, -2.1, -3.9); escena.add(l2);
  const piloto = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), new THREE.MeshBasicMaterial({ color: '#ff5a40' }));
  piloto.position.set(-2.92, Y + 2.75, -7); escena.add(piloto);
  const l3 = new THREE.PointLight('#ff5030', 1.6, 3.5, 2); l3.position.set(-2.6, Y + 2.6, -7); escena.add(l3);

  // la trampilla, vista desde abajo, y el colchón donde caes
  caja(1.04, 0.03, 0.9, M.madera, 2.5, T - 0.02, -9.3, escena);
  const col = new THREE.Group(); escena.add(col);
  caja(1.3, 0.22, 1.8, new THREE.MeshStandardMaterial({ color: '#9a917a', roughness: 1 }), 2.5, Y + 0.11, -9.3, col);
  for (let i = -2; i <= 2; i++) caja(0.04, 0.005, 1.8, new THREE.MeshStandardMaterial({ color: '#5a6a8a', roughness: 1 }), 2.5 + i * 0.25, Y + 0.223, -9.3, col);
  registrar(col, 'colchon', 'Colchón');

  // sacos de contrapeso numerados, cada uno a una altura
  CONTRAPESOS.forEach((c) => {
    const g = new THREE.Group(); escena.add(g);
    cil(0.012, 0.012, T - (c.y + 0.25), M.cuerda, c.x, (T + c.y + 0.25) / 2, c.z, g, 6);
    cil(0.17, 0.21, 0.5, M.saco, c.x, c.y, c.z, g, 14);
    const mat = new THREE.MeshBasicMaterial({ map: textura(lienzoNumeroSaco(c.n)), transparent: true });
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      const n = plano(0.2, 0.2, mat, g);
      n.position.set(c.x + Math.sin(a) * 0.195, c.y, c.z + Math.cos(a) * 0.195); n.rotation.y = a;
    }
    registrar(g, 'sacoFoso', 'Saco de arena');
  });

  // escalera de mano que sube al escotillón II
  const ef = new THREE.Group(); escena.add(ef);
  for (const x of [2.3, 2.7]) cil(0.025, 0.025, 3.4, M.madera, x, Y + 1.7, -10.55, ef, 8);
  for (let y = Y + 0.3; y < 0; y += 0.32) { const r = cil(0.018, 0.018, 0.4, M.madera, 2.5, y, -10.55, ef, 8); r.rotation.z = Math.PI / 2; }
  registrar(ef, 'escalaFoso', 'Escalera al escenario');

  // mesa del regidor
  const m = new THREE.Group(); m.position.set(6.9, Y, -3.75); escena.add(m);
  caja(1.0, 0.05, 0.6, M.madera, 0, 0.78, 0, m);
  [[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]].forEach(([x, z]) => caja(0.05, 0.76, 0.05, M.maderaOsc, x, 0.38, z, m));
  caja(0.42, 0.06, 0.3, M.blanco, -0.15, 0.835, 0.02, m).rotation.y = 0.15;
  cil(0.07, 0.09, 0.02, M.laton, 0.32, 0.81, -0.1, m, 14);
  cil(0.01, 0.01, 0.35, M.laton, 0.32, 0.98, -0.1, m, 6);
  cil(0.06, 0.16, 0.12, new THREE.MeshStandardMaterial({ color: '#1f6a3a', roughness: 0.5 }), 0.32, 1.15, -0.1, m, 16);
  registrar(m, 'mesaRegidor', 'Mesa del regidor');

  // portezuela al patio (pared del fondo) y puerta de la calle (pared oeste)
  const po = new THREE.Group(); escena.add(po);
  caja(0.9, 1.9, 0.06, M.madera, 6.3, Y + 0.95, -10.97, po);
  caja(0.14, 0.2, 0.05, M.hierro, 6.85, Y + 1.15, -10.92, po);
  registrar(po, 'puertaOrquesta', 'Portezuela del foso');
  const pc = new THREE.Group(); escena.add(pc);
  caja(0.08, 2.4, 1.3, M.hierro, -2.96, Y + 1.2, -7, pc);
  for (const s of [-1, 1]) { const c = caja(0.04, 0.04, 1.5, M.hierro, -2.9, Y + 1.15, -7, pc); c.rotation.x = s * 0.75; }
  caja(0.1, 0.16, 0.46, M.laton, -2.88, Y + 1.15, -7, pc);
  const rot = plano(1.2, 0.3, new THREE.MeshBasicMaterial({ map: textura(lienzoRotulo('A LA CALLE', '#2a0a08', '#ff9a7a')) }), pc);
  rot.position.set(-2.95, Y + 2.95, -7); rot.rotation.y = Math.PI / 2;
  registrar(pc, 'puertaCalle', 'Puerta de la calle');
}

/* ======================================================================
 * Habitación 5: el patio de butacas (x -3..8, z -20..-11, suelo -1.4)
 * ==================================================================== */
function construirPatio() {
  const Y = SUELO.patio;
  sueloTecho(-3, 8, -20, -11, Y, M.moqueta, [2, 2]);

  // escalerilla del patio al escenario (a la derecha mirando al escenario)
  for (let i = 0; i < 5; i++) {
    const top = -(i + 1) * 0.2333, z1 = -11 - i * 0.32;
    caja(1.4, top - Y, 0.32, M.maderaOsc, -2.3, (top + Y) / 2, z1 - 0.16, escena);
  }
  caja(0.05, 0.9, 1.8, M.laton, -1.58, -0.25, -11.85, escena).castShadow = false;

  // butacas: dos mallas instanciadas (asiento y respaldo), 6 filas x 12
  const n = FILAS.length * POR_FILA;
  const mat = new THREE.MeshStandardMaterial({ color: '#5a0f1a', roughness: 1 });
  const cojin = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.42, 0.48), mat, n);
  const respaldo = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.62, 0.08), mat, n);
  const m4 = new THREE.Matrix4();
  for (let f = 0; f < FILAS.length; f++) {
    for (let k = 1; k <= POR_FILA; k++) {
      const i = f * POR_FILA + k - 1, x = xButaca(k), z = zFila(f);
      m4.makeTranslation(x, Y + 0.21, z); cojin.setMatrixAt(i, m4);
      m4.makeTranslation(x, Y + 0.6, z - 0.24); respaldo.setMatrixAt(i, m4);
    }
  }
  cojin.receiveShadow = respaldo.receiveShadow = true;
  const bg = new THREE.Group(); bg.add(cojin, respaldo); escena.add(bg);
  registrar(bg, 'butacas', 'Butaca');
  bg.userData.mallas = []; // sin resaltar todas a la vez

  // letras de fila en los pasillos y números de butaca pintados en el suelo
  FILAS.split('').forEach((l, f) => {
    const mt = new THREE.MeshBasicMaterial({ map: textura(lienzoLetraFila(l)) });
    [[1.36, Math.PI / 2], [3.64, -Math.PI / 2], [-2.16, -Math.PI / 2], [7.16, Math.PI / 2]].forEach(([x, ry]) => {
      const pl = plano(0.2, 0.2, mt, escena); pl.position.set(x, Y + 0.3, zFila(f)); pl.rotation.y = ry;
    });
  });
  const xs = Array.from({ length: POR_FILA }, (_, i) => xButaca(i + 1));
  const tira = plano(9.8, 0.3, new THREE.MeshBasicMaterial({ map: textura(lienzoNumerosSuelo(xs, -2.4, 9.8)), transparent: true, depthWrite: false }), escena);
  tira.rotation.x = -Math.PI / 2; tira.position.set(2.5, Y + 0.012, -12.75);

  // luces de sala, tenues
  [[0, -16.5], [4.5, -16.5]].forEach(([x, z]) => {
    const l = new THREE.PointLight('#ffcf9a', 22, 15, 1.3); l.position.set(x, 4.6, z); escena.add(l);
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffe2b0' })); a.position.set(x, 5.0, z); escena.add(a);
  });

  // taburete de la acomodadora, con su declaración
  const tf = new THREE.Group(); tf.position.set(7.5, Y, -11.65); escena.add(tf);
  cil(0.17, 0.17, 0.05, M.terciopelo, 0, 0.62, 0, tf, 16);
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; caja(0.03, 0.6, 0.03, M.maderaOsc, Math.cos(a) * 0.12, 0.3, Math.sin(a) * 0.12, tf); }
  const pa = plano(0.16, 0.22, new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: 1 }), tf);
  pa.rotation.x = -Math.PI / 2; pa.rotation.z = 0.4; pa.position.y = 0.648;
  registrar(tf, 'taburete', 'Taburete de la acomodadora');

  // portezuela del foso, en el frente del escenario
  const pf = new THREE.Group(); escena.add(pf);
  caja(0.9, 1.2, 0.05, M.madera, 6.3, Y + 0.6, -11.03, pf);
  caja(0.06, 0.06, 0.04, M.laton, 6.65, Y + 0.6, -11.07, pf);
  registrar(pf, 'puertaFosoPatio', 'Portezuela del foso');

  // puerta del palco, al fondo (pared este)
  const pp = new THREE.Group(); escena.add(pp);
  caja(0.06, 2.2, 1.0, M.madera, 7.96, Y + 1.1, -19.2, pp);
  caja(0.04, 0.12, 0.08, M.laton, 7.92, Y + 1.0, -18.85, pp);
  const rot = plano(0.8, 0.2, new THREE.MeshBasicMaterial({ map: textura(lienzoRotulo('PALCO')) }), pp);
  rot.position.set(7.92, Y + 2.45, -19.2); rot.rotation.y = -Math.PI / 2;
  registrar(pp, 'puertaPalco', 'Puerta del palco');
}

/* ======================================================================
 * Habitación 6: el palco de Valtieri (x 6..8, z -18.5..-14.5, suelo 1.4)
 * ==================================================================== */
function construirPalco() {
  const Y = SUELO.palco;
  caja(2.0, 0.25, 4.0, M.maderaOsc, 7.0, Y - 0.125, -16.5, escena);
  const alf = plano(1.9, 3.9, M.terciopelo, escena); alf.rotation.x = -Math.PI / 2; alf.position.set(7.0, Y + 0.005, -16.5);
  caja(0.12, 0.9, 4.0, M.terciopelo, 6.06, Y + 0.45, -16.5, escena);
  caja(2.0, 0.9, 0.12, M.terciopelo, 7.0, Y + 0.45, -14.56, escena);
  caja(0.18, 0.06, 4.1, M.laton, 6.06, Y + 0.92, -16.5, escena);
  caja(2.1, 0.06, 0.18, M.laton, 7.0, Y + 0.92, -14.56, escena);
  caja(2.0, 2.6, 0.1, M.terciopelo, 7.0, Y + 1.3, -18.5, escena);

  // sillón
  const so = new THREE.Group(); so.position.set(7.35, Y, -16.6); so.rotation.y = Math.PI * 0.75; escena.add(so);
  caja(0.7, 0.42, 0.65, M.terciopelo, 0, 0.21, 0, so);
  caja(0.7, 0.75, 0.12, M.terciopelo, 0, 0.75, -0.28, so);
  caja(0.1, 0.25, 0.6, M.terciopelo, -0.35, 0.55, 0, so); caja(0.1, 0.25, 0.6, M.terciopelo, 0.35, 0.55, 0, so);
  registrar(so, 'sillonPalco', 'Sillón del palco');

  // mesita con el joyero, los prismáticos y una tarjeta
  caja(0.6, 0.04, 0.6, M.madera, 7.55, Y + 0.7, -15.2, escena);
  cil(0.03, 0.05, 0.68, M.maderaOsc, 7.55, Y + 0.34, -15.2, escena, 10);
  const jo = new THREE.Group(); jo.position.set(7.5, Y + 0.78, -15.3); escena.add(jo);
  caja(0.26, 0.12, 0.18, M.lacado, 0, 0, 0, jo);
  const tapa = new THREE.Group(); tapa.position.set(0, 0.06, -0.09); jo.add(tapa);
  caja(0.27, 0.03, 0.19, M.lacado, 0, 0.015, 0.09, tapa);
  caja(0.05, 0.005, 0.05, new THREE.MeshStandardMaterial({ color: '#f2ece0', roughness: 0.3 }), 0, 0.032, 0.09, tapa);
  caja(0.06, 0.05, 0.01, M.laton, 0, 0, 0.095, jo);
  piezas.tapaJoyero = tapa;
  registrar(jo, 'joyero', 'Joyero');
  const pr = new THREE.Group(); pr.position.set(7.68, Y + 0.76, -15.05); escena.add(pr);
  for (const s of [-1, 1]) { const c = cil(0.028, 0.034, 0.1, M.negro, s * 0.035, 0.03, 0, pr, 14); c.rotation.x = Math.PI / 2; }
  caja(0.04, 0.02, 0.03, M.laton, 0, 0.05, 0, pr);
  piezas.prismaticos = pr;
  registrar(pr, 'prismaticos', 'Prismáticos');
  const ta = new THREE.Group(); escena.add(ta);
  const tj = plano(0.14, 0.09, new THREE.MeshStandardMaterial({ color: '#f2ead6', roughness: 0.9 }), ta);
  tj.rotation.x = -Math.PI / 2; tj.position.set(7.38, Y + 0.723, -15.02);
  registrar(ta, 'tarjetaPalco', 'Tarjeta');

  // lamparita y puerta de bajada
  const lm = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffd9a0' }));
  lm.position.set(7.92, Y + 2.0, -17.6); escena.add(lm);
  const l = new THREE.PointLight('#ffc480', 3.5, 5, 1.7); l.position.set(7.7, Y + 2.0, -17.6); escena.add(l);
  const bp = new THREE.Group(); escena.add(bp);
  caja(0.06, 2.1, 0.9, M.madera, 7.96, Y + 1.05, -17.95, bp);
  caja(0.04, 0.1, 0.08, M.laton, 7.92, Y + 1.0, -17.6, bp);
  registrar(bp, 'bajarPalco', 'Escalera del palco');
}

/* Letras de tinta invisible repartidas por todo el teatro */
function construirLetras() {
  grupoLetras = new THREE.Group(); grupoLetras.visible = false; escenaReal.add(grupoLetras);
  LETRAS.forEach((d) => {
    const mt = new THREE.MeshBasicMaterial({ map: textura(lienzoLetraUV(d.l, d.n)), transparent: true, depthWrite: false });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.45), mt);
    m.position.set(...d.pos); m.rotation.set(...d.rot);
    m.raycast = () => {};
    grupoLetras.add(m);
  });
}

/* ======================================================================
 * Andar: flechas / WASD, con choques
 * ==================================================================== */
const ALTURA_OJOS = 1.6, RADIO = 0.32, VELOCIDAD = 1.8, GIRO = 1.9;
// [x0, x1, z0, z1, altura del suelo donde está (0 si no se indica)]
const OBSTACULOS = [
  [-4, -3.1, -0.87, 0.87],       // escritorio
  [3.58, 4, -2.42, -0.78],       // estantería
  [3.12, 3.58, -1.5, -1.0],      // escalera
  [1.75, 4, 1.35, 3],            // butaca y su rincón: el código solo se lee sentado
  [-3.36, -2.74, 1.78, 2.82],    // baúl
  [0.36, 1.04, -2.74, -2.06],    // velador de la chistera
  [5.5, 8.5, -3, -2.2],          // banco de trabajo
  [6.2, 7.8, 0.5, 1.1],          // caja de la mujer partida
  [9.35, 10, 1.55, 2.95],        // armario
  [9.05, 9.55, -2.2, -1.7],      // maniquí
  [4.4, 5.1, -2.8, -2.2],        // cajas del taller
  [-2.85, -1.95, -4.1, -3.3],    // cajas entre bastidores
  [7.6, 8, -6.3, -3.7],          // tramoya y palanca
  [1.9, 3.1, -9.8, -8.8],        // gabinete
  [3.95, 7.4, -3.6, -3.0],       // sacos de lastre
  [7.45, 8, -7.3, -6.55],        // carro del contrapeso
  [0.2, 0.6, -7.1, -6.7],        // atril del regidor
  [-2.95, -1.95, -6.95, -6.25],  // baúl de vestuario
  [7.3, 7.7, -11.85, -11.45, SUELO.patio], // taburete de la acomodadora
  // foso
  [-0.66, -0.34, -7.16, -6.84, SUELO.foso], [5.34, 5.66, -7.16, -6.84, SUELO.foso], // pilares
  [6.35, 7.45, -4.1, -3.4, SUELO.foso],      // mesa del regidor
  [5.4, 5.8, -9.6, -9.2, SUELO.foso], [0.1, 0.5, -10.1, -9.7, SUELO.foso], [4.2, 4.6, -5.1, -4.7, SUELO.foso], // sacos bajos
  // patio: bloques de butacas, fila a fila
  ...Array.from({ length: FILAS.length }, (_, f) => [[-2.2, 1.4, zFila(f) - 0.3, zFila(f) + 0.27, SUELO.patio], [3.6, 7.2, zFila(f) - 0.3, zFila(f) + 0.27, SUELO.patio]]).flat(),
  // palco
  [7.0, 7.7, -17.0, -16.2, SUELO.palco],     // sillón
  [7.25, 7.85, -15.5, -14.9, SUELO.palco],   // mesita
];
// Zonas por las que se puede andar, cada una con la altura de su suelo (número o función: escaleras)
function zonas() {
  const R = RADIO;
  const z = [
    { r: [-4 + R, 4 - R, -3 + R, 3 - R], y: 0 },                                   // camerino
    { r: [4 + R, 10 - R, -3 + R, 3 - R], y: 0 },                                   // taller
    { r: [-3 + R, 8 - R, flag('telon') ? -11 + R : -7.5 + R, -3 - R], y: 0 },      // escenario
    { r: [-3 + R, 8 - R, -11 + R, -3 - R], y: SUELO.foso },                        // foso
    { r: [-3 + R, 8 - R, -20 + R, -11 - R], y: SUELO.patio },                      // patio
    { r: [6 + R, 8 - R, -18.5 + R, -14.5 - R], y: SUELO.palco },                   // palco
    { r: [-3 + R, -1.6 - R, -12.9, -10.6], y: (x, zz) => Math.max(SUELO.patio, Math.min(0, (zz + 10.95) * (1.4 / 1.65))) }, // escalerilla
  ];
  if (flag('puertaTaller')) z.push({ r: [4 - R - 0.05, 4 + R + 0.05, 0.3 - 0.65 + R, 0.3 + 0.65 - R], y: 0 });
  if (flag('puertaEscenario')) z.push({ r: [2.6 - 0.65 + R, 2.6 + 0.65 - R, -3 - R - 0.05, -3 + R + 0.05], y: 0 });
  return z;
}
const dentro = (x, z, [a, b, c, d]) => x >= a && x <= b && z >= c && z <= d;
// Devuelve la altura del suelo en (x, z) si se puede pisar desde donde estás, o null
function libre(x, z) {
  let y = null;
  for (const zn of zonas()) {
    if (!dentro(x, z, zn.r)) continue;
    const h = typeof zn.y === 'function' ? zn.y(x, z) : zn.y;
    const dy = h - sueloActual;
    if (dy > 0.35 && dy < 1.9) return null;            // algo más alto en medio (p. ej. un escalón)
    if (Math.abs(dy) <= 0.35 && (y === null || h > y)) y = h;   // si hay varios suelos al alcance, el más alto (escalones)
  }
  if (y === null) return null;
  const ok = OBSTACULOS.every(([a, b, c, d, ny = 0]) => Math.abs(ny - y) > 1 || x < a - RADIO || x > b + RADIO || z < c - RADIO || z > d + RADIO);
  return ok ? y : null;
}

/* ---------- Saltos entre habitaciones (puertas, trampilla, escaleras) ---------- */
function colocar(x, z, suelo, y, p = 0) {
  puntoActual = 'libre'; animando = null;
  if (btnBajar) btnBajar.hidden = true;
  if (marcadores.escalera) marcadores.escalera.visible = true;
  sueloActual = suelo;
  camara.position.set(x, suelo + ALTURA_OJOS, z);
  yaw = y; pitch = p; aplicarCamara();
  actualizarSalas();
}
function teletransportar(x, z, suelo, y, p = -0.05) {
  fundido.classList.add('activo');
  setTimeout(() => { colocar(x, z, suelo, y, p); fundido.classList.remove('activo'); }, 320);
}

/* ---------- Precompilar los shaders de cada combinación de habitaciones ----------
 * Al ocultar una habitación se ocultan sus luces, y el navegador tiene que compilar de nuevo
 * los materiales. Se hace todo al cargar (mientras se lee la introducción) para que luego
 * no haya tirones al cruzar una puerta. */
async function precalentar() {
  const combos = [
    ['camerino'], ['camerino', 'taller'], ['camerino', 'escenario'], ['camerino', 'taller', 'escenario'],
    ['escenario'], ['escenario', 'patio'], ['camerino', 'escenario', 'patio'], ['foso'],
  ];
  for (const c of combos) {
    for (const k in grupos) grupos[k].visible = c.includes(k);
    let p = null;
    try { p = renderer.compileAsync ? renderer.compileAsync(escenaReal, camara) : (renderer.compile(escenaReal, camara), null); } catch (e) { /* sin importancia */ }
    salasVistas = ''; actualizarSalas();   // vuelve a lo que de verdad se ve
    if (p) await p.catch(() => {});
    await new Promise((r) => setTimeout(r, 30));
  }
}

/* ---------- Qué habitaciones se dibujan desde donde estás ---------- */
let salasVistas = '';
function salaActual() {
  const p = camara.position;
  if (sueloActual < -2) return 'foso';
  if (p.z > -3) return p.x >= 4 ? 'taller' : 'camerino';
  return p.z < -11 || sueloActual > 1 || sueloActual < -0.5 ? 'patio' : 'escenario';
}
function actualizarSalas() {
  if (!grupos.camerino) return;
  const s = salaActual();
  const v = { camerino: false, taller: false, escenario: false, patio: false, foso: false };
  v[s] = true;
  if (s === 'camerino') { v.taller = flag('puertaTaller'); v.escenario = flag('puertaEscenario'); }
  if (s === 'taller') v.camerino = true;
  if (s === 'escenario') { v.camerino = flag('puertaEscenario'); v.patio = flag('telon'); }
  if (s === 'patio') v.escenario = true;
  const clave = Object.keys(v).filter((k) => v[k]).join();
  if (clave === salasVistas) return;
  salasVistas = clave;
  for (const k in v) grupos[k].visible = v[k];
  sombras = Math.max(sombras, 2);
}

const teclas = new Set();
let pasoT = 0;
function salirAlSuelo() {
  const p = PUNTOS[puntoActual];
  if (!p) return;
  puntoActual = 'libre';
  animando = { t0: performance.now(), dur: 450, desde: camara.position.clone(), hasta: new THREE.Vector3(p.suelo[0], ALTURA_OJOS, p.suelo[1]), yaw0: yaw, yaw1: yaw, pitch0: pitch, pitch1: -0.08 };
  marcadores.escalera.visible = true;
  btnBajar.hidden = true;
  ctxSala.api.sonido('madera');
}
function andar(dt) {
  if (!camara || !teclas.size || animando || !ctxSala || !ctxSala.jugando()) return;
  const giro = (teclas.has('ArrowLeft') ? 1 : 0) - (teclas.has('ArrowRight') ? 1 : 0);
  const avance = (teclas.has('ArrowUp') || teclas.has('KeyW') ? 1 : 0) - (teclas.has('ArrowDown') || teclas.has('KeyS') ? 1 : 0);
  const lado = (teclas.has('KeyD') ? 1 : 0) - (teclas.has('KeyA') ? 1 : 0);
  if (giro) { yaw += giro * GIRO * dt; aplicarCamara(); }
  if (!avance && !lado) return;
  if (puntoActual !== 'libre') return salirAlSuelo();
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  let dx = fx * avance - fz * lado, dz = fz * avance + fx * lado;
  const n = Math.hypot(dx, dz); dx *= (VELOCIDAD * dt) / n; dz *= (VELOCIDAD * dt) / n;
  const pos = camara.position;
  let y = libre(pos.x + dx, pos.z);
  if (y !== null) { pos.x += dx; sueloActual = y; }
  y = libre(pos.x, pos.z + dz);
  if (y !== null) { pos.z += dz; sueloActual = y; }
  pos.y = sueloActual + ALTURA_OJOS + Math.abs(Math.sin(performance.now() / 170)) * 0.025;
  actualizarSalas();
  pasoT -= dt;
  if (pasoT <= 0) { pasoT = 0.95; ctxSala.api.sonido('pasos'); }
}

function mover(id) {
  if (id === puntoActual) return;
  const p = PUNTOS[id];
  const destino = anguloHacia(p.pos, p.mira);
  let dy = destino.yaw - yaw;
  while (dy > Math.PI) dy -= Math.PI * 2;
  while (dy < -Math.PI) dy += Math.PI * 2;
  animando = { t0: performance.now(), dur: 1000, desde: camara.position.clone(), hasta: v3(p.pos), yaw0: yaw, yaw1: yaw + dy, pitch0: pitch, pitch1: destino.pitch };
  puntoActual = id;
  marcadores.escalera.visible = id !== 'escalera';
  btnBajar.hidden = false;
  ctxSala.api.sonido(id === 'escalera' ? 'madera' : 'pasos');
}

/* ======================================================================
 * Ratón: la cámara sigue al ratón (bloqueo del puntero), con
 * arrastre como alternativa en pantallas táctiles o si el bloqueo falla
 * ==================================================================== */
let bloqueado = false, sinBloqueo = false;
const CENTRO = new THREE.Vector2(0, 0);
function visibleDe(o) {
  for (let x = o; x; x = x.parent) if (!x.visible) return false;
  return true;
}
function objetivoEn(ndc) {
  raycaster.setFromCamera(ndc, camara);
  raycaster.far = 9;
  const hits = raycaster.intersectObjects(Object.values(grupos).filter((g) => g.visible), true);
  for (const h of hits) {
    if (!visibleDe(h.object)) continue;
    for (let o = h.object; o; o = o.parent) {
      if (o.userData.hotspot === 'butacas' && h.instanceId != null) butacaApuntada = { fila: Math.floor(h.instanceId / POR_FILA), num: (h.instanceId % POR_FILA) + 1 };
      if (o.userData.hotspot || o.userData.punto) return o;
    }
    return null;
  }
  return null;
}
function ndcDe(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  return new THREE.Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
}
function ponerHover(o) {
  if (o === hover) return;
  if (hover && hover.userData.hotspot) resaltar(hover, false);
  hover = o;
  if (hover && hover.userData.hotspot) resaltar(hover, true);
  renderer.domElement.classList.toggle('apuntando', !!hover && !bloqueado);
  mira.classList.toggle('activa', !!hover);
  etiqueta.textContent = hover ? hover.userData.nombre : '';
  etiqueta.classList.toggle('visible', !!hover);
}
function interactuar(o) {
  if (!o || animando || !ctxSala.jugando()) return;
  if (o.userData.punto) mover(o.userData.punto);
  else ctxSala.activar(o.userData.hotspot);
}
function pintarAviso() {
  const jugando = ctxSala && ctxSala.jugando();
  aviso.hidden = bloqueado || sinBloqueo || !jugando;
  mira.hidden = !bloqueado;
}

function zoom(signo) {
  const min = enMano === 'prismaticos' ? 4 : 22;
  const paso = camara.fov < 20 ? 2 : 4;
  camara.fov = Math.max(min, Math.min(70, camara.fov + signo * paso));
  camara.updateProjectionMatrix();
  capaPrismaticos.hidden = camara.fov >= 20;
}

function cambiarObjeto(dir) {
  const huecos = [...document.querySelectorAll('#inv .hueco')].filter((b) => !b.disabled);
  if (!huecos.length) return ctxSala.api.mensaje('No llevas nada en el inventario.');
  const actual = huecos.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  // posiciones: -1 = nada en la mano, 0..n-1 = cada objeto
  let i = actual + dir;
  if (i >= huecos.length) i = -1;
  if (i < -1) i = huecos.length - 1;
  if (i === -1) {
    if (actual >= 0) huecos[actual].click();   // pulsar el que llevas lo suelta
    ctxSala.api.mensaje('Ya no llevas nada en la mano. Gira la rueda para coger otro objeto.');
  } else {
    huecos[i].click();
  }
}

function montarControles(canvas) {
  let arr = null;
  const pedirBloqueo = () => {
    try {
      const r = canvas.requestPointerLock();
      if (r && r.catch) r.catch(() => { sinBloqueo = true; pintarAviso(); });
    } catch (e) { sinBloqueo = true; pintarAviso(); }
  };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && !sinBloqueo) {
      if (e.button !== 0 || !ctxSala.jugando()) return;
      if (!bloqueado) { pedirBloqueo(); return; }
      interactuar(objetivoEn(CENTRO));
      return;
    }
    arr = { x: e.clientX, y: e.clientY, yaw, pitch, mov: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (bloqueado) return;
    if (arr) {
      const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
      if (!arr.mov && Math.abs(dx) + Math.abs(dy) > 5) { arr.mov = true; canvas.classList.add('arrastrando'); }
      if (arr.mov && !animando) {
        const k = 0.0045 * (camara.fov / 60);
        yaw = arr.yaw + dx * k;
        pitch = Math.max(-1.35, Math.min(1.25, arr.pitch + dy * k));
        aplicarCamara();
      }
      return;
    }
    ponerHover(objetivoEn(ndcDe(e)));
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!arr) return;
    const clic = !arr.mov;
    arr = null;
    canvas.classList.remove('arrastrando');
    if (clic) interactuar(objetivoEn(ndcDe(e)));
  });
  canvas.addEventListener('pointerleave', () => { if (!bloqueado) ponerHover(null); });
  // Rueda del ratón: pasar de un objeto del inventario a otro (incluido «nada en la mano»)
  let ruedaAcum = 0, ruedaT = 0;
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (!ctxSala.jugando()) return;
    ruedaAcum += e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
    const ahora = performance.now();
    if (Math.abs(ruedaAcum) < 40 || ahora - ruedaT < 140) return;
    cambiarObjeto(Math.sign(ruedaAcum));
    ruedaAcum = 0; ruedaT = ahora;
  }, { passive: false });

  document.addEventListener('pointerlockchange', () => {
    bloqueado = document.pointerLockElement === canvas;
    if (!bloqueado) ponerHover(null);
    pintarAviso();
  });
  document.addEventListener('pointerlockerror', () => { sinBloqueo = true; pintarAviso(); });
  document.addEventListener('mousemove', (e) => {
    if (!bloqueado || animando) return;
    const k = 0.0022 * (camara.fov / 60);
    yaw -= e.movementX * k;
    pitch = Math.max(-1.35, Math.min(1.25, pitch - e.movementY * k));
    aplicarCamara();
  });

  const MOV = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !ctxSala.jugando()) return;
    if (MOV.includes(e.code)) { e.preventDefault(); teclas.add(e.code); return; }
    // 1-6: coger un objeto del inventario sin soltar el ratón
    const n = /^Digit([1-9])$/.exec(e.code);
    if (n) {
      const b = document.querySelectorAll('#inv .hueco')[+n[1] - 1];
      if (b && !b.disabled) {
        e.preventDefault(); b.click();
        const enMano = !document.getElementById('btn-examinar').hidden;
        if (enMano) ctxSala.api.mensaje(`Tienes en la mano: <b>${document.getElementById('inv-sel').textContent}</b>. Apunta a algo y haz clic para usarlo, o pulsa <b>E</b> para examinarlo.`);
      }
      return;
    }
    // + / −: acercar y alejar (con los prismáticos, mucho más)
    if (/^(Equal|NumpadAdd|BracketRight)$/.test(e.code)) { e.preventDefault(); zoom(-1); return; }
    if (/^(Minus|NumpadSubtract|Slash)$/.test(e.code)) { e.preventDefault(); zoom(1); return; }
    // E: examinar el objeto que tienes en la mano
    if (e.code === 'KeyE') {
      e.preventDefault();
      const ex = document.getElementById('btn-examinar');
      if (!ex.hidden) ex.click();
      else ctxSala.api.mensaje('No tienes nada en la mano. Pulsa <b>1-6</b> para coger un objeto del inventario y luego <b>E</b> para examinarlo.');
    }
  });
  window.addEventListener('keyup', (e) => { teclas.delete(e.code); if (!teclas.size) pasoT = 0; });
  window.addEventListener('blur', () => teclas.clear());
}

/* ======================================================================
 * Montaje
 * ==================================================================== */
function montar(ctx) {
  ctxSala = ctx;
  window.SALA.activar3d = ctx.activar; // para pruebas automáticas
  window.SALA.irA3d = (x, z, y, p = 0, suelo = 0) => colocar(x, z, suelo, y, p);
  window.SALA.butaca3d = (fila, num) => { butacaApuntada = { fila, num }; ctx.activar('butacas'); };
  window.SALA.libre3d = (x, z, suelo) => { const s0 = sueloActual; if (suelo != null) sueloActual = suelo; const r = libre(x, z); sueloActual = s0; return r; };
  window.SALA.pos3d = () => ({ x: +camara.position.x.toFixed(2), y: +camara.position.y.toFixed(2), z: +camara.position.z.toFixed(2), suelo: sueloActual, salas: salasVistas });
  const cont = ctx.contenedor;
  const dpr = window.devicePixelRatio || 1;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: dpr < 1.5, powerPreference: 'high-performance' });
  } catch (e) {
    cont.innerHTML = '<div class="sin-3d"><b>Tu navegador no puede mostrar escenas 3D ahora mismo.</b><br>Prueba a recargar la página, a activar la aceleración por hardware o a usar Chrome, Edge o Firefox actualizados.</div>';
    return;
  }
  // Resolución adaptable: baja sola si el ordenador no llega a ~35 imágenes por segundo
  const maxEscala = Math.min(dpr, 1.5);
  let escala = maxEscala;
  renderer.setPixelRatio(escala);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;     // las sombras solo se recalculan cuando algo se mueve
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  cont.appendChild(renderer.domElement);

  etiqueta = document.createElement('div'); etiqueta.className = 'etiqueta-3d'; cont.appendChild(etiqueta);
  capaUV = document.createElement('div'); capaUV.className = 'uv-3d'; capaUV.hidden = true; cont.appendChild(capaUV);
  capaPrismaticos = document.createElement('div'); capaPrismaticos.className = 'prismaticos-3d'; capaPrismaticos.hidden = true; cont.appendChild(capaPrismaticos);
  mira = document.createElement('div'); mira.className = 'mira-3d'; mira.hidden = true; cont.appendChild(mira);
  aviso = document.createElement('div'); aviso.className = 'aviso-3d'; aviso.hidden = true;
  aviso.innerHTML = '<b>Haz clic para mirar con el ratón</b><span>Clic: usar · Flechas o WASD: andar · Rueda o 1-6: objeto en la mano · E: examinarlo · Esc: soltar el ratón</span>';
  cont.appendChild(aviso);
  const ayuda = document.createElement('div'); ayuda.className = 'ayuda-3d';
  ayuda.textContent = 'Ratón: mirar · Clic: usar · Flechas/WASD: andar · Rueda o 1-6: objeto · E: examinar · +/−: zoom · Esc: soltar ratón';
  cont.appendChild(ayuda);
  const botones = document.createElement('div'); botones.className = 'botones-3d';
  btnBajar = document.createElement('button'); btnBajar.className = 'btn-mini'; btnBajar.type = 'button';
  btnBajar.textContent = '⬇ Bajar'; btnBajar.hidden = true;
  btnBajar.onclick = () => salirAlSuelo();
  botones.appendChild(btnBajar); cont.appendChild(botones);
  fundido = document.createElement('div'); fundido.className = 'fundido-3d'; cont.appendChild(fundido);

  escenaReal = new THREE.Scene();
  escenaReal.background = new THREE.Color('#050307');
  escenaReal.fog = new THREE.Fog('#050307', 12, 30);
  camara = new THREE.PerspectiveCamera(60, 16 / 9, 0.05, 60);
  raycaster = new THREE.Raycaster();

  materiales();
  escenaReal.add(new THREE.HemisphereLight('#6a5a88', '#2a160a', 0.32));
  // Cada habitación en su grupo: los constructores añaden a «escena», que apunta al grupo en curso
  for (const k of ['camerino', 'taller', 'escenario', 'patio', 'foso']) { grupos[k] = new THREE.Group(); grupos[k].name = k; escenaReal.add(grupos[k]); }
  escena = grupos.camerino; construirCamerino();
  escena = grupos.taller; construirTaller();
  escena = grupos.escenario; construirEscenario();
  escena = grupos.patio; construirPatio(); construirPalco();
  escena = grupos.foso; construirFoso();
  construirCarteles();
  construirLetras();

  // círculo dorado para subir a la escalera
  const anillo = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.27, 40), new THREE.MeshBasicMaterial({ color: '#f0d48f', transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
  anillo.rotation.x = -Math.PI / 2; anillo.position.set(2.85, 0.012, -0.95);
  anillo.userData.punto = 'escalera'; anillo.userData.nombre = 'Subir a la escalera';
  grupos.camerino.add(anillo); marcadores.escalera = anillo;
  escena = escenaReal;

  const pmrem = new THREE.PMREMGenerator(renderer);
  piezas.espejo.material.envMap = pmrem.fromScene(escena, 0.02).texture;
  piezas.espejo.material.needsUpdate = true;
  pmrem.dispose();

  camara.position.copy(v3(INICIO.pos));
  ({ yaw, pitch } = anguloHacia(INICIO.pos, INICIO.mira));
  aplicarCamara();
  actualizarSalas();

  const ajustar = () => {
    const w = cont.clientWidth, h = cont.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camara.aspect = w / h; camara.updateProjectionMatrix();
  };
  new ResizeObserver(ajustar).observe(cont);
  ajustar();

  montarControles(renderer.domElement);
  setTimeout(() => precalentar(), 400);
  const reloj = new THREE.Clock();
  let tAnterior = 0, cuadro = 0, acum = 0, nCuad = 0, esperaSubir = 0;
  renderer.setAnimationLoop(() => {
    const t = reloj.getElapsedTime();
    const dtReal = t - tAnterior; tAnterior = t;
    const dt = Math.min(0.05, dtReal);
    const jugando = ctxSala.jugando();
    cuadro++;
    if (bloqueado && !jugando) document.exitPointerLock();
    if (cuadro % 15 === 0) pintarAviso();
    // Con un panel abierto la escena casi no se ve: se dibuja mucho menos
    if (!jugando && cuadro > 5 && cuadro % 8 !== 0) return;

    // medir y ajustar la resolución
    if (jugando && dtReal < 0.5) {
      acum += dtReal; nCuad++;
      if (acum >= 1.2) {
        const ms = (acum / nCuad) * 1000; acum = 0; nCuad = 0;
        if (esperaSubir > 0) esperaSubir--;
        if (ms > 28 && escala > 0.55) { escala = Math.max(0.55, Math.round((escala - 0.15) * 100) / 100); renderer.setPixelRatio(escala); ajustar(); esperaSubir = 8; }
        else if (ms < 19 && escala < maxEscala && !esperaSubir) { escala = Math.min(maxEscala, Math.round((escala + 0.1) * 100) / 100); renderer.setPixelRatio(escala); ajustar(); }
        window.SALA.rendimiento = { ms: Math.round(ms * 10) / 10, escala, llamadas: renderer.info.render.calls };
      }
    }

    andar(dt);
    if (animando) {
      const k = Math.min(1, (performance.now() - animando.t0) / animando.dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      camara.position.lerpVectors(animando.desde, animando.hasta, e);
      yaw = animando.yaw0 + (animando.yaw1 - animando.yaw0) * e;
      pitch = animando.pitch0 + (animando.pitch1 - animando.pitch0) * e;
      aplicarCamara();
      if (k >= 1) animando = null;
    }
    if (bloqueado && cuadro % 4 === 0) ponerHover(objetivoEn(CENTRO));
    if (anims.size) sombras = Math.max(sombras, 1);
    animarPiezas(dt);
    if (grupos.camerino.visible) {
      piezas.luzTecho.intensity = 26 + Math.sin(t * 7.3) * 0.6 + Math.sin(t * 13.1) * 0.4;
      piezas.llamas.forEach((l, i) => { l.scale.y = 1.7 + Math.sin(t * 9 + i * 2) * 0.25; });
      marcadores.escalera.material.opacity = 0.45 + Math.sin(t * 2.5) * 0.25;
      if (piezas.bailarina.visible) piezas.bailarina.rotation.y = t * 1.6;
    }
    if (!flag('luz')) piezas.emergencia.intensity = 1.4 + Math.sin(t * 3) * 0.4;
    if (sombras > 0) { renderer.shadowMap.needsUpdate = true; sombras--; }
    renderer.render(escenaReal, camara);
  });
}

/* ---------- El estado del juego se refleja en la escena ---------- */
function alRender(api) {
  if (!escena) return;
  const f = (k) => api.flag(k);
  piezas.manivela.visible = !f('fusibleCogido');
  hacia(piezas.tapaMusica, 'rotation', 'z', f('cajaMusica') ? 1.9 : 0);
  piezas.bailarina.visible = f('cajaMusica');
  piezas.proyeccion.visible = false;
  hacia(piezas.puertaTaller.piv, 'rotation', 'y', f('puertaTaller') ? 1.5 : 0);
  hacia(piezas.puertaEscenario.piv, 'rotation', 'y', f('puertaEscenario') ? 1.5 : 0);
  hacia(piezas.tapaBaul, 'rotation', 'x', f('baul') ? -1.95 : 0);
  piezas.candado.visible = !f('baul');
  piezas.cajaEnBaul.visible = f('baul') && !f('cajaCogida');
  // taller
  const luz = f('luz');
  piezas.focoTaller.intensity = luz ? 70 : 0;
  piezas.rellenoTaller.intensity = luz ? 9 : 0;
  piezas.emergencia.intensity = luz ? 0 : 1.6;
  piezas.bombilla.material.color.set(luz ? '#fff3d0' : '#3a3328');
  piezas.fusibleCuadro.visible = luz;
  piezas.candadoArmario.visible = !f('armario');
  piezas.hojasArmario.forEach((h, i) => hacia(h, 'rotation', 'y', f('armario') ? (i === 0 ? 1.3 : -1.3) : 0));
  hacia(piezas.tapaSierra, 'rotation', 'x', f('sierra') ? -1.9 : 0);
  // escenario
  hacia(piezas.telon, 'position', 'y', f('telon') ? 4.6 : 0);
  piezas.focoEscena.intensity = f('telon') ? 160 : 0;
  piezas.candilejas.color.set(f('telon') ? '#ffcf7a' : '#3a2a10');
  piezas.puertasGabinete.forEach((p, i) => hacia(p, 'rotation', 'y', f('gabinete') ? (i === 0 ? -1.9 : 1.9) : 0));
  piezas.agujero.visible = false;
  piezas.escotillones.forEach((e, i) => {
    const ab = f('escotillon') && i === ESCOTILLON_BUENO;
    hacia(e.pv, 'rotation', 'z', ab ? 1.75 : 0);
    e.hueco.visible = ab;
  });
  piezas.palancasEsc.forEach((p, i) => hacia(p, 'rotation', 'z', f('escotillon') && i === ESCOTILLON_BUENO ? -0.9 : 0));
  piezas.sacosCargados.visible = f('telon');
  SACOS_BUENOS.forEach((k) => { piezas.sacosFila[k].visible = !f('telon'); });
  piezas.manivelaFreno.visible = f('freno');
  hacia(piezas.manivelaFreno, 'rotation', 'x', f('telon') ? 2.5 : 0);
  // segundo acto
  hacia(piezas.tapaJoyero, 'rotation', 'x', f('joyero') ? -1.8 : 0);
  piezas.prismaticos.visible = !f('prismaticos');
  const antes = enMano;
  enMano = api.usando('prismaticos') ? 'prismaticos' : api.usando('luzNegra') ? 'luzNegra' : null;
  grupoLetras.visible = enMano === 'luzNegra';
  capaUV.hidden = enMano !== 'luzNegra';
  if (enMano !== 'prismaticos' && camara.fov < 22) { camara.fov = 22; camara.updateProjectionMatrix(); capaPrismaticos.hidden = true; }
  if (enMano !== antes && enMano === 'prismaticos') setTimeout(() => api.mensaje('Te llevas los <b>prismáticos</b> a los ojos. Acerca y aleja la vista con las teclas <b>+</b> y <b>−</b>.'), 0);
  if (enMano !== antes && enMano === 'luzNegra') setTimeout(() => api.mensaje('Enciendes la <b>luz negra</b>. Todo se tiñe de violeta… Mientras la lleves en la mano verás la tinta invisible. Las puertas y escaleras se pueden usar sin soltarla.'), 0);
  sombras = Math.max(sombras, 2);
  actualizarSalas();
  primerRender = false;
}

/* ======================================================================
 * Visor 3D de la caja rompecabezas (en la mano)
 * ==================================================================== */
function visorCaja(c, api) {
  const cont = c.querySelector('#visor');
  const est = c.querySelector('#visor-estado');
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  cont.appendChild(r.domElement);
  const esc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, 4 / 3, 0.1, 20);
  cam.position.set(0, 0.4, 3.2); cam.lookAt(0, 0, 0);
  esc.add(new THREE.HemisphereLight('#fff1d8', '#3a2a40', 1.4));
  const dl = new THREE.DirectionalLight('#ffe2b0', 2.2); dl.position.set(2, 3, 2); esc.add(dl);
  const dl2 = new THREE.DirectionalLight('#b0c0ff', 0.6); dl2.position.set(-2, -2, -1); esc.add(dl2);

  const mat = (cv) => new THREE.MeshStandardMaterial({ map: textura(cv), roughness: 0.5 });
  const materialesCaja = [
    mat(lienzoCaraCaja('♣', false)), mat(lienzoCaraCaja('♦', true)),
    mat(lienzoCaraCaja('V', false)), mat(lienzoFondoCaja()),
    mat(lienzoCaraCaja('♥', true)), mat(lienzoCaraCaja('♠', false)),
  ];
  const grupo = new THREE.Group(); esc.add(grupo);
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 1.2), materialesCaja); grupo.add(cuerpo);
  const boton = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), new THREE.MeshStandardMaterial({ color: '#c9a24e', metalness: 0.8, roughness: 0.3 }));
  boton.position.set(0.6 * 0.66, -0.37, -0.6 * 0.56); grupo.add(boton);
  const cajon = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.02), new THREE.MeshStandardMaterial({ color: '#3a2214', roughness: 0.7 }));
  cajon.position.set(0, -0.12, 0.6); cajon.visible = false; grupo.add(cajon);
  const fusible = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 16), new THREE.MeshStandardMaterial({ color: '#d8cfb8', roughness: 0.4 }));
  fusible.rotation.z = Math.PI / 2; fusible.position.set(0, -0.12, 0.62); fusible.visible = false; grupo.add(fusible);
  grupo.rotation.set(0.35, -0.6, 0);

  let abierto = false, salida = 0;
  const ray = new THREE.Raycaster();
  let arr = null;
  const cv = r.domElement;
  cv.addEventListener('pointerdown', (e) => { arr = { x: e.clientX, y: e.clientY, mov: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => {
    if (!arr) return;
    const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) arr.mov = true;
    grupo.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), dx * 0.01);
    grupo.rotateOnWorldAxis(new THREE.Vector3(1, 0, 0), dy * 0.01);
    arr.x = e.clientX; arr.y = e.clientY;
  });
  cv.addEventListener('pointerup', (e) => {
    const clic = arr && !arr.mov; arr = null;
    if (!clic || abierto) return;
    const rect = cv.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1), cam);
    const hit = ray.intersectObjects([cuerpo, boton])[0];
    if (!hit) return;
    if (hit.object === boton) {
      abierto = true;
      api.sonido('exito');
      est.innerHTML = '¡Clic! Un cajoncito secreto se desliza por un lateral. Dentro hay una llave grande.';
      setTimeout(() => {
        api.set('cajaAbierta');
        api.quitar('caja');
        api.anadir('llaveEscenario');
        api.mensaje('La caja rompecabezas se abre por fin. Dentro hay una <b>llave grande</b> con una etiqueta: «Escenario».');
      }, 1200);
    } else {
      api.sonido('madera');
      est.textContent = 'Toc, toc. Suena hueca, pero no se abre por ningún lado.';
    }
  });

  const ajustar = () => { const w = cont.clientWidth, h = cont.clientHeight; if (w && h) { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } };
  const ro = new ResizeObserver(ajustar); ro.observe(cont); ajustar();
  r.setAnimationLoop(() => {
    if (abierto && salida < 1) {
      salida = Math.min(1, salida + 0.03);
      cajon.position.z = 0.6 + salida * 0.32; fusible.position.z = 0.62 + salida * 0.32;
      fusible.visible = cajon.visible = true;
    }
    r.render(esc, cam);
  });
  return () => { r.setAnimationLoop(null); ro.disconnect(); r.dispose(); r.forceContextLoss(); };
}

/* ======================================================================
 * Objetos
 * ==================================================================== */
const ico = (svg) => `<svg viewBox="0 0 48 48">${svg}</svg>`;
const objetos = {
  fusible: {
    nombre: 'Fusible',
    descripcion: 'Un fusible de porcelana con casquillos de latón. Bastante antiguo, pero parece en buen estado.',
    icono: ico('<rect x="12" y="18" width="24" height="12" rx="5" fill="#d8cfb8"/><rect x="6" y="20" width="7" height="8" rx="2" fill="#c9a24e"/><rect x="35" y="20" width="7" height="8" rx="2" fill="#c9a24e"/>'),
  },
  diario: {
    nombre: 'Diario de Valtieri',
    descripcion: 'Un cuaderno de tapas negras. La última página está escrita con una letra muy rara.',
    icono: ico('<rect x="10" y="7" width="28" height="34" rx="2" fill="#1a1a1e"/><rect x="13" y="10" width="22" height="28" fill="#efe6cf"/><path d="M17 16h14M17 21h12M17 26h14M17 31h9" stroke="#5a4a3a" stroke-width="2"/>'),
    vista: () => `<div class="pergamino" style="text-align:left"><div style="transform:scaleX(-1)">${TEXTO_DIARIO}</div></div>
      <p class="descripcion centrar">No hay manera de leerlo así… las letras van al revés.</p>`,
  },
  llavePequena: {
    nombre: 'Llave pequeña',
    descripcion: 'Una llave diminuta de hierro, de las de candado. Estaba en el bolsillo de la chaqueta del maniquí.',
    icono: ico('<circle cx="16" cy="24" r="6" fill="none" stroke="#8a8a90" stroke-width="3.5"/><path d="M22 24h16M33 24v5" stroke="#8a8a90" stroke-width="3.5" stroke-linecap="round"/>'),
  },
  caja: {
    nombre: 'Caja rompecabezas',
    descripcion: 'Pesa más de lo que parece y no tiene tapa ni cerradura visibles. Cada cara lleva una incrustación distinta.',
    icono: ico('<path d="M8 18l16-8 16 8v16l-16 8-16-8z" fill="#6b3f22"/><path d="M8 18l16 8 16-8M24 26v16" stroke="#2a160a" stroke-width="2" fill="none"/><text x="15" y="33" font-size="9" fill="#b3121f">♥</text><text x="28" y="33" font-size="9" fill="#111">♠</text>'),
    vista: () => '<div class="visor3d" id="visor"></div><p class="descripcion centrar" id="visor-estado">Arrastra para girarla en la mano. Pulsa sobre ella para tocarla.</p>',
    alMontar: (c, api) => visorCaja(c, api),
  },
  llaveEscenario: {
    nombre: 'Llave del escenario',
    descripcion: 'Una llave grande de hierro con una etiqueta de cartón: «Escenario».',
    icono: ico('<circle cx="13" cy="24" r="8" fill="none" stroke="#6a6a72" stroke-width="4"/><path d="M21 24h21M36 24v7M41 24v5" stroke="#6a6a72" stroke-width="4" stroke-linecap="round"/><rect x="8" y="34" width="12" height="8" fill="#d8c8a0" transform="rotate(-15 14 38)"/>'),
  },
  manivela: {
    nombre: 'Manivela',
    descripcion: 'Una manivela de hierro con mango de madera, de las que se encajan en un mecanismo grande. Estaba dentro de la caja de la mujer partida.',
    icono: ico('<path d="M10 34h18" stroke="#5a5a60" stroke-width="4" stroke-linecap="round"/><path d="M28 34V16" stroke="#5a5a60" stroke-width="4" stroke-linecap="round"/><rect x="24" y="8" width="8" height="12" rx="3" fill="#7a4a24"/>'),
  },
  varita: {
    nombre: 'Varita',
    descripcion: 'La varita de ébano de Valtieri, con las puntas de marfil. En la empuñadura hay grabada una estrella.',
    icono: ico('<path d="M10 38L38 10" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M10 38l4-4M34 14l4-4" stroke="#efe6cf" stroke-width="5" stroke-linecap="round"/><path d="M36 30l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#d9b66a"/>'),
  },
  llaveCalle: {
    nombre: 'Llave de la calle',
    descripcion: 'Una llave de hierro muy pesada, con una chapa: «Puerta de artistas · Foso».',
    icono: ico('<circle cx="12" cy="24" r="7" fill="none" stroke="#3a3a40" stroke-width="4"/><path d="M19 24h23M35 24v8M41 24v6" stroke="#3a3a40" stroke-width="4" stroke-linecap="round"/>'),
  },
  programa: {
    nombre: 'Programa de mano',
    descripcion: 'El programa del estreno de Valtieri, con un plano del patio de butacas.',
    icono: ico('<rect x="10" y="6" width="28" height="36" rx="2" fill="#efe3c4"/><rect x="14" y="33" width="20" height="5" fill="#7a1420"/><path d="M15 12h18M15 17h18M15 22h18" stroke="#9a2a34" stroke-width="3" stroke-dasharray="3 2"/><text x="20" y="31" font-size="9" fill="#d9a520">★</text>'),
    vista: () => `<img class="vista" style="max-width:420px;margin:0 auto 1rem;display:block" alt="Programa de mano: plano del patio de butacas dibujado desde el escenario, con el escenario abajo y las filas A a F hacia arriba. Una estrella marca una butaca de la fila C." src="${lienzoPrograma(FILAS, POR_FILA, MARCA_PLANO).toDataURL()}">`,
  },
  llavePalco: {
    nombre: 'Llave del palco',
    descripcion: 'Una llave de latón con una borla de terciopelo granate. En la borla, bordado: «Palco».',
    icono: ico('<circle cx="14" cy="22" r="7" fill="none" stroke="#c9a24e" stroke-width="3.5"/><path d="M21 22h17M33 22v6M38 22v4" stroke="#c9a24e" stroke-width="3.5" stroke-linecap="round"/><path d="M10 29l-3 12h8z" fill="#7a1420"/>'),
  },
  prismaticos: {
    nombre: 'Prismáticos de teatro',
    descripcion: 'Unos prismáticos de ópera con cachas de nácar. Con ellos en la mano puedes acercar y alejar la vista con las teclas + y −.',
    icono: ico('<circle cx="15" cy="28" r="9" fill="#1a1a1e" stroke="#c9a24e" stroke-width="2"/><circle cx="33" cy="28" r="9" fill="#1a1a1e" stroke="#c9a24e" stroke-width="2"/><rect x="20" y="16" width="8" height="8" fill="#c9a24e"/><circle cx="15" cy="28" r="4" fill="#4a6a9a"/><circle cx="33" cy="28" r="4" fill="#4a6a9a"/>'),
  },
  luzNegra: {
    nombre: 'Luz negra',
    descripcion: 'Una lamparita de cristal casi negro. Encendida da una luz violeta muy rara.',
    icono: ico('<rect x="18" y="26" width="12" height="16" rx="2" fill="#2a2a30"/><path d="M14 26h20l-4-16H18z" fill="#2a1446"/><circle cx="24" cy="18" r="10" fill="#9a5aff" opacity=".35"/>'),
  },
};

const TEXTO_DIARIO = `<p><b>Último día de ensayos.</b></p>
  <p>Esta noche cierro yo la función, como siempre: nadie sale a escena después del Gabinete.</p>
  <p>Ruiz se ha vuelto a quejar de su taquilla. Le he recordado que él y yo somos los únicos con taquilla de número par, que no se puede pedir más.</p>
  <p>El truco está listo. Cuando el gabinete se abra, ya no estaré dentro. Que me busquen debajo… si saben dónde.</p>
  <p style="text-align:right"><i>— V.</i></p>`;
let atascoHasta = 0;
const OSCURO = 'Está demasiado oscuro: solo la lucecita roja de emergencia alumbra el taller.';
const nota = (titulo, html) => `<div class="pergamino" style="text-align:left"><p style="text-align:center"><b>${titulo}</b></p>${html}</div>`;

/* ======================================================================
 * Interacciones
 * ==================================================================== */
const hotspots = {
  /* ---------- Camerino ---------- */
  escalera: {
    pasaje: true,
    accion: (api) => { mover('escalera'); api.mensaje('Subes a la escalera de la biblioteca. Desde aquí arriba ves cosas que desde el suelo no se ven.'); },
  },
  butaca: {
    pasaje: true,
    accion: (api) => { mover('butaca'); api.mensaje('Te sientas en la butaca de terciopelo rojo. Desde aquí se ve el camerino entero… como lo vería el público.'); },
  },
  fusibleArriba: {
    accion: (api) => {
      if (api.flag('fusibleCogido')) return;
      api.set('fusibleCogido');
      api.anadir('fusible');
      api.mensaje('Encima de la estantería, entre una capa de polvo, alguien escondió un <b>fusible</b> de porcelana.');
    },
  },
  cajaMusica: {
    accion: (api) => {
      if (api.flag('cajaMusica')) return api.mensaje('La bailarina de vestido rosa sigue girando. El fondo de la caja está vacío.');
      api.set('cajaMusica');
      api.sonido('cajaMusica');
      api.mensaje('Giras la llavecita de la caja de música. Se abre la tapa, suena una melodía y una bailarina de vestido rosa empieza a girar. Bonita… y nada más.');
    },
  },
  linterna: {
    accion: (api) => api.mensaje('Una linterna mágica, un proyector antiguo de cristales pintados. Dentro solo quedan los trozos de un cristal roto. Hoy no proyectará nada.'),
  },
  proyeccion: { accion: (api) => api.mensaje('Una mancha de luz en la pared.') },
  puertaTaller: {
    pasaje: true,
    accion: (api) => {
      if (api.flag('puertaTaller')) return api.mensaje('La puerta del taller está abierta.');
      api.teclado({
        titulo: 'Puerta del taller',
        texto: '<p class="descripcion centrar">Un candado de cuatro cifras. Nada más: ni nota, ni pista.</p>',
        correcto: CODIGO_TALLER,
        alAcertar: () => {
          api.set('puertaTaller');
          api.sonido('puerta');
          api.mensaje('El candado cae y la puerta del taller se abre con un chirrido. Dentro está todo a oscuras.');
        },
      });
    },
  },
  baul: {
    usa: ['llavePequena'],
    accion: (api) => {
      if (api.flag('baul')) {
        if (api.flag('cajaCogida')) return api.mensaje('El baúl está vacío, salvo por un forro de terciopelo raído.');
        api.set('cajaCogida');
        api.anadir('caja');
        return api.mensaje('Sacas del baúl una <b>caja rompecabezas</b>. No tiene tapa ni cerradura a la vista.');
      }
      if (api.usando('llavePequena')) {
        api.set('baul');
        api.quitar('llavePequena');
        api.sonido('abrir');
        return api.mensaje('La llavecita gira en el candado y la tapa del baúl se levanta. Dentro hay una caja de madera.');
      }
      api.mensaje('Un baúl de mago, cerrado con un candado pequeño de llave. En la tapa pone «V.».');
    },
  },
  chistera: {
    accion: (api) => api.mensaje('Una chistera sobre un velador. Dentro, ni conejo ni pañuelos: una tarjeta. <i>«Un buen truco solo funciona desde un sitio.»</i>'),
  },
  cartel: {
    accion: (api) => api.abrir('Cartel', `<img class="vista" style="max-width:300px;margin:0 auto 1rem;display:block" alt="Cartel de El Gran Valtieri" src="${lienzoCartel().toDataURL()}"><p class="descripcion">El cartel del último espectáculo de Valtieri. Aquella noche, al terminar «El Gabinete Imposible», el mago desapareció del escenario… y nunca volvió a aparecer.</p>`),
  },
  espejo: {
    usa: ['diario'],
    accion: (api) => {
      if (api.usando('diario')) {
        return api.abrir('El diario, en el espejo', `<div class="pergamino" style="text-align:left">${TEXTO_DIARIO}</div><p class="descripcion centrar">En el espejo, la letra de Valtieri se lee perfectamente.</p>`);
      }
      api.mensaje('Tu reflejo te devuelve la mirada. Detrás de ti, el suelo y el rincón del fondo están salpicados de manchas doradas.');
    },
  },
  escritorio: {
    accion: (api) => {
      if (!api.flag('diario')) { api.set('diario'); api.anadir('diario'); }
      api.abrir('Escritorio', nota('El Heraldo de Madrid · 3 de marzo de 1927', `
        <p><b>EL ILUSIONISTA QUE NO VOLVIÓ</b></p>
        <p>Ningún rastro de Valtieri tras su desaparición en el Teatro Real. La policía ha tomado declaración al regidor, al maquinista y a la acomodadora. Los tres afirman haberle visto hundirse por uno de los <b>escotillones</b> del escenario, pero no se ponen de acuerdo.</p>
        <p>«<i>Uno de los tres miente, y los otros dos dicen la verdad</i>», asegura el comisario, que no ha querido decir quién.</p>`) +
        '<p class="descripcion centrar">Bajo el periódico estaba el <b>diario de Valtieri</b>. Lo tienes en el inventario.</p>');
    },
  },
  estanteria: {
    accion: (api) => api.mensaje('Libros de ilusionismo, perspectiva y mecánica. Arriba del todo, la estantería tiene un reborde alto: desde el suelo no ves qué hay encima.'),
  },
  puertaEscenario: {
    usa: ['llaveEscenario'],
    pasaje: true,
    accion: (api) => {
      if (api.flag('puertaEscenario')) return api.mensaje('La puerta del escenario está abierta.');
      if (api.usando('llaveEscenario')) {
        api.set('puertaEscenario');
        api.quitar('llaveEscenario');
        api.sonido('puerta');
        return api.mensaje('La llave grande gira con esfuerzo. La puerta se abre a la oscuridad de entre bastidores: huele a polvo, cuerda vieja y madera.');
      }
      api.mensaje('Una puerta maciza con una cerradura enorme. En el dintel pone «Escenario».');
    },
  },

  /* ---------- Taller ---------- */
  maniqui: {
    accion: (api) => {
      if (api.flag('llavePequena')) return api.mensaje('El maniquí lleva la chaqueta de Valtieri. Ya has vaciado sus bolsillos.');
      api.set('llavePequena');
      api.anadir('llavePequena');
      api.mensaje(api.flag('luz')
        ? 'El maniquí lleva la chaqueta de escena de Valtieri. En un bolsillo interior encuentras una <b>llave pequeña</b>.'
        : 'A tientas, palpas una figura… ¡es un maniquí con chaqueta! En un bolsillo interior notas algo metálico: una <b>llave pequeña</b>.');
    },
  },
  cuadro: {
    usa: ['fusible'],
    accion: (api) => {
      if (api.flag('luz')) return api.mensaje('Los tres fusibles están en su sitio. La luz del taller funciona.');
      if (api.usando('fusible')) {
        api.set('luz');
        api.quitar('fusible');
        api.sonido('energia');
        return api.mensaje('Encajas el fusible. Un chasquido, un zumbido… y la lámpara del taller se enciende.');
      }
      api.mensaje('Un cuadro eléctrico con la tapa abierta. De los tres fusibles, falta el del centro.');
    },
  },
  banco: {
    accion: (api) => {
      if (!api.flag('luz')) return api.mensaje('Palpas la mesa en la oscuridad: herramientas, virutas, papeles… ' + OSCURO);
      api.abrir('Banco de trabajo', nota('Declaración del maquinista', `
        <p>Yo estaba en mi puesto, junto a la tramoya, cuando el señor Valtieri desapareció.</p>
        <p>Lo que sí puedo jurar es que <b>no usó el escotillón que queda junto a la tramoya</b>: lo tenía delante de las narices y no se movió.</p>
        <p style="text-align:right"><i>— Anselmo, maquinista</i></p>`) + '<p class="descripcion centrar">La declaración está clavada en el banco, entre virutas y un tornillo de banco.</p>');
    },
  },
  tablon: {
    accion: (api) => {
      if (!api.flag('luz')) return api.mensaje('Un tablero de corcho con papeles clavados. ' + OSCURO);
      api.abrir('Tablón de avisos', `<div class="pergamino" style="text-align:left">
        <p><b>TAQUILLAS DE LA COMPAÑÍA:</b> 3 · 5 · 6 · 8. Cada artista tiene la suya y nadie la cambia.</p>
        <p><b>AVISO:</b> la cerradura de la taquilla 3 (la de Lola) sigue rota. Que alguien la arregle.</p>
        <p><b>ALBARÁN:</b> telón nuevo de terciopelo granate, con su vara. Peso total: <b>${PESO_TELON} kg</b>.</p>
        <p><b>ENSAYO GENERAL:</b> jueves, a las 19:27. Puntualidad.</p>
        <p><b>PROHIBIDO</b> fumar entre bastidores. Esto va por ti, Ruiz.</p></div>`);
    },
  },
  pizarra: {
    accion: (api) => {
      if (!api.flag('luz')) return api.mensaje('Una superficie lisa en la pared, con restos de tiza. ' + OSCURO);
      api.abrir('Pizarra', `<img class="vista" alt="Pizarra: la mujer partida en tres, como la ve Valtieri desde bastidores: sol, estrella, luna." src="${lienzoPizarra(DIBUJO_PIZARRA).toDataURL()}"><p class="descripcion">Un boceto con tiza del número de la mujer partida.</p>`);
    },
  },
  armario: {
    accion: (api) => {
      if (api.flag('armario')) return api.mensaje('El armario de la compañía está abierto: capas, pañuelos de colores y palomas de trapo.');
      if (!api.flag('luz')) return api.mensaje('Un mueble alto. Notas un candado de ruedas, pero no ves los números. ' + OSCURO);
      api.teclado({
        titulo: 'Armario de la compañía',
        texto: '<p class="descripcion centrar">Un candado de cuatro cifras. Grabado en la puerta: <i>«Nuestras taquillas, en el orden en que salimos a escena.»</i></p>',
        correcto: CODIGO_TAQUILLAS,
        alAcertar: () => {
          api.set('armario');
          api.anadir('varita');
          api.mensaje('El candado se abre. Entre capas y pañuelos de colores encuentras la <b>varita</b> de Valtieri.');
        },
      });
    },
  },
  sierra: {
    accion: (api) => {
      if (api.flag('sierra')) return api.mensaje('La caja de la mujer partida está abierta y vacía.');
      if (!api.flag('luz')) return api.mensaje('Algo largo sobre unos caballetes, con tres partes que giran. ' + OSCURO);
      api.diales({
        titulo: 'La mujer partida',
        texto: '<p class="descripcion centrar">Tres secciones giratorias, cada una con un símbolo. Una placa de latón: <i>«Colóquense como las ve el respetable.»</i></p>',
        opciones: SIMBOLOS.map((s) => ({ id: s.id, nombre: s.nombre, html: `<span class="glifo">${s.g}</span>` })),
        correcto: ORDEN_SIERRA,
        boton: 'Probar',
        error: 'Las secciones giran en vacío. No ocurre nada.',
        alAcertar: () => {
          api.set('sierra');
          api.anadir('manivela');
          api.mensaje('La sección del centro se abre. Dentro hay una <b>manivela</b> de hierro, grande, de algún mecanismo pesado.');
        },
      });
    },
  },

  /* ---------- Escenario ---------- */
  telon: {
    accion: (api) => api.mensaje(api.flag('telon') ? 'El telón está arriba.' : 'Un telón de terciopelo, pesadísimo. No se mueve ni un centímetro a mano.'),
  },
  tramoya: {
    accion: (api) => api.mensaje('Seis cuerdas de colores que suben a las varas del telar: luces, bambalinas, decorados. Tiras de una y algo se mueve allá arriba, en la oscuridad. Ninguna es la del telón: el telón va con contrapeso.'),
  },
  sacosTelon: {
    accion: (api) => api.mensaje(`Sacos de lastre para los contrapesos, cada uno con su peso pintado: ${SACOS.filter((k) => !(api.flag('telon') && SACOS_BUENOS.includes(k))).map((k) => k + ' kg').join(', ')}.`),
  },
  contrapesoTelon: {
    usa: ['manivela'],
    accion: (api) => {
      if (api.flag('telon')) return api.mensaje('El contrapeso está cargado y el telón, arriba.');
      if (api.usando('manivela')) {
        api.set('freno');
        api.quitar('manivela');
        api.sonido('madera');
        return api.mensaje('Encajas la manivela en el casquillo del freno. Ahora podrías soltar el freno… si el contrapeso pesara lo justo.');
      }
      if (!api.flag('freno')) return api.mensaje('El carro del contrapeso del telón: unos ladrillos de hierro y dos ganchos vacíos. El freno no tiene manivela: falta la pieza que lo suelta.');
      api.abrir('Contrapeso del telón', `
        <p class="descripcion centrar">En el carro ya hay unos ladrillos de hierro y quedan <b>dos ganchos</b> libres. Una placa: <i>«El contrapeso debe pesar exactamente lo mismo que el telón.»</i></p>
        <p class="descripcion centrar">Elige qué sacos cuelgas (como mucho dos) y suelta el freno.</p>
        <div class="centrar" id="sacos" style="display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin:1rem 0">
          ${SACOS.map((k) => `<button type="button" class="btn-mini" data-kg="${k}" aria-pressed="false">${k} kg</button>`).join('')}
        </div>
        <div class="centrar"><button type="button" class="btn" id="soltar">Soltar el freno</button></div>
        <p class="descripcion centrar" id="estado-sacos" aria-live="polite"></p>`, (c) => {
        const elegidos = new Set();
        const est = c.querySelector('#estado-sacos');
        c.querySelectorAll('[data-kg]').forEach((b) => {
          b.onclick = () => {
            const k = +b.dataset.kg;
            if (elegidos.has(k)) elegidos.delete(k);
            else if (elegidos.size < 2) elegidos.add(k);
            else { est.textContent = 'Solo hay dos ganchos.'; return; }
            c.querySelectorAll('[data-kg]').forEach((x) => { const on = elegidos.has(+x.dataset.kg); x.setAttribute('aria-pressed', on); x.classList.toggle('activo', on); x.style.outline = on ? '2px solid var(--oro-2)' : ''; });
            est.textContent = '';
            api.sonido('tecla');
          };
        });
        c.querySelector('#soltar').onclick = () => {
          const total = LADRILLOS * 10 + [...elegidos].reduce((a, b) => a + b, 0);
          if (total === PESO_TELON) {
            api.sonido('compuerta');
            est.textContent = 'El contrapeso baja suave… y el telón sube.';
            setTimeout(() => {
              api.cerrar();
              api.set('telon');
              api.mensaje('El carro baja despacio y el telón se eleva como una pluma. Al otro lado, un foco ilumina el <b>Gabinete Imposible</b> de Valtieri, y más allá, el patio de butacas vacío.');
            }, 900);
          } else if (total < PESO_TELON) {
            api.sonido('error');
            est.textContent = 'Sueltas el freno y… nada. El telón ni se inmuta: el contrapeso se queda corto.';
          } else {
            api.sonido('error');
            est.textContent = '¡El carro cae de golpe y el telón sale disparado hacia arriba! Echas el freno a tiempo y vuelve a bajar. Demasiado peso.';
          }
        };
      });
    },
  },
  atril: {
    accion: (api) => api.abrir('Atril del regidor', nota('Parte del regidor, noche del 2 de marzo', `
      <p>22:41. Final del Gabinete Imposible. Las puertas se cierran con el señor Valtieri dentro.</p>
      <p>22:42. Lo veo salir por detrás y hundirse en el escotillón que hay <b>justo delante del gabinete</b>. Lo juraría ante quien sea.</p>
      <p>22:43. Se abren las puertas: gabinete vacío. Ovación.</p>
      <p style="text-align:right"><i>— Tomás, regidor</i></p>`)),
  },
  baulVestuario: {
    accion: (api) => {
      if (api.flag('programa')) return api.mensaje('El baúl de vestuario: capas, un tutú rosa, un traje de lentejuelas y el muñeco de un ventrílocuo, que te mira sin parpadear.');
      api.set('programa');
      api.anadir('programa');
      api.mensaje('Revuelves el baúl de vestuario: un tutú rosa, un traje de lentejuelas, el muñeco de un ventrílocuo… y, en el fondo, un <b>programa de mano</b> con un plano del patio.');
    },
  },
  panelEscotillones: {
    accion: (api) => {
      if (api.flag('escotillon')) return api.mensaje('La palanca II está echada: el escotillón de en medio sigue abierto.');
      const espera = Math.ceil((atascoHasta - Date.now()) / 1000);
      if (espera > 0) return api.mensaje(`El panel sigue atascado: el muelle tarda en rearmarse. Espera unos ${espera} segundos.`);
      api.abrir('Panel de los escotillones', `
        <p class="descripcion centrar">Tres palancas, una por escotillón. Una chapa: <i>«Abrir solo con el escenario despejado. El muelle tarda un minuto en rearmarse.»</i></p>
        <div class="centrar" style="display:flex;gap:.8rem;justify-content:center;margin:1rem 0">
          ${['I', 'II', 'III'].map((n, i) => `<button type="button" class="btn" data-esc="${i}">Palanca ${n}</button>`).join('')}
        </div>`, (c) => {
        c.querySelectorAll('[data-esc]').forEach((b) => {
          b.onclick = () => {
            const i = +b.dataset.esc;
            api.cerrar();
            if (!api.flag('telon')) { api.sonido('error'); return api.mensaje('Con el telón bajado, las palancas no ceden: hay un seguro que solo se quita con el escenario despejado.'); }
            if (i === ESCOTILLON_BUENO) {
              api.set('escotillon');
              api.sonido('compuerta');
              return api.mensaje('Tiras de la palanca II. Un golpe seco en el escenario: el escotillón de en medio se abre. Por él asoma una escalera de mano que baja al foso.');
            }
            atascoHasta = Date.now() + 60000;
            api.set('escotillonFalso', i + 1);
            api.sonido('compuerta');
            api.mensaje(`Tiras de la palanca ${['I', 'II', 'III'][i]}. El escotillón se abre… y debajo solo hay un cajón de un palmo, lleno de serrín. Se cierra solo con un chasquido y el panel se queda atascado.`);
          };
        });
      });
    },
  },
  escotillon0: { accion: (api) => api.mensaje('El escotillón I. Una trampilla del escenario que se acciona desde el panel de la tramoya.') },
  escotillon1: {
    pasaje: true,
    accion: (api) => {
      if (!api.flag('escotillon')) return api.mensaje('El escotillón II, justo delante del gabinete. Se acciona desde el panel de la tramoya.');
      teletransportar(2.5, -9.95, SUELO.foso, Math.PI, -0.05);
      api.mensaje('Bajas por la escalera de mano al <b>foso</b>, bajo el escenario. Huele a humedad y a serrín.');
    },
  },
  escotillon2: { accion: (api) => api.mensaje('El escotillón III, el más cercano a la tramoya. Se acciona desde el panel.') },
  gabinete: {
    usa: ['varita'],
    accion: (api) => {
      if (!api.flag('gabinete')) {
        if (api.usando('varita')) {
          api.set('gabinete');
          api.quitar('varita');
          api.anadir('llaveCalle');
          api.sonido('exito');
          return api.mensaje('Das un toque de varita en la estrella de la puerta. Las puertas del gabinete se abren solas. Dentro no hay nadie… solo una <b>llave de hierro</b> colgada de un clavo: «Puerta de artistas · Foso».');
        }
        return api.mensaje('El Gabinete Imposible: un armario lacado en negro con estrellas doradas. No tiene cerradura… ni pomo.');
      }
      api.mensaje('El gabinete está vacío. El suelo de dentro es macizo: por aquí no se escapó nadie.');
    },
  },
  salida: {
    accion: (api) => api.mensaje('La salida de artistas está cerrada con cadenas y tapiada desde fuera. Por aquí no se sale.'),
  },

  /* ---------- Foso ---------- */
  escalaFoso: {
    pasaje: true,
    accion: (api) => { teletransportar(1.5, -10.45, 0, Math.PI / 2, -0.1); api.mensaje('Subes por la escalera de mano y sales al escenario por el escotillón.'); },
  },
  colchon: {
    accion: (api) => api.mensaje('Un colchón viejo, justo debajo del gabinete. ¿Para qué querría nadie un colchón aquí, si el gabinete no tiene trampilla?'),
  },
  sacoFoso: {
    accion: (api) => api.mensaje('Un saco de arena con un número pintado. Son de un decorado antiguo y cuelgan de cualquier manera.'),
  },
  mesaRegidor: {
    accion: (api) => api.mensaje('La mesa del regidor del foso, con su lámpara verde y el libro de órdenes abierto: «Cue 14: escotillón. Cue 15: aplausos.» Nada más.'),
  },
  puertaOrquesta: {
    pasaje: true,
    accion: (api) => {
      if (!api.flag('puertaOrquesta')) { api.set('puertaOrquesta'); api.sonido('puerta'); }
      teletransportar(6.3, -11.7, SUELO.patio, 0, 0.05);
      api.mensaje('Descorres el cerrojo de la portezuela, subes unos peldaños y sales al <b>patio de butacas</b>.');
    },
  },
  puertaCalle: {
    usa: ['llaveCalle'],
    accion: (api) => {
      if (api.usando('llaveCalle')) {
        api.set('cerraduraCalle');
        api.quitar('llaveCalle');
        api.sonido('abrir');
        return api.mensaje('La llave pesada gira en la cerradura: clac. Queda el candado de siete letras.');
      }
      if (!api.flag('cerraduraCalle')) return api.mensaje('Una puerta de hierro con cadenas: una <b>cerradura</b> grande y un candado de <b>siete ruedas de letras</b>. Hacen falta las dos cosas.');
      api.clave({
        titulo: 'Puerta de la calle',
        texto: '<p class="descripcion centrar">La cerradura ya está abierta. Queda el candado de <b>siete ruedas de letras</b>. Una placa: <i>«Solo sale el artista que conoce la palabra.»</i></p>',
        correcto: PALABRA,
        max: 7,
        placeholder: '7 letras',
        etiqueta: 'Palabra de siete letras',
        boton: 'Abrir',
        error: 'Las ruedas no encajan. El candado sigue cerrado.',
        exito: '¡El candado se abre!',
        alAcertar: () => {
          api.set('calle');
          api.sonido('puerta');
          api.mensaje('Las siete ruedas encajan, las cadenas caen y la puerta de hierro se abre a un callejón.');
          api.ganar();
        },
      });
    },
  },

  /* ---------- Patio de butacas ---------- */
  puertaFosoPatio: {
    pasaje: true,
    accion: (api) => {
      if (!api.flag('puertaOrquesta')) return api.mensaje('Una portezuela baja en el frente del escenario, la de los músicos. Está cerrada por dentro.');
      teletransportar(6.3, -10.3, SUELO.foso, Math.PI, -0.05);
      api.mensaje('Te agachas, bajas los peldaños y vuelves al foso.');
    },
  },
  taburete: {
    accion: (api) => api.abrir('Taburete de la acomodadora', nota('Declaración de la acomodadora', `
      <p>Yo estaba de pie en el pasillo, a la altura de la fila C, mirando al escenario como siempre.</p>
      <p>Lo vi clarísimo: el señor Valtieri se hundió por el escotillón que me quedaba <b>a la izquierda</b>. Ni el del centro ni el otro: ese.</p>
      <p style="text-align:right"><i>— Remedios, acomodadora</i></p>`)),
  },
  butacas: {
    accion: (api) => {
      const b = butacaApuntada;
      if (!b) return api.mensaje('Butacas de terciopelo rojo, numeradas.');
      const nombre = `fila ${FILAS[b.fila]}, butaca ${b.num}`;
      if (b.fila === BUTACA.fila && b.num === BUTACA.num) {
        if (api.flag('llavePalco')) return api.mensaje(`La butaca de la ${nombre}. Ya has mirado bajo su cojín.`);
        api.set('llavePalco');
        api.anadir('llavePalco');
        return api.mensaje(`Levantas el cojín de la ${nombre}… Debajo hay una <b>llave de latón</b> con una borla granate: «Palco».`);
      }
      api.mensaje(`Levantas el cojín de la ${nombre}: polvo, un caramelo de menta de 1927 y nada más.`);
    },
  },
  puertaPalco: {
    usa: ['llavePalco'],
    pasaje: true,
    accion: (api) => {
      if (!api.flag('palco')) {
        if (api.usando('llavePalco')) {
          api.set('palco');
          api.quitar('llavePalco');
          api.sonido('abrir');
          return api.mensaje('La llave de la borla abre la puerta del palco. Detrás, una escalera de caracol sube en penumbra.');
        }
        return api.mensaje('Una puerta estrecha con un rótulo dorado: «Palco». Cerrada con llave.');
      }
      teletransportar(6.9, -17.8, SUELO.palco, 2.36, -0.12);
      api.mensaje('Subes la escalera de caracol hasta el <b>palco</b> de Valtieri.');
    },
  },

  /* ---------- Palco ---------- */
  bajarPalco: {
    pasaje: true,
    accion: (api) => { teletransportar(7.3, -19.45, SUELO.patio, Math.PI / 2, -0.05); api.mensaje('Bajas la escalera de caracol y vuelves al patio de butacas.'); },
  },
  sillonPalco: {
    accion: (api) => api.mensaje('Un sillón de terciopelo, gastado en los brazos. En el respaldo hay bordada una inicial: «M.».'),
  },
  tarjetaPalco: {
    accion: (api) => api.abrir('Tarjeta', '<div class="pergamino"><p>Querida mamá:</p><p>Tú siempre mirabas hacia arriba antes que nadie. Ahí arriba te dejé algo escrito, en pequeñito, solo para tus ojos.</p><p style="text-align:right"><i>— V.</i></p></div>'),
  },
  prismaticos: {
    accion: (api) => {
      if (api.flag('prismaticos')) return;
      api.set('prismaticos');
      api.anadir('prismaticos');
      api.mensaje('Coges unos <b>prismáticos de teatro</b> con cachas de nácar.');
    },
  },
  joyero: {
    accion: (api) => {
      if (api.flag('joyero')) return api.mensaje('El joyero está abierto y vacío, salvo por un forro de seda morada.');
      api.teclado({
        titulo: 'Joyero',
        texto: '<p class="descripcion centrar">Un joyero lacado con una cerradura de cuatro cifras. En la tapa, una «V» de nácar.</p>',
        correcto: CODIGO_JOYERO,
        alAcertar: () => {
          api.set('joyero');
          api.anadir('luzNegra');
          api.sonido('abrir');
          api.mensaje('El joyero se abre. Dentro, sobre seda morada, hay una lamparita de cristal oscuro: una <b>luz negra</b>.');
        },
      });
    },
  },
};

/* ======================================================================
 * Pistas por etapas (varios hilos abiertos a la vez)
 * ==================================================================== */
const etapas = [
  {
    id: 'taller', hecho: (a) => a.flag('puertaTaller'),
    pistas: [
      'La tarjeta de la chistera dice que un truco solo funciona desde un sitio. ¿Desde dónde mira el público?',
      'Las manchas doradas del suelo no son casualidad. Siéntate en la butaca roja y mira hacia ellas.',
      'Desde la butaca, las manchas forman el número <b>4072</b>: es el candado del taller.',
    ],
  },
  {
    id: 'fusible', hecho: (a) => a.flag('fusibleCogido'),
    pistas: [
      'Hay sitios del camerino que no se ven desde el suelo.',
      'Súbete a la escalera de la biblioteca (círculo dorado) y mira encima de la estantería.',
    ],
  },
  {
    id: 'llavePequena', hecho: (a) => a.flag('llavePequena'), disponible: (a) => a.flag('puertaTaller'),
    pistas: ['A oscuras también se puede registrar algo. Al fondo del taller hay una figura con chaqueta.'],
  },
  {
    id: 'luz', hecho: (a) => a.flag('luz'), disponible: (a) => a.flag('puertaTaller') && a.flag('fusibleCogido'),
    pistas: ['En el taller, junto a la puerta, hay un cuadro eléctrico al que le falta un fusible.'],
  },
  {
    id: 'caja', hecho: (a) => a.flag('cajaAbierta'), disponible: (a) => a.flag('llavePequena'),
    pistas: [
      'La llave pequeña es de un candado del camerino.',
      'Abre el baúl y examina la caja rompecabezas desde el inventario (E). Gírala arrastrando y mírala por todas sus caras, también por debajo.',
      'En la base hay un botón de latón dentro de un círculo grabado. Púlsalo.',
    ],
  },
  {
    id: 'escenario', hecho: (a) => a.flag('puertaEscenario'), disponible: (a) => a.flag('cajaAbierta'),
    pistas: ['La llave grande dice «Escenario». La puerta del fondo del camerino lleva ese nombre.'],
  },
  {
    id: 'armario', hecho: (a) => a.flag('armario'), disponible: (a) => a.flag('luz'),
    pistas: [
      'El armario del taller pide las taquillas de la compañía en el orden en que salían a escena. Es un problema de lógica: reúne todos los datos antes de probar.',
      'Los datos están en el tablón del taller, en el diario de Valtieri (léelo en el espejo del camerino) y en los cuatro carteles de la compañía: camerino, taller y dos entre bastidores.',
      'Orden: Marga abre (cartel), Valtieri cierra (diario) y Ruiz sale justo antes que Lola (cartel). Taquillas: Lola la 3 (tablón); Ruiz y Valtieri las pares, Ruiz la más baja (diario y cartel de Valtieri); Marga la 5.',
      'Marga 5, Ruiz 6, Lola 3, Valtieri 8: <b>5638</b>.',
    ],
  },
  {
    id: 'sierra', hecho: (a) => a.flag('sierra'), disponible: (a) => a.flag('luz'),
    pistas: [
      'La caja de la mujer partida pide los símbolos «como los ve el respetable». La pizarra los dibuja desde otro sitio.',
      'La pizarra está dibujada desde bastidores. El público está enfrente: ve el número al revés, de derecha a izquierda.',
      'Luna, estrella, sol.',
    ],
  },
  {
    id: 'telon', hecho: (a) => a.flag('telon'), disponible: (a) => a.flag('puertaEscenario'),
    pistas: [
      'El telón no va con las cuerdas: va con el carro de contrapeso de la pared de la tramoya. Su freno necesita una manivela.',
      'La manivela está en la caja de la mujer partida, en el taller. Después, el contrapeso debe pesar lo mismo que el telón: el peso del telón está en un albarán del taller.',
      'El telón pesa 95 kg. Cuenta los ladrillos del carro: hay 3 de 10 kg. Te faltan 65 kg con dos sacos.',
      'Cuelga los sacos de <b>25 y 40 kg</b>.',
    ],
  },
  {
    id: 'gabinete', hecho: (a) => a.flag('gabinete'), disponible: (a) => a.flag('telon') && a.flag('armario'),
    pistas: ['El gabinete no tiene pomo. ¿Con qué abre un mago sus trucos?', 'Usa la varita en el gabinete.'],
  },
  {
    id: 'escotillon', hecho: (a) => a.flag('escotillon'), disponible: (a) => a.flag('telon'),
    pistas: [
      'El periódico del escritorio dice que hay tres testigos y que uno miente. Busca sus declaraciones: una entre bastidores, otra en el taller y otra en el patio.',
      'Regidor: el escotillón de delante del gabinete (II). Maquinista: no el de la tramoya (no el III). Acomodadora: el de su izquierda, mirando al escenario desde el patio (el III). Prueba cada posibilidad y mira cuántos mienten.',
      'Si fuera el II, solo mentiría la acomodadora. Tira de la <b>palanca II</b>.',
    ],
  },
  {
    id: 'butaca', hecho: (a) => a.flag('llavePalco'), disponible: (a) => a.flag('programa') && a.flag('telon'),
    pistas: [
      'El programa de mano marca una butaca con una estrella. Fíjate desde dónde está dibujado el plano.',
      'El plano está dibujado desde el escenario, mirando al público: la izquierda del dibujo es la derecha de quien se sienta. Los números reales están pintados en el suelo, delante de la fila A.',
      'Es la <b>fila C, butaca 9</b>.',
    ],
  },
  {
    id: 'palco', hecho: (a) => a.flag('palco'), disponible: (a) => a.flag('llavePalco'),
    pistas: ['La puerta del palco está al fondo del patio, en la pared de la izquierda si miras al escenario.'],
  },
  {
    id: 'joyero', hecho: (a) => a.flag('joyero'), disponible: (a) => a.flag('palco'),
    pistas: [
      'La tarjeta del palco habla de algo escrito arriba, en pequeñito.',
      'Sobre el escenario cuelga la bambalina. En su frente hay una plaquita diminuta: llévate los prismáticos a los ojos y acerca la vista con la tecla +.',
      'La plaquita dice <b>5318</b>.',
    ],
  },
  {
    id: 'final', hecho: () => false, disponible: (a) => a.flag('escotillon'),
    pistas: [
      'La puerta de la calle está en el foso y tiene dos cierres: una cerradura y un candado de letras.',
      'La llave está dentro del gabinete, que se abre con la varita. La palabra no está escrita en ningún sitio… a la vista. Prueba la luz del joyero del palco.',
      'Con la luz negra en la mano aparecen 7 letras numeradas por todo el teatro: <b>ESFINGE</b>.',
    ],
  },
];

CARTELES.forEach((c, i) => {
  hotspots['cartel' + i] = {
    accion: (api) => api.abrir('Cartel de la compañía: ' + c.nombre,
      `<img class="vista" style="max-width:300px;margin:0 auto 1rem;display:block" alt="Cartel de ${c.nombre}, ${c.oficio}. ${c.lema.replace(/\n/g, ' ')}${c.nota ? '. Nota a lápiz: ' + c.nota.replace(/\n/g, ' ') : ''}" src="${imgCartel(c)}">`),
  };
});

window.SALA = {
  id: 'gabinete',
  version: 4,
  premium: true,
  titulo: 'El Gabinete del Ilusionista',
  subtitulo: 'Sala premium 3D · 90 minutos · Dificultad muy difícil',
  duracion: 90 * 60,
  tresEstrellas: 50 * 60,
  ambiente: 'gabinete',
  sonidoFinal: 'puerta',
  montar,
  alRender,
  alReiniciar: () => { if (camara) colocar(INICIO.pos[0], INICIO.pos[2], 0, anguloHacia(INICIO.pos, INICIO.mira).yaw, anguloHacia(INICIO.pos, INICIO.mira).pitch); },
  objetos,
  hotspots,
  etapas,
  intro: `<p>Madrid, 1927. <b>El Gran Valtieri</b> desapareció del escenario al terminar su número más famoso, «El Gabinete Imposible». Nadie ha vuelto a entrar en su camerino… hasta esta noche.</p>
          <p>La puerta se ha cerrado a tu espalda. Tienes <b>90 minutos</b> antes de que llegue el primer acomodador. Aquí nada es lo que parece, y la salida no está donde crees: el teatro entero es la sala.</p>
          <p><b>Sala en 3D:</b> haz clic en la escena y la cámara seguirá a tu ratón. Anda con las <b>flechas</b> (o WASD), haz clic para usar lo que tengas delante gira la <b>rueda del ratón</b> (o pulsa <b>1-6</b>) para cambiar el objeto que llevas en la mano y <b>E</b> para examinarlo. Con <b>Esc</b> sueltas el ratón.</p>`,
  mensajeInicial: 'La puerta del camerino se cierra sola. Huele a polvo de escenario y a cera de vela. Haz clic en la escena para mirar alrededor con el ratón.',
  textoFinal: '<p>Sales al callejón por la puerta de artistas del foso. Así desapareció Valtieri: no por arte de magia, sino por un escotillón, un buen ensayo y una palabra que solo él conocía. ESFINGE: el truco de la cabeza sin cuerpo, el que nunca llegó a estrenar. Detrás de ti, el teatro sigue en silencio.</p>',
};

Motor.iniciar(window.SALA);
