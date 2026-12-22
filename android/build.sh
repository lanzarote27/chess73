#!/bin/bash
# Crea el APK solo con las herramientas del SDK de Android. Uso: android/build.sh versión código salida.apk
# El resultado va SIN firmar: la clave privada no está (ni debe estar) en este repositorio público.
set -euo pipefail
cd "$(dirname "$0")"
VER=$1 CODE=$2 OUT=$3
BT=$(ls -d "$ANDROID_HOME"/build-tools/[0-9]* | grep -E '/[0-9.]+$' | sort -V | tail -1); JAR="$ANDROID_HOME/platforms/android-35/android.jar"
rm -rf out; mkdir -p out/classes out/dex
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$JAR" --manifest AndroidManifest.xml -A assets --min-sdk-version 24 --target-sdk-version 35 --version-code "$CODE" --version-name "$VER" out/res.zip
javac -nowarn -source 11 -target 11 -classpath "$JAR" -d out/classes $(find java -name '*.java')
"$BT/d8" --release --min-sdk-version 24 --lib "$JAR" --output out/dex $(find out/classes -name '*.class')
(cd out/dex && zip -q ../base.apk classes.dex)
"$BT/zipalign" -f 4 out/base.apk "$OUT"
