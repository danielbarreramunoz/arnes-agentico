---
description: Aterriza un plan externo (ChatGPT/Gemini) validándolo contra el repo
---

Actúa en modo aterrizaje. El usuario pegará un plan externo en $ARGUMENTS (viene de ChatGPT/Gemini u otra IA: arquitectura, diseño, patrones, requerimientos).

1. No implementes nada. No edites archivos.
2. Extrae del plan externo: objetivo, supuestos, archivos que dice tocar, APIs/patrones propuestos.
3. Valida contra el repo (usa el subagente `explorar` si existe): para cada archivo/ruta/API que el plan menciona, confirma si existe con `archivo:línea`. Lo que no encuentres, márcalo como `NO ENCONTRADO — posible alucinación`, nunca lo inventes.
4. Reporta SOLO en este formato:
   - `Veredicto: válido / parcial / inválido`
   - `| Supuesto externo | Estado (confirma / contradice / no encontrado) | evidencia archivo:línea |`
   - `Divergencias:`
   - `Plan adaptado (pasos pequeños numerados, solo con lo verificado):`
   - `Checkpoint: siguiente paso + qué quedó sin verificar`
5. Si tocas backend (endpoint, DTO, servicio, repo, migración), anticipa qué pasos de `docs/backend-funnel.md` aplicarán (P9). Termina preguntando qué paso del plan adaptado ejecuto con `/ejecutar`.
