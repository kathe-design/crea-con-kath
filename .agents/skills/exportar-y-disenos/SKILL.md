---
name: exportar-y-disenos
description: >-
  Guía en español para mantener la exportación a PNG, JPG y PDF y la persistencia
  local de Mis diseños en IndexedDB.
---

# Exportación y Persistencia Local

Usa esta skill cuando modifiques la descarga del Vision Board (`Descargar`) o el guardado automático de `Mis diseños`.

## Archivos clave
- Modal de exportación y vista `Mis diseños`: `src/components/ViewsAndModals.tsx`
- Store con IndexedDB (`idb-keyval`): `src/store/useVisionBoardStore.ts`

## Reglas de exportación (`html-to-image` + `jspdf`)
1. Antes de capturar `exportRef.current`, limpia `selectedCellId` y `selectedOverlayId` para evitar marcos de selección en el archivo final.
2. Usa el filtro `filter: (el) => !el.classList?.contains('no-export')` para excluir controles de interfaz.
3. Las imágenes `<img>` del tablero deben conservar `crossOrigin="anonymous"` para evitar errores de CORS al rasterizar el canvas.

## Reglas de persistencia (`Mis diseños`)
1. El autoguardado en `VisionBoardApp.tsx` espera 800 ms tras cada cambio antes de llamar a `saveCurrentDesign()`.
2. La clave de almacenamiento en IndexedDB es `crea-con-kath-saved-designs-v1`.
3. Evita guardar imágenes sin comprimir demasiado grandes si se agregan muchas subidas locales.
