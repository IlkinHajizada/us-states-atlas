#!/bin/bash
# Builds the site into an iPhone and iPad app: `npm run app:ios` makes build/yol-atlasi.ipa.
# Needs Xcode. No Apple account has signed the file yet: README.md tells how to install it.
set -euo pipefail
cd "$(dirname "$0")/.."

work=build/ios
rm -rf "$work"
scripts/build-app-site.sh "$work/site"

version=$(node -p "require('./package.json').version")
xcodebuild build -quiet -project mobile/ios/YolAtlasi.xcodeproj -scheme YolAtlasi -configuration Release \
  -destination generic/platform=iOS -derivedDataPath "$work/xcode" \
  CODE_SIGNING_ALLOWED=NO MARKETING_VERSION="$version" CURRENT_PROJECT_VERSION="$version"

mkdir "$work/Payload"
mv "$work/xcode/Build/Products/Release-iphoneos/YolAtlasi.app" "$work/Payload/"
# A stand-in: whatever installs the app replaces it with the signature of an Apple account.
codesign --force --sign - "$work/Payload/YolAtlasi.app"
rm -f build/yol-atlasi.ipa
(cd "$work" && zip -qr ../yol-atlasi.ipa Payload)
echo "Built: build/yol-atlasi.ipa"
