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

- 60 min, muy difícil, 3 estrellas por debajo de 35 min. Tres habitaciones conectadas: camerino, taller y escenario.
- Three.js copiado en `js/vendor/three/` (licencia MIT), sin build. `sala.js` es un módulo ES y arranca él mismo `Motor.iniciar`; las texturas pintadas por código están en `texturas.js`.
- El motor admite `sala.montar(ctx)` en lugar de `sala.escena` (SVG), `sala.alRender(api)` para reflejar el estado en 3D y `sala.version` (si cambia, se descartan las partidas guardadas antiguas).
- Controles: clic en la escena para capturar el ratón (la cámara sigue al ratón), clic para usar, flechas/WASD para andar, 1-6 para coger un objeto, E para examinarlo, Esc para soltar el ratón. En pantallas táctiles, o si el navegador no permite capturar el ratón, se mira arrastrando.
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
10. Varita en el gabinete; barra en la palanca de la trampilla; entrar en el gabinete.
