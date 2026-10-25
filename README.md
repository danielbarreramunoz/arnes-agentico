# Arnés agéntico personal

Sistema operativo personal para trabajar con agentes (OpenCode V2).
Los proyectos consumen este repo; aquí vive el *cómo trabajo*, no el código.

## Estructura

- `AGENTS.md` — principios globales (idioma, estilo, reglas).
- `.opencode/commands/` — comandos slash (`/plan`, `/ejecutar`, `/revisar`, `/sync-modelos`).
- `.opencode/agents/` — subagentes worker (usan modelos baratos).
- `.opencode/plugins/harness/` — hooks (automatización por eventos).
- `config/modelos.yaml` — registro central: qué modelo usa cada rol.
- `docs/` — mapa mental y guías.

## Uso en un proyecto

Opción recomendada (submódulo):

```sh
git submodule add git@github.com:danielbarreramunoz/arnes-agentico.git .harness
```

Luego en el proyecto, referencia lo necesario en su `opencode.jsonc`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": [".harness/AGENTS.md"]
}
```

O copia `.opencode/` del harness al proyecto con `scripts/sync.sh` (pendiente).
