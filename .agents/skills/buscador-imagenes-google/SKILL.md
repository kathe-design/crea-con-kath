---
name: buscador-imagenes-google
description: >-
  Guía en español para configurar, usar o extender la búsqueda gratuita de imágenes con
  Google Custom Search JSON API y el respaldo sin clave de Wikimedia Commons.
---

# Buscador de Imágenes (Google API Gratuita + Respaldo)

Usa esta skill para trabajar en el panel **Imágenes de inspiración** o cambiar el proveedor de búsqueda de imágenes.

## Archivos clave
- Lógica de búsqueda: `src/lib/imageSearch.ts`
- UI del buscador: `src/components/RightSidebar.tsx`
- Modal de configuración: `GoogleApiModal` en `src/components/ViewsAndModals.tsx`
- Variables de entorno: `.env.example`

## Cómo funciona la capa gratuita de Google
1. **Google Custom Search JSON API** ofrece hasta **100 búsquedas gratuitas al día** usando `searchType=image`.
2. Las credenciales (`PUBLIC_GOOGLE_CSE_KEY` y `PUBLIC_GOOGLE_CSE_CX`) se leen desde:
   - `localStorage` (`ck_google_cse_key` y `ck_google_cse_cx`, configurables desde el botón **API** en la app), o
   - Variables de entorno `PUBLIC_GOOGLE_CSE_KEY` y `PUBLIC_GOOGLE_CSE_CX` en `.env`.
3. Si no hay credenciales de Google configuradas, `RightSidebar.tsx` usa automáticamente `searchWikimediaImages(query)` (gratis, sin API key y compatible con CORS).

## Buenas prácticas al extender
- Mantén `safe: 'active'` en las consultas de Google.
- Devuelve siempre objetos con la interfaz `InspirationImage` (`id`, `url`, `thumbUrl`, `alt`, `category`, `source`).
- Maneja errores de cuota (`429`) o clave inválida mostrando mensajes claros en español en `searchError`.
