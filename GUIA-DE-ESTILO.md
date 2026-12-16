# Cómo añadir contenido a la guía

La guía es HTML estático, sin compilar nada. Todo el menú, las migas de pan, el
anterior/siguiente, el buscador, la portada y el glosario salen de un único
archivo: `assets/indice.js`.

## Añadir un capítulo nuevo

1. Copia la plantilla de abajo a `capitulos/<slug>.html` (el slug va en minúsculas, sin acentos y con guiones).
2. En `assets/indice.js`, añade su entrada en `capitulos` (título, nombre en inglés, resumen de una frase y capítulos relacionados).
3. En `assets/indice.js`, añade el slug a la lista `capitulos` de la parte que le toque. Si es un bloque nuevo de temas, crea una parte nueva.
4. Añade los términos nuevos al `glosario` (una entrada por término).

No hace falta tocar nada más: el menú, la portada y el buscador se actualizan solos.

## Plantilla de capítulo

El título, el nombre en inglés y la frase resumen los pone el script a partir de `indice.js`. Tú escribes solo el cuerpo.

```html
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Título · Guía de reglas de Magic</title>
<meta name="description" content="Frase resumen.">
<link rel="stylesheet" href="../assets/estilo.css">
</head>
<body data-tipo="cap" data-slug="mi-slug" data-base="../">
<main id="contenido">

<p>Entrada: qué problema resuelve este tema, en dos o tres frases.</p>

<h2 id="idea-1">Primera idea<span class="sub-en">English name</span></h2>
<p>Explicación contada, con el porqué. Los términos del glosario se enlazan así:
<a class="t" data-t="id-del-glosario">texto</a>.</p>

<h2 id="ejemplo">Ejemplo con cartas reales<span class="sub-en">A worked example</span></h2>

<section class="esencial">
  <h2 id="esencial">Lo esencial</h2>
  <ol><li>…</li><li>…</li><li>…</li></ol>
</section>
<p class="reglas-of"><b>Reglas oficiales:</b> número (título en inglés).</p>

</main>
<script src="../assets/indice.js"></script>
<script src="../assets/guia.js"></script>
</body>
</html>
```

## Criterios de redacción

- Un capítulo, un tema. Si crece demasiado, se parte en dos.
- Segunda persona («tú») y frases que cuenten el porqué. Nada de listas de órdenes.
- Los números de regla no van en el cuerpo: van en «Reglas oficiales», al final.
- Todo ejemplo usa cartas reales de Commander. Comprueba su texto actual antes de publicarlo.
- Cada `h2` lleva un `id` estable, porque el glosario y el buscador enlazan a esas anclas. No los cambies sin actualizar `indice.js`.
- Cada capítulo cierra con «Lo esencial» (3 o 4 ideas).

## Probarlo en local

```
python3 -m http.server 8000
```

y abre http://localhost:8000. Abrir los archivos con doble clic no sirve en todos los navegadores.
