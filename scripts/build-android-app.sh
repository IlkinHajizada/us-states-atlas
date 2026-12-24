#!/bin/bash
# Builds the site into an Android app: `npm run app:android` makes build/yol-atlasi.apk.
# Needs Java 17 or newer and two parts of the Android SDK: "build-tools;36.1.0" and "platforms;android-36".
set -euo pipefail
cd "$(dirname "$0")/.."

sdk="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
tools="$sdk/build-tools/36.1.0"
platform="$sdk/platforms/android-36/android.jar"
work=build/android
rm -rf "$work"
mkdir -p "$work/classes"
scripts/build-app-site.sh "$work/assets/site"

# Android installs an update only if this number is not smaller than before: 0.1.0 becomes 100.
version=$(node -p "require('./package.json').version")
code=$(node -p "'$version'.split('.').reduce((sum, part) => sum * 100 + Number(part), 0)")
"$tools/aapt2" compile --dir mobile/android/res -o "$work/res.zip"
"$tools/aapt2" link "$work/res.zip" -I "$platform" --manifest mobile/android/AndroidManifest.xml -A "$work/assets" \
  --min-sdk-version 26 --target-sdk-version 36 --version-name "$version" --version-code "$code" \
  --java "$work/java" -o "$work/app.apk"

javac --release 17 -classpath "$platform" -d "$work/classes" mobile/android/*.java $(find "$work/java" -name '*.java')
jar --create --file "$work/classes.jar" -C "$work/classes" .
"$tools/d8" --release --min-api 26 --lib "$platform" --output "$work" "$work/classes.jar"
zip -qj "$work/app.apk" "$work/classes.dex"
"$tools/zipalign" -f 4 "$work/app.apk" "$work/aligned.apk"

# The key that Android tools on this computer share. An update installs over the app only with the same key.
keystore="$HOME/.android/debug.keystore"
[ -f "$keystore" ] || keytool -genkeypair -keystore "$keystore" -storepass android -alias androiddebugkey \
  -keyalg RSA -keysize 2048 -validity 10950 -dname "CN=Android Debug,O=Android,C=US"
"$tools/apksigner" sign --ks "$keystore" --ks-pass pass:android --v4-signing-enabled false \
  --out build/yol-atlasi.apk "$work/aligned.apk"
echo "Built: build/yol-atlasi.apk"
