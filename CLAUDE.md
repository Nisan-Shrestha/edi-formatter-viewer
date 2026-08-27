# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install           # once - typescript is the sole dependency (@playwright/test for e2e, once added)
npm run build          # tsc, regenerates dist/ from src/
npm test               # tsc, then the Node golden-fixture suite (test/run-golden.js)
npm run test:update    # regenerate goldens after an intentional output change - review the diff before committing
node test/anonymize-test.js   # anonymize-tab feature branch only, not wired into `npm test` - run directly
npm run test:e2e       # Playwright UI regression suite (e2e/) - see "UI testing" below
```

There is no lint config. `tsc --strict` (via `npm run build`) is the only static check.

Single-fixture testing: `test/run-golden.js` runs all three fixtures (835/277/837) in one process with no CLI filter for a subset - to isolate one, comment out the others' `runFixture(...)` calls temporarily, or just read the failing assertion's fixture name in the output.

**`dist/` is committed and is what ships** - `index.html` loads compiled JS directly via `<script src="dist/...">`, not `src/`. Any change to `src/**/*.ts` needs `npm run build` before it's visible in the browser or to Node-based tests, and the resulting `dist/` diff must be committed alongside the `src/` change.

## Architecture

Client-side only, zero backend, zero network calls (see README's Privacy section for the actual guarantees and caveats - this matters for the domain: EDI files here routinely contain PHI). No framework - plain DOM, `document.getElementById`, manual `addEventListener`. Keep it that way unless explicitly asked to change it; see `PERF_PLAN.md` for a standing analysis of why a framework migration wouldn't be the fix for the editor's current performance profile.

**Pipeline**: `src/core/tokenize.ts` (segment boundaries + source offsets, single source of truth) → `src/core/parse.ts` (schema-aware envelope walker, builds the JSON envelope AND a parallel segment-index → JSON-path map used for caret-seek) / `src/core/format.ts` (delimiter detection + reformatting) → `src/ui/render.ts` (pure data-to-HTML string functions, no DOM access) → `src/ui/app.ts` (DOM wiring, caches each view's rendered HTML, debounced re-render on input).

**Dual-export pattern - every `src/**/*.ts` file follows this, and it's the most common way new code breaks silently**: each module attaches its exports to a browser global (`window.X` or bare global assignment) AND to `module.exports`, guarded by `typeof window !== 'undefined'` / `typeof module !== 'undefined' && module.exports`. The browser loads everything via classic `<script>` tags (no bundler, no ES modules) so cross-file references resolve as bare global identifiers at runtime; Node-based tests (`test/run-golden.js`, `test/anonymize-test.js`) `require()` the compiled `dist/*.js` files, which only works because of the `module.exports` half. **A new file that skips either half works in one environment and throws in the other** - this has broken `npm test` in Node before (missing `module.exports`) and would break the browser if a file called `require()` unconditionally instead of guarding it (also happened once, in `src/core/anonymize.ts`'s schema lookups). When adding a new module or a new cross-module reference, copy the guard pattern from a neighboring file, don't write it from scratch, and manually verify both `npm test` (Node) and an actual browser load still work.

**Schema files** (`src/schemas/schema-835.ts`, `schema-277.ts`, `schema-837.ts`) are data tables, not code: field names, loop structures (`hlLevels`, `nm1Contexts`), and qualifier→wrapper-key mappings that `parse.ts`'s segment dispatch consults by transaction-set type (`is835`/`is277`/`is837` flags set on the `ST` segment). Shared segments (NM1, N3, N4, PER, REF) reuse one field-name table across transaction sets by design - don't duplicate a schema's HL-level or NM1-qualifier table elsewhere (this has been done accidentally, causing drift risk when the schema changes and the copy doesn't).

**Segment-to-JSON-path tracking**: `parse.ts` builds `segmentPaths[segmentIndex]` alongside the JSON envelope so the UI can highlight the JSON/Tree location corresponding to wherever the caret sits in the raw EDI text (`app.ts`'s `performSeek`/`resolveSeekPath`). Any change to how `parse.ts` attaches a segment to its container object must keep this path array in sync, or seek silently breaks for that segment type - the golden tests check this (`segment->JSON paths match golden`), so a failure there usually means a path-tracking regression, not a JSON-content one.

## Git workflow for feature work

This repo uses one `git worktree` + one branch per feature, kept off `main` until the user asks to merge - `main` stays at whatever's actually shipped. Feature branches so far: `feature/anonymize`, `feature/rules`, `feature/e2e-tests`. When starting new non-trivial work, follow this pattern rather than committing straight to `main`: create a worktree/branch, build and verify there, push, leave merging to `main` as an explicit separate decision.

## UI testing

When changing or adding UI-visible behavior (a new control, a new view, a changed interaction), add or update a Playwright test under `e2e/` covering it, and confirm `npm run test:e2e` actually passes - not just that the suite compiles. This repo has no way to catch a UI regression other than a human clicking through it or this suite; treat gaps here as real test debt, not optional polish.
