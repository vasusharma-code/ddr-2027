@AGENTS.md

# DD Robocon 2027

Next.js 16 (App Router, TypeScript, Tailwind v4) site for DD Robocon 2027 — light theme only,
Apple-inspired design language, optimized for fast end-to-end load.

## Before any UI work

Load the `ddr-2027-design` skill (`.claude/skills/ddr-2027-design/SKILL.md`). It is this repo's
design contract: tokens, motion rules, verification gate, and the branch-per-change git
workflow. For Apple HIG questions, consult `.claude/skills/apple-design/references/hig/`.

## Facts and copy

All contest facts (dates, venue, rules, links) live in `src/content/` and must come from
`docs/research/abu-robocon-2027.md` (sourced). Never invent a date or detail — use
"to be announced" when unknown.

## Commands

- `npm run dev` — local dev
- `npm run build` — must pass before every merge
- `npm run lint` — eslint

## Git

Never commit directly to `main` (repo-init chores excepted). One branch per change:
`feat/|fix/|docs/|chore/<name>` → verify → `--no-ff` merge to `main` → `git push origin main`.
