#!/usr/bin/env bash
# Writes a minified copy of the site to the folder given (default: _site).
set -euo pipefail
cd "$(dirname "$0")/.."
out=${1:-_site}
rm -rf "$out"
mkdir -p "$out"
cp -r assets "$out/"

npx --yes esbuild@0.28.2 ./*.js ./*.css --minify --charset=utf8 --outdir="$out"
npx --yes html-minifier-terser@7.2.0 --collapse-whitespace --remove-comments index.html -o "$out/index.html"
npx --yes svgo@4.1.0 --config .github/svgo.config.mjs --recursive --folder "$out/assets"
