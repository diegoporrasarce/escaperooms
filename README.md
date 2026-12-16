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


## Sala cooperativa: Hotel Miramar (`salas/miramar/`)

- 2 jugadores, cada uno en su ordenador, comunicándose por voz. Las dos páginas (`207.html` y `208.html`) no están conectadas: no hace falta servidor. `index.html` explica las reglas y reparte los papeles. Los datos compartidos y las vistas comunes están en `comun.js`.
- Cada habitación es una sala normal del motor (`miramar-207`, `miramar-208`), con su propio guardado, reloj y pistas.
- Los objetos pasan por el montaplatos: quien envía ve el número de la etiqueta y quien recibe lo marca en su teclado.

Solución (207 = jugador 1, 208 = jugador 2):
1. 208: llave del abrigo del perchero → montaplatos → 207 marca 17 → cajón del escritorio → telegrama.
2. 207: maleta con los símbolos del pañuelo de la 208 → rombo con cruz, triángulo hacia abajo con punto, tres rayas con la del medio corta, zigzag → billete a Biarritz.
3. 207: paneles del tabique según el boceto de la papelera de la 208, dibujado desde el otro lado (en espejo): de izquierda a derecha, 3.º, 6.º, 1.º, 4.º → bombilla → montaplatos → 208 marca 40 → lámpara → ya se lee la carta del restaurante.
4. 208: caja fuerte = habitación del contacto del Duque (agenda: llegó el jueves, fuma, tiene perro; registro de la 207) → Sr. Esnaola, 316 → horario de trenes.
5. 208: puerta = primer tren a Biarritz después de las 10:35 (reloj parado de la 207) → 1105.
6. 207: puerta = telegrama 3-1 7-1 5-1 6-3 2-3 4-7 sobre la carta de la 208 (plato, letra) → ZAFIRO.

## Sala premium 3D: El Gabinete del Ilusionista (`salas/gabinete/`)

- 90 min, muy difícil, 3 estrellas por debajo de 50 min. Seis estancias: camerino, taller, escenario, foso, patio de butacas y palco. Cada una es un grupo de Three.js y solo se dibujan las que se ven desde donde estás.
- Rendimiento: las sombras solo se recalculan cuando algo se mueve, la resolución baja sola si el equipo no llega a ~35 imágenes por segundo, las butacas son mallas instanciadas y los shaders de cada combinación de habitaciones se precompilan al cargar (`precalentar()`).
- Suelos a distintas alturas: cada zona de `zonas()` lleva su altura (o una función, para la escalerilla). Los saltos entre estancias que no se recorren andando usan `teletransportar()` con un fundido. Los hotspots con `pasaje: true` se usan sin soltar el objeto de la mano.
- Three.js copiado en `js/vendor/three/` (licencia MIT), sin build. `sala.js` es un módulo ES y arranca él mismo `Motor.iniciar`; las texturas pintadas por código están en `texturas.js`.
- El motor admite `sala.montar(ctx)` en lugar de `sala.escena` (SVG), `sala.alRender(api)` para reflejar el estado en 3D y `sala.version` (si cambia, se descartan las partidas guardadas antiguas).
- Controles: clic en la escena para capturar el ratón (la cámara sigue al ratón), clic para usar, flechas/WASD para andar, rueda del ratón o 1-6 para cambiar el objeto en la mano, E para examinarlo, + y − para el zoom (con prismáticos, mucho más), Esc para soltar el ratón. En pantallas táctiles, o si el navegador no permite capturar el ratón, se mira arrastrando.
- Choques: `OBSTACULOS` y `zonas()` en `sala.js`. La zona de la butaca está bloqueada a pie para que el código solo se lea sentado.

- Diseño (versión 4): no lineal. Tras el prólogo y el telón se abren tres misterios en paralelo, cada uno con un tipo de razonamiento distinto (lógica, testigos contradictorios, perspectiva), que convergen en la puerta de la calle. Hay pistas falsas a propósito (1927, los sacos numerados del foso, la butaca C-4, los escotillones I y III).

Solución:

Prólogo (en cualquier orden)
1. Camerino: sentarse en la butaca roja → las manchas forman 4072 → puerta del taller.
2. Camerino: subir a la escalera de la biblioteca → fusible encima de la estantería.
3. Taller (a oscuras): bolsillo del maniquí → llave pequeña → baúl del camerino → caja rompecabezas → girarla y pulsar el botón de la base → llave del escenario.
4. Taller: fusible en el cuadro → luz. Escritorio del camerino: periódico (tres testigos, uno miente) y diario de Valtieri, escrito al revés: se lee llevándolo al espejo.
5. Taller: la pizarra (☀ ★ ☾) está dibujada desde bastidores; el público la ve al revés → mujer partida: luna, estrella, sol → manivela.

El telón
6. Escenario: manivela en el freno del contrapeso. El telón pesa 95 kg (albarán del tablón del taller); el carro ya lleva 3 ladrillos de 10 kg → faltan 65 kg con dos sacos → 25 + 40.

Misterio A · lógica
7. Orden de salida: Marga abre (su cartel), Valtieri cierra (diario), Ruiz sale justo antes que Lola (su cartel) → Marga, Ruiz, Lola, Valtieri. Taquillas 3·5·6·8 (tablón): Lola la 3 (tablón); Ruiz y Valtieri las pares (diario), Ruiz la más baja (nota del cartel de Valtieri) → Ruiz 6, Valtieri 8, Marga 5.
8. Armario del taller 5638 → varita → gabinete → llave de la calle.

Misterio B · testigos
9. Regidor (atril, entre bastidores): el escotillón de delante del gabinete (II). Maquinista (banco del taller): no el de la tramoya (no el III). Acomodadora (taburete del patio, fila C, mirando al escenario): el de su izquierda (III). Solo con el II miente exactamente uno.
10. Panel de la tramoya: palanca II → escalera al foso. Una palanca equivocada atasca el panel un minuto.

Misterio C · perspectiva
11. Baúl de vestuario: programa de mano. El plano está dibujado desde el escenario (escenario abajo); la estrella está en la 4.ª butaca por la izquierda del dibujo, fila C → para quien se sienta es la butaca 9 (la C-4 es la trampa).
12. Patio: cojín de la C-9 → llave del palco → palco: tarjeta («arriba, en pequeñito») + prismáticos → plaquita de la bambalina 5318 → joyero → luz negra.
13. Con la luz negra en la mano: E1 techo del camerino, S2 suelo del taller, F3 espalda del gabinete, I4 pilar del foso, N5 bajo el palco, G6 antepecho del palco, E7 salida de artistas → ESFINGE.

Final
14. Foso: puerta de la calle → llave de la calle + ESFINGE.
