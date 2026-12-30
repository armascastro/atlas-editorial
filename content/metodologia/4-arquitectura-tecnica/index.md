---
title: Arquitectura técnica y publicación
---

El **Atlas Editorial Colombia** (`atlaseditorial.org`) está construido como un **sitio web estático basado en archivos de texto plano (Markdown)**, sin servidor de backend ni bases de datos SQL. Esta decisión prioriza la longevidad, el bajo costo de mantenimiento, la portabilidad de los datos y la edición directa desde un entorno local.

## 1. De Kumu a Obsidian + Quartz + GitHub Pages

El proyecto nació en **Kumu** mediante dos hojas relacionales (`Elements` y `Connections`). Para ganar control editorial, escalabilidad hacia futuros catálogos históricos y una experiencia de lectura propia, se migró a un stack de archivos planos:

* **Obsidian (vault local):** funciona como entorno de edición y gestión de las fichas en Markdown (`.md`).
* **Quartz v5:** generador de sitios estáticos pensado para bóvedas de Obsidian. Compila las fichas en HTML, mantiene el buscador instantáneo (`Ctrl+K` / `⌘+K`), las páginas índice de etiquetas (`/tags/...`), la vista de grafo (*Graph View*) y los enlaces entrantes (*Backlinks*).
* **GitHub + GitHub Actions (Node 22):** aloja el repositorio y ejecuta la compilación automática cada vez que se suben cambios (`git push`), evitando depender de compilaciones locales.
* **GitHub Pages + dominio propio:** publica el sitio de forma gratuita en **`atlaseditorial.org`** con certificado HTTPS.

## 2. Modelo de «datos como archivos» (fuente única de verdad)

Cada proyecto del ecosistema es un único archivo `.md` dentro de dos carpetas principales:

```text
content/
├── iniciativas-editoriales/   # Editoriales, microeditoriales, cartoneras, colectivos, autoedición, revistas
├── actores-del-ecosistema/    # Ferias, librerías, distribuidoras, talleres gráficos, espacios, gremios, archivos
└── metodologia/               # Esta documentación pública
- **Encabezado YAML (_frontmatter_):** almacena exclusivamente los atributos y filtros de la matriz (rol, categoría, ciudad, departamento/alcance, descripción breve, líneas temáticas, formatos, enlaces y datos de investigación), más los `tags` jerárquicos.
    
- **Cuerpo en Markdown:** contiene la descripción legible, los enlaces públicos (Instagram, sitio web, contacto) y el bloque estandarizado de conexiones (`[[Wikilinks]]`).
    
- **Migración reproducible:** las tablas maestras (CSV) se transforman en archivos `.md` mediante un script de Python (`scripts/migrar_csv_a_obsidian.py`), sanitizando únicamente caracteres inválidos para sistema de archivos (`/ \ : * ? " < > |`) sin alterar el título original ni los enlaces internos.
```

## 3. Reglas de mantenimiento del repositorio

El mantenimiento continuo del vault se rige por un archivo interno (`RULES.md`) en la raíz del proyecto que asegura:

- **Cero duplicados** (cruce previo por nombre normalizado y por `@usuario` de Instagram).
    
- **Cero invención de datos** y manejo limpio de campos vacíos (se omiten en la ficha pública en lugar de mostrar _"Sin información"_).
    
- **Cero enlaces rotos** en los `[[Wikilinks]]` antes de cada publicación.
    
- **Estabilidad de URLs:** no se reestructuran las carpetas físicas por categoría o ciudad; toda la navegación cruzada se resuelve mediante etiquetas jerárquicas (`/tags/...`) y el buscador.
    

### En esta sección

- [[01-conexiones-y-grafo|Conexiones, grafo interactivo y enlaces entrantes]]
    
- [[02-diseno-y-bitacora|Diseño visual y bitácora técnica]]