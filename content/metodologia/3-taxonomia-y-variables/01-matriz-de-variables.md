---
title: Matriz de variables y facetas web
---

Para pasar de una visualización exploratoria a una web de consulta útil tanto para **lectores y librerías** como para **investigadores**, el Atlas evoluciona hacia una **taxonomía facetada**. La matriz distingue entre **campos mínimos de lanzamiento** (obligatorios para publicar una ficha) y **campos progresivos** (opcionales que se completan mediante el formulario público y entrevistas sin romper los filtros de búsqueda).

## Bloque 1: Identificación y clasificación principal *(Obligatorio para publicar)*

Estos campos garantizan que toda ficha aparezca correctamente ubicada desde el primer día:

| Variable (etiqueta web) | Tipo de campo | Opciones cerradas / formato |
| --- | --- | --- |
| **Nombre del proyecto** | Texto corto | Nombre público principal (sin `@usuario` ni anotaciones). |
| **Rol en el ecosistema** | Selección única | `Iniciativa editorial` · `Actor del ecosistema` |
| **Categoría** | Selección única (condicionada al Rol) | Las 7 categorías de *Iniciativa editorial* o las 7 categorías de *Actor del ecosistema*. |
| **Ciudad / Municipio** | Selección única / texto | Lista normalizada (Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Manizales, etc.) + opción de texto si es otro. |
| **Departamento / Alcance** | Selección única | Departamentos de Colombia + `Bogotá D.C.` + `Nodo internacional (referente)`. |
| **Descripción breve** | Texto largo | Máximo 300–400 caracteres para la tarjeta pública (qué es y qué publica, sin listar ferias). |

## Bloque 2: Descubrimiento y circulación *(Opcional — Lectores y librerías)*

Son las facetas visibles en el buscador y en la ficha pública. Cuando un dato aún no ha sido recopilado, se deja vacío y no se muestra como etiqueta:

| Variable (etiqueta web) | Tipo de campo | Opciones cerradas |
| --- | --- | --- |
| **Líneas temáticas** | Selección múltiple | `Narrativa` · `Poesía` · `Ensayo y crítica` · `Literatura infantil y juvenil (LIJ)` · `Cómic y novela gráfica` · `Fotolibro y artes visuales` · `Pensamiento, política y ciencias sociales` · `Edición científica / académica` · `Disidencias, feminismos y género` · `Memoria, territorio y archivo` · `Otro` |
| **Formatos y materialidad** | Selección múltiple | `Libro impreso estándar` · `Encuadernación artesanal / cartonera / tela` · `Fanzine` · `Risografía / Serigrafía` · `Libro de artista` · `Publicación periódica (revista / periódico)` · `Digital / Acceso abierto` |
| **Puntos de acceso y circulación** | Selección múltiple | `Tienda web / Venta directa` · `Librerías independientes` · `Librerías de cadena` · `Distribuidoras` · `Ferias institucionales` · `Ferias autogestionadas / gráficas` · `Bibliotecas / Trueque / Descarga libre` |
| **Roles adicionales en el ecosistema** | Selección múltiple | `También es taller gráfico / imprenta` · `También es librería` · `También distribuye` · `También edita revista periódica` · `También organiza ferias o encuentros` |
| **Enlaces y contacto público** | URL / Texto | Sitio web, Instagram (`@usuario`), correo de contacto o catálogo en línea. |

## Bloque 3: Estructura, trayectoria y sostenibilidad *(Opcional — Investigación)*

Este bloque alimenta los filtros avanzados de investigación y funciona al mismo tiempo como guion base para entrevistas en profundidad:

| Variable (etiqueta web) | Tipo de campo | Opciones cerradas | Uso en investigación |
| --- | --- | --- | --- |
| **Año de inicio** | Número (4 dígitos) | Año de fundación o primera publicación. | Permite medir recambio generacional y supervivencia. |
| **Uso de ISBN** | Selección única | `Sistemático (en todo o casi todo el catálogo)` · `Ocasional (solo en algunos títulos)` · `Sin ISBN` · `No aplica (actor del ecosistema)` | Mide el grado de formalización frente al circuito comercial. |
| **Forma organizativa** | Selección única | `Empresa formalizada (SAS, Ltda., persona natural comerciante)` · `Colectivo / Proyecto autogestivo sin personería` · `Proyecto unipersonal informal` · `Fundación / Asociación sin ánimo de lucro` | Separa la figura jurídica real de la etiqueta comercial. |
| **Tamaño de catálogo** | Selección única (rango) | `1 a 5 títulos` · `6 a 20 títulos` · `21 a 50 títulos` · `Más de 50 títulos` | Evita exigir un conteo exacto, pero permite medir escala. |
| **Ritmo de novedades al año** | Selección única (rango) | `Menos de 1 título al año / irregular` · `1 a 3 títulos` · `4 a 10 títulos` · `Más de 10 títulos` | Distingue proyectos de ciclo largo de sellos de flujo constante. |
| **Modelo de financiamiento** | Selección múltiple | `Ventas propias e inversión personal` · `Compras públicas / licitaciones` · `Becas y estímulos públicos` · `Filantropía / donaciones` · `Servicios editoriales o coediciones` · `Autogestión / trueque / trabajo paralelo` | Captura la sostenibilidad real (incluyendo el rol del Estado y la filantropía). |