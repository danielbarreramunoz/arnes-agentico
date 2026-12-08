# Mapa mental del arnés

## 4 capas

1. **Principios** (`AGENTS.md`): no cambian por proyecto.
2. **Harness** (este repo, standalone): comandos, agentes, hooks base, registro de modelos. Sin skills ni reglas de dominio.
3. **Proyecto**: stack, reglas del equipo, secretos, skills y hooks de su dominio. Consume el harness por referencia (clon local ignorado `.harness/` + `opencode.jsonc`), no lo duplica ni lo ensucia.
4. **Ejecución**: harness + contexto del proyecto + prompt.

## Flujo de trabajo

El flujo normal es **aterrizar → planificar → implementar → verificar → revisar → cerrar**. Si el plan viene de fuera (ChatGPT/Gemini), siempre empieza en **aterrizar (`/aterrizar`)** (P11); `/plan` solo se usa cuando el plan nace aquí. No todas las tareas necesitan todos los comandos, pero los cambios de código deben terminar con una verificación adecuada y un reporte claro.

1. **Aterrizar (`/aterrizar`)**: valida un plan externo contra el repo (usa `explorar`). No edita archivos. Devuelve veredicto válido/parcial/inválido + divergencias con evidencia `archivo:línea` + plan adaptado. Lo no encontrado se marca como posible alucinación, nunca se inventa.

1. **Entender**: el orquestador inspecciona el contexto mínimo relevante. Puede usar `explorar`, que solo lee y busca; debe señalar lo que no encontró en lugar de inventarlo.
2. **Planificar (`/plan`)**: explora lo mínimo necesario, propone pasos pequeños, riesgos y cómo verificar cada paso. No edita archivos y termina pidiendo qué paso ejecutar.
3. **Implementar (`/ejecutar`)**: primero comprueba el entorno y el alcance; implementa solo lo pedido. Si supera 3 archivos, hay ambigüedad, cambia una API pública o incluye migración, presenta un plan breve y espera confirmación.
4. **Verificar**: se delega a `verificar` cuando está disponible; es un worker de chequeos y no modifica código fuente. Si no está disponible, el orquestador ejecuta el chequeo mínimo y declara el fallback. Se corren build y tests del alcance; en frontend, `tsc --noEmit` es el mínimo si no hay suite.
5. **Revisar (`/revisar`)**: examina `git diff` y `git status` sin modificar archivos. Reporta hallazgos concretos con severidad y `archivo:línea`, además de chequeos sugeridos y estado de migraciones.
6. **Cerrar**: el reporte de `/ejecutar` resume cambios, verificación, chequeos omitidos, riesgos y migraciones. El campo de checkpoint deja el siguiente paso y el último error o chequeo pendiente para poder retomar; si terminó, lo dice explícitamente.

### Aprobaciones y límites

- Acciones destructivas o irreversibles —por ejemplo, borrar datos, `reset`/`clean`, migrar una BD compartida, desplegar o cambiar accesos/secretos— requieren explicar el alcance y esperar confirmación explícita (P10).
- `git push` requiere permiso explícito (P7). Los cambios grandes/API pública/migraciones siguen el umbral de `/ejecutar`.
- Los secretos no deben aparecer en respuestas ni logs; se redactan. Para cambios de backend se aplica además `docs/backend-funnel.md` (P9).
- Estas son instrucciones del workflow: no sustituyen permisos del sistema, sandbox ni controles técnicos del proyecto.

## Roles y modelos

- **Orquestador**: tu modelo principal de cada sesión (el que habla contigo).
- **Workers** (`explorar`, `verificar`): modelos baratos/gratis definidos en
  `config/modelos.yaml` y fijados en `.opencode/agents/*.md`.
- Si un worker se depreca: `/sync-modelos`, actualiza `config/modelos.yaml`
  + el `model:` del agente, commit, y todos los proyectos heredan el cambio.

## Comandos, plugin y mantenimiento

- El plugin `.opencode/plugins/harness/index.ts` inyecta la instrucción breve de contexto y registra `/plan`, `/aterrizar`, `/ejecutar`, `/revisar` y `/sync-modelos`.
- `.opencode/commands/*.md` documenta los comandos; sus instrucciones también están duplicadas como plantillas dentro del plugin para que los proyectos las reciban al cargarlo. Al cambiar un comando, actualizar ambas representaciones y compararlas.
- `explorar` y `verificar` se configuran como archivos de agente en `.opencode/agents/`; los proyectos los enlazan o copian según `README.md`.
- El plugin actual no ejecuta tests automáticamente ni bloquea operaciones destructivas o `git push`: la verificación y las aprobaciones se solicitan mediante el workflow, y el proyecto puede añadir controles técnicos propios.
- `/sync-modelos` revisa disponibilidad y propone diffs, pero no cambia modelos sin confirmación.
