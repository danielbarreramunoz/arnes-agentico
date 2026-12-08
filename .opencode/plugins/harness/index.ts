import { Plugin } from "@opencode/plugin"

// Plugin base del arnés. Vive solo en este repo; los proyectos lo cargan
// por path (ver README). Expone lo genérico: hook de contexto + comandos base.
// Los agentes (explorar/verificar) siguen como archivos en
// `.opencode/agents/` porque la API de plugins no permite registrar agentes;
// el proyecto los enlaza con symlink (ver README).
// Lo específico de cada dominio (skills, hooks, reglas) vive en el proyecto,
// nunca aquí.
export default Plugin.define({
  id: "harness",
  async setup(ctx) {
    await ctx.session.hook("context", (event) => {
      event.system.push({
        type: "text",
        text: "Recuerda: responde en español, corto y con rutas archivo:línea.",
      })
    })

    // Comandos base. La fuente de verdad del texto es `.opencode/commands/*.md`
    // de este repo; aquí se duplica a propósito para que el proyecto los tenga
    // sin copiar archivos. Si cambias un .md, actualiza su template aquí.
    // Comandos: /plan, /aterrizar, /ejecutar, /revisar, /cerrar, /sync-modelos.
    await ctx.command.transform((editor) => {
      editor.add({
        name: "cerrar",
        description: "Cierra el ciclo con commit local y checkpoint retomable",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: `Cierra el trabajo actual sin pushear. Para ${prompt.text}:\n\n1. Revisa git status --short y git diff --stat. No incluyas secretos; si aparecen, avisa y detente.\n2. Exige reporte de verificación previo (de /ejecutar o verificar): build + tests + no corrido + migraciones. Si falta, corre el chequeo mínimo antes de commitear.\n3. Haz commit local pequeño y descriptivo. Nunca git push sin permiso (P7).\n4. Reporta: 1. Qué se commiteó: / 2. Cómo se verificó: / 3. Qué no se corrió y por qué: / 4. Checkpoint para retomar: / 5. Migraciones o pendientes:.`,
            delivery,
          })
        },
      })
      editor.add({
        name: "aterrizar",
        description: "Aterriza un plan externo validándolo contra el repo",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: `Actúa en modo aterrizaje. Plan externo en ${prompt.text}:\n\n1. No implementes nada. No edites archivos.\n2. Extrae: objetivo, supuestos, archivos que dice tocar, APIs/patrones propuestos.\n3. Valida contra el repo (usa subagente \`explorar\` si existe): confirma cada archivo/ruta/API con archivo:línea. Lo no encontrado márcalo NO ENCONTRADO — posible alucinación, no lo inventes.\n4. Reporta: Veredicto (válido/parcial/inválido), tabla | Supuesto externo | Estado | evidencia |, Divergencias, Plan adaptado (pasos pequeños solo con lo verificado), Checkpoint (siguiente paso + sin verificar).\n5. Si hay backend, anticipa pasos de docs/backend-funnel.md (P9). Termina preguntando qué paso ejecuto con /ejecutar.`,
            delivery,
          })
        },
      })
      editor.add({
        name: "plan",
        description: "Plan breve antes de implementar",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: `Actúa en modo plan. Para la tarea en ${prompt.text}:\n\n1. Explora lo mínimo necesario (usa el subagente \`explorar\` si existe).\n2. Propón un plan numerado de pasos pequeños.\n3. Lista riesgos y cómo verificarás cada paso.\n4. Termina preguntando qué paso ejecuto primero.\n\nNo edites archivos en este comando.`,
            delivery,
          })
        },
      })
      editor.add({
        name: "ejecutar",
        description: "Implementa un paso del plan y verifica",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: `Para ${prompt.text}:\n\n0. Pre-chequeo de entorno (antes de culpar al código): verifica \`node -v\`, package manager + lockfile (no mezclar npm/pnpm), y mismatch de tooling (ej. ESLint 4 instalado vs flat config v9, tsc disponible). Si el fallo es de entorno, repórtalo como tal y no toques código.\n1. Implementa solo lo pedido, sin extras.\n2. Alcance: si tocas más de 3 archivos, hay ambigüedad, cambio de API pública o migración de BD, propón plan breve y espera confirmación antes de seguir. (3 archivos tipo DTO+servicio+vista no requieren parar.)\n3. Guardrails (P10): antes de borrar datos, hacer reset/clean, migrar una BD compartida, desplegar o cambiar accesos/secretos, explica el alcance y espera confirmación explícita. No incluyas valores de secretos en respuestas o logs; redáctalos. Nunca hagas \`git push\` sin permiso (P7).\n4. Al terminar, delega la verificación al subagente \`verificar\` (tool \`subagent\` con \`agent=verificar\`) si está disponible; si la herramienta solo lista \`explore\`/\`general\`, ejecuta tú el chequeo mínimo y declara \`fallback: verificación directa (verificar no listado)\`.\n5. Chequeos: corre build y tests del scope tocado. En frontend, \`tsc --noEmit\` es el mínimo si no hay suite. Para builds largos (ej. \`nest build\`) usa timeout amplio (300000 ms). Reporte obligatorio: build (comando+resultado), tests (comando+resultado), no corrido (qué y por qué), migraciones (\`migration:run\` pendiente si hay cambios en \`migrations/\`), embudo backend P9 (si tocas endpoint/controller/servicio/repo/DTO/migración, valida \`docs/backend-funnel.md\` y reporta qué pasos aplican y cuáles no, y por qué). En Windows/PowerShell sigue \`docs/windows-powershell.md\`.\n6. Resumen final en 5 líneas con campos fijos: 1. Qué cambió: / 2. Cómo se verificó: / 3. Qué no se corrió y por qué: / 4. Qué falta / riesgos + checkpoint para retomar (siguiente paso y último error/chequeo pendiente; si terminó, indícalo): / 5. Migraciones o pendientes:.`,
            delivery,
          })
        },
      })
      editor.add({
        name: "revisar",
        description: "Revisa cambios actuales sin modificarlos",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: `Revisa los cambios actuales (\`git diff\` y \`git status\`):\n\n1. Pre-chequeo de entorno: si hay fallos de tooling (versión ESLint vs config, lockfile mezclado, \`tsc\` ausente), dilo primero y no lo atribuyas al código.\n2. Reporta hallazgos SOLO en este formato (uno por fila): \`| Severidad (alta/media/baja) | archivo:línea | hallazgo | principio AGENTS.md violado | chequeo faltante |\`. Si no hay hallazgos, escribe \`Sin hallazgos.\`.\n3. Revisión enfocada en riesgos: inspecciona solo lo que el diff permite comprobar. Considera validación, autorización/alcance, tratamiento de contenido no confiable si usa herramientas, exposición de secretos, concurrencia/idempotencia y regresiones de rendimiento; errores silenciados/fallbacks, duplicación, abstracciones innecesarias, código/imports muertos, \`any\` o casts inseguros; y dependencias nuevas (confirma nombre, origen y lockfile). En backend, la falta de alcance anti-IDOR, transacciones parametrizadas + outbox o filtrado de salida es hallazgo (P9, \`docs/backend-funnel.md\`). No reportes sospechas sin evidencia ni copies valores de secretos; redáctalos.\n4. Principios: cita el número de \`AGENTS.md\` (ej. \`P5\` o \`P10\`); si no viola ninguno, pon \`—\`.\n5. Cierra con 2 líneas: \`Chequeos sugeridos:\` (build/test/lint/\`tsc --noEmit\` mínimo en frontend, timeout 300000 ms en builds largos) y \`Migraciones:\` (\`migration:run\` pendiente si hay cambios en \`migrations/\`, o \`n/a\`).\n6. No modifiques nada.\n\nContexto extra: ${prompt.text}`,
            delivery,
          })
        },
      })
      editor.add({
        name: "sync-modelos",
        description: "Revisa si los modelos worker siguen vigentes en la lista gratuita (máx. 1 vez al día)",
        execute: async ({ sessionID, prompt, delivery }) => {
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            text: `Compara \`config/modelos.yaml\` del arnés (.harness/config/modelos.yaml) con los modelos disponibles hoy:\n\n1. Lee el archivo y anota los modelos de cada rol.\n2. Consulta con \`opencode models\` y con \`/models\` en TUI.\n3. Filtra TODOS los gratuitos: prefijos \`opencode/*\` (Zen) y \`opencode-go/*\` (Go), por sufijo \`*-free\` Y por etiqueta \`Free\` en TUI.\n4. Clasifica cada rol: vigente / deprecado / alternativa mejor.\n5. Propón el diff exacto para \`config/modelos.yaml\` y para \`model:\` en \`.opencode/agents/*.md\`. NO apliques cambios sin confirmación.\n\nContexto extra: ${prompt.text}`,
            delivery,
          })
        },
      })
    })
  },
})
