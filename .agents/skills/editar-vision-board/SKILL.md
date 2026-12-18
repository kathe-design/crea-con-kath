---
name: editar-vision-board
description: >-
  Guía en español para modificar el lienzo, cuadrículas, elementos superpuestos (overlays),
  paletas de colores y plantillas del proyecto Crea con Kath en Astro y React.
---

# Editar Vision Board (Crea con Kath)

Usa esta skill cuando el usuario pida agregar o modificar cuadrículas, elementos decorativos, estilos del lienzo o plantillas.

## Archivos clave
- Estado y acciones: `src/store/useVisionBoardStore.ts`
- Tipos de datos: `src/types/visionBoard.ts`
- Catálogo y plantillas: `src/data/catalog.ts`
- Lienzo central: `src/components/VisionBoardCanvas.tsx`
- Panel izquierdo (4 pasos): `src/components/LeftSidebar.tsx`

## Procedimiento para agregar nuevos elementos o marcos
1. Revisa `OverlayType` y `OverlayItem` en `src/types/visionBoard.ts`.
2. Si agregas una variante visual (ej. un nuevo tipo de marco, sticker o ícono SVG):
   - Añade el botón disparador en el submenú correspondiente de `src/components/LeftSidebar.tsx` llamando a `addOverlay(...)`.
   - Implementa su renderizado dentro de `renderOverlayContent` en `src/components/VisionBoardCanvas.tsx`.
3. Mantén las coordenadas (`x`, `y`, `width`, `height`) en porcentajes (`0–100`) para que escalen correctamente con el zoom y los formatos `Amplio`, `1:1` y `4:5`.
4. Cualquier botón auxiliar de edición sobre el overlay debe incluir la clase `no-export`.

## Procedimiento para agregar una plantilla
1. Agrega un nuevo objeto `BoardTemplate` en `BOARD_TEMPLATES` dentro de `src/data/catalog.ts`.
2. Define sus `cells` y `overlays` iniciales y verifica que las URLs de imágenes soporten CORS (`crossOrigin="anonymous"`).

## Verificación
Ejecuta `npx tsc --noEmit && ASTRO_TELEMETRY_DISABLED=1 npm run build`.
