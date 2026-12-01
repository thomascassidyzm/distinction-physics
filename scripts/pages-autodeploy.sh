#!/usr/bin/env bash
# Run by dp-pages-deploy.timer on watson-1: when origin/main has moved, build it
# here and upload to Cloudflare Pages (production). Own clone, never a work tree.
set -euo pipefail
DIR="$HOME/.cs-builds/dp-pages"
STATE="$HOME/.local/state/watson-builds/dp-pages.sha"
[ -d "$DIR/.git" ] || git clone -q --branch main https://github.com/thomascassidyzm/distinction-physics.git "$DIR"
cd "$DIR"
git fetch -q origin main
NEW=$(git rev-parse origin/main)
[ "$(cat "$STATE" 2>/dev/null)" = "$NEW" ] && exit 0
OLDLOCK=$(git rev-parse HEAD:package-lock.json 2>/dev/null || true)
git checkout -q -f --detach "$NEW"
if [ ! -d node_modules ] || [ "$OLDLOCK" != "$(git rev-parse HEAD:package-lock.json)" ]; then npm ci --silent; fi
echo "dp-pages: deploying $NEW"
scripts/deploy-pages.sh main
echo "$NEW" > "$STATE"
