#!/bin/bash
# Builds the site that goes inside an app: scripts/build-app-site.sh <folder>.
# The scripts of the Mac, iPhone and Android apps call it.
set -euo pipefail
cd "$(dirname "$0")/.."

# AdSense does not allow its ads inside apps.
PUBLIC_ADSENSE_CLIENT='' npx astro build --outDir "$1"
# Only web servers, search engines and old browsers need these: apps show the WebP photos.
rm -rf "$1"/og "$1"/_headers "$1"/robots.txt "$1"/sitemap-*.xml "$1"/_astro/*.jpg
