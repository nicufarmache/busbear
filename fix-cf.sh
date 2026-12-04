#!/usr/bin/env bash
set -euo pipefail

if [ -d "web-build/assets/node_modules" ]; then
  if [ -n "$(ls -A web-build/assets/node_modules)" ]; then
    cp -R web-build/assets/node_modules/. web-build/assets/
  fi
  rm -rf web-build/assets/node_modules
fi

if [ -d "web-build/_expo/static/js/web" ]; then
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS: BSD sed
    find web-build/_expo/static/js/web -type f -exec sed -i '' 's|assets/node_modules|assets|g' {} +
  elif [[ "$OSTYPE" == "linux"* ]]; then
    # Linux (e.g. Cloudflare Pages, GitHub Actions): GNU sed
    find web-build/_expo/static/js/web -type f -exec sed -i 's|assets/node_modules|assets|g' {} +
  else
    echo "Unsupported OS: $OSTYPE"
    exit 1
  fi
fi
