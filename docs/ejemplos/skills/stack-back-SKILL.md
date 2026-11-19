---
name: stack-back
description: EJEMPLO genérico (no es parte del arnés base). Copia a tu proyecto en `.opencode/skills/stack-back/SKILL.md` y fija versiones. Stack backend, convenciones y chequeos mínimos.
---

> Plantilla de proyecto. El arnés base no trae skills; cada proyecto define las suyas en su propio `.opencode/skills/`.

## Cuándo usar esta Skill
Usar cuando toques backend ([COMPLETAR: Nest + versión, ORM]) o haya cambios en `migrations/`.

## Stack fijado
- [COMPLETAR: ej. Nest 10 + TypeORM 0.3 + Node 22]
- Package manager + lockfile: [COMPLETAR]. No mezclar (P6).
- BD local: [COMPLETAR: ej. Postgres 16 via docker, nombre y puerto].

## Convenciones
- [COMPLETAR: 2-3 reglas, ej. DTO en `src/.../dto`, entidades no exponen columnas internas, migraciones solo via CLI del ORM]
- Cambio de API pública o migración de BD → `/ejecutar` exige confirmar plan (umbral >3 archivos).
- Embudo obligatorio del arnés: valida `docs/backend-funnel.md` (P9) y no lo dupliques aquí; lo específico del dominio vive en esta skill.

## Chequeos (en este orden)
1. Build con timeout amplio: `[COMPLETAR: ej. nest build]` (300000 ms; un timeout corto no es un fallo).
2. `[COMPLETAR: tests, ej. jest]` del scope tocado.
3. Si hay cambios en `migrations/`: recordar `migration:run` pendiente (no correr contra BD compartida sin confirmación).

## Pitfalls
- Pre-chequeo de entorno primero: `node -v`, lockfile correcto, tooling compatible. Si falla aquí, no culpes al código.
