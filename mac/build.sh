#!/bin/bash
# Crea el DMG (Intel y Apple Silicon). Uso: mac/build.sh versión salida.dmg
set -euo pipefail
cd "$(dirname "$0")"
VER=$1 OUT=$2 A="out/dmg/Chess 73.app"
rm -rf out; mkdir -p "$A/Contents/MacOS" "$A/Contents/Resources" out/i.iconset
for a in arm64 x86_64; do swiftc -O -target $a-apple-macos11.0 main.swift -o out/$a; done
lipo -create out/arm64 out/x86_64 -output "$A/Contents/MacOS/Chess73"
for s in 16 32 128 256 512; do sips -z $s $s ../docs/icon.png --out out/i.iconset/icon_${s}x$s.png >/dev/null; sips -z $((s*2)) $((s*2)) ../docs/icon.png --out out/i.iconset/icon_${s}x$s@2x.png >/dev/null; done
iconutil -c icns out/i.iconset -o "$A/Contents/Resources/icon.icns"
cp assets/* "$A/Contents/Resources/"
cat > "$A/Contents/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>CFBundleName</key><string>Chess 73</string><key>CFBundleExecutable</key><string>Chess73</string><key>CFBundleIdentifier</key><string>io.github.lanzarote27.chess73</string><key>CFBundleIconFile</key><string>icon</string><key>CFBundlePackageType</key><string>APPL</string><key>CFBundleShortVersionString</key><string>$VER</string><key>CFBundleVersion</key><string>$VER</string><key>LSMinimumSystemVersion</key><string>11.0</string><key>NSHighResolutionCapable</key><true/><key>LSApplicationCategoryType</key><string>public.app-category.board-games</string></dict></plist>
P
codesign --force --deep -s - "$A"; codesign --verify --deep --strict "$A"
ln -s /Applications out/dmg/Applications
hdiutil create -volname "Chess 73" -srcfolder out/dmg -ov -format UDZO "$OUT"
