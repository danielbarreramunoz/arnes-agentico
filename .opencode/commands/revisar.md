---
description: Revisa cambios actuales sin modificarlos
---

Revisa los cambios actuales (`git diff` y `git status`):

```sh
!`git status --short && git diff --stat`
```

1. Lista hallazgos por severidad con `archivo:línea`.
2. Señala lo que rompe los principios de `AGENTS.md`.
3. Indica qué test o chequeo falta.
4. No modifiques nada.
