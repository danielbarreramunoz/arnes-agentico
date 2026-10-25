---
description: Revisa si los modelos worker siguen vigentes (1 vez al día)
---

Compara `config/modelos.yaml` con los modelos disponibles hoy:

1. Abre `config/modelos.yaml` y anota cada `rol: modelo`.
2. Lista los modelos disponibles (TUI con `/models` o `opencode api get /api/models`).
3. Para cada rol indica: sigue vigente / deprecado / hay alternativa mejor y barata.
4. Si algo cambió, propone el diff exacto de `config/modelos.yaml` y de los
   `model:` en `.opencode/agents/*.md`, pero no lo apliques sin confirmación.

Haz esto como máximo 1 vez al día, no en cada prompt.
