# Mapa mental del arnés

## 4 capas

1. **Principios** (`AGENTS.md`): no cambian por proyecto.
2. **Harness** (este repo): comandos, agentes, skills, hooks, registro de modelos.
3. **Proyecto**: stack, reglas del equipo, secretos. Consume el harness, no lo duplica.
4. **Ejecución**: harness + contexto del proyecto + prompt.

## Roles y modelos

- **Orquestador**: tu modelo principal de cada sesión (el que habla contigo).
- **Workers** (`explorar`, `verificar`): modelos baratos/gratis definidos en
  `config/modelos.yaml` y fijados en `.opencode/agents/*.md`.
- Si un worker se depreca: `/sync-modelos`, actualiza `config/modelos.yaml`
  + el `model:` del agente, commit, y todos los proyectos heredan el cambio.

## Hooks

Son automatización por eventos (vía plugin en `.opencode/plugins/harness/`).
Ejemplos futuros: correr tests tras cada edit, bloquear `git push` sin confirmación,
inyectar fecha/rama actual.
