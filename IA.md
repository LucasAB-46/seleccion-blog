Documentación de Uso de IA

Este documento detalla el uso de herramientas de Inteligencia Artificial en la creación de la landing page "Vamos Argentina", en cumplimiento con los requisitos de la evaluación.

Herramientas de IA Usadas

IA Principal: Gemini (un modelo de lenguaje grande desarrollado por Google).

Rol: Asistente de código, generador de contenido y diseñador de assets.

Prompts Principales Utilizados

A continuación, se detallan los prompts (instrucciones) que se utilizaron para generar las distintas partes del proyecto.

1. Prompt para HTML (Estructura)

Prompt:
"Generá un HTML semántico para una landing page de 'Vamos Argentina' con navbar (Inicio, Nosotros, Clientes, Contacto), sección hero con carrusel, sidebar y footer. Sin frameworks, una sola página con anclas. El tema es la selección argentina. La navbar debe ser 'sticky' y el sidebar debe estar separado del contenido principal. Incluir IDs para las anclas y atributos de accesibilidad básicos (alt, aria-label)."

2. Prompt para CSS (Estilos)

Prompt:
"Escribí CSS responsive (mobile-first) para esa landing page. La navbar debe ser 'sticky' (pegajosa) arriba. En desktop (más de 768px), usar CSS Grid para un layout con contenido principal y sidebar (colapsable en mobile, o sea, oculta). Usar variables CSS para los colores de Argentina (celeste #74ACDF, dorado #FCCB4F, y blanco)."

3. Prompt para JavaScript (Funcionalidad)

Prompt:
"Dame JS vanilla (puro) para un carrusel con botones 'prev' (ID prevBtn) y 'next' (ID nextBtn). El carrusel debe manejar slides con la clase .slide y añadir/quitar una clase .active para mostrar el slide actual. Además, agrega la lógica para un botón de menú hamburguesa (ID mobile-menu) que active/desactive una clase .active en el menú de navegación (ID nav-menu) en móviles."

4. Prompt para el Logo (Asset)

Prompt:
"Creá un logo simple en SVG para 'Vamos Argentina' (monograma 'VA') con tres estrellas doradas (#FCCB4F) arriba, estilo minimalista. El color principal del monograma debe ser celeste (#74ACDF)."

5. Prompt para Texto de Ejemplo

Prompt:
"Generá texto de ejemplo (placeholder) para la sección 'Acerca de Nosotros' (un listado de integrantes de equipo) y 'Nuestros Clientes' (una grilla de sponsors ficticios) para una página de fans de la selección argentina."

Qué parte del código produjo/ayudó la IA

index.html: La IA generó la estructura semántica completa (el scaffold), incluyendo las etiquetas <header>, <nav>, <main>, <aside>, <footer> y las secciones con sus IDs correspondientes.

styles.css: La IA generó todo el CSS, incluyendo las variables de color, el enfoque mobile-first, la media query para el layout de desktop con Grid, y los estilos para el carrusel y el menú móvil.

app.js: La IA escribió las funciones showSlide, nextSlide, prevSlide, y la lógica del eventListener para el menú hamburguesa, todo envuelto en un DOMContentLoaded para asegurar que el DOM esté cargado.

assets/logo.svg: El código SVG del logo fue generado íntegramente por la IA basado en el prompt.

IA.md: Este mismo archivo de documentación fue generado por la IA para auto-documentar el proceso.