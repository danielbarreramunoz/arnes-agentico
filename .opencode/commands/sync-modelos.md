---
description: Revisa si los modelos worker siguen vigentes en la lista gratuita (máx. 1 vez al día)
---

# /sync-modelos

Compara `config/modelos.yaml` con los modelos disponibles hoy:

1. Lee `config/modelos.yaml` y anota los modelos asignados a cada rol.
2. Consulta la lista con `opencode models` (no `models list`) y con `/models` en TUI.
3. Filtra TODOS los gratuitos: prefijos `opencode/*` (Zen) y `opencode-go/*` (Go), por sufijo `*-free` Y por etiqueta `Free` en TUI aunque no tenga sufijo (ej. `big-pickle`, `gemini-4-argon`). No limites a Go ni a un solo prefijo.
4. Para cada rol (`explore`, `check`), clasifica el estado actual:
   - **Vigente:** El modelo asignado sigue activo y operativo.
   - **Deprecado / No disponible:** El modelo ya no figura en la lista.
   - **Alternativa mejor:** Hay un modelo gratuito disponible con mejor rendimiento o velocidad.
5. Si detectas cambios o modelos no disponibles:
   - Muestra la lista de modelos gratuitos detectados.
   - Propone el diff exacto para actualizar `config/modelos.yaml`.
   - Propone el diff exacto para la propiedad `model:` en `.opencode/agents/explorar.md` y `.opencode/agents/verificar.md`.
6. **REGLA:** No apliques los cambios automáticamente. Pide confirmación antes de guardar cualquier archivo.