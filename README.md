# EDI X12 Formatter

A single-page, client-side EDI X12 formatter and JSON converter.
Paste or drop a raw (unformatted) EDI file and get it back one segment per line, plus a structured JSON view for X12 835 (Health Care Claim Payment/Advice) files.

No backend, no build step, no dependencies. It's four static files that open directly in a browser.

## Usage

1. Open `index.html` in any browser (double-click it, or serve the folder with any static file server).
2. Paste raw EDI text into the left pane, or drag-and-drop a `.edi`/`.txt`/`.x12` file, or use the file picker.
3. The right pane shows the output live:
   - **Formatted** view: one segment per line, segment IDs highlighted.
   - **JSON** view: structured JSON. Any X12 file gets an envelope-level breakdown (ISA/GS/ST/segments/GE/IEA); X12 835 files additionally get named fields per segment (loops, claim/service breakdown) based on the ASC X12 005010X221A1 TR3 implementation guide.
4. **Copy** or **Download** whichever view is active.
5. Stats bar shows segment count and the detected delimiters (element separator, segment terminator, component separator) — these are auto-detected from the file's ISA segment, not hardcoded, so it works on files that don't use the common `*`/`~`/`:` delimiters.

Open `test.html` in a browser to run the built-in test suite (delimiter detection, formatting, JSON conversion, round-trip fidelity against a real 835 sample).

## HIPAA compliance notes

This tool is built so that **PHI never leaves the browser**:

- No backend. No server-side code exists in this project.
- No network calls of any kind — check `index.html`, `edi.js`, `edi-json.js`, `schema-835.js`: there is no `fetch`, `XMLHttpRequest`, or remote resource. Everything (fonts, icons, styling) is inline or system-provided.
- No storage. Nothing is written to `localStorage`, `sessionStorage`, cookies, or IndexedDB. Refreshing the page clears everything. Nothing persists after you close the tab.
- No analytics, telemetry, or third-party scripts.
- No logging of file contents anywhere.

Because of this, the tool itself has no PHI handling surface to secure — there's no database to breach, no transmission to intercept, no server to audit access logs on. That said, **HIPAA compliance is a property of how you operate, not just the tool**:

- If you self-host this (e.g. on your own server or a hosting provider), that hosting arrangement is your responsibility. Serving static files doesn't process PHI server-side, but confirm your hosting provider's BAA posture if that matters for your organization's policies.
- The browser itself, browser extensions, and the local machine are part of your trust boundary. A malicious or compromised browser extension could in principle read page contents. Use a browser/profile you trust for PHI-bearing files, same as you would for any other tool that touches PHI locally.
- This tool does not implement audit logging, access controls, or encryption-at-rest, because it holds no data at rest to encrypt — there's nothing to log or control access to. If your organization's compliance program requires audit trails for who viewed which file, that has to happen outside this tool (e.g. at the OS/file-access level).
- This project has not been through a formal HIPAA compliance audit or received a BAA-backed certification. "Nothing leaves the browser" is a verifiable architectural property (read the source — it's four small files), not a compliance certificate.

## Deploying / self-hosting

Since this is 100% static (no build step, no environment variables, no server), you can host it anywhere that serves static files.

### Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. In the Vercel dashboard: **Add New → Project**, import the repo.
3. Framework preset: **Other** (no framework needed — it's plain HTML/CSS/JS).
4. Build command: leave empty. Output directory: leave as root (`.`) or set to `.` explicitly.
5. Deploy.

Or from the CLI, from this project's directory:

```bash
npm i -g vercel   # if you don't already have it
vercel             # deploy a preview
vercel --prod      # deploy to production
```

No `vercel.json` is required — Vercel serves static files by default. Since there's no PHI-sensitive server logic, the only thing to be mindful of is which Vercel plan/region policies matter to your organization, since the static files are what gets served, not any PHI (no PHI ever reaches Vercel unless someone pastes a file into the page from a browser hitting that deployment — same trust model as running it locally).

### Any other static host

Since it's just `index.html` + `edi.js` + `edi-json.js` + `schema-835.js` + `style.css` (+ `test.html` if you want the test suite reachable), any of these work the same way:

- **GitHub Pages**: enable Pages on the repo, point it at the root of `main`.
- **Netlify**: drag-and-drop the folder in the Netlify dashboard, or connect the repo (no build command needed).
- **Cloudflare Pages**: connect the repo, no build command, output directory `/`.
- **A plain web server** (nginx, Caddy, Apache, `python3 -m http.server`, etc.): just serve the directory.
- **Locally, no server at all**: open `index.html` directly via `file://` in a browser — everything works without a server since there's no backend to run.

There is nothing to configure per-environment (no API keys, no env vars, no secrets) — every deployment behaves identically.

## Files

- `index.html` — the app UI
- `edi.js` — delimiter detection + segment formatting (works on any X12 file)
- `edi-json.js` — EDI-to-JSON envelope walker (works on any X12 file; applies the 835 schema when present)
- `schema-835.js` — field/loop naming table for X12 835 (005010X221A1 TR3)
- `style.css` — styling
- `test.html` — self-contained test suite, open in a browser
