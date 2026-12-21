#!/usr/bin/env bash
# Deploy this site to the Cloudflare Pages project "stonework-ops".
#
#   scripts/deploy-pages.sh --env staging   # preview branch "staging", noindex,nofollow, includes v2-preview.html
#   scripts/deploy-pages.sh --env prod      # production branch "main", indexable index.html, excludes v2-preview.html (serves 404.html)
#
# Options: --dry-run  build the bundle and print its file list without uploading
#          --yes      skip the production confirmation prompt
#
# Both environments leave out /m/, /archive/, /motion-studio/, scripts/ and git files.
set -euo pipefail

PROJECT="stonework-ops"
PROD_URL="https://stonework-ops.pages.dev/"
export CLOUDFLARE_ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-a5a9109512a2503e1d1ff190d525b462}"

ENV=""; DRY_RUN=0; YES=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    --env) ENV="${2:-}"; shift 2 ;;
    --env=*) ENV="${1#*=}"; shift ;;
    --dry-run) DRY_RUN=1; shift ;;
    --yes) YES=1; shift ;;
    -h|--help) sed -n '2,10p' "$0"; exit 0 ;;
    *) echo "Unknown argument: $1" >&2; exit 2 ;;
  esac
done
case "$ENV" in
  staging) BRANCH="staging" ;;
  prod) BRANCH="main" ;;
  *) echo "Usage: $0 --env staging|prod [--dry-run] [--yes]" >&2; exit 2 ;;
esac

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# Wrangler runs from its own scratch dir: this repo has no package.json, so run from
# here it walks up to $HOME, creates ~/.wrangler/ and then loses the saved login.
WORK="$(mktemp -d "${TMPDIR:-/tmp}/stonework-pages-${ENV}.XXXXXX")"
DIST="$WORK/site"
mkdir "$DIST"
trap 'rm -rf "$WORK"' EXIT

EXCLUDES=(--exclude='.git' --exclude='.git/' --exclude='.DS_Store' --exclude='scripts/'
          --exclude='/m/' --exclude='/archive/' --exclude='/motion-studio/'
          --exclude='*.md' --exclude='.gitignore')
[[ "$ENV" == "prod" ]] && EXCLUDES+=(--exclude='/v2-preview.html' --exclude='/v2-fast.html')
rsync -a "${EXCLUDES[@]}" "$ROOT/" "$DIST/"

[[ -f "$DIST/index.html" ]] || { echo "index.html missing from bundle" >&2; exit 1; }
[[ -f "$DIST/404.html" ]] || { echo "404.html missing from bundle" >&2; exit 1; }

# Rewrite <meta name="robots"> and <link rel="canonical"> in place (insert after <head> if absent).
python3 - "$DIST" "$ENV" "$PROD_URL" <<'PY'
import pathlib, re, sys
dist, env, prod_url = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3]

def set_tag(html, pattern, tag):
    if re.search(pattern, html, flags=re.I):
        return re.sub(pattern, tag, html, count=1, flags=re.I)
    return re.sub(r'(<head[^>]*>)', r'\1\n' + tag.replace('\\', r'\\'), html, count=1, flags=re.I)

for page in dist.rglob('*.html'):
    html = page.read_text(encoding='utf-8')
    if env == 'staging':
        html = set_tag(html, r'<meta\s+name="robots"[^>]*>', '<meta name="robots" content="noindex, nofollow">')
    elif page == dist / 'index.html':
        # The repo copy says noindex so the github.io duplicate stays out of search;
        # the pages.dev production copy must be indexable.
        html = re.sub(r'[ \t]*<meta\s+name="robots"[^>]*>\n?', '', html, flags=re.I)
        html = set_tag(html, r'<link\s+rel="canonical"[^>]*>', f'<link rel="canonical" href="{prod_url}">')
    page.write_text(html, encoding='utf-8')
PY

if [[ "$ENV" == "staging" ]]; then
  printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > "$DIST/_headers"
else
  # v2-fast.html was promoted to the root index; send old links home.
  printf '/v2-fast.html / 301\n/v2-fast / 301\n' > "$DIST/_redirects"
fi

echo "Bundle for --env $ENV (branch $BRANCH):"
(cd "$DIST" && find . -type f ! -path './assets/*' | sort | sed 's|^\./|  |'; echo "  assets/ ($(ls assets | wc -l | tr -d ' ') files)")

if [[ $DRY_RUN -eq 1 ]]; then echo "Dry run: nothing uploaded."; exit 0; fi

if [[ "$ENV" == "prod" && $YES -ne 1 ]]; then
  read -r -p "Deploy to PRODUCTION ($PROD_URL)? Type 'prod' to continue: " answer
  [[ "$answer" == "prod" ]] || { echo "Aborted."; exit 1; }
fi

COMMIT="$(git -C "$ROOT" rev-parse HEAD)"
DIRTY=()
[[ -n "$(git -C "$ROOT" status --porcelain)" ]] && DIRTY=(--commit-dirty=true)
cd "$WORK"
npx -y wrangler@latest pages deploy "$DIST" \
  --project-name "$PROJECT" --branch "$BRANCH" \
  --commit-hash "$COMMIT" --commit-message "$(git -C "$ROOT" log -1 --format=%s)" "${DIRTY[@]+"${DIRTY[@]}"}"
