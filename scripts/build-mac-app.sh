#!/bin/bash
# Builds the site into a Mac app and puts it in /Applications: `npm run app:mac`.
# Needs Xcode or its command line tools. Run it again to update the app.
set -euo pipefail
cd "$(dirname "$0")/.."

work=build/mac
app="$work/Yol atlası.app"
target="${APP_DIR:-/Applications}/Yol atlası.app"
rm -rf "$work"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" "$work/AppIcon.iconset"

# AdSense does not allow its ads inside apps.
PUBLIC_ADSENSE_CLIENT='' npx astro build --outDir "$work/site"
mv "$work/site" "$app/Contents/Resources/site"

swiftc -O -swift-version 6 -target "$(uname -m)-apple-macos14.0" desktop/main.swift -o "$app/Contents/MacOS/us-states-atlas"

# macOS scales the smaller sizes itself; ready-made ones get a grey frame in recent versions.
for size in 128 256 512; do
  for scale in 1 2; do
    name="icon_${size}x${size}$([ $scale = 2 ] && echo @2x || true).png"
    sips -s format png -z $((size * scale)) $((size * scale)) desktop/icon.svg --out "$work/AppIcon.iconset/$name" >/dev/null
  done
done
iconutil -c icns "$work/AppIcon.iconset" -o "$app/Contents/Resources/AppIcon.icns"

version=$(node -p "require('./package.json').version")
cp desktop/Info.plist "$app/Contents/Info.plist"
plutil -replace CFBundleShortVersionString -string "$version" "$app/Contents/Info.plist"
plutil -replace CFBundleVersion -string "$version" "$app/Contents/Info.plist"
codesign --force --sign - "$app"

rm -rf "$target"
ditto "$app" "$target"
echo "Installed: $target"
if pgrep -xq us-states-atlas; then echo "The app is open: quit it and open it again to see the new version."; fi
