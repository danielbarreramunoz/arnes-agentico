---
name: stack-front
description: EJEMPLO genérico (no es parte del arnés base). Copia a tu proyecto en `.opencode/skills/stack-front/SKILL.md` y fija versiones. Stack frontend, convenciones y chequeos mínimos.
---

> Plantilla de proyecto. El arnés base no trae skills; cada proyecto define las suyas en su propio `.opencode/skills/`.

## Cuándo usar esta Skill
Usar cuando toques frontend ([COMPLETAR: React/Vite/Angular + versión]) o cuando `/ejecutar` pida el chequeo mínimo frontend.

## Stack fijado
- [COMPLETAR: framework + versión, ej. React 19 + Vite 6 + TS 5.x]
- Package manager + lockfile: [COMPLETAR: npm + package-lock.json | pnpm + pnpm-lock.yaml]. No mezclar (P6).

## Convenciones
- [COMPLETAR: 2-3 reglas, ej. componentes en `src/...`, tipos en `src/types`, sin `any` nuevo]
- Rutas con paréntesis siempre entre comillas (ver `docs/windows-powershell.md` del arnés).

## Chequeos (en este orden)
1. `tsc --noEmit` (mínimo obligatorio si no hay suite).
2. `[COMPLETAR: lint, ej. eslint]` — ojo mismatch: ESLint 4 instalado vs flat config v9 = fallo de entorno, no de código.
3. `[COMPLETAR: tests, ej. vitest run]`.

## Pitfalls
- En PowerShell no existe `tail`; usa `Get-Content -Tail <n>`.
- Si un chequeo no se corre, el reporte de `/ejecutar` debe decir cuál y por qué.
