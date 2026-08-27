# Editor performance plan

Root cause: not framework choice. `updateOutput()` in `src/ui/app.ts` redundantly
reparses/retokenizes on every keystroke and eagerly computes all 4 output views
regardless of which tab is visible. React would not fix this on its own - the
cost is in the data pipeline, not DOM diffing. See analysis below each phase.

## Phase 1: Single tokenize pass per input change

**Problem:** `formatEdi()`, `parseWithPaths()`, a standalone `tokenize()` call
for `cachedSegments`, and `renderInputHighlight()` each independently call
`detectDelimiters()`/`tokenize()` on the same text - 4 full tokenize passes
per keystroke.

**Fix:** Tokenize once in `updateOutput()`, thread the `Segment[]` result
into `formatEdi`, `parseWithPaths`, and `renderInputHighlight` as a parameter
instead of having each recompute it. Requires signature changes in
`src/core/format.ts`, `src/core/parse.ts`, `src/ui/render.ts`.

**Files:** `src/core/format.ts`, `src/core/parse.ts`, `src/ui/render.ts`,
`src/ui/app.ts`.

**Risk:** low - pure refactor, no behavior change. Golden tests catch
regressions.

## Phase 2: Lazy per-tab view computation

**Problem:** Tree, Validate, and Claims HTML are all rebuilt on every
keystroke even when the active tab is JSON - 3 of 4 renders are thrown away
most of the time. `renderClaimsView` is the most expensive (CAS rows
recomputed 2-3x per claim, per the earlier rules-feature review).

**Fix:** On input change, invalidate all 4 caches (mark stale) but only
eagerly render the currently active tab. Render the other 3 on-demand when
the user switches to them, memoized until the next input change invalidates
them again.

**Files:** `src/ui/app.ts` (`updateOutput()`, `renderCurrentView()`,
tab-switch handler).

**Risk:** low-medium - must make sure stale-cache invalidation is airtight
(a tab switch after an input change must never show pre-edit content).

## Phase 3: Web Worker for parse/format on large files

**Problem:** All parsing/formatting is synchronous on the main thread, so
typing itself blocks while a large file reparses.

**Fix:** Move `tokenize`/`parseWithPaths`/`formatEdi` into a Web Worker for
files over some size threshold (e.g. >500KB or >2000 segments - needs
measuring, not guessing). Main thread posts text, worker posts back
`{envelope, segmentPaths, formatted}`. Below the threshold, keep the
synchronous path - worker postMessage overhead isn't worth it for small
files and adds a round-trip.

**Files:** new `src/core/parse-worker.ts`, `src/ui/app.ts` (dispatch logic
+ threshold check).

**Risk:** medium - changes the update flow from synchronous to async
(debounce/seek logic that currently assumes `cachedJsonObject` is populated
synchronously after `updateOutput()` returns needs to handle the pending
state). Needs a large real-world fixture to actually measure whether this
phase is worth doing before Phase 1+2 land - may turn out unnecessary.

## Phase 4: Virtualization for Tree/JSON views on large documents

**Problem:** A fully-expanded nested `<details>` tree or per-line `<span>`
JSON view for a document with thousands of segments is DOM-heavy regardless
of how efficiently it's rebuilt - render cost scales with total node count,
not with what's visible.

**Fix:** Windowed rendering (render only visible rows + a buffer, on scroll)
for Tree and JSON views past a size threshold. Likely the most invasive
change here - touches `renderTreeView`/JSON-line rendering in
`src/ui/render.ts` and the seek/highlight logic that currently assumes every
row exists in the DOM.

**Files:** `src/ui/render.ts`, `src/ui/app.ts` (seek logic).

**Risk:** high - seek-to-line and tree-row-reveal (`seekTreeRow` opening
ancestor `<details>`) both currently assume the target row is already in the
DOM. Virtualizing breaks that assumption and needs real rework, not a
find-replace. Do this last, only if Phases 1-3 don't get responsiveness to
an acceptable place.

## Suggested order

1 -> 2 -> measure on a large real fixture -> decide if 3/4 are needed at all.
Phases 1-2 alone likely fix the common case (typical-size 835/837/277 files);
3-4 are for pathological large-file cases and shouldn't be built speculatively
before that's confirmed with real numbers.

## Not doing

Framework rewrite (React or otherwise). The bottleneck is redundant
computation and unconditional full-view rendering, not DOM update strategy -
a framework migration is a large, risky change that doesn't address the
actual cost and would need the same Phase 1/2 fixes underneath it to be fast
either way.
