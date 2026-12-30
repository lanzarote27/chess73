#!/bin/bash
# Une src/ en un solo archivo: index.html. Con MOTOR=1 recompila antes el motor de engine/engine.c (hace falta clang con wasm32)
set -e
cd "$(dirname "$0")"
if [ -n "$MOTOR" ]; then
  clang --target=wasm32 -O3 -nostdlib -fno-builtin -Wl,--no-entry -Wl,--export-memory -Wl,-z,stack-size=262144 -Wl,--strip-all -w engine/engine.c -o /tmp/motor.wasm
  { echo '// Motor de engine/engine.c compilado a WebAssembly. Lo crea build.sh con MOTOR=1'; echo "const WASM='$(base64 -w0 /tmp/motor.wasm)';"; } > src/motor.js
fi
{ cat src/head.html; echo '<script>{'; for f in core motor games evals explain board3d app; do sed '/^if(typeof module/d;/^if(typeof require/d' src/$f.js; done; echo '}</script></body></html>'; } > index.html
