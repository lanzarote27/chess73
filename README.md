<div align="center">

<img src="docs/icon.png" width="120" alt="Chess 73">

# Chess 73

**Upload from Lanzarote** · By @lanzarotedj

Entrena ajedrez en español, inglés, chino, ruso, catalán y sueco.<br>
*A free chess trainer in Spanish, English, Chinese, Russian, Catalan and Swedish.*

### [▶ Jugar ahora / Play now](https://lanzarote27.github.io/chess73/)

[Android (APK)](https://github.com/lanzarote27/chess73/releases/latest/download/Chess73.apk) · [Mac (DMG)](https://github.com/lanzarote27/chess73/releases/latest/download/Chess73.dmg) · [HTML](https://github.com/lanzarote27/chess73/releases/latest/download/Chess73.html)

<img src="docs/library.png" width="68%" alt="Kasparov – Topalov, 1999"> <img src="docs/phone.png" width="21%" alt="Menú en el móvil">

</div>

## Qué tiene

- **Tu nivel en 3 partidas.** Un robot se adapta a ti y después el juego te recomienda rival.
- **Sin ayuda:** el análisis aparece al terminar. **Con ayuda:** un «?» si la jugada no fue precisa y una bombilla con la mejor.
- **37 rivales de 100 a 3700**, con nombres de lugares de Lanzarote.
- **73 partidas famosas**, de Greco (1620) a AlphaZero (2017), con **cada jugada explicada**: brillante, genial, error… y por qué. También puedes añadir las tuyas en PGN.
- **Tablero 3D** que se gira con el dedo o el ratón.
- **Memoria de jugador:** nivel, historial, precisión por fase y un código para pasar tus datos a otro dispositivo.
- **14 combinaciones de color y 9 luces.** Sin cuentas y sin anuncios.

## In English

- **Your level in 3 games** against a robot that adapts to you; then the game recommends rivals.
- **No help:** full analysis after the game. **With help:** a "?" when a move is imprecise, and a bulb that shows the best one.
- **37 rivals from 100 to 3700**.
- **73 famous games with every move explained** (brilliant, great, blunder… and why) on a flat or **3D board**, plus your own PGNs.
- **Player memory:** level, history, accuracy by phase and a transfer code. No accounts, no ads.

Los robots de 1000 a 2800 están ajustados con partidas contra Stockfish con Elo limitado. Aun así, los niveles son orientativos, no un Elo oficial. *Robots from 1000 to 2800 were calibrated against Elo-limited Stockfish; levels remain approximate, not official Elo.*

## Instalar / Install

**Android:** abre el APK y permite instalar apps de este origen. / *Open the APK and allow installs from this source.*

**Mac:** arrastra la app a Aplicaciones. No está notarizada por Apple: la primera vez, ve a Ajustes del Sistema → Privacidad y seguridad → «Abrir igualmente». / *Not notarized by Apple: the first time, use System Settings → Privacy & Security → "Open Anyway".*

**iPhone:** abre [la web](https://lanzarote27.github.io/chess73/) en Safari y elige Compartir → Añadir a pantalla de inicio. / *Open the web version in Safari, then Share → Add to Home Screen.*

## Para programadores / For developers

- `bash build.sh` une `src/` en `index.html`. Con `MOTOR=1` recompila el motor de `engine/engine.c` a WebAssembly.
- `node tests/rules.js` comprueba las reglas y las 73 partidas; `node tests/nivel.js`, el cálculo del nivel; `tests/ui.js`, la interfaz.
- Para añadir partidas a la biblioteca: edita `src/games.js` y añade su análisis a `src/evals.js` (se crea con `tests/analizar.py`).

## Créditos / Credits

Motor propio, escrito en C, hasta el nivel 2800. Desde 2900 juega [Stockfish 10](https://stockfishchess.org) en su versión [stockfish.js](https://github.com/nmrugg/stockfish.js), software libre con licencia GPL v3, que funciona como programa aparte. Su licencia va incluida en las apps y su código fuente está en esos enlaces.

Las valoraciones de las 73 partidas se calcularon con Stockfish (dos de ellas, con el motor propio); las explicaciones las escribe el juego.

By @lanzarotedj · Lanzarote
