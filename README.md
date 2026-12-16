# Cerrojo · Escape rooms online

Web estática (HTML + CSS + JS, sin dependencias ni compilación).

## Estructura

```
index.html                  Portada y catálogo de salas
css/base.css                Estilos comunes
css/juego.css               Estilos de la pantalla de juego
js/motor.js                 Motor reutilizable (inventario, modales, teclados, pistas, cronómetro, guardado)
salas/<sala>/index.html     Página de la sala (plantilla idéntica en todas)
salas/<sala>/sala.js        Escena, objetos, puzles y pistas
  observatorio/             Sala 1 · gratis · 15 min · fácil
  botica/                   Sala 2 · gratis · 15 min · fácil
  expreso/                  Sala 3 · gratis · 15 min · fácil
  laboratorio/              Sala 4 · gratis · 15 min · fácil
```

## Piezas del motor disponibles para las salas

`api.teclado` (código numérico), `api.clave` (palabra), `api.diales` (símbolos giratorios),
`api.secuencia` (botones en orden), `api.abrir` (vista libre), objetos que se usan en la escena
(`usa: [...]`) y objetos que se combinan entre sí (`combinar(a, b, api)`).

## Salas premium (provisional)

Ahora mismo las cuatro salas son gratuitas. Las futuras salas con `premium: true` mostrarán un aviso de bloqueo. Para probarlas, ábrelas con `?prueba`
(por ejemplo `/salas/botica/?prueba`); el acceso queda guardado en ese navegador.
**Esto no es una protección real**: cualquiera puede leer el código. Antes de cobrar hay que servir
las salas premium desde un servidor, solo a usuarios que las hayan comprado.

## Probar en local

```
python -m http.server 8123
```

y abrir http://localhost:8123

## Crear una sala nueva

Copia `salas/observatorio/`, cambia `id`, `escena`, `objetos`, `hotspots` y `etapas` en `sala.js`
y añade su tarjeta en `index.html`. El motor no cambia.

## Soluciones (spoiler)

**Observatorio:**

Reloj 10:25 → cajón `1025` → libros Casiopea, Lira, Orión, Cisne → lente en el telescopio →
caja fuerte `7294` → llave en el armario → linterna UV en el cuadro → pomo en la puerta →
diales luna, estrella, sol.

**Botica:** balanza IV·I·VII → cajón `417` → yesquero en la chimenea · vidriera + recetario →
cofre Saturno, Marte, Sol, Luna → caldero Sal, Sal, Azufre ×3, Mercurio → frasco en el caldero →
tarro «Pulvis Oblivionis» → combinar elixir + pergamino → puerta `AZOTH`.

**Expreso:** abrigo → billete → maleta `7314` → destornillador en la rejilla → llave triangular en
la caja del revisor → lámpara en Morse `NOCHE` → horario → freno `2240` (salida del tren 407).

**Laboratorio:** pizarra 19 → interruptores 16 + 2 + 1 → grabadora + microscopio → taquilla `3725`
→ terminal `libarra` / `kepler` → tarjeta en la puerta → verde, azul, rojo, amarillo.

## Próximos pasos

- **Modo equipo:** el progreso ya vive en un único objeto `estado` serializable; basta con
  sincronizarlo por WebSockets (o Firebase/Supabase Realtime) entre los jugadores de una partida.
- **Salas de pago:** cuentas de usuario + pasarela (p. ej. Stripe Checkout) y servir las salas
  premium solo a quien las haya comprado (desde un servidor, no como archivos públicos).


## Sala premium 3D: El Gabinete del Ilusionista (`salas/gabinete/`)

- 90 min, muy difícil, 3 estrellas por debajo de 50 min. Seis estancias: camerino, taller, escenario, foso, patio de butacas y palco. Cada una es un grupo de Three.js y solo se dibujan las que se ven desde donde estás.
- Rendimiento: las sombras solo se recalculan cuando algo se mueve, la resolución baja sola si el equipo no llega a ~35 imágenes por segundo, las butacas son mallas instanciadas y los shaders de cada combinación de habitaciones se precompilan al cargar (`precalentar()`).
- Suelos a distintas alturas: cada zona de `zonas()` lleva su altura (o una función, para la escalerilla). Los saltos entre estancias que no se recorren andando usan `teletransportar()` con un fundido. Los hotspots con `pasaje: true` se usan sin soltar el objeto de la mano.
- Three.js copiado en `js/vendor/three/` (licencia MIT), sin build. `sala.js` es un módulo ES y arranca él mismo `Motor.iniciar`; las texturas pintadas por código están en `texturas.js`.
- El motor admite `sala.montar(ctx)` en lugar de `sala.escena` (SVG), `sala.alRender(api)` para reflejar el estado en 3D y `sala.version` (si cambia, se descartan las partidas guardadas antiguas).
- Controles: clic en la escena para capturar el ratón (la cámara sigue al ratón), clic para usar, flechas/WASD para andar, rueda del ratón o 1-6 para cambiar el objeto en la mano, E para examinarlo, + y − para el zoom (con prismáticos, mucho más), Esc para soltar el ratón. En pantallas táctiles, o si el navegador no permite capturar el ratón, se mira arrastrando.
- Choques: `OBSTACULOS` y `zonas()` en `sala.js`. La zona de la butaca está bloqueada a pie para que el código solo se lea sentado.

Solución:
1. Camerino: subir a la escalera → manivela encima de la estantería → caja de música → cristal pintado → linterna mágica → proyección ♥ ♣ ♠ ♦.
2. Puerta del taller: corazones, tréboles, picas, diamantes.
3. Taller (a oscuras): bolsillo del maniquí → llave pequeña.
4. Camerino: llave pequeña en el baúl → caja rompecabezas → girarla y pulsar el botón de la base → fusible.
5. Taller: fusible en el cuadro eléctrico → luz. Coger la barra del tornillo de banco.
6. Camerino: sentarse en la butaca → las manchas forman 4072. Taller: armario 4072 → varita.
7. Taller: pizarra (☀ ★ ☾ desde bastidores) al revés → caja de la mujer partida: luna, estrella, sol → llave del escenario + guion.
8. Camerino: llave en la puerta del escenario.
9. Escenario: los carteles «El Gran Final» marcan cada tirón (I butaca roja y IV vela amarilla en el escenario, II lámpara verde en el taller, III bailarina rosa en el camerino) → cuerdas roja, verde, rosa, amarilla → sube el telón.
10. Varita en el gabinete; barra en la palanca de la trampilla; entrar en el gabinete → caes al foso (la trampilla se cierra).
11. Foso: los sacos de contrapeso, del que cuelga más arriba al más bajo: 2, 7, 9, 4 → portezuela 2794 → patio de butacas.
12. Foso: mesa del regidor → programa de mano con la butaca marcada (fila C, butaca 9).
13. Patio: butaca C-9 (números en el suelo delante de la fila A; letras de fila en los pasillos) → llave del palco → puerta del palco, al fondo a la izquierda mirando al escenario.
14. Palco: la tarjeta habla de «lo que cuelga sobre el escenario»; con los prismáticos en la mano se lee la plaquita de la bambalina: 5318 → joyero → luz negra.
15. Con la luz negra en la mano aparecen 7 letras: E1 techo del camerino, S2 suelo del taller, F3 espalda del gabinete, I4 pilar del foso, N5 bajo el palco, G6 antepecho del palco, E7 salida de artistas → ESFINGE.
16. Foso: puerta de la calle → ESFINGE.
