#!/bin/bash
# One-time setup for the Delta Metrology website on macOS.
# Double-click this file in Finder, or run:  ./setup.command
set -e
cd "$(dirname "$0")"
echo "== Delta Metrology website setup =="

need_node=true
if command -v node >/dev/null 2>&1; then
  major=$(node -p 'process.versions.node.split(".")[0]')
  echo "Found Node.js $(node -v)"
  if [ "$major" -ge 20 ]; then need_node=false; else echo "Node.js 20+ is needed."; fi
fi

if $need_node; then
  if command -v brew >/dev/null 2>&1; then
    echo "Installing Node.js with Homebrew..."
    brew install node
  else
    echo "Installing Node.js 22 LTS with nvm (no admin password needed)..."
    export NVM_DIR="$HOME/.nvm"
    if [ ! -s "$NVM_DIR/nvm.sh" ]; then
      curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
    fi
    . "$NVM_DIR/nvm.sh"
    nvm install 22
    nvm alias default 22
  fi
fi
echo "Using Node.js $(node -v), npm $(npm -v)"

echo; echo "== Installing project packages =="
npm install

echo; echo "== Copying photos and logos from the current site =="
if npm run images:download; then
  if ! grep -q NEXT_PUBLIC_IMAGE_BASE .env.local 2>/dev/null; then
    echo "NEXT_PUBLIC_IMAGE_BASE=/images/" >> .env.local
  fi
else
  echo "Image download failed; the site will load images from deltametrology.in for now."
fi

if command -v git >/dev/null 2>&1 && [ ! -d .git ]; then
  git init -q && echo "Initialised a git repository."
fi

echo; echo "== Starting the dev server at http://localhost:3000 (press Ctrl+C to stop) =="
(sleep 6 && open http://localhost:3000) &
npm run dev
