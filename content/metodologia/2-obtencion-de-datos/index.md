---
title: Obtención y construcción de los datos
---

La base de datos del **Atlas Editorial Colombia** no parte de un censo estático ni de un único directorio gremial, sino de una **metodología mixta, acumulativa e iterativa**. Combina trabajo de campo presencial, rastreo cronológico inverso de ferias, extracción de fuentes públicas, procesamiento asistido con inteligencia artificial y participación directa de los proyectos.

## 1. Paso a paso: cómo se levantó y transformó la base de datos

El proceso siguió cinco etapas sucesivas desde la recolección inicial hasta la publicación web:

1. **Recolección manual y en bruto desde ferias y campo:** el proyecto nació mediante visitas presenciales a ferias y librerías independientes, compra directa de ejemplares y anotación manual. Para escalar de forma ordenada, se tomó a las ferias como radares del ecosistema en sentido retrospectivo —partiendo de las ediciones más recientes hacia atrás: *La Vuelta* (2025 y 2026), *ARTBO Encuentro Editorial* (2026), *Papel Caliente* (2025 y 2026) y *Festival Meteorito* (2021, 2023, 2024 y 2025)—. De cada una se recopilaron notas de prensa, actas en PDF, convocatorias oficiales, flyers, fotografías de carteles y publicaciones en Instagram.
2. **Estructuración inicial con Gemini (primera tabla relacional):** toda esa información en bruto se procesó en Gemini para extraer nombres, eliminar duplicados y armar una primera tabla relacional en formato Kumu con dos hojas (`Elements` y `Connections`), que reunió **198 registros** (**192 proyectos**, **5 ferias** y **1 gremio**) y **307 conexiones**.
3. **Primer corpus y enriquecimiento factual (*bottom-up*):** antes de asignar etiquetas definitivas, se buscó por lotes en fuentes públicas para completar `Ciudad`, `Instagram`, `Web` y `Description`. Tras aplicar la exclusión de referentes internacionales y el criterio de prevalencia editorial sobre fundaciones, se cerró el **primer corpus normalizado** con **190 nodos nacionales** y **294 conexiones**.
4. **Taxonomía definitiva y segundo corpus ampliado:** a partir de la literatura comparada y de los datos verificados, se aplicó la taxonomía de dos niveles (**Rol en el ecosistema** y **Categoría**). Luego se integraron las ediciones históricas del *Festival Meteorito* (2021, 2023, 2024 y 2025) y se completaron las descripciones faltantes, consolidando el **segundo corpus** de **267 nodos y 418 aristas** en la plantilla `Plantilla_Migracion_Mapa_Editoriales_Colombia.csv`.
5. **Conversión automatizada a Markdown con Antigravity:** esa tabla estructurada se procesó con Antigravity mediante el script `scripts/migrar_csv_a_obsidian.py`, transformando cada fila en un archivo `.md` independiente con su encabezado YAML y sus conexiones en formato `[[Wikilinks]]`, listos para gestionarse en Obsidian y publicarse en `atlaseditorial.org` con Quartz v5 y GitHub Pages.

## 2. Metodología combinada actual (en curso)

Actualmente el Atlas se mantiene vivo mediante cuatro vías que se retroalimentan de forma continua:

- **Trabajo presencial:** recorridos por librerías y ferias independientes, compra de publicaciones y registro manual de proyectos emergentes.
- **Extracción y *scraping* de listados de ferias:** incorporación de nuevas ediciones y ferias regionales a partir de actas oficiales en PDF, prensa, archivos web y publicaciones en redes sociales.
- **Verificación y enriquecimiento web (*bottom-up*):** confirmación en fuentes públicas de `Ciudad`, `Instagram`, `Web` y `Description` antes de asignar clasificaciones definitivas.
- **Formulario público y entrevistas:** recepción de nuevos registros y actualizaciones de caracterización (temáticas, formatos, canales de circulación, ISBN, escala y financiamiento) enviadas directamente por los proyectos.

## 3. Carácter vivo y limitaciones

Por su propia naturaleza, el Atlas es una **cartografía abierta y en construcción**. Las cifras y vínculos visibles reflejan el corte de las ferias, visitas y envíos procesados hasta la fecha.

Asimismo, se reconoce un **sesgo de visibilidad digital** en la fase de verificación en línea: los proyectos muy subterráneos o de tiraje mínimo suelen operar únicamente en Instagram con baja indexación en buscadores. Por esa razón, la combinación entre el trabajo de campo presencial y el formulario público resulta indispensable.

### En esta sección
- [[01-protocolo-de-limpieza|Protocolo de limpieza, verificación y auditoría de datos]]
- [[02-formulario-y-actualizacion|Formulario público y actualización continua]]