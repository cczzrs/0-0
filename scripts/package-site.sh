#!/usr/bin/env sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
OUT="$ROOT/dist"
rm -rf "$OUT"
mkdir -p "$OUT/client" "$OUT/server" "$OUT/.openai"
cp "$ROOT/public/index.html" "$ROOT/public/style.css" "$ROOT/public/app.js" "$OUT/client/"
cp "$ROOT/public/favicon.svg" "$OUT/client/"
cp -R "$ROOT/public/projects" "$OUT/client/projects"
cp "$ROOT/worker/index.js" "$OUT/server/index.js"
cp "$ROOT/.openai/hosting.json" "$OUT/.openai/hosting.json"
cat > "$OUT/server/wrangler.json" <<'JSON'
{
  "name": "0-0-cc-portal",
  "main": "index.js",
  "compatibility_date": "2026-11-27",
  "assets": {
    "directory": "../client",
    "binding": "ASSETS",
    "run_worker_first": true
  },
  "r2_buckets": [
    { "binding": "BUCKET", "bucket_name": "sites-r2-store" }
  ]
}
JSON
printf 'Packaged plain HTML, CSS, JavaScript and Worker files in %s\n' "$OUT"
