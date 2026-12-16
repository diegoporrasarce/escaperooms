/*
 * Motor de escape rooms de Cerrojo.
 * Cada sala es un objeto de configuración (ver salas/observatorio/sala.js)
 * y se arranca con Motor.iniciar(SALA).
 *
 * Todo el progreso vive en `estado` (serializable a JSON). Eso permite
 * guardarlo en localStorage hoy y sincronizarlo entre jugadores mañana.
 */
(function () {
  'use strict';

  const PENALIZACION_PISTA = 120; // segundos
  const S = window.Sonido || { sfx() {}, ambiente() {}, silencio() {}, silenciado: () => true };
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (seg) => {
    seg = Math.max(0, Math.floor(seg));
    return String(Math.floor(seg / 60)).padStart(2, '0') + ':' + String(seg % 60).padStart(2, '0');
  };

  function iniciar(sala) {
    const CLAVE = 'cerrojo:' + sala.id;
    const nuevo = () => ({ version: sala.version || 1, flags: {}, inventario: [], tiempo: 0, pistas: 0, pistaIdx: {}, empezado: false, terminado: false });

    let estado;
    try { estado = JSON.parse(localStorage.getItem(CLAVE)) || nuevo(); } catch (e) { estado = nuevo(); }
    // Si la sala ha cambiado de versión, la partida guardada ya no sirve
    if ((estado.version || 1) !== (sala.version || 1)) estado = nuevo();

    let sel = null;          // objeto del inventario seleccionado
    let marca = 0;           // último instante contado por el cronómetro
    let cronometro = null;
    let teclaModal = null;   // manejador de teclado del modal abierto

    const d = {
      escena: $('#escena'), inv: $('#inv'), invSel: $('#inv-sel'), msg: $('#mensaje'), tiempo: $('#tiempo'),
      modal: $('#modal'), modalTitulo: $('#modal-titulo'), modalCuerpo: $('#modal-cuerpo'), modalCerrar: $('#modal-cerrar'),
      intro: $('#intro'), final: $('#final'), examinar: $('#btn-examinar'), pista: $('#btn-pista'),
      contPistas: $('#cont-pistas'), reiniciar: $('#btn-reiniciar'),
    };

    // Envolver la escena en un marco que se adapta al espacio libre de la ventana
    if (!d.escena.parentElement.classList.contains('marco-escena')) {
      const marco = document.createElement('div');
      marco.className = 'marco-escena';
      d.escena.before(marco);
      marco.appendChild(d.escena);
    }

    // Botón de pantalla completa (si el navegador lo permite)
    const raiz = document.documentElement;
    if (raiz.requestFullscreen && d.reiniciar) {
      const bp = document.createElement('button');
      bp.className = 'btn-mini'; bp.type = 'button'; bp.id = 'btn-pantalla';
      const pinta = () => {
        const on = !!document.fullscreenElement;
        bp.textContent = on ? '⤡' : '⛶';
        bp.title = on ? 'Salir de pantalla completa' : 'Pantalla completa';
        bp.setAttribute('aria-label', bp.title);
      };
      bp.onclick = () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else raiz.requestFullscreen().catch(() => {});
      };
      document.addEventListener('fullscreenchange', pinta);
      pinta();
      d.reiniciar.before(bp);
    }

    const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento */ } };

    /* ---------- Mensajes y render ---------- */
    function mensaje(html) {
      d.msg.innerHTML = html;
      d.msg.classList.remove('flash');
      void d.msg.offsetWidth;
      d.msg.classList.add('flash');
    }

    function render() {
      d.escena.querySelectorAll('[data-si]').forEach((el) => {
        el.style.display = el.dataset.si.split(' ').every((f) => estado.flags[f]) ? '' : 'none';
      });
      d.escena.querySelectorAll('[data-no]').forEach((el) => {
        el.style.display = estado.flags[el.dataset.no] ? 'none' : '';
      });
      if (sala.alRender && montada) sala.alRender(api);

      d.inv.innerHTML = '';
      const huecos = Math.max(6, estado.inventario.length);
      for (let i = 0; i < huecos; i++) {
        const id = estado.inventario[i];
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'hueco';
        if (id) {
          const o = sala.objetos[id];
          b.innerHTML = o.icono;
          b.title = o.nombre;
          b.setAttribute('aria-label', o.nombre);
          b.setAttribute('aria-pressed', sel === id);
          if (sel === id) b.classList.add('activo');
          if (estado.nuevos && estado.nuevos.includes(id)) b.classList.add('nuevo');
          b.onclick = () => pulsarInventario(id);
        } else {
          b.disabled = true;
          b.setAttribute('aria-label', 'Hueco vacío');
        }
        d.inv.appendChild(b);
      }
      d.invSel.textContent = sel ? sala.objetos[sel].nombre : (estado.inventario.length ? 'Pulsa un objeto para seleccionarlo' : 'Inventario vacío');
      d.examinar.hidden = !sel;
      document.body.classList.toggle('con-objeto', !!sel);
      d.contPistas.textContent = estado.pistas;
      actualizarAmbiente();
    }

    function actualizarAmbiente() {
      const jugando = estado.empezado && !estado.terminado && d.intro.hidden && d.final.hidden;
      S.ambiente(jugando ? (typeof sala.ambiente === 'function' ? sala.ambiente(api) : sala.ambiente) : null);
    }

    // Con un objeto en la mano, pulsar otro intenta combinarlos (si la sala lo permite)
    function pulsarInventario(id) {
      if (sel && sel !== id && sala.combinar) {
        const a = sel;
        sel = null;
        if (sala.combinar(a, id, api)) { render(); return; }
        sel = id;
        S.sfx('nope');
        mensaje(`<b>${esc(sala.objetos[a].nombre)}</b> y <b>${esc(sala.objetos[id].nombre)}</b> no se pueden combinar. Ahora tienes en la mano: <b>${esc(sala.objetos[id].nombre)}</b>.`);
        render();
        return;
      }
      seleccionar(id);
    }

    function seleccionar(id) {
      sel = sel === id ? null : id;
      S.sfx('tecla');
      if (estado.nuevos) estado.nuevos = estado.nuevos.filter((x) => x !== id);
      if (sel) mensaje(`Tienes en la mano: <b>${esc(sala.objetos[id].nombre)}</b>. Pulsa algo de la sala para usarlo.`);
      render();
    }

    /* ---------- Modal ---------- */
    let limpiar = null; // función opcional que devuelve alMontar (p. ej. parar animaciones)
    function abrir(titulo, html, alMontar) {
      if (limpiar) { limpiar(); limpiar = null; }
      teclaModal = null;
      d.modalTitulo.textContent = titulo;
      d.modalCuerpo.innerHTML = html;
      if (d.modal.hidden) S.sfx('abrir');
      d.modal.hidden = false;
      d.modalCerrar.focus();
      if (alMontar) {
        const r = alMontar(d.modalCuerpo);
        if (typeof r === 'function') limpiar = r;
      }
    }
    function cerrar() {
      if (limpiar) { limpiar(); limpiar = null; }
      d.modal.hidden = true;
      teclaModal = null;
    }
    d.modalCerrar.onclick = cerrar;
    d.modal.addEventListener('click', (e) => { if (e.target === d.modal) cerrar(); });
    document.addEventListener('keydown', (e) => {
      if (d.modal.hidden) return;
      if (e.key === 'Escape') return cerrar();
      if (teclaModal) teclaModal(e);
    });

    /* ---------- Teclado numérico ---------- */
    function teclado(o) {
      let cod = '';
      const teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'OK'];
      const html = `${o.texto || ''}
        <div class="teclado">
          <div class="pantalla" aria-live="polite"></div>
          <div class="teclas">${teclas.map((k) => `<button type="button" data-k="${k}" class="${k === 'OK' ? 'ok' : ''}">${k}</button>`).join('')}</div>
        </div>`;
      abrir(o.titulo, html, (c) => {
        const p = $('.pantalla', c);
        let bloqueado = false;
        const pinta = () => { p.textContent = (cod + '_'.repeat(o.correcto.length - cod.length)).split('').join(' '); };
        const pulsa = (k) => {
          if (bloqueado) return;
          S.sfx('tecla');
          if (k === '⌫') cod = cod.slice(0, -1);
          else if (k === 'OK') {
            if (cod === o.correcto) {
              bloqueado = true;
              p.classList.add('bien');
              S.sfx('exito');
              setTimeout(() => { cerrar(); o.alAcertar(); }, 700);
            } else {
              bloqueado = true;
              p.classList.add('mal');
              S.sfx('error');
              setTimeout(() => { p.classList.remove('mal'); cod = ''; pinta(); bloqueado = false; }, 600);
            }
            return;
          } else if (cod.length < o.correcto.length) cod += k;
          pinta();
        };
        c.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => pulsa(b.dataset.k); });
        teclaModal = (e) => {
          if (/^[0-9]$/.test(e.key)) pulsa(e.key);
          else if (e.key === 'Backspace') pulsa('⌫');
          else if (e.key === 'Enter') { e.preventDefault(); pulsa('OK'); }
        };
        pinta();
      });
    }

    /* ---------- Candado de palabra ---------- */
    const normalizar = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toUpperCase();
    function clave(o) {
      const html = `${o.texto || ''}
        <form class="clave">
          <input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="${o.max || 24}"
                 placeholder="${esc(o.placeholder || 'Escribe aquí')}" aria-label="${esc(o.etiqueta || 'Respuesta')}">
          <button class="btn" type="submit">${o.boton || 'Probar'}</button>
        </form>
        <p class="descripcion centrar estado-clave" aria-live="polite"></p>`;
      abrir(o.titulo, html, (c) => {
        const f = $('form', c), i = $('input', c), e = $('.estado-clave', c);
        i.focus();
        f.onsubmit = (ev) => {
          ev.preventDefault();
          if (normalizar(i.value) === normalizar(o.correcto)) {
            i.classList.add('bien'); i.disabled = true;
            S.sfx('exito');
            e.textContent = o.exito || '¡Correcto!';
            setTimeout(() => { cerrar(); o.alAcertar(); }, 700);
          } else {
            i.classList.remove('mal'); void i.offsetWidth; i.classList.add('mal');
            S.sfx('error');
            e.textContent = o.error || 'No ocurre nada.';
          }
        };
      });
    }

    /* ---------- Diales de símbolos ---------- */
    function diales(o) {
      const pos = o.correcto.map(() => 0);
      const html = `${o.texto || ''}
        <div class="diales">${pos.map((_, i) => `
          <div class="dial">
            <button type="button" class="flecha" data-d="${i}" data-s="-1" aria-label="Dial ${i + 1}: anterior">▲</button>
            <div class="cara" data-cara="${i}"></div>
            <button type="button" class="flecha" data-d="${i}" data-s="1" aria-label="Dial ${i + 1}: siguiente">▼</button>
            <small class="nombre-dial" data-nom="${i}"></small>
          </div>`).join('')}
        </div>
        <div class="centrar"><button type="button" class="btn" data-probar>${o.boton || 'Probar'}</button></div>
        <p class="descripcion centrar estado-dial" aria-live="polite"></p>`;
      abrir(o.titulo, html, (c) => {
        const n = o.opciones.length;
        const pinta = () => pos.forEach((p, i) => {
          const op = o.opciones[p];
          $(`[data-cara="${i}"]`, c).innerHTML = op.html;
          $(`[data-cara="${i}"]`, c).setAttribute('aria-label', op.nombre || op.id);
          $(`[data-nom="${i}"]`, c).textContent = op.nombre || '';
        });
        c.querySelectorAll('[data-d]').forEach((b) => {
          b.onclick = () => { const i = +b.dataset.d; pos[i] = (pos[i] + +b.dataset.s + n) % n; S.sfx('dial'); pinta(); };
        });
        $('[data-probar]', c).onclick = () => {
          const e = $('.estado-dial', c);
          if (pos.every((p, i) => o.opciones[p].id === o.correcto[i])) {
            e.textContent = o.exito || 'Clac. Algo se desbloquea…';
            S.sfx('exito');
            $('[data-probar]', c).disabled = true;
            setTimeout(() => { cerrar(); o.alAcertar(); }, 800);
          } else { e.textContent = o.error || 'No ocurre nada.'; S.sfx('error'); }
        };
        pinta();
      });
    }

    /* ---------- Secuencia de botones ---------- */
    function secuencia(o) {
      const html = `${o.texto || ''}
        <div class="secuencia">${o.botones.map((b) => `<button type="button" class="boton-sec" data-b="${b.id}" style="${b.estilo || ''}">${b.html}</button>`).join('')}</div>
        <p class="registro-sec" aria-live="polite"></p>
        <p class="descripcion centrar estado-sec"></p>`;
      abrir(o.titulo, html, (c) => {
        let hechos = [], bloqueado = false;
        const reg = $('.registro-sec', c), est = $('.estado-sec', c);
        const nombre = (id) => (o.botones.find((b) => b.id === id).nombre || id);
        const pinta = () => { reg.textContent = hechos.length ? hechos.map(nombre).join(' → ') : (o.vacio || ''); };
        c.querySelectorAll('[data-b]').forEach((b) => {
          b.onclick = () => {
            if (bloqueado) return;
            S.sfx(o.sonidoBoton || 'tecla');
            hechos.push(b.dataset.b);
            pinta();
            const i = hechos.length - 1;
            // alFinal: solo se comprueba al completar la secuencia (no delata qué paso falla)
            const falla = o.alFinal
              ? hechos.length === o.correcto.length && hechos.some((h, k) => h !== o.correcto[k])
              : hechos[i] !== o.correcto[i];
            if (falla) {
              bloqueado = true;
              est.textContent = o.error || 'Algo sale mal. Vuelves a empezar.';
              S.sfx('error');
              reg.classList.add('mal');
              setTimeout(() => { hechos = []; reg.classList.remove('mal'); pinta(); bloqueado = false; }, 1100);
              return;
            }
            est.textContent = '';
            if (hechos.length === o.correcto.length) {
              bloqueado = true;
              est.textContent = o.exito || '¡Funciona!';
              S.sfx('exito');
              setTimeout(() => { cerrar(); o.alAcertar(); }, 900);
            }
          };
        });
        pinta();
      });
    }

    /* ---------- API para las salas ---------- */
    const api = {
      flag: (k) => !!estado.flags[k],
      set: (k, v = true) => { estado.flags[k] = v; guardar(); render(); },
      tiene: (id) => estado.inventario.includes(id),
      usando: (id) => sel === id,
      anadir: (id) => {
        if (!estado.inventario.includes(id)) estado.inventario.push(id);
        estado.nuevos = (estado.nuevos || []).concat(id);
        S.sfx('objeto');
        guardar(); render();
      },
      quitar: (id) => {
        estado.inventario = estado.inventario.filter((x) => x !== id);
        if (sel === id) sel = null;
        guardar(); render();
      },
      mensaje, abrir, cerrar, teclado, clave, diales, secuencia, esc,
      ganar,
      sonido: (n, dur) => S.sfx(n, dur),
    };

    /* ---------- Interacción con la escena ---------- */
    function activar(id) {
      if (!estado.empezado || estado.terminado) return;
      const h = sala.hotspots[id];
      if (!h) return;
      // Un «pasaje» (puertas, escaleras) se usa sin soltar lo que llevas en la mano
      const conObjeto = !!sel && (h.usa || []).includes(sel);
      if (sel && !conObjeto && !h.pasaje) {
        S.sfx('nope');
        mensaje(`Usar <b>${esc(sala.objetos[sel].nombre)}</b> aquí no sirve de nada.`);
        sel = null;
        render();
        return;
      }
      S.sfx(conObjeto ? 'usar' : 'click');
      h.accion(api);
      if (!h.pasaje || conObjeto) sel = null;
      render();
    }

    // Escena: un SVG (sala.escena) o una escena propia, p. ej. 3D (sala.montar)
    let montada = false;
    if (sala.montar) {
      d.escena.classList.add('escena-3d');
      sala.montar({ contenedor: d.escena, activar, api, jugando: () => estado.empezado && !estado.terminado && d.intro.hidden && d.final.hidden && d.modal.hidden });
    } else {
      d.escena.innerHTML = sala.escena;
    }
    montada = true;
    d.escena.querySelectorAll('[data-hotspot]').forEach((el) => {
      el.classList.add('hotspot');
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.addEventListener('click', () => activar(el.dataset.hotspot));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activar(el.dataset.hotspot); }
      });
    });

    d.examinar.onclick = () => {
      if (!sel) return;
      const o = sala.objetos[sel];
      abrir(o.nombre, (o.vista ? o.vista(api) : `<div class="objeto-grande">${o.icono}</div>`) + `<p class="descripcion">${o.descripcion}</p>`,
        o.alMontar ? (c) => o.alMontar(c, api) : undefined);
    };

    /* ---------- Cronómetro ---------- */
    let restaAnterior = null;
    function pintaTiempo() {
      const resta = sala.duracion - estado.tiempo;
      if (restaAnterior !== null && cronometro) {
        if (resta > 0 && resta <= 60 && Math.floor(resta) !== Math.floor(restaAnterior)) S.sfx('tic');
        if (restaAnterior > 300 && resta <= 300) S.sfx('alerta');
        if (restaAnterior > 0 && resta <= 0) S.sfx('alerta');
      }
      restaAnterior = resta;
      d.tiempo.textContent = resta >= 0 ? fmt(resta) : '+' + fmt(-resta);
      d.tiempo.classList.toggle('urgente', resta >= 0 && resta < 300);
      d.tiempo.classList.toggle('agotado', resta < 0);
    }
    function tic() {
      const ahora = Date.now();
      estado.tiempo += (ahora - marca) / 1000;
      marca = ahora;
      pintaTiempo();
      guardar();
    }
    function arrancar() {
      clearInterval(cronometro);
      marca = Date.now();
      cronometro = setInterval(tic, 1000);
    }
    function parar() {
      if (cronometro) { tic(); clearInterval(cronometro); cronometro = null; }
    }
    document.addEventListener('visibilitychange', () => {
      if (!estado.empezado || estado.terminado || !d.intro.hidden) return;
      if (document.hidden) parar(); else arrancar();
    });

    /* ---------- Pistas ---------- */
    function etapaActual() {
      return sala.etapas.find((e) => !e.hecho(api) && (!e.disponible || e.disponible(api)));
    }
    function mostrarPistas() {
      const e = etapaActual();
      if (!e) return;
      const idx = estado.pistaIdx[e.id] || 0;
      let html = idx === 0 ? '<p class="descripcion">Cada pista nueva añade <b>2 minutos</b> a tu tiempo.</p>' : '';
      html += e.pistas.slice(0, idx).map((p, i) => `<p class="pista"><b>Pista ${i + 1}.</b> ${p}</p>`).join('');
      html += idx < e.pistas.length
        ? `<button type="button" class="btn" id="ver-pista">${idx ? 'Otra pista' : 'Ver una pista'} (+2 min)</button>`
        : '<p class="descripcion">No hay más pistas para este paso.</p>';
      abrir('Pistas', html, (c) => {
        const b = $('#ver-pista', c);
        if (b) b.onclick = () => {
          estado.pistaIdx[e.id] = idx + 1;
          estado.pistas++;
          estado.tiempo += PENALIZACION_PISTA;
          S.sfx('pista');
          guardar(); pintaTiempo(); render();
          mostrarPistas();
        };
      });
    }
    const btnSonido = $('#btn-sonido');
    const pintaSonido = () => {
      if (!btnSonido) return;
      btnSonido.textContent = S.silenciado() ? '🔇' : '🔊';
      btnSonido.setAttribute('aria-label', S.silenciado() ? 'Activar sonido' : 'Silenciar');
      btnSonido.title = btnSonido.getAttribute('aria-label');
    };
    if (btnSonido) btnSonido.onclick = () => { S.silencio(!S.silenciado()); pintaSonido(); actualizarAmbiente(); S.sfx('tecla'); };
    pintaSonido();

    d.pista.onclick = () => { if (estado.empezado && !estado.terminado) mostrarPistas(); };

    /* ---------- Inicio, final y reinicio ---------- */
    document.title = sala.titulo + ' · Cerrojo';
    document.querySelectorAll('[data-titulo]').forEach((el) => { el.textContent = sala.titulo; });
    if ($('#intro-sub')) $('#intro-sub').textContent = sala.subtitulo || '';
    $('#intro-texto').innerHTML = sala.intro;

    function mostrarIntro() {
      d.final.hidden = true;
      d.intro.hidden = false;
      actualizarAmbiente();
      $('#intro-continuar').hidden = !estado.empezado;
      $('#intro-empezar').textContent = estado.empezado ? 'Empezar de cero' : 'Empezar';
      $('#intro-empezar').classList.toggle('sec', estado.empezado);
    }
    $('#intro-empezar').onclick = () => {
      if (estado.empezado && !confirm('¿Seguro? Perderás el progreso de esta partida.')) return;
      estado = nuevo();
      estado.empezado = true;
      sel = null;
      guardar();
      d.intro.hidden = true;
      render(); pintaTiempo(); arrancar();
      S.sfx('puerta');
      mensaje(sala.mensajeInicial);
    };
    $('#intro-continuar').onclick = () => {
      d.intro.hidden = true;
      render(); arrancar();
      mensaje('Continúas donde lo dejaste.');
    };
    d.reiniciar.onclick = () => {
      if (!estado.empezado) return;
      if (!confirm('¿Reiniciar la sala? Perderás el progreso.')) return;
      clearInterval(cronometro); cronometro = null;
      estado = nuevo(); sel = null; guardar();
      cerrar(); render(); pintaTiempo(); mostrarIntro();
      if (sala.alReiniciar) sala.alReiniciar(api);
    };

    function ganar() {
      parar();
      estado.terminado = true;
      guardar();
      document.body.classList.add('escapado');
      actualizarAmbiente();
      if (sala.sonidoFinal) S.sfx(sala.sonidoFinal);
      setTimeout(() => S.sfx('victoria'), sala.sonidoFinal ? 1000 : 0);
      setTimeout(mostrarFinal, 1400);
    }
    function mostrarFinal() {
      cerrar();
      const t = estado.tiempo;
      const enTiempo = t <= sala.duracion;
      // 3 estrellas: escapar antes de `tresEstrellas` (por defecto, 2/3 del tiempo). Las pistas ya suman tiempo.
      const limite3 = sala.tresEstrellas || sala.duracion * 2 / 3;
      const estrellas = !enTiempo ? 1 : (t < limite3 ? 3 : 2);
      $('#final-titulo').textContent = enTiempo ? '¡Has escapado!' : 'Has escapado… fuera de tiempo';
      $('#final-texto').innerHTML = sala.textoFinal;
      $('#final-tiempo').textContent = fmt(t);
      $('#final-pistas').textContent = estado.pistas;
      $('#final-estrellas').innerHTML = [1, 2, 3].map((i) => `<span class="${i <= estrellas ? 'on' : ''}">★</span>`).join('');
      d.final.hidden = false;
      actualizarAmbiente();
    }
    $('#final-otra').onclick = () => {
      estado = nuevo(); sel = null; guardar();
      document.body.classList.remove('escapado');
      render(); pintaTiempo(); mostrarIntro();
    };

    render();
    pintaTiempo();
    if (!tieneAcceso()) return mostrarBloqueo();
    if (estado.terminado) mostrarFinal(); else mostrarIntro();

    /* ---------- Salas premium ----------
     * PROVISIONAL: hasta que haya pagos, el acceso se marca en el navegador
     * abriendo la sala con ?prueba. No protege nada: las salas de pago
     * deberán servirse desde un servidor solo a quien las haya comprado. */
    function tieneAcceso() {
      if (!sala.premium) return true;
      const k = 'cerrojo:acceso:' + sala.id;
      try {
        if (new URLSearchParams(location.search).has('prueba')) localStorage.setItem(k, '1');
        return localStorage.getItem(k) === '1';
      } catch (e) { return false; }
    }
    function mostrarBloqueo() {
      const capa = document.createElement('div');
      capa.className = 'capa';
      capa.innerHTML = `<div class="panel">
        <div class="subtitulo">Sala premium</div>
        <h2>${esc(sala.titulo)}</h2>
        <p class="centrar">Esta sala forma parte del catálogo premium. Muy pronto podrás desbloquearla desde aquí.</p>
        <div class="acciones">
          <a class="btn" href="../../index.html#salas">Ver las salas</a>
          <a class="btn sec" href="../observatorio/">Jugar la sala gratuita</a>
        </div></div>`;
      document.body.appendChild(capa);
    }
  }

  window.Motor = { iniciar };
})();
