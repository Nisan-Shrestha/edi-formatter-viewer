# EDI reference data plan (Stedi scrape)

Goal: give users the same per-segment/per-element/per-code detail Stedi's
reference site shows, scoped to what this app actually parses (835/837/277),
surfaced in the Tree/JSON views as tooltips or an info panel.

## Status

**Scrape + data files: DONE** (commit `5d29b8b` on `feature/edi-reference`,
pushed). 39 segments, 148 elements (81 coded, 15,095 code entries total, no
truncation - verified against Stedi's own `codeCount`), 3 transaction sets
(835-W1, 837-Q1, 277-A1). Build clean, `npm test` unaffected (additive only,
nothing wired in yet). Composite-element bug (SVC/PLB/HI/CLM/etc. nest
sub-elements under a composite ID, not flat) caught and fixed mid-scrape -
see `scripts/scrape-stedi.js`'s `collectElementIds` / `build-reference.js`'s
`flattenSegmentElements`.

**Confirmed gap, out of scope for this scrape:** CARC (element 1034, CAS02/
05/08...) and RARC (element 1271 via LQ, qualified by LQ01) both come back
with zero codes - X12/WPC maintains those as separate, quarterly-updated
code lists outside the base 005010 element definition, so Stedi's element
page doesn't embed them. This repo already hand-maintains CARC separately
(`src/schemas/reason-codes.ts`, ~280-300 codes, used by `render.ts`'s CAS
hover text) - RARC isn't in the repo anywhere yet. Getting either to full
coverage needs a different source than what this scrape covers - not
started, no URL confirmed yet.

**Confirmed clean:** Claim Adjustment Group Code (element 1033, CAS01) IS
a base-standard fixed enum, not an external list - all 9 codes captured
(CO/CR/DE/MA/NC/OA/PI/PR/RR). Side finding: `render.ts`'s existing
`ADJUSTMENT_GROUP` table only has 5 of these (PR/CO/OA/PI/CR) - missing
DE/MA/NC/RR is a real gap in the shipped app today, unrelated to this
scrape, not yet fixed.

**Not started:** UI wiring (Tree view tooltips / hover panel, per "How it
gets used in the app" below) - the reference data exists but nothing in
`src/ui/` reads it yet.

## Scrape method: `__NEXT_DATA__`, not HTML/text scraping

Confirmed (curl, no login/auth needed on any page): Stedi's EDI reference is
Next.js, and every page embeds its full data as JSON in a
`<script id="__NEXT_DATA__">` tag. `props.pageProps` has everything the page
renders, already structured - no HTML parsing, no regex, no browser
automation needed. This supersedes the earlier "text-extraction" plan
entirely.

Extract with: `curl -s "$URL" -A "Mozilla/5.0" | grep -oP
'<script id="__NEXT_DATA__"[^>]*>\K.*?(?=</script>)'` -> `JSON.parse`.

### Confirmed shapes (by URL pattern)

**`/edi/x12-005010/element/{id}`** -> `pageProps`:
```
elt: { data_element_number, data_element_name, data_element_type,
       definition, minimum_length, maximum_length,
       codes: [{ code_value, content, paragraph_number }], codeCount }
appearsInSegments: [{ id, name }]   // reverse index: which segments use this element
```

**`/edi/x12-005010/segment/{ID}`** -> `pageProps`:
```
seg: { segment_id, segment_name, purpose, relational_conditions,
       elements: [{ data_element_number, requirement, sequence,
                     repetition_count, notes, data_element_name,
                     data_element_type, definition, maximum_length,
                     minimum_length, codeCount }] }
appearsInTransactions: [...]   // which transaction sets use this segment
```

**`/edi/hipaa/transaction-set/{SET}-{VERSION}`** (e.g. `835-W1`) -> `pageProps.transaction`:
```
{ purpose, transaction_set_id, transaction_set_name, functional_group_id,
  heading: [...], detail: [...], summary: [...] }
```
Each entry in heading/detail/summary is either a segment usage record
(`segment_id, segment_name, purpose, requirement, maximum_use, sequence,
notes, relational_conditions`) or a loop wrapper (`loop_identifier,
loop_level, loop_repeat, requirement, sequence, content: [...nested...]`).
**Confirmed: `elements` is always `[]` on every entry here** - transaction
pages never carry element-level usage notes, only segment/loop-level. So
there is no 4th URL shape; element detail always comes from the generic
element page, transaction pages only override segment/loop name, usage,
and max-use.

**`/edi/x12-005010/element`** (index) -> `pageProps.elements`: flat array,
**1419 entries, no pagination**, one fetch gets the whole thing (not needed
for the narrow scrape below, but confirms no pagination to worry about if
ever wanted).

## Scope: narrow, not the full X12 standard

The segment index lists ~1000 X12 segments spanning every industry (rail,
warehouse, ocean freight, mortgage...). Only scrape what this app's schemas
already reference:

- **835**: ISA, GS, ST, BPR, TRN, CUR, REF, DTM, N1, N3, N4, PER, RDM, LX,
  TS3, TS2, CLP, CAS, NM1, MIA, MOA, AMT, QTY, SVC, LQ, PLB, SE, GE, IEA
- **837** adds: HL, BHT, SBR, PAT, DMG, PRV, CLM, HI, SV1
- **277** adds: STC (others overlap with 835/837's list)

~35-40 unique segments total. Elements needed are only those referenced by
those segments' `elements` arrays - dedupe across all fetched segments
first, likely 150-250 unique element IDs (N1/N3/N4/REF/PER/DTM are reused
across many segments).

Transaction-set pages to fetch (slugs confirmed via
`/edi/hipaa/transaction-set` index JSON, matches this app's schemas and
README-documented versions):
- `835-W1` (005010X221A1) - already sampled
- `837-Q1` (005010X222A2 - Professional) - matches schema-837.ts's PRV/SV1
  fields (professional service line, not institutional/dental)
- `277-A1` (005010X212 - Status Request Response) - matches README's
  documented 277 version

## Data model

Three-tier, mirroring the source structure and this repo's existing
`src/schemas/*.ts` convention:

1. **`src/schemas/reference/elements.ts`** - `Record<elementId, {name,
   description, type, minLength, maxLength, codes?: Record<code,
   description>}>`, built directly from each fetched `elt` object.
2. **`src/schemas/reference/segments.ts`** - `Record<segmentId, {name,
   purpose, elements: Array<{position, elementId, name, requirement,
   repeat, notes?}>}>`, built directly from each fetched `seg` object.
   Generic, version-wide - same NM1 entry regardless of which transaction
   set references it.
3. **Per-transaction-set usage overlay** - extends what `schema-835.ts` /
   `schema-837.ts` / `schema-277.ts` already encode (`fields`, `hlLevels`,
   `nm1Contexts`, `qualifiers`) with the loop-position/usage/max-use/note
   data from each transaction's `heading`/`detail`/`summary` tree. Additive
   to the EXISTING schema files, not a replacement - they already carry the
   parse-time qualifier→wrapper-key mappings this app's dispatch logic
   needs; this adds the human-readable reference layer (purpose,
   requirement, TR3 notes, loop structure) on top, for display only.

## How it gets used in the app (future work, not this pass)

- Tree view: hover/click a field row -> show element description + full
  code table (for coded fields) in a tooltip or side panel, instead of just
  the bare humanized field name it shows today.
- Input highlight overlay: same info on hover over a raw EDI element.
- A dedicated read-only "Reference" tab, closer to Stedi's own site -
  browse segments/elements/codes independent of the loaded file. Bigger
  scope, separate decision.

## Execution steps

1. Confirm exact transaction-set URL slugs for 837 and 277 (one index-page
   fetch).
2. Fetch all ~35-40 segment pages -> cache raw JSON per segment to a scratch
   directory.
3. Dedupe element IDs referenced across all cached segments.
4. Fetch each unique element page -> cache raw JSON per element.
5. Fetch the 3 transaction-set pages -> cache raw JSON.
6. Transform cached JSON into `src/schemas/reference/{elements,segments}.ts`
   plus the per-transaction overlay data, following this repo's existing
   dual browser/Node export pattern (see CLAUDE.md).
7. `npm run build` + `npm test` green. No UI wiring yet - that's separate,
   later work per "How it gets used" above.
8. Rate-limit politely between fetches (Stedi's free public reference
   content, not an API - don't hammer it).

## Attribution / legal note

Stedi's footer explicitly disclaims: content is X12-derived reference data
provided free for marketing purposes, X12 is a trademark of X12
Incorporated, Stedi isn't affiliated with X12. The underlying element
names/descriptions/code lists are the X12 standard's own public data (the
same data every EDI reference source publishes), not Stedi's proprietary
content - safe to use as reference data with the same posture Stedi itself
takes. Don't reproduce Stedi's own page copy/branding verbatim beyond the
factual standard data (element/segment/code names and descriptions are
factual/standard, not stylistically Stedi's).
