# Instrucciones para GitHub Copilot

## Resumen del proyecto

- Sitio web estático de una sola página para **Lumbre**, un estudio creativo de Madrid.
- Tecnologías únicas: HTML5, CSS3 y JavaScript sin frameworks, paquetes ni proceso de compilación.
- No se usa una herramienta de build ni un servidor de aplicación obligatorio.
- Idioma principal del contenido: español.
- Ejecutar el proyecto abriendo `index.html` directamente o sirviendo la raíz con Live Server o cualquier servidor estático.

## Archivos principales

- `index.html`: estructura semántica, contenido, navegación y enlaces.
- `styles.css`: variables visuales, composición, temas y responsive.
- `script.js`: menú móvil, selector de tema, año actual y reloj analógico.
- `README.md`: documentación de uso y personalización.

Mantén los cambios concentrados en estos archivos salvo que el usuario solicite explícitamente otra organización.

## Convenciones generales

- Haz cambios pequeños y completos, siguiendo el diseño y el tono editorial existentes.
- Conserva el español de la interfaz y la identidad visual del proyecto.
- Usa nombres de clase descriptivos y consistentes con el sistema existente.
- Usa indentación de dos espacios en HTML, CSS y JavaScript.
- No añadas frameworks, librerías, fuentes externas ni servicios externos sin una solicitud expresa.
- No introduzcas herramientas de compilación, TypeScript, módulos, bundlers ni gestores de paquetes innecesarios.
- Respeta las rutas relativas simples: el HTML enlaza `styles.css` y `script.js` desde la raíz.

## HTML

- Conserva la estructura semántica (`header`, `main`, `section`, `article`, `footer`, `aside`) y las anclas de sección actuales.
- Usa HTML en español y conserva atributos accesibles como `lang`, `aria-label`, `aria-expanded`, `aria-controls` y `aria-pressed`.
- Mantén la navegación basada en anclas: `#inicio`, `#estudio`, `#proyectos` y `#contacto`.
- Las tarjetas de proyecto son enlaces de contacto o navegación; conserva un texto alternativo claro en `aria-label`.
- No agregues contenido vacío ni elementos decorativos que necesiten anunciarse a tecnologías de apoyo.
- Al cambiar metas o contenido visible, revisa que coincidan el título, la descripción y el color de tema.

## CSS

- Define los colores globales en las variables de `:root` de `styles.css`.
- Usa las variables existentes como fuente principal de color y mantén el tema oscuro en `body[data-theme="dark"]`.
- Conserva la paleta principal:
  - fondo claro: `--paper`;
  - texto principal: `--ink`;
  - acento naranja: `--orange`;
  - superficies: `--surface`;
  - cabecera oscura: `--header-bg`.
- Utiliza Grid y Flexbox para la composición, siguiendo las clases existentes.
- Diseña primero para la estructura actual y conserva los puntos de interrupción existentes:
  - escritorio amplio: `1500px`;
  - tablet: `900px`;
  - móvil: `640px`.
- Conserva el comportamiento de `prefers-reduced-motion`.
- Mantén estados visibles de foco y contraste suficiente en enlaces, botones y controles.
- Evita duplicar reglas; amplía selectores o variables existentes cuando sea posible.

## JavaScript

- Mantén JavaScript plano y compatible con navegadores modernos.
- Comprueba la existencia de los elementos antes de registrar comportamientos o modificar nodos.
- Conserva las funciones actuales:
  - apertura y cierre del menú móvil;
  - conmutación de tema claro y oscuro;
  - actualización del año del pie;
  - actualización del reloj cada segundo.
- Mantén sincronizados los atributos ARIA del menú y del selector de tema.
- No cambies a módulos ni frameworks sin necesidad.
- Evita dependencias externas y almacenamiento persistente salvo que la petición lo requiera.

## Accesibilidad y responsive

- Todo control interactivo debe tener nombre accesible y estado cuando corresponda.
- Conserva el orden lógico de lectura y navegación por teclado.
- No uses solo color para comunicar estados.
- Verifica al menos escritorio, tablet y móvil.
- Comprueba que las anclas no quedan ocultas por la cabecera fija.
- Conserva el texto oculto visualmente cuando solo esté destinado a tecnologías de apoyo.

## Validación

No existe test runner ni build configurado. Antes de finalizar un cambio:

1. Abre `index.html` en un navegador moderno.
2. Comprueba navegación por anclas y menú móvil.
3. Verifica el tema claro y oscuro.
4. Comprueba el año del pie y el reloj local.
5. Revisa los tres tamaños: escritorio, tablet y móvil.
6. Prueba navegación con teclado y estados de foco.
7. Si el navegador permite desarrollo local, usa Live Server o un servidor estático equivalente.