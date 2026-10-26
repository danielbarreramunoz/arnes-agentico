---
description: Revisa si los modelos worker siguen vigentes en la lista gratuita (máx. 1 vez al día)
---

# /sync-modelos

Compara `config/modelos.yaml` con los modelos disponibles hoy:

1. Lee `config/modelos.yaml` y anota los modelos asignados a cada rol.
2. Consulta la lista actualizada de modelos disponibles ejecutando `opencode models list` (o revisando `/models` en TUI).
3. Filtra la lista para identificar los modelos etiquetados como **gratuitos / free** (ej. `beam-free`, `deepseek-v4-flash-free`, `nemotron`, etc.).
4. Para cada rol (`explore`, `check`), clasifica el estado actual:
   - **Vigente:** El modelo asignado sigue activo y operativo.
   - **Deprecado / No disponible:** El modelo ya no figura en la lista.
   - **Alternativa mejor:** Hay un modelo gratuito disponible con mejor rendimiento o velocidad.
5. Si detectas cambios o modelos no disponibles:
   - Muestra la lista de modelos gratuitos detectados.
   - Propone el diff exacto para actualizar `config/modelos.yaml`.
   - Propone el diff exacto para la propiedad `model:` en `.opencode/agents/explorar.md` y `.opencode/agents/verificar.md`.
6. **REGLA:** No apliques los cambios automáticamente. Pide confirmación antes de guardar cualquier archivo.