---
title: Taxonomía y clasificación del ecosistema
---

Para evitar ambigüedades en la consulta pública y permitir filtros comparables para la investigación, el **Atlas Editorial Colombia** descarta las etiquetas planas o compuestas (como `Editorial / Taller`) y adopta una **taxonomía jerárquica de dos niveles**, complementada por una capa transversal de etiquetas y facetas.

En la migración desde el prototipo inicial en Kumu hacia la web pública (`atlaseditorial.org`), se abandonaron los nombres técnicos heredados (`Type` y `Subtype`) para usar etiquetas autoexplicativas:

* **Rol en el ecosistema** *(antes `Type`)*: distingue de forma excluyente entre quienes **producen publicaciones** y quienes **articulan su impresión, circulación, venta o encuentro**.
* **Categoría** *(antes `Subtype`)*: clasifica la escala, la lógica de producción y el modo de circulación dentro de cada rol (un único valor por ficha).

## 1. Nivel 1: Rol en el ecosistema

* **Iniciativa editorial:** proyectos cuya función principal o central es concebir, editar y publicar libros, fanzines, cómics o publicaciones periódicas.
* **Actor del ecosistema:** nodos articuladores que no tienen la edición de catálogo propio como actividad prevalente, pero sostienen la infraestructura de impresión, distribución, comercialización, agremiación, memoria o encuentro del sector.

## 2. Nivel 2: Categorías de Iniciativas editoriales

| Categoría | Criterios operativos y rasgos definitorios |
| --- | --- |
| **Editorial independiente consolidada** | Casas formalizadas (usualmente micro o pequeñas empresas) con trayectoria sostenida, catálogo amplio o regular, uso sistemático de ISBN, procesos estables de evaluación editorial y presencia en librerías y ferias institucionales. |
| **Microeditorial / Sello de nicho** | Proyectos de escala muy pequeña (a menudo unipersonales o de equipo mínimo), de ciclo largo y producción selectiva, enfocados en un nicho literario, visual, temático o de género específico, con circulación mixta en librerías y ferias. |
| **Editorial artesanal, cartonera o comunitaria** | Iniciativas donde la manufactura manual (encuadernación a mano, cartón reciclado, tela, tirajes muy cortos) y/o los procesos territoriales y comunitarios constituyen el eje del proyecto editorial. |
| **Colectivo fanzinero, gráfica y autoedición** | Proyectos vinculados a la contracultura, el fanzine, el cómic *underground*, la risografía, la serigrafía y el libro de artista; suelen operar como colectivos o laboratorios gráficos fuera del circuito del ISBN y circular en ferias autogestionadas. |
| **Autopublicación / Proyecto de autorx** | Iniciativas centradas en la obra propia de un autor, ilustrador o historietista que concentra en una misma persona o proyecto la creación, edición y distribución de sus publicaciones. |
| **Editorial híbrida / Servicios editoriales** | Proyectos independientes que mantienen un catálogo propio, pero cuya operación combina o se sostiene mediante servicios editoriales o coediciones financiadas por los autores. |
| **Publicación periódica independiente** | Proyectos dedicados exclusivamente a revistas o periódicos independientes sin un catálogo propio de libros. |

## 3. Nivel 2: Categorías de Actores del ecosistema

| Categoría | Función estructural en el ecosistema |
| --- | --- |
| **Feria** | Ferias institucionales, encuentros editoriales y ferias autogestionadas que operan como nodos de venta directa y sociabilidad. |
| **Librería** | Librerías independientes y librerías-café cuya actividad principal es la comercialización de libros al público. |
| **Distribuidora** | Distribuidoras y plataformas logísticas especializadas en la circulación de catálogos independientes. |
| **Taller / Estudio gráfico** | Talleres de risografía, serigrafía, encuadernación, imprenta y estudios de diseño que prestan servicios o producen gráfica sin ser primariamente una editorial. |
| **Espacio cultural** | Centros culturales, salas expositivas o cafés que albergan ferias, lanzamientos o puntos de lectura. |
| **Gremio / Red** | Asociaciones gremiales, redes territoriales y circuitos articuladores del sector. |
| **Archivo / Investigación** | Proyectos centrados en rescate de archivo, memoria gráfica o investigación sin catálogo editorial comercial. |

## 4. Reglas operativas para casos híbridos y de frontera

Para evitar duplicar nodos o fragmentar los filtros del directorio web, se aplican cuatro reglas de desambiguación:

1. **Actividad dominante para nodos con doble rol:** cada proyecto recibe un único rol y una única categoría principal según su actividad dominante de cara al lector; su rol secundario se registra en *Roles adicionales* o en `tags` (por ejemplo, un taller que también edita o una librería que publica ocasionalmente).
2. **Transición de revistas con sello de libros:** cuando una publicación periódica desarrolla un catálogo sustantivo de libros, deja de clasificarse en *Publicación periódica independiente* y pasa a la categoría de libros que corresponda a su escala, conservando *Revista* o *Publicación periódica* como etiqueta.
3. **Diferenciación entre colectivo y gremio:** el rol de *Gremio / Red* se reserva para asociaciones gremiales o circuitos territoriales articuladores (como el *CCEI*), diferenciándolo de los proyectos colaborativos de base o colectivos fanzineros.
4. **Alcance geográfico:** los proyectos colombianos se normalizan por `Ciudad / Municipio` y `Departamento / Alcance`. En caso de incorporar referentes extranjeros aliados a la red, se marcan como `Nodo internacional (referente)` para no distorsionar los conteos nacionales.

### En esta sección
* [[01-matriz-de-variables|Matriz de variables y facetas web]]
* [[02-diccionario-tags|Diccionario de etiquetas jerárquicas]]