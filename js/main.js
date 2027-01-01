(function () {
  'use strict';
  var html = document.documentElement;
  var scriptEl = document.querySelector('script[src*="main.js"]');
  var BASE = scriptEl ? scriptEl.src.replace(/js\/main\.js.*$/, '') : '';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- intro + entrada de la portada ---------- */
  function arrancar() {
    if (html.classList.contains('arranca')) return;
    html.classList.add('listo', 'arranca');
  }
  if (html.classList.contains('con-intro')) {
    var fotoHero = $('.hero__foto img');
    var listos = [document.fonts ? document.fonts.ready : Promise.resolve()];
    if (fotoHero && !fotoHero.complete) {
      listos.push(new Promise(function (r) { fotoHero.addEventListener('load', r, { once: true }); fotoHero.addEventListener('error', r, { once: true }); }));
    }
    var minimo = new Promise(function (r) { setTimeout(r, 1750); });
    var tope = new Promise(function (r) { setTimeout(r, 2800); });
    Promise.race([Promise.all(listos.concat(minimo)), tope]).then(function () {
      var intro = $('.intro');
      if (intro) { intro.style.animation = 'introFuera .7s cubic-bezier(.2,.7,.2,1) forwards'; }
      setTimeout(arrancar, 250);
      setTimeout(function () { if (intro) intro.remove(); }, 900);
    });
  } else {
    requestAnimationFrame(arrancar);
  }

  /* ---------- menú del celu ---------- */
  var botonMenu = $('.barra__menu');
  var menu = $('#menu');
  function cerrarMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  }
  if (botonMenu && menu) {
    botonMenu.addEventListener('click', function () {
      var abrir = menu.hidden;
      menu.hidden = !abrir;
      botonMenu.setAttribute('aria-expanded', String(abrir));
      botonMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = abrir ? 'hidden' : '';
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', cerrarMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarMenu(); });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) cerrarMenu(); });
  }

  /* ---------- entradas al scrollear ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('visto'); });
  }

  /* ---------- ficha de productos ---------- */
  var BOLSA = { id: '25', label: 'Bolsa 25 kg', img: BASE + 'img/bolsa-25kg.webp', alt: 'Bolsa de 25 kg de leche en polvo Lácteos Monte Cristo', datos: [['25 kg', 'por bolsa'], ['Industria', 'consumo industrial']] };
  var PRODUCTOS = {
    entera: {
      marca: 'Lácteos Monte Cristo',
      nombre: 'Leche entera en polvo',
      desc: 'Leche entera en polvo instantánea. Calidad excepcional para consumo hogareño o industrial.',
      circulo: '#CFE6FB',
      pres: [
        { id: '400', label: 'Pouch 400 g', img: BASE + 'img/entera-400.webp', alt: 'Leche entera en polvo instantánea Lácteos Monte Cristo, pouch de 400 g', datos: [['400 g', 'pouch instantánea'], ['x 10', 'unidades por caja']] },
        { id: '800', label: 'Pouch 800 g', img: BASE + 'img/entera-800.webp', alt: 'Leche entera en polvo instantánea Lácteos Monte Cristo, pouch de 800 g', datos: [['800 g', 'pouch instantánea'], ['x 10', 'unidades por caja']] },
        BOLSA
      ],
      inicial: '800'
    },
    descremada: {
      marca: 'Lácteos Monte Cristo',
      nombre: 'Leche descremada en polvo',
      desc: 'Instantánea, en sticks de 5 g para el día a día y en bolsas de 25 kg para la industria.',
      circulo: '#E3EDFA',
      pres: [
        { id: 'stick', label: 'Stick 5 g', img: BASE + 'img/descremada-sobre.webp', alt: 'Stick de 5 g de leche descremada en polvo instantánea', datos: [['5 g', 'por stick'], ['Instantánea', 'se disuelve al momento']] },
        { id: 'caja30', label: 'Caja x 30', img: BASE + 'img/descremada-caja.webp', alt: 'Caja de 30 sticks de leche descremada instantánea', datos: [['x 30', 'sticks de 5 g'], ['150 g', 'por caja']] },
        { id: 'caja100', label: 'Caja x 100', img: BASE + 'img/descremada-caja.webp', alt: 'Caja de sticks de leche descremada instantánea', datos: [['x 100', 'sticks de 5 g'], ['500 g', 'por caja']] },
        { id: '25', label: 'Bolsa 25 kg', img: BOLSA.img, alt: 'Bolsa de 25 kg de leche descremada en polvo', datos: BOLSA.datos }
      ],
      inicial: 'stick'
    },
    monte: {
      marca: 'Monte Lácteos',
      nombre: 'Bebida láctea fortificada',
      desc: 'Polvo para preparar bebida láctea fortificada con vitaminas A, D, C y E. Rica, fácil de preparar y ¡rinde más!',
      circulo: '#D6F1E3',
      pres: [
        { id: '800', label: '800 g', img: BASE + 'img/montelacteos-800.webp', alt: 'Monte Lácteos bebida láctea fortificada 800 g', datos: [['A·D·C·E', 'vitaminas'], ['800 g', 'por paquete']] }
      ],
      inicial: '800'
    }
  };

  var ANCHOS = {
    'entera-400': [377, 503, 707], 'entera-800': [377, 503, 707],
    'descremada-sobre': [326, 434, 611], 'descremada-caja': [416, 555, 780],
    'montelacteos-800': [362, 482, 678], 'bolsa-25kg': [365, 487, 685]
  };
  var tabs = $$('.ficha__tabs [role="tab"]');
  var panel = $('#ficha-panel');
  var img = $('#ficha-img');
  var info = $('.ficha__info');
  var circulo = $('.ficha__circulo');
  var actual = 'entera';
  var actualPres = '800';

  function reanimar(el) { el.classList.remove('entra'); void el.offsetWidth; el.classList.add('entra'); }

  function mostrarPres(prod, presId, animar) {
    var p = PRODUCTOS[prod];
    var pr = p.pres.filter(function (x) { return x.id === presId; })[0] || p.pres[0];
    var base = pr.img.replace('.webp', '');
    var w = ANCHOS[base.split('/').pop()];
    img.srcset = base + '-sm.webp ' + w[0] + 'w, ' + base + '-md.webp ' + w[1] + 'w, ' + pr.img + ' ' + w[2] + 'w';
    img.src = base + '-md.webp'; img.alt = pr.alt;
    if (animar) reanimar(img);
    $('#ficha-datos').innerHTML = pr.datos.map(function (d) {
      return '<div class="dato"><strong>' + d[0] + '</strong><span>' + d[1] + '</span></div>';
    }).join('');
    $$('#ficha-pres button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pres === pr.id)); });
    actualPres = pr.id;
    $$('.flota').forEach(function (f) {
      var on = f.dataset.p === prod && f.dataset.pres === pr.id;
      f.classList.toggle('activa', on);
      f.setAttribute('aria-pressed', String(on));
    });
  }

  function mostrar(prod, animar) {
    var p = PRODUCTOS[prod]; if (!p) return;
    actual = prod;
    tabs.forEach(function (t) {
      var sel = t.dataset.prod === prod;
      t.setAttribute('aria-selected', String(sel));
      t.tabIndex = sel ? 0 : -1;
      if (sel) panel.setAttribute('aria-labelledby', t.id);
    });
    $('#ficha-marca').textContent = p.marca;
    $('#ficha-nombre').textContent = p.nombre;
    $('#ficha-desc').textContent = p.desc;
    circulo.style.backgroundColor = p.circulo;
    $('#ficha-pres').innerHTML = p.pres.map(function (x) {
      return '<button type="button" data-pres="' + x.id + '" aria-pressed="false">' + x.label + '</button>';
    }).join('');
    mostrarPres(prod, p.inicial, animar);
    if (animar) reanimar(info);
  }

  if (panel) {
    // precargar las fotos grandes de la ficha cuando la sección se acerca
    var precargado = false;
    function precargar() {
      if (precargado) return; precargado = true;
      var grande = window.matchMedia('(min-width: 768px)').matches && (window.devicePixelRatio || 1) > 1.5;
      Object.keys(PRODUCTOS).forEach(function (k) { PRODUCTOS[k].pres.forEach(function (x) { var i = new Image(); i.src = grande ? x.img : x.img.replace('.webp', '-md.webp'); }); });
    }
    if ('IntersectionObserver' in window) {
      var iop = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { precargar(); iop.disconnect(); } }, { rootMargin: '600px' });
      iop.observe(panel);
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { if (t.dataset.prod !== actual) mostrar(t.dataset.prod, true); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!n) return;
        e.preventDefault();
        var sig = tabs[(i + n + tabs.length) % tabs.length];
        sig.focus(); mostrar(sig.dataset.prod, true);
      });
    });
    $('#ficha-pres').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-pres]');
      if (b && b.getAttribute('aria-pressed') !== 'true') mostrarPres(actual, b.dataset.pres, true);
    });
    $$('.flota').forEach(function (f) {
      f.addEventListener('click', function () {
        if (f.dataset.p !== actual) mostrar(f.dataset.p, true);
        mostrarPres(f.dataset.p, f.dataset.pres, true);
        var ficha = $('.ficha');
        var r = ficha.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.6 || r.bottom < 0) ficha.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
    $$('[data-tab]').forEach(function (a) {
      a.addEventListener('click', function () { mostrar(a.dataset.tab, true); });
    });
    mostrar('entera', false);
  }

  /* ---------- formulario: arma el mail ---------- */
  var form = $('#form-contacto');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nota = $('#form-nota');
      var d = new FormData(form);
      var nombre = (d.get('nombre') || '').trim();
      var mail = (d.get('email') || '').trim();
      var msj = (d.get('mensaje') || '').trim();
      if (!nombre || !mail || !msj || !form.email.checkValidity()) {
        nota.textContent = 'Completá tu nombre, un mail válido y el mensaje.';
        (!nombre ? form.nombre : !mail || !form.email.checkValidity() ? form.email : form.mensaje).focus();
        return;
      }
      var asunto = 'Consulta desde la web · ' + nombre;
      var cuerpo = msj + '\n\n' + nombre + '\n' + mail;
      window.location.href = 'mailto:info@solublesmontecristo.com.ar?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
      nota.textContent = 'Se abrió tu programa de mail con la consulta lista para enviar.';
    });
  }
})();
