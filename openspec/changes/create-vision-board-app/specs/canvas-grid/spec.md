# Capacidad: Lienzo y Sistema de Cuadrícula (`canvas-grid`)

## Requisitos AGREGADOS

### Requisito: Paso 1 — Selección de cuadrícula
La sección **1. Elige tu cuadrícula** del panel izquierdo DEBE ofrecer tarjetas predefinidas para `2 × 2`, `3 × 3`, `4 × 4`, `4 × 6`, `5 × 5` y **Personalizar**, con estado visual seleccionado (borde morado, fondo morado suave e insignia de verificación).

#### Escenario: Seleccionar una cuadrícula predefinida
- **DADO** que el lienzo usa actualmente `4 × 4`
- **CUANDO** el usuario hace clic en la tarjeta `3 × 3`
- **ENTONCES** la tarjeta `3 × 3` muestra la insignia de selección
- **Y** el lienzo se actualiza a 3 filas por 3 columnas conservando las imágenes existentes en los índices correspondientes.

#### Escenario: Personalizar dimensiones de la cuadrícula
- **DADO** que el usuario hace clic en **Personalizar**
- **CUANDO** se abre el panel de ajuste y el usuario modifica filas, columnas o espacio entre celdas
- **ENTONCES** la cuadrícula del lienzo se actualiza en tiempo real.

### Requisito: Título y subtítulo editables del tablero
La cabecera central del lienzo DEBE mostrar un título editable (por ejemplo, *"Mi Vision Board 2027"* con resaltado morado en el año y adornos de destellos/corazón) y un subtítulo editable en píldora menta (*"Visualiza • Planea • Crea • Logra"*).

#### Escenario: Editar el título del Vision Board
- **CUANDO** el usuario hace clic en el título *"Mi Vision Board 2027"*
- **ENTONCES** se habilita la edición en línea de título, año destacado y subtítulo
- **Y** los cambios quedan registrados en el historial para deshacer/rehacer.

### Requisito: Colocación e intercambio de imágenes en celdas
Cada celda de la cuadrícula DEBE aceptar imágenes mediante clic, arrastrar y soltar desde la galería de inspiración o subida local, y DEBE permitir intercambiar imágenes entre celdas y limpiar una celda.

#### Escenario: Arrastrar una imagen de inspiración a una celda
- **DADO** que el usuario arrastra una imagen desde **Imágenes de inspiración** sobre una celda del lienzo
- **CUANDO** suelta la imagen en la celda
- **ENTONCES** la celda muestra la imagen ajustada con `object-cover`
- **Y** se registra una entrada en el historial de deshacer.

### Requisito: Barra inferior de controles del lienzo y proporción
El lienzo DEBE incluir una barra flotante inferior con **Deshacer (`↶`)**, **Rehacer (`↷`)**, **Zoom (`− 100% +`)**, **Guías de cuadrícula**, **Ajustar vista** y selector de formato (**`Amplio`**, **`1:1`**, **`4:5`**), usando **`Amplio`** por defecto en escritorio para aprovechar el ancho disponible.

#### Escenario: Deshacer y rehacer un cambio
- **DADO** que el usuario colocó una imagen o movió un elemento superpuesto
- **CUANDO** hace clic en **Deshacer** (o presiona `Cmd/Ctrl + Z`)
- **ENTONCES** el lienzo vuelve al estado anterior
- **Y** al hacer clic en **Rehacer** se restaura el cambio.

#### Escenario: Ajustar zoom y proporción del tablero
- **CUANDO** el usuario hace clic en `+` o `−` en el control de zoom o cambia entre **`Amplio`**, **`1:1`** y **`4:5`**
- **ENTONCES** el lienzo se escala entre `50%` y `200%` o cambia su relación de aspecto sin afectar la limpieza de la exportación.
