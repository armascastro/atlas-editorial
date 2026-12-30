---
title: Formulario público y actualización continua
---

El **Atlas Editorial Colombia** es una cartografía viva que se construye de forma colaborativa. Además del trabajo de campo presencial, el rastreo de ferias en retrospectiva y la verificación en fuentes públicas, el proyecto incorpora un **[formulario público de registro y actualización](https://forms.gle/1WhD71CgTba1sN5bA)** para que las propias editoriales, proyectos de autoedición, talleres gráficos, librerías, distribuidoras y ferias puedan sumar iniciativas nuevas o completar la información de su ficha.

## 1. Propósito dual del formulario

El formulario está diseñado con Google Forms y conectado directamente a una hoja de cálculo de Google Sheets con columnas equivalentes a la base maestra del Atlas. Cumple dos funciones:

* **Registro de proyectos nuevos:** permite incorporar iniciativas emergentes, regionales o de circulación subterránea que aún no han aparecido en las ferias o listados revisados.
* **Actualización y caracterización de fichas existentes:** facilita que los proyectos ya mapeados corrijan datos básicos y aporten información más detallada para mejorar su visibilidad ante lectores, librerías e investigadores.

## 2. Estructura del formulario (por bloques)

Para no abrumar a quien responde y facilitar el cruce con la matriz web, el formulario separa los campos mínimos de publicación de los datos progresivos de descubrimiento e investigación:

* **Bloque 0 — Tipo de solicitud:** permite indicar si se va a *registrar un proyecto nuevo* o *actualizar/completar una ficha existente*.
* **Bloque 1 — Identificación y clasificación principal *(Obligatorio)*:** recoge el nombre del proyecto, el **Rol en el ecosistema** (con bifurcación automática hacia las 7 categorías de *Iniciativa editorial* o las 7 categorías de *Actor del ecosistema*), ciudad/municipio, departamento/alcance y una descripción breve (300–400 caracteres).
* **Bloque 2 — Descubrimiento, canales y conexiones *(Opcional)*:** pensado para dar visibilidad ante lectores y librerías. Incluye líneas temáticas, formatos y materialidad, puntos de acceso y circulación, roles adicionales en el ecosistema, enlaces públicos (Instagram, sitio web, correo) y las conexiones directas (ferias, librerías, distribuidoras, talleres gráficos y alianzas, separadas por `;`).
* **Bloque 3 — Estructura, trayectoria y sostenibilidad *(Opcional — Investigación)*:** orientado a estudios comparados del sector y filtros avanzados. Recoge año de inicio (4 dígitos), uso de ISBN, forma organizativa, tamaño de catálogo, ritmo de novedades al año y modelo de financiamiento.

## 3. Reglas de diseño y manejo de datos

1. **Opciones cerradas y rangos:** en el formulario se priorizan listas desplegables, casillas de verificación y rangos cerrados (por ejemplo, `1 a 5 títulos`, `6 a 20 títulos`) para evitar respuestas inconsistentes y facilitar la respuesta rápida.
2. **Manejo limpio de campos vacíos:** las preguntas de los bloques 2 y 3 son opcionales. Cuando un campo queda en blanco, no se rellena con etiquetas como *"Sin información"* ni *"Por definir"*; simplemente se deja vacío en el YAML y no se muestra en la vista pública de la ficha hasta que sea completado.
3. **Respaldo cualitativo en entrevistas:** el detalle cualitativo sobre cuellos de botella del sector (costos de impresión, distribución, relación con librerías o compras públicas) se reserva para entrevistas personales en profundidad, no para el formulario.
4. **Control de permisos y edición:** el formulario permite a quien lo llena editar su respuesta y en cada ficha individual del sitio existe un enlace directo (*«¿Eres parte de este proyecto? Actualiza o completa esta ficha»*) que apunta al formulario.

## 4. Flujo de revisión e integración al Atlas

Las respuestas enviadas a través del formulario **no se publican de forma automática sin revisión**. Antes de incorporarse al repositorio en GitHub (`content/`), cada envío pasa por el [protocolo de limpieza y auditoría](/metodologia/2-obtencion-de-datos/01-protocolo-de-limpieza/):

1. **Cruce de duplicados:** se verifica por nombre normalizado y por `@usuario` de Instagram si el proyecto ya tiene ficha en `content/iniciativas-editoriales/` o `content/actores-del-ecosistema/`.
2. **Verificación y normalización:** se revisan las URLs, la descripción (asegurando que resuma el perfil y no liste ferias) y el formato de las etiquetas jerárquicas (`tags`).
3. **Actualización o creación en Markdown:** si es una ficha existente, se completan los campos nuevos y se añaden las conexiones (`[[Wikilinks]]`) en dirección única sin borrar información previa; si es nueva, se crea el archivo `.md` siguiendo la plantilla oficial del Atlas.
4. **Despliegue:** una vez verificada la ausencia de duplicados y enlaces rotos, los cambios se suben al repositorio y GitHub Actions recompila automáticamente `atlaseditorial.org`.

> **¿Tu proyecto hace parte del ecosistema?** Puedes enviar o actualizar tu ficha en cualquier momento desde el [Formulario oficial de registro y actualización](https://forms.gle/1WhD71CgTba1sN5bA).


---

Si quieres, el siguiente paso puede ser redactar la portada **`content/metodologia/index.md`** para enlazar toda esta documentación, o pasar a **`taxonomia-y-variables/matriz-de-variables.md`**. ¿Con cuál seguimos?