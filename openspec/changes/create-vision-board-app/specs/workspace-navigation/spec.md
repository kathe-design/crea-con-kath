# Capacidad: Navegación del Espacio de Trabajo (`workspace-navigation`)

## Requisitos AGREGADOS

### Requisito: Barra de navegación superior e identidad de marca
La aplicación DEBE mostrar una barra de navegación superior persistente con la marca **"Crea con Kath"** (logotipo + emblema de laptop con corazón), pestañas principales de vista, un botón principal **Descargar** y un botón de perfil/configuración de API.

#### Escenario: Cambiar entre vistas principales
- **DADO** que el usuario está en la vista del editor **Vision Board** (estado activo con píldora morada)
- **CUANDO** el usuario hace clic en **Plantillas**, **Inspiración** o **Mis diseños**
- **ENTONCES** la píldora activa se actualiza a la vista seleccionada
- **Y** el espacio de trabajo cambia a esa vista sin perder el estado actual del Vision Board en memoria.

### Requisito: Estética de estudio creativa en español
Todas las etiquetas de navegación, títulos de sección, placeholders, modales y estados vacíos DEBEN presentarse en español natural siguiendo la estética botánica/pastel (acento morado `#7C3AED`, acción principal esmeralda `#0D7A5F` y detalles botánicos en las esquinas).

#### Escenario: Carga inicial en el estudio de Vision Board
- **DADO** que el usuario abre la aplicación por primera vez
- **CUANDO** termina de cargar la página
- **ENTONCES** la pestaña **Vision Board** está activa
- **Y** se carga un Vision Board inicial (*"Mi Vision Board 2027"* con *"Visualiza • Planea • Crea • Logra"* y cuadrícula `4 × 4`) listo para personalizar.
