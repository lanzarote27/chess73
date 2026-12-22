#!/bin/bash
# Une src/ en un solo archivo: index.html
set -e
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>{'; sed '/^if(typeof module/d' src/core.js; sed '/^if(typeof module/d' src/games.js; cat src/app.js; echo '}</script></body></html>'; } > index.html
