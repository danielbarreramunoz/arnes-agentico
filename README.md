# Arnés agéntico personal

Sistema operativo personal para trabajar con agentes (OpenCode V2).
Este repo vive **solo, por fuera** de los proyectos. Cada proyecto se conecta
a él por referencia; aquí vive el *cómo trabajo*, no el código ni las reglas
de ningún dominio.

## Qué es base y qué es del proyecto

| Arnés (este repo) | Proyecto (tu código) |
|---|---|
| `AGENTS.md` (principios) | Su propio `AGENTS.md` (stack, convenciones, secretos) |
| Comandos base: `/plan`, `/aterrizar`, `/ejecutar`, `/revisar`, `/cerrar`, `/sync-modelos` (vía plugin) | Sus propios comandos en `.opencode/commands/` |
| Agentes `explorar`, `verificar` + `config/modelos.yaml` | Sus propios agentes/skills si necesita otros |
| Plugin `harness` (hook de contexto) | Sus propios plugins/hooks de dominio |
| `docs/ejemplos/` (plantillas para copiar) | Skills y hooks reales en `.opencode/` |

Regla: el arnés **no** acumula skills, hooks ni reglas de un dominio
(ej. EdTech). Si algo solo sirve a un proyecto, vive en ese proyecto.

## Dónde instalar (uno o varios repos)

El arnés es personal: vive como clon local **ignorado** en cada repo donde
trabajas. Se instala **donde vive el `.git`**.

- **Un repo** (ej. la-pica): todo en la raíz. `.harness/` va al `.gitignore`
  (no se sube: es solo tuyo); `opencode.jsonc` y las copias de agentes sí se
  versionan. Verifícalo con
  `git check-ignore .harness` (debe listarlo) y
  `git check-ignore opencode.jsonc .opencode/agents/explorar.md .opencode/agents/verificar.md`
  (no debe listar nada).
- **Contenedor con varios repos** (ej. front/ y back con su propio repo):
  el contenedor no es repo, así que se instala **en cada repo** por
  separado. Cada uno tiene su clon ignorado y su `AGENTS.md`.

Sin el clon local, las referencias al arnés quedan inertes (OpenCode avisa
de paths faltantes pero el proyecto sigue funcionando con lo propio).

## Conectar un proyecto (clon ignorado)

1. Clonar el arnés e ignorarlo (no es submódulo: no debe subirse):

```sh
git clone https://github.com/danielbarreramunoz/arnes-agentico.git .harness
echo ".harness/" >> .gitignore
```

2. En el `opencode.jsonc` del proyecto, referenciarlo (no copiarlo):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["./.harness/AGENTS.md"],
  "plugins": ["./.harness/.opencode/plugins/harness"]
}
```

Esto da al proyecto: principios base + hook de contexto + los 6 comandos
base (`/plan`, `/aterrizar`, `/ejecutar`, `/revisar`, `/cerrar`, `/sync-modelos`), sin duplicar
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
(`Copia de .harness/...`) y recopiar tras cada `git -C .harness pull`.

4. Lo propio del proyecto vive en el proyecto:

```text
mi-proyecto/
├── .harness/              # clon local ignorado (no se sube ni se edita aquí)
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
git -C .harness pull
```

Nada que commitear: `.harness/` está ignorado. `/sync-modelos` se ejecuta
desde el clon del arnés (actualiza `config/modelos.yaml` + `model:` de los
agentes) y cada proyecto lo hereda vía symlink/copia.

## Verificar que la conexión funciona

1. `/aterrizar docs/specs/<tema>.md` valida un plan externo contra el repo (comando del arnés).
2. `/plan prueba` responde con plan numerado (comando del arnés).
2. El subagente `explorar` aparece disponible (symlink/copia OK).
3. `git check-ignore .harness` lista `.harness` (ignorado, no se sube).

## Prompt para conectar un proyecto nuevo

Pégale esto a un agente en el proyecto nuevo (ajusta la ruta del arnés si
corre en otra máquina):

```text
Conecta el arnés agéntico siguiendo <ruta-al-arnes>/README.md
(sección "Conectar un proyecto"):

0. Detecta el layout: si la carpeta actual es un repo (tiene `.git`),
   instala aquí. Si contiene subcarpetas con su propio repo (front/back),
   instala en CADA repo, no en el contenedor.
1. Clona el arnés en `.harness` (URL https) y agrégalo al `.gitignore`:
   es personal, no debe subirse.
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
- `docs/mapa-mental.md` — modelo de capas, flujo de trabajo, aprobaciones y responsabilidades del plugin.
- `docs/windows-powershell.md` — guía Windows/PowerShell (paréntesis, `tail`, symlinks).
- `docs/decision-arnes-vs-proyecto.md` — checklist qué va al arnés vs al proyecto.
- `docs/ejemplos/` — plantillas de proyecto (skills de dominio, `specs/plan-externo.md`, etc.).
