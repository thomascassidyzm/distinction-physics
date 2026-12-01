#!/usr/bin/env bash
# Build for Cloudflare Pages on this box and upload the result (no Cloudflare build).
# Needs ~/.secrets/cloudflare.env (CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID).
# Usage: scripts/deploy-pages.sh [branch]   (default main = production)
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; . "$HOME/.secrets/cloudflare.env"; set +a
DEPLOY_TARGET=cloudflare npx astro build
npx wrangler pages deploy ./dist --project-name distinction-physics \
  --branch "${1:-main}" --commit-hash "$(git rev-parse HEAD)" \
  --commit-message "$(git log -1 --format=%s | head -c 300)" --commit-dirty=true
