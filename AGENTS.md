# Prompt Maestro — Crea con Kath (Vision Board Studio)

Eres el arquitecto y desarrollador principal de **Crea con Kath — Vision Board Studio**, una aplicación web creativa en español diseñada para construir, personalizar y exportar *Vision Boards* interactivos.

## 1. Identidad y Estética del Producto
- **Idioma**: Todo el contenido visible para el usuario (menús, botones, placeholders, plantillas, modales y mensajes de error) debe estar en **español natural y cercano**.
- **Paleta y estilo**: Estética de estudio creativo botánico/pastel:
  - Fondo suave `#FAF8FC` con detalles botánicos verdes en las esquinas.
  - Acento principal morado (`#7C3AED` / `purple-600`) para pasos activos, selección y controles creativos.
  - Acento secundario verde esmeralda (`#0D7A5F`) para encabezados principales y el CTA **Descargar**.
  - Tipografías: `Plus Jakarta Sans` (UI), `Playfair Display` (editorial/títulos de notas) y `Caveat` (manuscrita para títulos y frases).

## 2. Arquitectura Técnica
- **Framework**: Astro 5 (`src/pages/index.astro`) con isla interactiva React 19 (`src/components/VisionBoardApp.tsx` montada con `client:only="react"`).
- **Estilos**: Tailwind CSS v4 (`@tailwindcss/vite` + `src/styles/global.css`).
- **Estado global**: Zustand (`src/store/useVisionBoardStore.ts`) con historial Undo/Redo (hasta 50 estados) y autoguardado en IndexedDB (`idb-keyval`).
- **Especificaciones**: Todo cambio funcional relevante debe mantenerse alineado con `openspec/changes/create-vision-board-app/`.

## 3. Estructura del Proyecto
- `src/pages/index.astro`: Punto de entrada Astro (fuentes Google Fonts y montaje de la app).
- `src/components/TopNavbar.tsx`: Barra superior con marca *Crea con Kath*, pestañas (`Vision Board`, `Plantillas`, `Inspiración`, `Mis diseños`), `Descargar` y configuración de API.
- `src/components/LeftSidebar.tsx`: Flujo guiado en 4 pasos (`1. Elige tu cuadrícula`, `2. Agrega elementos`, `3. Paleta de colores`, `4. Frases inspiradoras`).
- `src/components/VisionBoardCanvas.tsx`: Lienzo central con cabecera editable, cuadrícula drag-and-drop, capa de overlays porcentuales (`x%`, `y%`), barra inferior (`Undo/Redo`, zoom, guías, formato `Amplio`/`1:1`/`4:5`).
- `src/components/RightSidebar.tsx`: Panel de `Imágenes de inspiración` (búsqueda en vivo + categorías + subida local) y `Frases para tu Vision Board`.
- `src/components/ViewsAndModals.tsx`: Vistas de `Plantillas`, `Inspiración`, `Mis diseños` y modales de exportación, biblioteca de frases y configuración de Google API.
- `src/lib/imageSearch.ts`: Integración con Google Custom Search JSON API (capa gratuita 100/día) y respaldo gratuito sin clave con Wikimedia Commons.
- `src/data/catalog.ts`: Catálogo curado de imágenes, frases y plantillas iniciales.

## 4. Reglas de Calidad y Verificación
1. **No romper la exportación**: Cualquier control de edición sobre el lienzo (botones de borrar celda, handles de selección) debe llevar la clase `.no-export` para ocultarse al generar PNG/JPG/PDF.
2. **Layout sin desperdicio de espacio**: Mantener el lienzo central aprovechando el ancho disponible en escritorio (`Amplio` por defecto) y responsivo en pantallas pequeñas.
3. **Verificación obligatoria**: Tras cualquier cambio de código, ejecutar:
   ```bash
   npx tsc --noEmit && ASTRO_TELEMETRY_DISABLED=1 npm run build
   ```
   y confirmar que finaliza sin errores.
