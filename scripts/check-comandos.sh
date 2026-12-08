#!/bin/sh
# Anti-drift: cada .opencode/commands/*.md debe tener su editor.add(name: "<cmd>")
# en .opencode/plugins/harness/index.ts y viceversa. Solo nivel nombre+description.
# Uso: sh scripts/check-comandos.sh
set -eu
cd "$(dirname "$0")/.."
fail=0
for f in .opencode/commands/*.md; do
  cmd=$(basename "$f" .md)
  if ! grep -q "name: \"$cmd\"" .opencode/plugins/harness/index.ts; then
    echo "FALTA en plugin: $cmd ($f sin editor.add)"
    fail=1
  fi
done
for name in $(grep -o 'name: "[a-z-]*"' .opencode/plugins/harness/index.ts | sed 's/name: "\(.*\)"/\1/'); do
  if [ ! -f ".opencode/commands/$name.md" ]; then
    echo "FALTA .md: $name (editor.add sin .opencode/commands/$name.md)"
    fail=1
  fi
done
if [ "$fail" -eq 0 ]; then echo "comandos OK: .md <-> plugin coinciden"; fi
exit "$fail"
