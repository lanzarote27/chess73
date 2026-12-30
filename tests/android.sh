#!/bin/bash
# Instala el APK en el emulador, lo abre y comprueba que el juego y Stockfish funcionan
adb install Chess73.apk || exit 1
adb shell am start -W -n io.github.lanzarote27.chess73/.Main
sleep 40; adb shell am force-stop io.github.lanzarote27.chess73; sleep 2
adb logcat -c
adb shell am start -W -n io.github.lanzarote27.chess73/.Main --ez selftest true
for i in $(seq 30); do sleep 3; L=$(adb logcat -d -s CHESS73:I | grep SELFTEST) && break; done
adb exec-out screencap -p > android.png
echo "$L"
[ -n "$L" ] || { adb shell pidof io.github.lanzarote27.chess73; adb shell dumpsys window | grep mCurrentFocus; adb logcat -d | grep -iE "AndroidRuntime|chromium|chess73|WebView" | tail -60; }
echo "$L" | tr -d '\\' | grep '"sf":"ok"' | grep '"save":true' | grep -E '"boots":[2-9]' | grep '"lib":73' | grep '"lev":73' | grep -q '"eng":2'
