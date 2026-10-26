---
name: decreto67-rules
description: Guía de arquitectura y reglas de negocio para la evaluación Decreto 67 en EdTech.
---

## Cuándo usar esta Skill
Usar cuando el usuario pida diseñar, evaluar o refactorizar módulos de calificaciones, taxonomías de Marzano o lógica de evaluación.

## Reglas de Negocio
1. Las evaluaciones deben permitir autoensamblado por taxonomía.
2. Los guardados en cliente deben soportar autosave offline.
3. El cálculo de promedio no debe mutar registros históricos sin log de auditoría.