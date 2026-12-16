/* =====================================================================
   Motor de la guía. Lee window.GUIA (assets/indice.js) y construye:
   cabecera con buscador, menú lateral, migas de pan, título del capítulo,
   "En esta página", ver también, anterior/siguiente, portada y glosario.
   Sin dependencias ni compilación.
   ===================================================================== */
(function () {
  'use strict';
  var G = window.GUIA;
  if (!G) return;

  var body = document.body;
  var base = body.getAttribute('data-base') || '';
  var tipo = body.getAttribute('data-tipo') || 'cap';   /* home | glosario | cap */
  var slug = body.getAttribute('data-slug') || '';

  /* ---- enlaces antiguos de la página única: #reemplazo → capítulo ---- */
  if (tipo === 'home' && location.hash) {
    var viejo = G.anclasAntiguas[location.hash.slice(1)];
    if (viejo) { location.replace(base + viejo); return; }
  }

  /* ---- utilidades ---- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function norm(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  function url(slugCap, ancla) {
    return base + 'capitulos/' + slugCap + '.html' + (ancla ? '#' + ancla : '');
  }
  function urlDestino(cap) {            /* "slug#ancla" → URL */
    var p = cap.split('#');
    return url(p[0], p[1]);
  }

  /* ---- orden lineal de capítulos y parte a la que pertenece cada uno ---- */
  var orden = [], parteDe = {};
  G.partes.forEach(function (p) {
    p.capitulos.forEach(function (s) { orden.push(s); parteDe[s] = p; });
  });

  var main = document.getElementById('contenido');
  if (!main) return;

  /* ---- cabecera ---- */
  var skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#contenido'; skip.textContent = 'Saltar al contenido';

  var cab = document.createElement('header');
  cab.className = 'cab';
  cab.innerHTML =
    '<button class="menu-btn" type="button" aria-label="Abrir el índice" aria-expanded="false" aria-controls="menu">☰</button>' +
    '<a class="brand" href="' + base + 'index.html">' + esc(G.titulo) + '</a>' +
    '<div class="buscar" role="search">' +
      '<input type="search" placeholder="Buscar un término…  ( / )" aria-label="Buscar en la guía" autocomplete="off">' +
      '<div class="resultados" role="listbox" aria-label="Resultados"></div>' +
    '</div>';
  body.insertBefore(cab, body.firstChild);
  body.insertBefore(skip, body.firstChild);

  /* ---- menú lateral ---- */
  var side = document.createElement('nav');
  side.className = 'side'; side.id = 'menu'; side.setAttribute('aria-label', 'Índice de la guía');
  var h = '<a href="' + base + 'index.html"' + (tipo === 'home' ? ' aria-current="page"' : '') + '>Inicio</a>';
  G.partes.forEach(function (p) {
    var abierta = tipo !== 'cap' || p.capitulos.indexOf(slug) !== -1;
    h += '<details' + (abierta ? ' open' : '') + '><summary>Parte ' + esc(p.id) + ' · ' + esc(p.titulo) + '</summary>';
    p.capitulos.forEach(function (s) {
      h += '<a href="' + url(s) + '"' + (s === slug ? ' aria-current="page"' : '') + '>' + esc(G.capitulos[s].titulo) + '</a>';
    });
    h += '</details>';
  });
  h += '<p class="grupo">Consulta</p>' +
       '<a href="' + base + 'glosario.html"' + (tipo === 'glosario' ? ' aria-current="page"' : '') + '>Glosario A–Z</a>';
  side.innerHTML = h;

  /* ---- maqueta ---- */
  var shell = document.createElement('div');
  shell.className = 'shell';
  main.parentNode.insertBefore(shell, main);
  shell.appendChild(side);
  shell.appendChild(main);

  /* ---- capítulo: migas, título, resumen, ver también, anterior/siguiente ---- */
  if (tipo === 'cap' && G.capitulos[slug]) {
    var cap = G.capitulos[slug], parte = parteDe[slug];
    var cabeza = document.createElement('div');
    cabeza.innerHTML =
      '<p class="crumbs"><a href="' + base + 'index.html">Inicio</a><span>›</span>' +
      (parte ? 'Parte ' + esc(parte.id) + ' · ' + esc(parte.titulo) + '<span>›</span>' : '') +
      esc(cap.titulo) + '</p>' +
      '<h1>' + esc(cap.titulo) + '<span class="en-name">' + esc(cap.en) + '</span></h1>' +
      '<p class="resumen">' + esc(cap.resumen) + '</p>';
    main.insertBefore(cabeza, main.firstChild);
    document.title = cap.titulo + ' · ' + G.titulo;

    var pie = document.createElement('div');
    var v = (cap.vease || []).filter(function (s) { return G.capitulos[s]; });
    if (v.length) {
      pie.innerHTML += '<p class="vease"><span>Ver también:</span>' + v.map(function (s) {
        return '<a href="' + url(s) + '">' + esc(G.capitulos[s].titulo) + '</a>';
      }).join('') + '</p>';
    }
    var i = orden.indexOf(slug), ant = orden[i - 1], sig = orden[i + 1];
    pie.innerHTML += '<div class="pager">' +
      (ant ? '<a class="ant" href="' + url(ant) + '"><small>← Anterior</small>' + esc(G.capitulos[ant].titulo) + '</a>' : '<span></span>') +
      (sig ? '<a class="sig" href="' + url(sig) + '"><small>Siguiente →</small>' + esc(G.capitulos[sig].titulo) + '</a>' : '') +
      '</div>';
    pie.innerHTML += '<p class="pie">Resumen de apoyo: no sustituye a las reglas oficiales. Basado en las Reglas Completas (Comprehensive Rules) de Magic: The Gathering vigentes desde el ' + esc(G.reglasVersion) + '.</p>';
    main.appendChild(pie);

    /* "En esta página" */
    var hs = [].slice.call(main.querySelectorAll('h2[id]'));
    if (hs.length > 1) {
      var li = hs.map(function (x) {
        return '<a href="#' + x.id + '" data-id="' + x.id + '">' + esc(x.firstChild.textContent.trim()) + '</a>';
      }).join('');
      var tocSide = document.createElement('aside');
      tocSide.className = 'toc-side'; tocSide.setAttribute('aria-label', 'En esta página');
      tocSide.innerHTML = '<p>En esta página</p>' + li;
      shell.appendChild(tocSide);

      var inline = document.createElement('details');
      inline.className = 'toc-inline';
      inline.innerHTML = '<summary>En esta página</summary><ol>' + hs.map(function (x) {
        return '<li><a href="#' + x.id + '">' + esc(x.firstChild.textContent.trim()) + '</a></li>';
      }).join('') + '</ol>';
      var resumenEl = main.querySelector('.resumen');
      resumenEl.parentNode.insertBefore(inline, resumenEl.nextSibling);

      if ('IntersectionObserver' in window) {
        var enlaces = {};
        [].forEach.call(tocSide.querySelectorAll('a'), function (a) { enlaces[a.getAttribute('data-id')] = a; });
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) {
              for (var k in enlaces) enlaces[k].classList.remove('activo');
              enlaces[e.target.id].classList.add('activo');
            }
          });
        }, { rootMargin: '-70px 0px -70% 0px' });
        hs.forEach(function (x) { io.observe(x); });
      }
    }
  }

  /* ---- términos del glosario dentro del texto: <a class="t" data-t="pila">pila</a> ---- */
  [].forEach.call(main.querySelectorAll('a.t[data-t]'), function (a) {
    a.href = base + 'glosario.html#' + a.getAttribute('data-t');
    var e = G.glosario.filter(function (g) { return g.id === a.getAttribute('data-t'); })[0];
    if (e) a.title = e.es + ' (' + e.en + '): ' + e.def;
  });

  /* ---- portada: lista de partes y capítulos ---- */
  var cont = document.getElementById('partes-home');
  if (cont) {
    cont.innerHTML = G.partes.map(function (p) {
      return '<section class="parte-home"><h2>Parte ' + esc(p.id) + ' · ' + esc(p.titulo) + '</h2>' +
        '<p>' + esc(p.descripcion) + '</p><ul class="caps">' +
        p.capitulos.map(function (s) {
          var c = G.capitulos[s];
          return '<li><a href="' + url(s) + '"><b>' + esc(c.titulo) + '</b><span class="en">' + esc(c.en) + '</span><small>' + esc(c.resumen) + '</small></a></li>';
        }).join('') + '</ul></section>';
    }).join('');
  }

  /* ---- glosario ---- */
  var lista = document.getElementById('lista-glosario');
  if (lista) {
    var items = G.glosario.slice().sort(function (a, b) { return a.es.localeCompare(b.es, 'es'); });
    var letras = {};
    items.forEach(function (g) { var l = norm(g.es).charAt(0).toUpperCase(); (letras[l] = letras[l] || []).push(g); });
    var claves = Object.keys(letras).sort();
    var az = document.getElementById('az');
    if (az) az.innerHTML = claves.map(function (l) { return '<a href="#letra-' + l + '">' + l + '</a>'; }).join('');
    lista.innerHTML = claves.map(function (l) {
      return '<h2 class="letra" id="letra-' + l + '">' + l + '</h2>' + letras[l].map(function (g) {
        var dest = g.cap.split('#')[0];
        return '<div class="entrada" id="' + esc(g.id) + '" data-b="' + esc(norm(g.es + ' ' + g.en + ' ' + (g.alt || []).join(' ') + ' ' + g.def)) + '">' +
          '<h3>' + esc(g.es) + '<span class="en-name">' + esc(g.en) + '</span></h3>' +
          '<p>' + esc(g.def) + '</p>' +
          '<p class="donde">Se explica en <a href="' + urlDestino(g.cap) + '">' + esc(G.capitulos[dest] ? G.capitulos[dest].titulo : dest) + '</a></p></div>';
      }).join('');
    }).join('');
    var filtro = document.getElementById('filtro');
    var vacio = document.getElementById('vacio');
    if (filtro) filtro.addEventListener('input', function () {
      var q = norm(filtro.value.trim()), n = 0;
      [].forEach.call(lista.querySelectorAll('.entrada'), function (e) {
        var ok = !q || e.getAttribute('data-b').indexOf(q) !== -1;
        e.style.display = ok ? '' : 'none'; if (ok) n++;
      });
      [].forEach.call(lista.querySelectorAll('.letra'), function (t) {
        var sig = t.nextElementSibling, hay = false;
        while (sig && !sig.classList.contains('letra')) { if (sig.style.display !== 'none') hay = true; sig = sig.nextElementSibling; }
        t.style.display = hay ? '' : 'none';
      });
      if (vacio) vacio.style.display = n ? 'none' : '';
    });
    if (location.hash) {                     /* el ancla puede existir solo tras generar la lista */
      var t = document.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView();
    }
  }

  /* ---- buscador ---- */
  var input = cab.querySelector('input'), res = cab.querySelector('.resultados');
  function buscar(q) {
    q = norm(q.trim());
    if (q.length < 2) return null;
    var caps = [], gl = [];
    orden.forEach(function (s) {
      var c = G.capitulos[s], t = norm(c.titulo + ' ' + c.en);
      if (t.indexOf(q) !== -1) caps.push({ p: 0, c: c, s: s });
      else if (norm(c.resumen).indexOf(q) !== -1) caps.push({ p: 1, c: c, s: s });
    });
    G.glosario.forEach(function (g) {
      var t = norm(g.es + ' ' + g.en + ' ' + (g.alt || []).join(' '));
      if (t.indexOf(q) !== -1) gl.push({ p: 0, g: g });
      else if (norm(g.def).indexOf(q) !== -1) gl.push({ p: 1, g: g });
    });
    caps.sort(function (a, b) { return a.p - b.p; });
    gl.sort(function (a, b) { return a.p - b.p; });
    return { caps: caps.slice(0, 5), gl: gl.slice(0, 8) };
  }
  function pintar() {
    var r = buscar(input.value);
    if (!r) { res.classList.remove('abierto'); res.innerHTML = ''; return; }
    var o = '';
    if (r.caps.length) {
      o += '<h4>Capítulos</h4>' + r.caps.map(function (x) {
        return '<a role="option" href="' + url(x.s) + '"><b>' + esc(x.c.titulo) + '</b><span>' + esc(x.c.en) + '</span></a>';
      }).join('');
    }
    if (r.gl.length) {
      o += '<h4>Glosario</h4>' + r.gl.map(function (x) {
        return '<a role="option" href="' + urlDestino(x.g.cap) + '"><b>' + esc(x.g.es) + '</b> <span>' + esc(x.g.en) + '</span></a>';
      }).join('');
    }
    if (!o) o = '<p>Nada con «' + esc(input.value.trim()) + '». Prueba con otra palabra, en español o en inglés.</p>';
    res.innerHTML = o; res.classList.add('abierto');
  }
  input.addEventListener('input', pintar);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var a = res.querySelector('a'); if (a) location.href = a.href; }
    if (e.key === 'ArrowDown') { var b = res.querySelector('a'); if (b) { e.preventDefault(); b.focus(); } }
  });
  res.addEventListener('keydown', function (e) {
    var a = document.activeElement;
    if (e.key === 'ArrowDown' && a.nextElementSibling) { e.preventDefault(); var n = a.nextElementSibling; if (n.tagName === 'H4') n = n.nextElementSibling; if (n) n.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); var p = a.previousElementSibling; if (p && p.tagName === 'H4') p = p.previousElementSibling; (p && p.tagName === 'A' ? p : input).focus(); }
  });
  document.addEventListener('click', function (e) { if (!cab.querySelector('.buscar').contains(e.target)) res.classList.remove('abierto'); });
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); input.focus(); input.select(); }
    if (e.key === 'Escape') { res.classList.remove('abierto'); side.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
  });

  /* ---- menú en móvil ---- */
  var btn = cab.querySelector('.menu-btn');
  btn.addEventListener('click', function () {
    var ab = side.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', ab ? 'true' : 'false');
  });
  side.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { side.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
  });
})();
