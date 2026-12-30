---
title: Diccionario de etiquetas jerárquicas
---

En **Quartz v5**, las páginas índice de etiquetas (`/tags/...`) permiten que cualquier visitante haga clic en un atributo y explore todas las fichas que coinciden sin necesidad de un servidor externo. Para mantener el árbol de etiquetas ordenado y evitar colisiones entre campos, el Atlas utiliza **tags jerárquicos en formato *slug***.

## 1. Reglas de formato

* Siempre en **minúsculas**.
* **Sin tildes** ni caracteres especiales.
* **Sin espacios**: se reemplazan por guiones (`-`).
* Se generan **únicamente para los campos que sí tienen dato** en el encabezado YAML de la ficha.

## 2. Prefijos oficiales

| Prefijo | Campo de origen | Ejemplo |
| --- | --- | --- |
| `rol/` | `rol_ecosistema` | `rol/iniciativa-editorial` |
| `categoria/` | `categoria` | `categoria/microeditorial-sello-de-nicho` |
| `ciudad/` | `ciudad` | `ciudad/bogota` |
| `depto/` | `departamento_alcance` | `depto/bogota-d-c` o `depto/nodo-internacional-referente` |
| `tema/` | `lineas_tematicas` | `tema/ciencia-ficcion` *(un tag por cada línea temática)* |
| `formato/` | `formatos_materialidad` | `formato/risografia` *(un tag por cada formato)* |

## 3. Qué NO se incluye en `tags`

Para no duplicar información ni saturar los filtros, en `tags` se excluyen explícitamente:

* **Nombres de ferias o eventos** (ej. *La Vuelta 2026*, *Papel Caliente*): esa información vive en la sección `## Conexiones en el ecosistema` mediante `[[Wikilinks]]`.
* **Etiquetas de centralidad o red** (ej. `puente`, `distribucion`): se derivan automáticamente de la estructura del grafo.
* **Etiquetas vacías o genéricas** (ej. `independiente`, `colombia`, `sin-informacion`): todo el mapa pertenece al ecosistema independiente colombiano.

## 4. Visualización en listados de la web

En las vistas secundarias de listado (`/actores-del-ecosistema/` e `/iniciativas-editoriales/`), la interfaz oculta por CSS los prefijos más redundantes (`rol/` y `depto/`) para que el escaneo visual sea más limpio y legible, especialmente en pantallas móviles.