---
title: Conexiones, grafo interactivo y enlaces entrantes
---

Una de las principales diferencias entre trabajar en **Kumu** y en **Obsidian + Quartz** es la forma en que se representan las redes. Mientras Kumu exige mantener una tabla separada de aristas (`Connections`), en Quartz las relaciones nacen directamente de **enlaces internos (`[[Wikilinks]]`)** escritos entre archivos `.md`.

Para que la red sea legible, fácil de mantener y no pierda el sentido de cada vínculo, el Atlas aplica cuatro reglas de arquitectura relacional:

## 1. Las conexiones viven en el cuerpo Markdown, no en el YAML

Quartz genera un sitio estático y no ejecuta consultas dinámicas sobre propiedades YAML (como *Dataview*). Su **vista de grafo (*Graph View*)** y su panel de **enlaces entrantes (*Backlinks*)** indexan principalmente los `[[Wikilinks]]` presentes en el cuerpo del documento.

Por esa razón:

- El **YAML** guarda únicamente atributos de filtro (rol, categoría, ciudad, temáticas, formatos, ISBN, financiamiento).
- El **bloque de conexiones** se ubica siempre al final del cuerpo Markdown bajo el encabezado `## Conexiones en el ecosistema`.

Ejemplo dentro de la ficha de una iniciativa editorial:

```markdown
## Conexiones en el ecosistema

- **Distribución:** [[Umbral Distribuye]], [[La Diligencia Libros]]
- **Impresión y producción:** [[Taller Colmillo]]
- **Librerías:** [[Librería Savia]]
- **Ferias en las que participa:** [[Festival Meteorito 2024]], [[Festival Meteorito 2025]]
- **Alianzas / Coediciones:** [[Ediciones Réplica]]
```

Solo se renderizan las líneas que tienen al menos una conexión real.

## 2. Regla de dirección única

Para no duplicar trabajo ni desincronizar listas de decenas de participantes, **las conexiones se registran en un solo sentido**:

- Siempre **desde la Iniciativa editorial hacia el Actor del ecosistema** (feria, librería, distribuidora, taller gráfico, espacio cultural o gremio).
- En la ficha de una feria o una librería no se escribe a mano la lista de participantes; Quartz genera automáticamente ese listado en la sección de *Backlinks*.
- Para vínculos horizontales entre pares (alianzas, coediciones o colectivos hermanos), basta con enlazar desde una de las dos fichas.

## 3. Nombres consistentes y aliases

Para evitar enlaces rotos, todo `[[Wikilink]]` debe coincidir exactamente con el nombre de un archivo `.md` existente en `content/iniciativas-editoriales/` o `content/actores-del-ecosistema/`. Cuando el nombre oficial de un proyecto contiene caracteres prohibidos por el sistema de archivos (como `/` o `:`), se sanitiza únicamente el nombre del archivo manteniendo intacto el campo `title` y el enlace interno.

## 4. El grafo en la portada y en las fichas

- **En cada ficha y subíndice:** Quartz muestra el grafo local en la barra lateral derecha junto con los enlaces entrantes.
- **En la portada (`index.md`):** para aprovechar el ancho completo en escritorio para las tarjetas modulares (*bento grid*), la barra lateral derecha se oculta y un script ligero (compatible con la navegación SPA de Quartz) reubica dinámicamente el componente `.graph` dentro del bloque inferior izquierdo (**60% del ancho**), acompañado a su derecha (**40%**) por la tarjeta de participación ciudadana.