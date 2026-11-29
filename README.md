# MATHVERSE — Proyecto final de Programación Web II
Nombre: Rafael Carlos Alfaro Barradas
## Sitio educativo de temática matemática desarrollado con HTML5, CSS3, Bootstrap 5 y JavaScript.

## Estructura
- `index.html`: inicio, hero y carrusel de 3 diapositivas.
- `nosotros.html`: propósito, misión, visión, valores y metodología.
- `catalogo.html`: seis tarjetas con ilustraciones SVG locales optimizadas, texto alternativo, filtros por categoría y modal de detalles.
- `recursos.html`: video embebido, acordeón de preguntas frecuentes y fórmulas.
- `contacto.html`: formulario con validación JavaScript.
- `css/styles.css`: estilos, tema claro/oscuro y media queries.
- `js/script.js`: interactividad.
- `img/`: favicon e ilustraciones SVG locales del catálogo (álgebra, cálculo, geometría, estadística, álgebra lineal y matemática discreta).

## Ejecutar localmente
1. Descomprime el ZIP.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Instala la extensión **Live Server** (recomendado).
4. Haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.
5. Navega por las cinco secciones desde la barra superior.

También puedes abrir `index.html` directamente, aunque un servidor local evita algunas limitaciones del navegador.

## Tecnologías externas
Bootstrap 5.3.3 y Google Fonts se cargan desde CDN. Se requiere conexión a Internet para estos recursos y para el video insertado.

## Funcionalidades
1. Carrusel Bootstrap de tres diapositivas.
2. Navegación colapsable en móviles.
3. Filtro de tarjetas del catálogo.
4. Modal dinámico de detalles.
5. Acordeón interactivo.
6. Alternancia de tema claro/oscuro con `localStorage`.
7. Validación de formulario y alertas visuales.

## Publicación gratuita en GitHub Pages
1. Crea una cuenta en https://github.com/ si todavía no tienes una.
2. Crea un repositorio público, por ejemplo `mathverse`.
3. Sube todos los archivos y carpetas de este proyecto a la raíz del repositorio.
4. Entra en **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Elige la rama `main` y la carpeta `/ (root)`; guarda.
7. Espera a que GitHub Pages genere el enlace público. Será similar a `https://TU-USUARIO.github.io/mathverse/`.
8. Comprueba el enlace en una ventana privada y en un teléfono.

La URL real depende de tu cuenta y repositorio; no debe inventarse ni escribirse como activa antes de publicar.

## Alcance del formulario
El formulario valida nombre, correo, tema y mensaje y muestra retroalimentación en pantalla. No envía ni almacena datos porque el proyecto no incluye backend ni servicio externo conectado.

## Pendientes antes de entregar
- Publicar el sitio desde una cuenta propia y añadir la URL pública real a la entrega.
- Comprobar las resoluciones indicadas por la consigna (móvil menor a 576 px, tablet 768 px y escritorio mayor a 1200 px).
- Tomar capturas reales del sitio en funcionamiento para la defensa.
