---
title: Diseño visual y bitácora técnica
---

Este documento recoge todas las decisiones de diseño, arquitectura de interfaz, corrección de contenido y optimizaciones aplicadas a **`atlaseditorial.org`** (Quartz v5). La estrategia priorizó sobrescrituras limpias en `quartz/styles/custom.scss`, ajustes declarativos en `quartz.config.yaml` y scripts ligeros compatibles con la navegación SPA de Quartz (evento `nav`), **evitando modificar el motor interno del generador**.

## 1. Identidad visual

* **Paleta pastel estilo risografía:**
  * Modo oscuro cálido: base `#1A181B` y superficies `#242126`.
  * Modo claro tipo papel: `#F6F3EC` y `#ECE8E0`.
  * Acentos por categoría: rosa riso (`#E89EB8`), melocotón (`#E69F83`), mostaza (`#E5C57B`), lavanda (`#B89EC9`), verde salvia (`#9FC299`) y azul cielo (`#8BB2E6`).
* **Tipografías:** *Schibsted Grotesk*, *Source Sans Pro* e *IBM Plex Mono*.
* **Geometría y textura:** esquinas editoriales de bajo radio (`3px`–`6px`) y una cuadrícula sutil de puntos (*dot-grid*) en `body` mediante `radial-gradient` cada `22px` (`--dot-grid-spacing: 22px; --dot-grid-radius: 1px;`), desactivada en `@media print`.

## 2. Barra superior fija (*Top Bar*) y respiro del contenido

Basado en la ingeniería inversa de la referencia `devbook.zip` (también construida en Quartz v5):

* **Reorganización de cabecera:** en escritorio (`min-width: 800px`), `.page-title`, `.toolbar` y `.flex-component` se transformaron en una barra superior horizontal fija (`position: fixed; top: 0;`) con la marca (*Atlas editorial Colombia*) a la izquierda, el buscador centrado (`Ctrl+K`) y los controles de tema/modo lectura a la derecha.
* **Alineación al píxel:** se unificó la altura de los tres bloques con `height: var(--site-header-height) !important;` (`3.25rem`), `box-sizing: border-box;` y `margin: 0 !important;` para eliminar el desnivel de ~4px en el borde inferior izquierdo.
* **Respiro vertical:** se ajustó `body { padding-top: calc(var(--site-header-height) + 1.5rem) !important; }` para evitar que el contenido quede pegado a la barra fija.

## 3. Selector desplegable de secciones (`.ns-scope`)

El componente `@quartz-community/explorer` nativo solo muestra la estructura física de carpetas (`actores-del-ecosistema` e `iniciativas-editoriales`). Para replicar la navegación contextual de `devbook.zip`:

* **Implementación:** script ligero compatible con SPA (evento `nav`) que inyecta `.ns-scope` al inicio de `.sidebar.left`, compuesto por un botón principal (`.ns-trigger`), un chip de icono SVG (`.ns-chip`), título dinámico (`.ns-name`) y menú flotante (`.ns-menu`).
* **Secciones incluidas:** *Inicio*, *Iniciativas editoriales*, *Actores del ecosistema* y (tras un separador `.ns-sep`) las 7 categorías principales enlazadas a sus respectivas rutas `/tags/categoria/...`.
* **Detección de ruta activa:** compara `window.location.pathname` para actualizar automáticamente el icono, color pastel y texto del botón principal, marcando la opción actual con un indicador `✓`.
* **Optimización de scroll y ancho:** se configuró `.ns-menu` con `width: max(100%, 248px)`, `max-height: 75vh`, `overflow-x: hidden`, `box-sizing: border-box` en `.ns-opt` y scrollbars finos (`scrollbar-width: thin` y `::-webkit-scrollbar`) para evitar textos truncados y eliminar la barra horizontal.

## 4. Limpieza del Explorador nativo y alineación de páginas internas

* **Ocultamiento en escritorio:** al estar resuelta la navegación mediante `.ns-scope`, el buscador y las tarjetas de categorías, se ocultó `.explorer` en pantallas `min-width: 800px` (`display: none !important;`), evitando listas alfabéticas redundantes de 43 o 224 registros. El plugin se mantuvo activo en `quartz.config.yaml` para preservar el botón hamburguesa en móvil.
* **Estabilidad de scroll:** se añadió `scrollbar-gutter: stable`, `scrollbar-width: thin` y `white-space: nowrap` en los títulos de carpeta para evitar saltos de ancho.
* **Alineación vertical en páginas internas:** se eliminó el `margin-top: 6rem` por defecto de Quartz en `.page-header` y se redujeron los márgenes de `.breadcrumb-container` (`0.25rem`) y `.article-title` (`0.75rem`) para que los *breadcrumbs* (`Home > Iniciativas editoriales`) queden exactamente a la misma altura visual que `.ns-scope`.

## 5. Portada (`index.md`): *Bento Grid* y fila inferior 60/40

* **Distribución ancha:** en `body[data-slug="index"]` (`min-width: 1201px`), se ocultó `.sidebar.right` y se definió un grid de 2 columnas (`280px auto`) para que el *bento grid* aproveche todo el ancho disponible.
* **Interactividad de tarjetas:** se aplicó efecto *hover* suave (`transform: translateY(-2px)` y mezcla sutil del color de acento con `color-mix`).
* **Bloque inferior dividido (`.atlas-bottom-split`):** separado por un borde superior (`border-top: 1px solid var(--gray)`), organiza dos columnas (`1.45fr 1fr` en escritorio, 1 columna en `< 900px`):
  * **Izquierda (~60% — `#atlas-home-graph`):** reubica dinámicamente el componente `.graph` nativo de Quartz dentro de la portada mediante el evento `nav`.
  * **Derecha (~40% — `.atlas-participate-card`):** tarjeta editorial de llamado a la acción (*«¿Tu proyecto hace parte del ecosistema?»*) con botón primario hacia el formulario de registro y actualización.

## 6. Índices secundarios y depuración de contenido (`content/`)

* **Tarjetas de categoría en subíndices:** en `content/actores-del-ecosistema/index.md` y `content/iniciativas-editoriales/index.md`, se reemplazaron las listas simples con viñetas por grillas responsivas (`.subindex-cats` y `.subindex-cat-card`) con el conteo de registros a la derecha.
* **Limpieza de etiquetas redundantes:** se ocultaron en `.page-listing .section .tags` los tags de `rol/` y `depto/` para dejar los listados más limpios y escaneables (especialmente en móvil).
* **Eliminación de metadatos de blog:** se desactivó `ContentMeta` para quitar fechas de publicación y tiempos de lectura en las fichas y listados.
* **Corrección de texto residual:** se eliminaron referencias literales tipo `` / `` en los párrafos introductorios de los subíndices.
* **Escape del carácter `#` en direcciones:** se escaparon las nomenclaturas postales colombianas en el cuerpo de los `.md` (ej. `Cra. 17 #36-32` → `Cra. 17 \#36-32`) para evitar que Obsidian/Quartz las interprete como etiquetas falsas (como `#36-32`), respetando el frontmatter YAML, encabezados Markdown y etiquetas reales.

## 7. Pie de página (*footer*) y Colofón

* **Enlaces principales:** en `quartz.config.yaml` se reemplazaron los enlaces por defecto de Quartz (GitHub/Discord) por *Registrar proyecto*, *Actores del ecosistema* e *Iniciativas editoriales*.
* **Bloque Colofón (`.atlas-colophon`):** incorporado encima de los enlaces del pie de página (sin duplicación en navegación SPA), con los créditos de desarrollo de [Rogmy Armas](https://www.instagram.com/rogmyarmas/), asesoría de [Eduardo Febres](https://kellogg.nd.edu/eduardo-febres), referencia metodológica a [morel.la](https://morel.la) y mención al servicio de humanidades digitales [refracta](https://refractaservicio.github.io/).
* **Adaptación móvil:** en pantallas `max-width: 600px`, los enlaces del pie se apilan en columna (`flex-direction: column; gap: 0.5rem;`).
