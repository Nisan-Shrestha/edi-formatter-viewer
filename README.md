# EDI X12 Formatter

Client-side EDI X12 formatter and JSON converter. Single page, no backend, no network calls, no runtime dependencies.

> **PHI never leaves your browser.** Verifiable from the source, not a compliance certification. See [Privacy](#privacy).

TypeScript compiled with `tsc`. `dist/` is committed, so running or deploying needs no build step.

## Usage

1. Open `index.html` in a browser, or serve the folder with any static file server.
2. Paste EDI into the left pane, drag-and-drop a file, or use the file picker.
3. **Format** rewrites the input one segment per line.
4. Pick a view in the right pane:

| View | Shows |
|------|-------|
| **JSON** | Envelope structure (ISA/GS/ST/segments/GE/IEA), with named fields where a schema matches |
| **Tree** | Collapsible loop/segment tree. Element positions in a gutter, segment descriptions on their own wrapped line, array lengths and entry previews. Seekable from the caret |
| **Validate** | ISA/IEA, GS/GE, ST/SE control numbers, SE segment count, required segments |
| **Claims** | 835 remittance. Totals bar over one card per claim: status, billed/paid, CAS adjustments with a PR/other split at both claim and service-line level |

5. **Seek JSON on select** (default on) highlights the output matching the caret. In JSON it highlights the line; in Tree it opens the enclosing loops and highlights the row. Structural lookup, not text search. Stored in `localStorage` as `edi-seek-enabled`.
6. **Copy** or **Download** the active view.
7. Stats bar shows segment count and detected delimiters.

## Supported EDI formats

Formatting, JSON, tree, and validation are schema-free and work on any X12 interchange. Named-field schemas exist for three sets:

| Transaction set | Guide | Support |
|-----------------|-------|---------|
| **835** Claim Payment/Advice | 005010X221A1 | Full, plus Claims view |
| **277** Claim Status Response | 005010X212 | Full, loops 2000A-E |
| **837** Claim | 005010X222A1 | Partial. BHT, HL 2000A-C, 2010AA/AB/AC/BA/BB/CA, 2300, 2400. Loops 2310x, 2320, 2330x, 2410, 2420x, 2430, 2440 fall back to positional keys |
| **276**, **997**, **999**, others | n/a | Envelope only, elements numbered not named |

Field names come from the 5010 guides. A 4010 file parses but may show mismatched labels.

Shared segments (NM1, N3, N4, PER, REF) carry the X12 005010 base data-element names, so one element has one key across every transaction set.

### File input

Picker filters to `.edi` `.txt` `.x12` `.835` `.837` `.277` `.276` `.999` `.997`.

- Extension is picker-only. Drag-and-drop takes any file. Parsing is content-driven.
- Read as UTF-8 text. EBCDIC must be converted first.
- Delimiters read from ISA, else default to `*` `~` `:`.
- One file at a time. Dropping several loads the first.
- No size limit. Browser memory is the ceiling.
- Loading replaces the input. No undo.

## Privacy

- No backend, no network calls. `src/` has no `fetch`, `XMLHttpRequest`, or remote resource. Fonts, icons, styling are inline or system.
- No file contents stored. Only `edi-seek-enabled` (`"true"`/`"false"`) in `localStorage`. Nothing in `sessionStorage`, cookies, or IndexedDB.
- No analytics, telemetry, third-party scripts, or logging.
- Closing or refreshing the tab clears everything.

Caveats:

- Self-hosting is your responsibility. Confirm your host's BAA posture if your policies require it.
- The browser, its extensions, and the local machine are inside your trust boundary.
- No audit logging, access control, or encryption-at-rest. No data is at rest.
- No formal HIPAA audit or certification.

## Build

```bash
npm install           # once, typescript is the sole dev dependency
npm run build         # tsc, regenerates dist/ from src/
npm test              # tsc, then the Node golden-fixture suite
npm run test:update   # regenerate goldens after an intentional change
npm run test:e2e      # browser-driven UI regression tests via Playwright
```

Per fixture (835, 277, 837) the suite locks the JSON envelope, the segment-to-JSON-path map, the formatted output, and clean view markup. Review what `test:update` produces before committing.

Commit the regenerated `dist/`. That is what ships, not `src/`.

`test.html` is a browser test suite for delimiter detection, formatting, JSON conversion, and round-trip fidelity.

## Deploying

Static: `index.html`, `style.css`, `dist/`. No build command, no environment variables, no secrets.

- **GitHub Pages**: enable Pages, point at the root of `main`.
- **Netlify / Cloudflare Pages**: connect the repo, no build command, output directory `/`.
- **Any web server**: serve the directory.
- **No server**: open `index.html` over `file://`.

## Files

| Path | Purpose |
|------|---------|
| `index.html` | App UI, loads `dist/` |
| `style.css` | Styling |
| `src/core/tokenize.ts` | Segment tokenizer with source offsets, single source of truth for segment boundaries |
| `src/core/format.ts` | Delimiter detection, segment formatting |
| `src/core/parse.ts` | EDI-to-JSON envelope walker, applies schemas, builds the segment-to-JSON-path map |
| `src/schemas/schema-835.ts` | 835 field and loop names |
| `src/schemas/schema-277.ts` | 277 field and loop names |
| `src/schemas/schema-837.ts` | 837 field and loop names |
| `src/schemas/segment-info.ts` | Segment descriptions for the Tree view |
| `src/validate/edi-validate.ts` | Envelope-integrity checks |
| `src/ui/render.ts` | Pure data-to-HTML renderers, no DOM access |
| `src/ui/app.ts` | DOM and UI logic |
| `dist/` | Compiled JavaScript, committed, mirrors `src/` |
| `tsconfig.json`, `package.json` | `tsc` build config |
| `test/run-golden.js`, `test/fixtures/` | Node golden-fixture suite |
| `test/deep-diff.js` | Test-only deep-diff helper |
| `test.html` | Browser test suite |
