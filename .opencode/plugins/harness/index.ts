import { Plugin } from "@opencode/plugin"

// Plugin mínimo del harness: ejemplo de hook.
// Por ahora solo añade un recordatorio al contexto de cada petición.
// Amplíalo cuando quieras automatizar (tests auto, redacción de secretos, etc.).
export default Plugin.define({
  id: "harness",
  async setup(ctx) {
    await ctx.session.hook("context", (event) => {
      event.system.push({
        type: "text",
        text: "Recuerda: responde en español, corto y con rutas archivo:línea.",
      })
    })
  },
})
