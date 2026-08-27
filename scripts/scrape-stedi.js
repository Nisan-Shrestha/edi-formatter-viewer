#!/usr/bin/env node
/**
 * One-time scraper for Stedi's public X12 005010 EDI reference.
 * Fetches segment, element, and transaction-set pages, extracts the
 * __NEXT_DATA__ JSON each page embeds, and caches it to scripts/cache/.
 * Not run at app runtime - see PLAN_EDI_REFERENCE.md.
 */
const fs = require('fs');
const path = require('path');

const CACHE_DIR = path.join(__dirname, 'cache');
const SEGMENTS_835_837_277 = [
  'ISA', 'GS', 'ST', 'BPR', 'TRN', 'CUR', 'REF', 'DTM', 'N1', 'N3', 'N4', 'PER',
  'RDM', 'LX', 'TS3', 'TS2', 'CLP', 'CAS', 'NM1', 'MIA', 'MOA', 'AMT', 'QTY',
  'SVC', 'LQ', 'PLB', 'SE', 'GE', 'IEA',
  'HL', 'BHT', 'SBR', 'PAT', 'DMG', 'PRV', 'CLM', 'HI', 'SV1',
  'STC'
];
const TRANSACTION_SETS = ['835-W1', '837-Q1', '277-A1'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchNextData(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error(`No __NEXT_DATA__ found: ${url}`);
  return JSON.parse(match[1]).props.pageProps;
}

// A segment's `elements` array entries are either a flat element
// (data_element_number) or a composite wrapper (composite_data_element_number
// + a nested `elements` array of the composite's real components).
function collectElementIds(segElements, ids) {
  for (const el of segElements) {
    if (el.data_element_number) {
      ids.add(el.data_element_number);
    } else if (el.composite_data_element_number && Array.isArray(el.elements)) {
      collectElementIds(el.elements, ids);
    }
  }
}

function cachePath(kind, id) {
  return path.join(CACHE_DIR, kind, `${id}.json`);
}

async function fetchAndCache(kind, id, url) {
  const dest = cachePath(kind, id);
  if (fs.existsSync(dest)) {
    console.log(`  [cached] ${kind}/${id}`);
    return JSON.parse(fs.readFileSync(dest, 'utf8'));
  }
  console.log(`  [fetch]  ${kind}/${id} <- ${url}`);
  const data = await fetchNextData(url);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(data, null, 2));
  await sleep(400); // be polite - this is free public reference content, not an API
  return data;
}

async function main() {
  console.log('=== Segments ===');
  const elementIds = new Set();
  for (const segId of SEGMENTS_835_837_277) {
    const data = await fetchAndCache('segment', segId, `https://www.stedi.com/edi/x12-005010/segment/${segId}`);
    collectElementIds(data.seg.elements, elementIds);
  }

  console.log(`\n=== Elements (${elementIds.size} unique, referenced by the segments above) ===`);
  for (const elId of elementIds) {
    await fetchAndCache('element', elId, `https://www.stedi.com/edi/x12-005010/element/${elId}`);
  }

  console.log('\n=== Transaction sets ===');
  for (const txId of TRANSACTION_SETS) {
    await fetchAndCache('transaction-set', txId, `https://www.stedi.com/edi/hipaa/transaction-set/${txId}`);
  }

  console.log('\nDone. Cached under scripts/cache/.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
