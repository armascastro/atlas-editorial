---
title: Protocolo de limpieza, verificación y auditoría de datos
---

Para que el **Atlas Editorial Colombia** mantenga su rigor como directorio de consulta pública y como insumo para la investigación, cada vez que se incorpora un lote nuevo —ya sea desde trabajo de campo presencial, listas de ferias, búsqueda web o respuestas del formulario público— se aplica un protocolo estricto de limpieza, normalización e integridad relacional.

## 1. Principio *bottom-up* y verificación estricta

La regla metodológica central es **verificar los datos factuales antes de clasificar**.

* **Datos base primero:** antes de asignar categorías o etiquetas temáticas (`lineas_tematicas`, `formatos_materialidad`), se confirman los datos verificables del proyecto: nombre comercial, ciudad sede, usuario de Instagram, sitio web y descripción breve.
* **Cero invención de datos:** nunca se infieren ni inventan URLs, cuentas de redes sociales, años de inicio ni perfiles de catálogo. Si un dato no puede confirmarse en una fuente pública confiable, se deja vacío.
* **Manejo limpio de vacíos:** los campos sin información **no se rellenan** con textos como *"Sin información"*, *"N/A"* o *"Pendiente"*. En la estructura interna (YAML) quedan vacíos y en la ficha pública simplemente se omiten hasta que el proyecto o una nueva búsqueda los complete.

## 2. Control de duplicados e identidad única

Dado que un mismo proyecto puede aparecer en múltiples ferias, cambiar su nombre de usuario en redes o figurar con ligeras variaciones en los listados oficiales, antes de crear una ficha nueva se realiza un doble cruce:

1. **Por nombre normalizado:** se verifica que el proyecto no exista en la base ignorando mayúsculas, minúsculas, tildes o diferencias de puntuación.
2. **Por usuario de Instagram (`@usuario`):** se contrasta el identificador de redes sociales. Si el `@` ya existe en otra ficha —por ejemplo, cuando una editorial cambia de handle entre una edición de feria y otra—, se unifica bajo un único nodo conservando el historial en sus notas.
3. **Nombre limpio sin `@`:** el título del proyecto nunca incluye el usuario de Instagram ni anotaciones de feria (ej. se usa `Luna Libros` y no `Luna Libros (@luna_libros)`).

## 3. Separación estricta entre atributos y relaciones

Para evitar redundancias y mantener el grafo de conexiones legible, cada tipo de información ocupa un lugar específico:

* **Descripciones de perfil, no de eventos:** el campo `descripcion_breve` resume exclusivamente qué es y qué publica el proyecto (su línea editorial, enfoque y origen). Se eliminan frases como *"Participante en..."* o *"Seleccionada en..."*, porque esa información ya vive en la capa de conexiones (`[[Wikilinks]]`).
* **Sin etiquetas redundantes:** en el campo `tags` se evita repetir información que ya está estructurada en el rol, la categoría, la ciudad o la red de conexiones (como `Feria`, `Revista`, `Distribución`, `BibloRed`, `CCEI` o nombres de eventos específicos).
* **Una sola dirección para las conexiones:** los vínculos entre proyectos y ferias, talleres, librerías o distribuidoras se registran siempre desde la **Iniciativa editorial** hacia el **Actor del ecosistema**. No se duplican listados manuales en sentido inverso; los enlaces entrantes (*Backlinks*) de Quartz generan esa vista automáticamente.

## 4. Higiene tipográfica y técnica para la web (Quartz)

Antes de publicar nuevas fichas o lotes actualizados, se aplican tres reglas de formato:

* **Consistencia de categorías y mayúsculas:** se normalizan los nombres de rol, categoría y ciudad (p. ej. unificando `Publicación periódica` o `Bogotá`) para evitar que el sistema divida un mismo grupo en dos filtros distintos.
* **Nomenclatura de direcciones postales:** en Colombia es habitual que las direcciones incluyan el símbolo numeral (p. ej. `Cra. 17 #36-32`). En Markdown, Obsidian y Quartz interpretan el `#` seguido de números como una etiqueta falsa (`#36-32`). Por ello, el carácter se escapa con barra invertida (`\#`) en el cuerpo de la ficha para que se muestre correctamente como dirección postal sin contaminar los índices de etiquetas.
* **Enlaces directos y seguros:** los usuarios de Instagram escritos en texto plano (`@usuario`) se convierten en enlaces reales clicables (`[@usuario](https://instagram.com/usuario)`), verificando no alterar correos electrónicos ni duplicar enlaces ya formateados.

## 5. Auditoría de integridad referencial

Después de cada actualización o migración desde hojas de cálculo hacia el repositorio en Markdown, se ejecuta una validación en tres puntos:

* **Cero enlaces rotos:** todo `[[Wikilink]]` incluido en `## Conexiones en el ecosistema` debe coincidir exactamente con el nombre de una ficha existente (verificando nombres sanitizados cuando contienen caracteres inválidos para archivos como `/`, `:` o `?`).
* **Sin nodos fantasma:** se cruzan las listas de relaciones con el inventario de fichas activas para evitar referencias a proyectos que fueron excluidos o renombrados.
* **Etiquetas jerárquicas sincronizadas:** los `tags` en formato slug (en minúsculas, sin tildes y con guiones, como `rol/`, `categoria/`, `ciudad/` y `depto/`) se generan únicamente a partir de los campos que sí tienen dato.

> **Nota sobre alcance y evolución:** este protocolo se aplica de forma continua. La información visible en el sitio refleja el corte de las ferias, visitas presenciales, búsquedas web y envíos de formulario procesados hasta la fecha, y se mantiene abierta a correcciones y ampliaciones por parte de la comunidad editorial.