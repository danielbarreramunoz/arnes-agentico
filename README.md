# Arnés agéntico personal

Sistema operativo personal para trabajar con agentes (OpenCode V2).
Este repo vive **solo, por fuera** de los proyectos. Cada proyecto se conecta
a él por referencia; aquí vive el *cómo trabajo*, no el código ni las reglas
de ningún dominio.

## Qué es base y qué es del proyecto

| Arnés (este repo) | Proyecto (tu código) |
|---|---|
| `AGENTS.md` (principios) | Su propio `AGENTS.md` (stack, convenciones, secretos) |
| Comandos base: `/plan`, `/ejecutar`, `/revisar`, `/sync-modelos` (vía plugin) | Sus propios comandos en `.opencode/commands/` |
| Agentes `explorar`, `verificar` + `config/modelos.yaml` | Sus propios agentes/skills si necesita otros |
| Plugin `harness` (hook de contexto) | Sus propios plugins/hooks de dominio |
| `docs/ejemplos/` (plantillas para copiar) | Skills y hooks reales en `.opencode/` |

Regla: el arnés **no** acumula skills, hooks ni reglas de un dominio
(ej. EdTech). Si algo solo sirve a un proyecto, vive en ese proyecto.

## Dónde instalar (uno o varios repos)

El submódulo exige un repo git: se instala **donde vive el `.git`**.

- **Un repo** (ej. la-pica): todo en la raíz. Nada va al `.gitignore`:
  el submódulo se trackea como gitlink, y los agentes (symlink o copia)
  son archivos normales versionados. Verifícalo con
  `git check-ignore .harness opencode.jsonc .opencode/agents/explorar.md .opencode/agents/verificar.md`
  (no debe listar nada); si el agente propone ignorarlos, dile que no.
- **Contenedor con varios repos** (ej. front/ y back con su propio repo):
  el contenedor no es repo, así que se instala **en cada repo** por
  separado. Cada uno fija su versión del arnés y tiene su `AGENTS.md`.

## Conectar un proyecto (submódulo)

1. Añadir el arnés como submódulo:

```sh
git submodule add https://github.com/danielbarreramunoz/arnes-agentico.git .harness
```

2. En el `opencode.jsonc` del proyecto, referenciarlo (no copiarlo):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["./.harness/AGENTS.md"],
  "plugins": ["./.harness/.opencode/plugins/harness"]
}
```

Esto da al proyecto: principios base + hook de contexto + los 4 comandos
base (`/plan`, `/ejecutar`, `/revisar`, `/sync-modelos`), sin duplicar
archivos. Los comandos llegan vía plugin; por eso no hay que copiar
`.opencode/commands/`.

3. Agentes `explorar` / `verificar`: la API de plugins no permite
registrar agentes, así que se enlazan con symlink (una vez por proyecto):

```sh
# Linux/macOS
mkdir -p .opencode/agents
ln -s ../../.harness/.opencode/agents/explorar.md .opencode/agents/explorar.md
ln -s ../../.harness/.opencode/agents/verificar.md .opencode/agents/verificar.md
```

```bat
:: Windows (cmd como admin, desde la raíz del repo)
mkdir .opencode\agents
mklink .opencode\agents\explorar.md ..\..\.harness\.opencode\agents\explorar.md
mklink .opencode\agents\verificar.md ..\..\.harness\.opencode\agents\verificar.md
```

Sin admin en Windows no hay symlink: copiar los dos archivos a
`.opencode/agents/` con una cabecera que indique la fuente
(`Copia de .harness/...`) y recopiar tras cada
`git submodule update --remote .harness`.

4. Lo propio del proyecto vive en el proyecto:

```text
mi-proyecto/
├── .harness/              # submódulo (no se edita aquí)
├── AGENTS.md              # stack + reglas del equipo
├── opencode.jsonc         # referencia al arnés (paso 2)
└── .opencode/
    ├── agents/            # symlinks al arnés + agentes propios
    ├── commands/          # solo comandos propios
    ├── skills/            # skills de su dominio (ver docs/ejemplos/)
    └── plugins/           # plugins/hooks de su dominio
```

Ejemplo de skill de dominio: `docs/ejemplos/skills/decreto67-rules-SKILL.md`.
Se copia al proyecto en `.opencode/skills/<id>/SKILL.md`, no se usa desde el
arnés.

## Actualizar el arnés en un proyecto

```sh
git submodule update --remote .harness
git add .harness
git commit -m "chore(harness): actualiza arnés"
```

`/sync-modelos` se ejecuta desde el repo del arnés (actualiza
`config/modelos.yaml` + `model:` de los agentes) y todos los proyectos lo
heredan vía symlink/submódulo.

## Verificar que la conexión funciona

1. `/plan prueba` responde con plan numerado (comando del arnés).
2. El subagente `explorar` aparece disponible (symlink OK).
3. `git status --short` en el proyecto no muestra `.harness/` modificado.

## Prompt para conectar un proyecto nuevo

Pégale esto a un agente en el proyecto nuevo (ajusta la ruta del arnés si
corre en otra máquina):

```text
Conecta el arnés agéntico siguiendo <ruta-al-arnes>/README.md
(sección "Conectar un proyecto"):

0. Detecta el layout: si la carpeta actual es un repo (tiene `.git`),
   instala aquí. Si contiene subcarpetas con su propio repo (front/back),
   instala en CADA repo, no en el contenedor.
1. Añade el submódulo en `.harness` (URL https).
2. En `opencode.jsonc` agrega `instructions` con `./.harness/AGENTS.md`
   (conserva las locales) y `plugins` con el plugin harness.
3. Agentes `explorar`/`verificar`: intenta symlink; si no hay permisos,
   copia con la cabecera de sync que indica el README.
4. Lo específico del proyecto (stack, skills, hooks) va en su `AGENTS.md`
   y `.opencode/` propios, nunca en `.harness/`.
5. Verifica con la checklist del README y haz commit local (sin push).

Si algo del README no cuadra con este proyecto, dilo antes de improvisar.
```

## Estructura del arnés

- `AGENTS.md` — principios globales.
- `.opencode/plugins/harness/index.ts` — hook + registro de comandos base.
- `.opencode/commands/` — fuente de verdad de los comandos (el plugin la duplica).
- `.opencode/agents/` — `explorar`, `verificar` (modelos baratos).
- `config/modelos.yaml` — qué modelo usa cada rol worker.
- `docs/mapa-mental.md` — modelo de capas y roles.
- `docs/ejemplos/` — plantillas de proyecto (skills de dominio, etc.).
