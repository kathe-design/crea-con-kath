# Capacidad: Elementos y Paleta de Colores (`elements-and-palette`)

## Requisitos AGREGADOS

### Requisito: Paso 2 — Herramientas de elementos
La sección **2. Agrega elementos** del panel izquierdo DEBE ofrecer 6 herramientas: **Texto**, **Stickers**, **Formas**, **Marcos**, **Iconos** y **Flechas**.

#### Escenario: Agregar un marco decorativo o nota de papel rasgado
- **DADO** que el usuario hace clic en **Marcos** dentro de **2. Agrega elementos**
- **CUANDO** selecciona una nota con cinta adhesiva (como *"2027 Mi mejor versión"*) o una tarjeta de papel rasgado
- **ENTONCES** el marco se añade como elemento superpuesto en el lienzo
- **Y** el usuario puede moverlo, redimensionarlo y hacer doble clic para editar su texto.

#### Escenario: Agregar stickers, iconos o flechas
- **CUANDO** el usuario elige un elemento de **Stickers**, **Iconos** (corazón, destello, estrella) o **Flechas**
- **ENTONCES** el elemento se inserta en la capa superior del lienzo usando el color activo de la paleta
- **Y** se mantiene nítido a cualquier nivel de zoom o exportación.

### Requisito: Manipulación de elementos superpuestos (overlays)
Cada elemento superpuesto en el lienzo DEBE soportar selección, arrastre, redimensionamiento desde la esquina inferior derecha, edición de texto con doble clic y eliminación (`Delete`/`Backspace` o botón eliminar).

#### Escenario: Mover y redimensionar un elemento
- **DADO** que un elemento superpuesto está seleccionado
- **CUANDO** el usuario arrastra su cuerpo o su tirador de esquina
- **ENTONCES** sus coordenadas porcentuales (`x%`, `y%`, `width%`, `height%`) se actualizan en tiempo real
- **Y** al soltar el puntero se guarda un único estado en el historial.

### Requisito: Paso 3 — Paleta de colores
La sección **3. Paleta de colores** del panel izquierdo DEBE mostrar muestras circulares de color (verde esmeralda, menta, lavanda, rosa empolvado, crema) y un botón `+` para añadir colores personalizados.

#### Escenario: Aplicar un color de la paleta
- **DADO** que hay un elemento superpuesto seleccionado (texto, forma, marco, icono o flecha)
- **CUANDO** el usuario hace clic en un color de **3. Paleta de colores**
- **ENTONCES** el color principal o de fondo del elemento seleccionado se actualiza de inmediato.

#### Escenario: Agregar un color personalizado
- **CUANDO** el usuario hace clic en `+`, elige un color y pulsa **Agregar**
- **ENTONCES** el nuevo color se añade a la paleta y queda seleccionado como color activo.
