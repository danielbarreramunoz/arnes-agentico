# Windows / PowerShell

Guía mínima porque ya mordió dos veces.

1. Rutas con paréntesis (ej. `mi-proyecto (protected)/...`): siempre entre comillas dobles. En PowerShell los paréntesis son sintaxis; sin comillas el comando falla o resuelve otra cosa.
2. No existe `tail`: usa `Get-Content -Tail <n> <archivo>` o `... | Select-Object -Last <n>`.
3. No existe `&&`amigable en todas las versiones: prefiere comandos separados o `;` en PowerShell. En `sh` del repo (`!` + backticks en comandos) sí vale `&&`.
4. Comillas: en PowerShell usa `"` para paths; `'` no expande variables pero sirve para literales. Evita backticks salvo escapes propios de PowerShell.
5. Saltos de línea CRLF: no los "arregles" en commits ajenos; configura `core.autocrlf=true` en Windows y listo.
6. Symlinks (`mklink`) requieren cmd como admin; sin admin, copiar agentes con cabecera de fuente (ver README) y recopiar tras `git -C .harness pull`.
