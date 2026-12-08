# ¿Va al arnés o al proyecto?

Checklist explícito antes de agregar cualquier regla/skill/hook/comando.

Va al **arnés** (este repo) solo si cumple TODO:

- [ ] Sirve a ≥2 dominios distintos (no solo a un proyecto).
- [ ] No nombra dominio, tabla, menú, rol ni RBAC concreto.
- [ ] Es principio, comando base (`/plan`, `/aterrizar`, `/ejecutar`, `/revisar`, `/cerrar`), agente worker o guía de entorno (ej. Windows/PowerShell).

Va al **proyecto** si cumple ALGUNO:

- [ ] Nombra dominio (ej. menús, RBAC, decreto, matrícula).
- [ ] Es skill, hook o comando específico de su stack/flujo.
- [ ] Solo ese equipo lo usará.

Ejemplos: regla "menús requieren permiso X" → proyecto. "Reportar build+tests+no corrido" → arnés. En duda, proyecto: es más barato mover después al arnés que limpiar el arnés contaminado.
