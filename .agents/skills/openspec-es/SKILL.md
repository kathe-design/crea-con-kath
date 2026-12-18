---
name: openspec-es
description: >-
  Flujo de trabajo OpenSpec en español para proponer, especificar, diseñar y verificar
  nuevas funcionalidades en el proyecto Crea con Kath.
---

# Flujo OpenSpec en Español

Usa esta skill antes de implementar una funcionalidad grande o un cambio de arquitectura en el proyecto.

## Ubicación de especificaciones
- Contexto general: `openspec/project.md`
- Cambio activo: `openspec/changes/create-vision-board-app/`
  - `proposal.md`: Por qué y qué cambia.
  - `design.md`: Arquitectura y modelo de datos.
  - `specs/<capacidad>/spec.md`: Requisitos con escenarios `GIVEN / WHEN / THEN`.
  - `tasks.md`: Lista de tareas verificables.

## Pasos para un nuevo cambio
1. Crea una carpeta `openspec/changes/<id-del-cambio>/` con `.openspec.yaml`, `proposal.md`, `design.md`, `specs/` y `tasks.md`.
2. Redacta los requisitos usando `SHALL` / `MUST` y escenarios `GIVEN / WHEN / THEN`.
3. Implementa las tareas en orden y valida con `npx tsc --noEmit && ASTRO_TELEMETRY_DISABLED=1 npm run build`.
4. Marca las tareas completadas en `tasks.md`.
