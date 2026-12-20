#!/usr/bin/env bash
# Construye el sitio y publica el contenido de dist/ en la rama gh-pages.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

npm run build

remote="$(git remote get-url origin)"
name="$(git config user.name || true)"
email="$(git config user.email || true)"

deploy_dir="$(mktemp -d)"
trap 'rm -rf "$deploy_dir"' EXIT

cp -a dist/. "$deploy_dir/"
cd "$deploy_dir"

git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="${name:-Deploy}" -c user.email="${email:-deploy@localhost}" \
  commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git remote add origin "$remote"
git push --force -q origin gh-pages

echo "Publicado en gh-pages: $(git rev-parse --short HEAD)"
