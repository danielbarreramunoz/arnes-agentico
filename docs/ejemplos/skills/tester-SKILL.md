---
name: tester
description: EJEMPLO genérico (no es parte del arnés base). Copia a tu proyecto en `.opencode/skills/tester/SKILL.md` y fija runners. Qué test corre por scope y cómo reportarlo.
---

> Plantilla de proyecto. La verificación la ejecuta `verificar` o el fallback de `/ejecutar`; esta skill solo fija dependencias y comandos.

## Cuándo usar esta Skill
Usar cuando `/ejecutar` o `verificar` necesite saber qué runner y comando usar según el scope tocado.

## Runners fijados
- Frontend: [COMPLETAR: ej. vitest run] — scope: `[COMPLETAR: ej. front/src]`.
- Backend: [COMPLETAR: ej. jest --selectProjects unit] — scope: `[COMPLETAR: ej. back/src]`.
- E2E (opcional): [COMPLETAR: ej. playwright test, solo con etiqueta `e2e` y confirmación].
- Dependencias de test: [COMPLETAR: ej. vitest x.y, jest a.b, supertest, testcontainers sí/no].

## Reglas de reporte (obligatorio para `/ejecutar`)
- Build: comando + resultado (ok/fallo).
- Tests: comando + resultado por scope.
- No corrido: qué se omitió y por qué (ej. sin suite en el repo, solo lectura, e2e excluido por tiempo).
- Migraciones: `migration:run` pendiente si hay cambios en `migrations/`, o `n/a`.

## Pitfalls
- Builds largos con timeout 300000 ms; no marcar timeout corto como fallo.
- En Windows/PowerShell: rutas con paréntesis entre comillas, sin `tail`.
