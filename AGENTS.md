# Agent rules for rei-cedar

## Backlog work is governed by cedar-ops

All story work (creating, working, reviewing, closing) follows the canonical process in the
cedar-ops repo, checked out next to this one: `../rei-cedar-ops/AGENTS.md` (override the location
with `$CEDAR_OPS_ROOT`). Read it before starting story work.

- Paths in skills and agents such as `AGENTS.md`, `backlog/`, `scripts/*.py`, `docs/INTAKE.md`,
  `audits/` refer to the cedar-ops root, not this repo. Run those scripts from there, for example
  `python3 ../rei-cedar-ops/scripts/validate-backlog.py`.
- Do not create, track or close work in this repo. `docs/tickets/` is not a work source.
- Code changes for a story land here on a feature branch with a GitHub PR. The candidate in
  cedar-ops sets `repo: rei-cedar`, so closure checks the merge commit in this checkout.
- Declared verification commands run from the cedar-ops root, so they target this repo
  explicitly: `pnpm --dir ../rei-cedar run lint`, `git -C ../rei-cedar diff --check`.

## `.devin/` is a synced copy

`.devin/` is copied from `rei-cedar-ops/.devin` by `scripts/sync-skills.sh` and checked by
`node .devin/scripts/check-sync.mjs` in CI. Never edit it here; change cedar-ops and re-sync.

## Repo conventions

- Tooling and contributor workflow: `ARCHITECTURE.md`. Use pnpm only (Node per `.nvmrc`).
- Checks: `pnpm run lint`, `pnpm run unit`, `pnpm run build`, `pnpm run validate-storybook`,
  `pnpm run test:playwright`.
- Commits follow Conventional Commits (commitlint); pre-commit runs lint-staged.
- Semantic color migrations use the `semantic-token-migration` skill in `.agents/skills/`.
