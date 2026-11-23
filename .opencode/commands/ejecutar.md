---
description: Implementa un paso del plan y verifica
---

Para $ARGUMENTS:

0. Pre-chequeo de entorno (antes de culpar al código): verifica `node -v`, package manager + lockfile (no mezclar npm/pnpm), y mismatch de tooling (ej. ESLint 4 instalado vs flat config v9, tsc disponible). Si el fallo es de entorno, repórtalo como tal y no toques código.
1. Implementa solo lo pedido, sin extras.
2. Alcance: si tocas más de 3 archivos, hay ambigüedad, cambio de API pública o migración de BD, propón plan breve y espera confirmación antes de seguir. (3 archivos tipo DTO+servicio+vista no requieren parar.)
3. Guardrails (P10): antes de borrar datos, hacer reset/clean, migrar una BD compartida, desplegar o cambiar accesos/secretos, explica el alcance y espera confirmación explícita. No incluyas valores de secretos en respuestas o logs; redáctalos. Nunca hagas `git push` sin permiso (P7).
4. Al terminar, delega la verificación al subagente `verificar` (tool `subagent` con `agent=verificar`) si está disponible; si la herramienta solo lista `explore`/`general`, ejecuta tú el chequeo mínimo y declara `fallback: verificación directa (verificar no listado)`.
5. Chequeos: corre build y tests del scope tocado. En frontend, `tsc --noEmit` es el mínimo si no hay suite. Para builds largos (ej. `nest build`, ~minutos) usa timeout amplio (300000 ms) y no los marques como fallidos por timeout corto. Reporte obligatorio:
   - Build: comando + resultado (ok/fallo).
   - Tests: comando + resultado.
   - No corrido: qué chequeo se omitió y por qué (ej. sin suite en el repo, solo lectura).
   - Migraciones: si `git status --short` muestra `migrations/`, recuerda `migration:run` pendiente.
   - Embudo backend (P9): si tocas endpoint/controller/servicio/repo/DTO/migración, valida `docs/backend-funnel.md` y reporta qué pasos aplican y cuáles no (y por qué).
   - En Windows/PowerShell sigue `docs/windows-powershell.md` (comillas en rutas con paréntesis, sin `tail`, etc.).
6. Resumen final en 5 líneas con campos fijos:
   1. Qué cambió:
   2. Cómo se verificó:
   3. Qué no se corrió y por qué:
   4. Qué falta / riesgos + checkpoint para retomar (siguiente paso concreto y último error/chequeo pendiente; si terminó, indícalo):
   5. Migraciones o pendientes:
