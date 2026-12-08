---
description: Cierra el ciclo con commit local y checkpoint retomable
---

Cierra el trabajo actual sin pushear. Para $ARGUMENTS (si está vacío, usa los cambios actuales):

1. Revisa `git status --short` y `git diff --stat`. No incluyas secretos ni archivos sensibles; si aparecen, avisa y detente.
2. Verifica que haya reporte de verificación previo (de `/ejecutar` o del subagente `verificar`): build + tests + no corrido + migraciones. Si falta, corre el chequeo mínimo antes de commitear.
3. Haz commit local con mensaje pequeño y descriptivo (ej. `feat(scope): qué cambió`). Nunca hagas `git push` sin permiso explícito (P7).
4. Reporta en 5 líneas fijas:
   1. Qué se commiteó:
   2. Cómo se verificó:
   3. Qué no se corrió y por qué:
   4. Checkpoint para retomar (siguiente paso concreto + último error/pendiente; si terminó, indícalo):
   5. Migraciones o pendientes:
