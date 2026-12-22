<div align="center">

<img src="docs/icon.png" width="120" alt="Chess 73">

# Chess 73

**Upload from Lanzarote**

Entrena ajedrez en español, inglés, chino, ruso y catalán.<br>
*A free chess trainer in Spanish, English, Chinese, Russian and Catalan.*

### [▶ Jugar ahora / Play now](https://lanzarote27.github.io/chess73/)

[Android (APK)](https://github.com/lanzarote27/chess73/releases/latest/download/Chess73.apk) · [Mac (DMG)](https://github.com/lanzarote27/chess73/releases/latest/download/Chess73.dmg) · [HTML](https://github.com/lanzarote27/chess73/releases/latest/download/Chess73.html)

<img src="docs/library.png" width="68%" alt="Kasparov – Topalov, 1999"> <img src="docs/phone.png" width="21%" alt="Menú en el móvil">

</div>

## Qué tiene

- **Tu primera partida mide tu nivel.** Un robot se adapta a ti y no abusa si va ganando.
- **Sin ayuda:** el análisis aparece al terminar. **Con ayuda:** un «?» si la jugada no fue precisa y una bombilla con la mejor.
- **37 rivales de 100 a 3700**, con nombres de lugares de Lanzarote.
- **37 partidas famosas**, de La Inmortal (1851) a AlphaZero (2017), y puedes añadir las tuyas en PGN.
- **Memoria de jugador:** nivel, historial, precisión por fase y un código para pasar tus datos a otro dispositivo.
- **6 combinaciones de color y 3 modos de luz.** Sin cuentas y sin anuncios.

## In English

- **Your first game measures your level** against a robot that adapts to you.
- **No help:** full analysis after the game. **With help:** a "?" when a move is imprecise, and a bulb that shows the best one.
- **37 rivals from 100 to 3700** and **37 famous games** to replay, plus your own PGNs.
- **Player memory:** level, history, accuracy by phase and a transfer code. No accounts, no ads.

Los niveles son una escala propia y orientativa, no un Elo oficial. *Levels are the game's own approximate scale, not official Elo.*

## Instalar / Install

**Android:** abre el APK y permite instalar apps de este origen. / *Open the APK and allow installs from this source.*

**Mac:** arrastra la app a Aplicaciones. No está notarizada por Apple: la primera vez, ve a Ajustes del Sistema → Privacidad y seguridad → «Abrir igualmente». / *Not notarized by Apple: the first time, use System Settings → Privacy & Security → "Open Anyway".*

**iPhone:** abre [la web](https://lanzarote27.github.io/chess73/) en Safari y elige Compartir → Añadir a pantalla de inicio. / *Open the web version in Safari, then Share → Add to Home Screen.*

## Para añadir partidas / Adding games

Edita `src/games.js`, ejecuta `bash build.sh` y comprueba con `node tests/rules.js`.

## Créditos / Credits

Motor propio hasta el nivel 1900. Desde 2000 juega [Stockfish 10](https://stockfishchess.org) en su versión [stockfish.js](https://github.com/nmrugg/stockfish.js), software libre con licencia GPL v3, que funciona como programa aparte. Su licencia va incluida en las apps y su código fuente está en esos enlaces.

BY LANZAROTE
