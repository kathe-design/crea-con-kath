# Capacidad: Plantillas, Diseños Guardados y Exportación (`templates-and-export`)

## Requisitos AGREGADOS

### Requisito: Plantillas
Al hacer clic en **Plantillas** en la barra superior se DEBE mostrar una galería de diseños prediseñados (por ejemplo, *"2027 Mi mejor versión"*, *"Viajes & Aventura"*, *"Éxito Académico & Enfoque"*).

#### Escenario: Aplicar una plantilla
- **DADO** que el usuario abre **Plantillas**
- **CUANDO** hace clic en **Usar esta plantilla**
- **ENTONCES** el lienzo carga la cuadrícula, imágenes, marcos y frases de la plantilla
- **Y** regresa automáticamente a la vista del editor **Vision Board**.

### Requisito: Mis diseños (Persistencia local en IndexedDB)
La aplicación DEBE autoguardar el Vision Board activo en IndexedDB y ofrecer la vista **Mis diseños** para crear nuevos tableros, abrir diseños guardados, duplicarlos o eliminarlos.

#### Escenario: Guardar y reabrir un diseño
- **DADO** que el usuario edita su Vision Board
- **CUANDO** navega a **Mis diseños** o recarga el navegador
- **ENTONCES** el tablero guardado aparece con su vista previa y fecha de actualización
- **Y** al pulsar **Abrir** se restaura el documento editable completo.

### Requisito: Descargar (Exportación en alta resolución)
Al hacer clic en **Descargar** en la barra superior se DEBE abrir un modal para exportar el Vision Board en formato **PNG**, **JPG** o **PDF** con selección de calidad (`1x`, `2x`, `3x`).

#### Escenario: Exportar el Vision Board sin controles de edición
- **DADO** que el usuario hace clic en **Descargar**
- **CUANDO** elige formato (`PNG`, `JPG` o `PDF`), calidad (`2x`) y pulsa **Descargar ahora**
- **ENTONCES** los handles de selección y elementos con clase `.no-export` se ocultan durante la captura
- **Y** el navegador descarga el archivo final limpio.
