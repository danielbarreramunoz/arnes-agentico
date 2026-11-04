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
    await ctx.command.transform((editor) => {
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
            text: `Para ${prompt.text}:\n\n1. Implementa solo lo pedido, sin extras.\n2. Si tocas más de 2 archivos o algo es ambiguo, para y pregunta.\n3. Al terminar, delega la verificación al subagente \`verificar\` si está disponible; si no, ejecuta tú el chequeo mínimo (build/test/lint).\n4. Resume en 5 líneas: qué cambió, cómo se verificó, qué falta.`,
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
            text: `Revisa los cambios actuales (\`git diff\` y \`git status\`):\n\n1. Lista hallazgos por severidad con \`archivo:línea\`.\n2. Señala lo que rompe los principios de \`AGENTS.md\`.\n3. Indica qué test o chequeo falta.\n4. No modifiques nada.\n\nContexto extra: ${prompt.text}`,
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
