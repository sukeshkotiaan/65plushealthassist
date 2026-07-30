#!/usr/bin/env bash
# Builds a static site and creates cloudflare-upload.zip (ONLY deployable files, no node_modules)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "→ Installing dependencies..."
npm ci 2>/dev/null || npm install

API_DIR="src/app/api"
API_BACKUP="src/app/_api_disabled"

# Static export cannot include Next.js API routes — temporarily move them aside
if [ -d "$API_DIR" ]; then
  echo "→ Temporarily disabling API routes for static export..."
  rm -rf "$API_BACKUP"
  mv "$API_DIR" "$API_BACKUP"
fi

cleanup() {
  if [ -d "$API_BACKUP" ]; then
    rm -rf "$API_DIR" 2>/dev/null || true
    mv "$API_BACKUP" "$API_DIR"
  fi
}
trap cleanup EXIT

echo "→ Building static site for Cloudflare..."
rm -rf out .next
CF_STATIC=1 npm run build

FILE_COUNT=$(find out -type f | wc -l | tr -d ' ')
echo "→ Build complete: $FILE_COUNT files in out/"

if [ "$FILE_COUNT" -gt 1000 ]; then
  echo "⚠ Warning: $FILE_COUNT files exceeds Cloudflare's 1000-file direct upload limit."
  echo "  Use Git integration or Wrangler CLI instead (see DEPLOY-CLOUDFLARE.md)."
fi

echo "→ Creating cloudflare-upload.zip..."
rm -f cloudflare-upload.zip
(cd out && zip -r -q ../cloudflare-upload.zip .)

ZIP_SIZE=$(du -h cloudflare-upload.zip | cut -f1)
echo ""
echo "✓ Done! Upload THIS file to Cloudflare Pages:"
echo "  $ROOT/cloudflare-upload.zip ($ZIP_SIZE, $FILE_COUNT files)"
echo ""
echo "  Cloudflare Dashboard → Pages → Upload assets → Select cloudflare-upload.zip"
echo ""
echo "⚠ Note: Lead form API is disabled in static mode."
echo "  Set NEXT_PUBLIC_LEAD_API_URL to your external API before building, or use Git deploy."
