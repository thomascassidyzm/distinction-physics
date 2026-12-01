#!/usr/bin/env bash
# Build for Cloudflare Pages on this box and upload the result (no Cloudflare build).
# Needs ~/.secrets/cloudflare.env (CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID).
# Usage: scripts/deploy-pages.sh [branch]   (default main = production)
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; . "$HOME/.secrets/cloudflare.env"; set +a
DEPLOY_TARGET=cloudflare npx astro build
# Pages 308s /x to /x/ when only x/index.html exists; Vercel answers 200 on both.
# A flat x.html beside each x/index.html makes Pages answer 200 on both too.
find dist -mindepth 2 -name index.html -not -path 'dist/_astro/*' | while read -r f; do
  cp "$f" "$(dirname "$f").html"
done
npx wrangler pages deploy ./dist --project-name distinction-physics \
  --branch "${1:-main}" --commit-hash "$(git rev-parse HEAD)" \
  --commit-message "$(git log -1 --format=%s | head -c 300)" --commit-dirty=true
