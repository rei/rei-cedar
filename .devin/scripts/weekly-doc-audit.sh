#!/bin/bash
# Deterministic weekly doc audit: structural checks that can run unattended.
# LLM-driven content review is a separate Devin automation (see DOC-AUDIT-AUTOMATION.md).
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
REPORT_DIR="$REPO_ROOT/audits"
REPORT_FILE="$REPORT_DIR/doc-audit-$(date +%Y-%m-%d).md"

cd "$REPO_ROOT"
mkdir -p "$REPORT_DIR"

{
  echo "# Doc Audit — $(date +%Y-%m-%d)"
  echo
  echo "## Deterministic checks"
  echo
  echo '```text'
  echo '$ python3 scripts/validate-backlog.py --verbose'
  python3 scripts/validate-backlog.py --verbose 2>&1 || true
  echo
  echo '$ bash scripts/check-doc-mirrors.sh'
  bash scripts/check-doc-mirrors.sh 2>&1 || true
  echo
  echo '$ stale canonical pointers (should be explanatory mentions only)'
  grep -rn 'backlog/candidate/' --include='*.md' . 2>/dev/null | grep -v '^./audits/' | head -30 || true
  echo '```'
  echo
  echo "## What still needs a human / LLM pass"
  echo
  echo "- Staleness of \`last-verified\` dates and version references"
  echo "- Orphaned docs and contradictions between prose and code"
  echo "- Broken external sibling-repo paths (../rei-cedar, ../rei-cedar-tokens)"
  echo
  echo "Run the Devin automation: \`audit docs across cedar-ops, rei-cedar, rei-cedar-tokens, cedar-site-nuxt\`."
} > "$REPORT_FILE"

echo "Report written to: ${REPORT_FILE#$REPO_ROOT/}"
