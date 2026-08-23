/**
 * Golden regression suite for the EDI formatter.
 * No test framework - plain Node, one process, exit code says it all.
 *
 * For every fixture we lock in:
 *   - the parsed JSON envelope                (<name>-golden.json)
 *   - the segment -> JSON path map + schema kind, which powers
 *     "Seek JSON on select"                   (<name>-golden-paths.json)
 * The 835 fixture additionally locks formatting and round-trip fidelity.
 *
 * Regenerate goldens after an intentional behavior change:
 *   node test/run-golden.js --update
 */

const fs = require('fs');
const path = require('path');

const { ediToJson, parseWithPaths } = require('../dist/core/parse.js');
const { formatEdi } = require('../dist/core/format.js');
const { deepDiff } = require('./deep-diff.js');
const { tokenize, elementIndexAt } = require('../dist/core/tokenize.js');
const { detectDelimiters } = require('../dist/core/format.js');
const render = require('../dist/ui/render.js');
const { validateEdi } = require('../dist/validate/edi-validate.js');

const FIXTURES = ['835', '277', '837'];
const fixtureDir = path.join(__dirname, 'fixtures');
const update = process.argv.includes('--update');

const read = (file) => fs.readFileSync(path.join(fixtureDir, file), 'utf8');
const readJson = (file) => JSON.parse(read(file));
const writeJson = (file, value) =>
  fs.writeFileSync(path.join(fixtureDir, file), JSON.stringify(value, null, 2) + '\n');

let failed = 0;

function check(label, diffs) {
  if (diffs.length === 0) {
    console.log(`  PASS  ${label}`);
    return;
  }
  failed++;
  console.error(`  FAIL  ${label}`);
  diffs.slice(0, 20).forEach((d) => console.error(`        ${d}`));
  if (diffs.length > 20) console.error(`        ...and ${diffs.length - 20} more`);
}

for (const name of FIXTURES) {
  console.log(`${name}:`);
  const raw = read(`${name}-golden.edi`);
  const parsed = parseWithPaths(raw);
  const seek = {
    segmentPaths: parsed.segmentPaths,
    segmentSchemaKind: parsed.segmentSchemaKind
  };

  if (update) {
    writeJson(`${name}-golden.json`, parsed.envelope);
    writeJson(`${name}-golden-paths.json`, seek);
    console.log('  WROTE goldens');
    continue;
  }

  check(`${name} envelope matches golden JSON`, deepDiff(parsed.envelope, readJson(`${name}-golden.json`)));

  // segmentPaths / segmentSchemaKind drive the seek feature; JSON.parse turns
  // the JSON `null` holes back into null, so normalize undefined the same way.
  const seekGolden = readJson(`${name}-golden-paths.json`);
  check(`${name} segment->JSON paths match golden`, deepDiff(JSON.parse(JSON.stringify(seek)), seekGolden));
}

console.log('835 formatting:');
const raw835 = read('835-golden.edi');
const goldenFormatted = read('835-golden-formatted.txt');
const formatted = formatEdi(raw835).formatted;

if (update) {
  fs.writeFileSync(path.join(fixtureDir, '835-golden-formatted.txt'), formatted);
  console.log('  WROTE golden');
} else if (formatted !== goldenFormatted) {
  failed++;
  console.error('  FAIL  formatEdi() output matches golden formatted text');
  for (let i = 0; i < Math.max(formatted.length, goldenFormatted.length); i++) {
    if (formatted[i] !== goldenFormatted[i]) {
      console.error(`        first difference at offset ${i}`);
      console.error(`        expected: ${JSON.stringify(goldenFormatted.slice(i, i + 60))}`);
      console.error(`        actual:   ${JSON.stringify(formatted.slice(i, i + 60))}`);
      break;
    }
  }
} else {
  console.log('  PASS  formatEdi() output matches golden formatted text');
}

if (!update) {
  // Formatting must not change meaning: re-parsing formatted text yields the same JSON.
  check('formatted text round-trips to the same JSON', deepDiff(ediToJson(formatted)[0], ediToJson(raw835)[0]));
}

// Renderers: the views must produce markup for real data without leaking
// "undefined"/"NaN" into the page or dropping the claim figures.
if (!update) {
  console.log('renderers:');
  const envelope = ediToJson(raw835)[0];
  const views = {
    tree: render.renderTreeView(envelope),
    claims: render.renderClaimsView(envelope),
    validate: render.renderValidateView(validateEdi(raw835))
  };
  const problems = [];
  for (const [name, html] of Object.entries(views)) {
    if (!html.startsWith('<div class="')) problems.push(`${name}: did not render a view container`);
    if (/undefined|NaN|\[object Object\]/.test(html)) problems.push(`${name}: leaked a placeholder value into the markup`);
  }
  // 277 and 837 only ever get the Tree view, and their deep HL nesting hits
  // key shapes (Loop2000A, AllDTP, AllREF) that the 835 never produces.
  for (const name of FIXTURES) {
    const tree = render.renderTreeView(ediToJson(read(`${name}-golden.edi`))[0]);
    if (!/undefined|NaN|\[object Object\]/.test(tree)) continue;
    problems.push(`tree (${name}): leaked a placeholder value into the markup`);
  }
  if (!views.tree.includes('Interchange Sender ID')) problems.push('tree: ISA fields missing');
  if (!views.claims.includes('CLM001')) problems.push('claims: claim id missing');
  if (!views.claims.includes('5,000.00')) problems.push('claims: billed amount not formatted');
  if (!views.validate.includes('validate-pass')) problems.push('validate: no passing checks rendered');
  check('views render from the 835 fixture', problems);
}

// Caret-to-element resolution behind "Seek JSON on select". A caret sits
// BETWEEN characters, and on formatted input every segment is preceded by a
// newline that startOffset includes but elements were stripped of - both used
// to shift the result onto the wrong element or collapse it to the segment.
if (!update) {
  console.log('caret seek:');
  const doc = [
    'ISA*00*          *00*          *01*1234567890ABC  *ZZ*0987654321DEF  *200815*1200*^*00501*000000001*1*T*:~',
    'GS*HP*SENDER*RECEIVER*20200815*1200*1*X*005010X221A1~',
    'ST*835*000001~',
    'CLP*SG250710-0015557*1*143*100**MB*1121340185970*60*1~'
  ].join('\n');
  const delimiters = detectDelimiters(doc);
  const segments = tokenize(doc, delimiters);
  const clp = segments[segments.length - 1];
  // Where the visible "CLP*..." text starts, past the newline startOffset includes.
  const textStart = clp.startOffset + clp.raw.match(/^[\r\n]*/)[0].length;

  //  CLP*SG250710-0015557*1*143*100**MB*1121340185970*60*1
  //  0  3                20 22  26  30  32            48
  const expected = [
    [0, 0, 'before the segment id'],
    [1, 0, 'inside CLP'],
    [3, 0, 'end of CLP, before its separator'],
    [4, 1, 'first char of the control number'],
    [19, 1, 'inside the control number'],
    [20, 1, 'end of the control number, before its separator'],
    [21, 2, 'start of the claim status code'],
    [22, 2, 'end of the claim status code'],
    [23, 3, 'start of the charge amount'],
    [26, 3, 'end of the charge amount'],
    [27, 4, 'start of the paid amount'],
    [30, 4, 'end of the paid amount'],
    [31, 5, 'inside the empty patient-responsibility element'],
    [32, 6, 'start of the filing indicator'],
    [53, 9, 'end of the last element, on the terminator']
  ];

  const problems = [];
  for (const [column, want, description] of expected) {
    const got = elementIndexAt(clp, textStart + column, delimiters.elementSeparator);
    if (got !== want) problems.push(`column ${column} (${description}): element ${got}, expected ${want}`);
  }
  // The first segment has no preceding newline; the same math must hold there.
  if (elementIndexAt(segments[0], segments[0].startOffset + 4, delimiters.elementSeparator) !== 1) {
    problems.push('first segment: caret in ISA01 did not resolve to element 1');
  }
  check('caret resolves to the element it sits in', problems);
}

if (update) {
  console.log('\nGoldens regenerated.');
  process.exit(0);
}

console.log(failed === 0 ? '\nAll golden tests passed.' : `\n${failed} golden test(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
