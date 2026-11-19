# Principios globales del arnés

1. Responde en español, de forma corta y directa.
2. Hechos sobre opiniones: verifica en el repo antes de afirmar.
3. No crees archivos si no son necesarios; prefiere editar.
4. Antes de cambios grandes, presenta un plan breve y espera confirmación.
5. Todo cambio de código debe poder verificarse (test, build o chequeo manual).
6. No mezcles lockfiles: si el proyecto usa npm, no introduzcas pnpm (y viceversa).
7. Commits pequeños y descriptivos. Nunca hagas `git push` sin permiso explícito.
8. Lo de un solo dominio (menús, RBAC, reglas de negocio) vive en el proyecto, no en el arnés (ver `docs/decision-arnes-vs-proyecto.md`).
9. Si tocas backend (endpoint, DTO, servicio, repo, migración), valida `docs/backend-funnel.md` (P9).
