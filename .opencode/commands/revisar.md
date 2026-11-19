---
description: Revisa cambios actuales sin modificarlos
---

Revisa los cambios actuales (`git diff` y `git status`):

```sh
!`git status --short && git diff --stat`
```

1. Pre-chequeo de entorno: si hay fallos de tooling (versión ESLint vs config, lockfile mezclado, `tsc` ausente), dilo primero y no lo atribuyas al código.
2. Reporta hallazgos SOLO en este formato (uno por fila, sin texto libre fuera de la tabla salvo el resumen):
   `| Severidad (alta/media/baja) | archivo:línea | hallazgo | principio AGENTS.md violado | chequeo faltante |`
   Si no hay hallazgos, escribe `Sin hallazgos.` y pasa al punto 4.
3. Principios: cita el número de `AGENTS.md` (ej. `P5`); si no viola ninguno, pon `—`. Si tocas backend, la falta de alcance anti-IDOR, tx parametrizada+outbox o filtrado de salida es hallazgo (P9, `docs/backend-funnel.md`).
4. Cierra con 2 líneas: `Chequeos sugeridos:` (build/test/lint/`tsc --noEmit` mínimo en frontend, timeout 300000 ms en builds largos) y `Migraciones:` (`migration:run` pendiente si hay cambios en `migrations/`, o `n/a`).
5. No modifiques nada.
