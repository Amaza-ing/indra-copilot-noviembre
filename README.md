# Lumbre — Estudio creativo!!!!!!!!!!

Sitio web de una pagina para **Lumbre**, un estudio creativo independiente con sede en Madrid. La pagina presenta el estudio, sus proyectos recientes, los servicios ofrecidos y una forma de contacto.

El proyecto esta construido con HTML, CSS y JavaScript puros, sin frameworks ni procesos de compilacion.

## Contenido

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Como ejecutar el proyecto](#como-ejecutar-el-proyecto)
- [Pruebas](#pruebas)
- [Personalizacion](#personalizacion)
- [Compatibilidad](#compatibilidad)

## Funcionalidades

- Diseno responsive para escritorio, tablet y dispositivos moviles.
- Navegacion por anclas entre las secciones de inicio, estudio, proyectos y contacto.
- Menu movil con estado accesible mediante `aria-expanded`.
- Selector de tema claro y oscuro.
- Reloj analogo que muestra la hora local y se actualiza cada segundo.
- Actualizacion automatica del ano mostrado en el pie de pagina.
- Composiciones visuales creadas con CSS.
- Estados de foco visibles y soporte para `prefers-reduced-motion`.
- Metadatos basicos para titulo, descripcion y color de tema.

## Tecnologias

- **HTML5**: estructura semantica y contenido.
- **CSS3**: variables, Grid, Flexbox, transiciones y media queries.
- **JavaScript**: navegacion movil, cambio de tema, reloj local y ano actual.

No se utilizan dependencias externas ni servicios externos.

## Estructura del proyecto

```text
.
|-- index.html               # Documento principal y secciones de la pagina
|-- styles.css               # Estilos, temas y diseno responsive
|-- script.js                # Interacciones y reloj
|-- tests/
|   `-- script.test.js       # Pruebas de las interacciones
|-- README.md                # Documentacion del proyecto
`-- .github/
    `-- copilot-instructions.md
```

## Como ejecutar el proyecto

### Abrir directamente

Abre `index.html` en un navegador moderno.

### Usar un servidor local

Desde la raiz del proyecto, puedes usar la extension **Live Server** de VS Code y ejecutar `Open with Live Server`, o iniciar cualquier servidor estatico.

## Pruebas

Las pruebas usan el test runner integrado de Node.js y no requieren instalar dependencias. Desde la raiz del proyecto, ejecuta:

```sh
node --test
```

## Personalizacion

### Contenido

El texto, las secciones, los proyectos y el enlace de contacto se encuentran en `index.html`.

### Colores y tipografia

Los colores, fuentes y variables del tema claro estan definidos al inicio de `styles.css` en `:root`. Los valores del tema oscuro estan en `body[data-theme="dark"]`.

### Comportamiento

Las siguientes funciones se gestionan desde `script.js`:

- Apertura y cierre del menu movil.
- Activacion del tema claro u oscuro.
- Actualizacion del ano del pie de pagina.
- Movimiento de las agujas del reloj.

## Compatibilidad

El sitio puede visualizarse en navegadores modernos con soporte para CSS Grid, Flexbox y APIs DOM habituales. El diseno incluye variantes para pantallas grandes, tabletas y dispositivos moviles.