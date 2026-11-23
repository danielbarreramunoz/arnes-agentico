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
   Si no hay hallazgos, escribe `Sin hallazgos.`.
3. Revisión enfocada en riesgos: inspecciona solo lo que el diff permite comprobar. Considera validación, autorización/alcance, tratamiento de contenido no confiable si usa herramientas, exposición de secretos, concurrencia/idempotencia y regresiones de rendimiento; errores silenciados/fallbacks, duplicación, abstracciones innecesarias, código/imports muertos, `any` o casts inseguros; y dependencias nuevas (confirma nombre, origen y lockfile). En backend, la falta de alcance anti-IDOR, transacciones parametrizadas + outbox o filtrado de salida es hallazgo (P9, `docs/backend-funnel.md`). No reportes sospechas sin evidencia ni copies valores de secretos; redáctalos.
4. Principios: cita el número de `AGENTS.md` (ej. `P5` o `P10`); si no viola ninguno, pon `—`.
5. Cierra con 2 líneas: `Chequeos sugeridos:` (build/test/lint/`tsc --noEmit` mínimo en frontend, timeout 300000 ms en builds largos) y `Migraciones:` (`migration:run` pendiente si hay cambios en `migrations/`, o `n/a`).
6. No modifiques nada.
