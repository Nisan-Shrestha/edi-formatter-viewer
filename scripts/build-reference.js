#!/usr/bin/env node
/**
 * Transforms scripts/cache/{segment,element,transaction-set}/*.json (from
 * scrape-stedi.js) into src/schemas/reference/{elements,segments}.ts.
 * Not run at app runtime - see PLAN_EDI_REFERENCE.md.
 */
const fs = require('fs');
const path = require('path');

const CACHE_DIR = path.join(__dirname, 'cache');
const OUT_DIR = path.join(__dirname, '..', 'src', 'schemas', 'reference');

function loadCacheDir(kind) {
  const dir = path.join(CACHE_DIR, kind);
  const out = {};
  for (const file of fs.readdirSync(dir)) {
    const id = path.basename(file, '.json');
    out[id] = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  }
  return out;
}

function tsLiteral(value, indent = 2) {
  return JSON.stringify(value, null, indent).replace(/^/gm, ''.padEnd(0));
}

function buildElements() {
  const elements = loadCacheDir('element');
  const table = {};
  for (const [id, data] of Object.entries(elements)) {
    const e = data.elt;
    table[id] = {
      name: e.data_element_name,
      description: e.definition,
      type: e.data_element_type,
      minLength: e.minimum_length,
      maxLength: e.maximum_length,
      ...(e.codes && e.codes.length > 0
        ? { codes: Object.fromEntries(e.codes.map((c) => [c.code_value, c.content])) }
        : {})
    };
  }
  const header = `/**
 * X12 005010 element reference data.
 * Scraped from Stedi's public EDI reference (see PLAN_EDI_REFERENCE.md for
 * source/method) - one shared table, reused by every segment that
 * references an element ID, regardless of transaction set.
 */
`;
  const body = `const ELEMENT_REFERENCE: Record<string, {
  name: string;
  description: string;
  type: string;
  minLength: number;
  maxLength: number;
  codes?: Record<string, string>;
}> = ${JSON.stringify(table, null, 2)};

// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ELEMENT_REFERENCE };
}
`;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'elements.ts'), header + body);
  console.log(`Wrote ${Object.keys(table).length} elements -> src/schemas/reference/elements.ts`);
}

// A segment's `elements` array entries are either a flat element
// (data_element_number) or a composite wrapper (composite_data_element_number
// + a nested `elements` array of the composite's real components).
function flattenSegmentElements(segElements) {
  const out = [];
  for (const el of segElements) {
    if (el.data_element_number) {
      out.push({
        position: el.sequence,
        elementId: el.data_element_number,
        name: el.data_element_name,
        requirement: el.requirement,
        repeat: Number(el.repetition_count) || 1,
        ...(el.notes && el.notes.length > 0 ? { notes: el.notes.map((n) => n.content) } : {})
      });
    } else if (el.composite_data_element_number && Array.isArray(el.elements)) {
      out.push({
        position: el.sequence,
        compositeId: el.composite_data_element_number,
        name: el.composite_name,
        requirement: el.requirement,
        repeat: Number(el.repetition_count) || 1,
        ...(el.notes && el.notes.length > 0 ? { notes: el.notes.map((n) => n.content) } : {}),
        components: flattenSegmentElements(el.elements)
      });
    }
  }
  return out;
}

function buildSegments() {
  const segments = loadCacheDir('segment');
  const table = {};
  for (const [id, data] of Object.entries(segments)) {
    const s = data.seg;
    table[id] = {
      name: s.segment_name,
      purpose: s.purpose,
      elements: flattenSegmentElements(s.elements)
    };
  }
  const header = `/**
 * X12 005010 segment reference data.
 * Scraped from Stedi's public EDI reference (see PLAN_EDI_REFERENCE.md for
 * source/method) - generic, version-wide element lists per segment.
 * Look up element details by elementId in ELEMENT_REFERENCE (elements.ts).
 */
`;
  const body = `// A segment element is either a flat element (elementId - look it up in
// ELEMENT_REFERENCE) or a composite (compositeId + components - X12 groups
// several small elements into one composite element within a segment, e.g.
// SVC's C003 "Composite Medical Procedure Identifier").
type SegmentElement = {
  position: string;
  requirement: string;
  repeat: number;
  name: string;
  notes?: string[];
} & ({ elementId: string } | { compositeId: string; components: SegmentElement[] });

const SEGMENT_REFERENCE: Record<string, {
  name: string;
  purpose: string;
  elements: SegmentElement[];
}> = ${JSON.stringify(table, null, 2)};

// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SEGMENT_REFERENCE };
}
`;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'segments.ts'), header + body);
  console.log(`Wrote ${Object.keys(table).length} segments -> src/schemas/reference/segments.ts`);
}

function flattenTransactionTree(items, out) {
  for (const item of items) {
    if (item.loop_identifier) {
      out.push({
        kind: 'loop',
        loopId: item.loop_identifier,
        level: item.loop_level,
        requirement: item.requirement,
        repeat: item.loop_repeat,
        sequence: item.sequence
      });
      flattenTransactionTree(item.content, out);
    } else if (item.segment_id) {
      out.push({
        kind: 'segment',
        segmentId: item.segment_id,
        name: item.segment_name,
        purpose: item.purpose,
        requirement: item.requirement,
        maxUse: item.maximum_use,
        sequence: item.sequence,
        ...(item.notes && item.notes.length > 0 ? { notes: item.notes.map((n) => n.content) } : {})
      });
    }
  }
}

function buildTransactionSets() {
  const txSets = loadCacheDir('transaction-set');
  const table = {};
  for (const [id, data] of Object.entries(txSets)) {
    const t = data.transaction;
    const heading = [];
    const detail = [];
    const summary = [];
    flattenTransactionTree(t.heading, heading);
    flattenTransactionTree(t.detail, detail);
    flattenTransactionTree(t.summary, summary);
    table[id] = {
      transactionSetId: t.transaction_set_id,
      name: t.transaction_set_name,
      purpose: t.purpose,
      heading,
      detail,
      summary
    };
  }
  const header = `/**
 * X12 HIPAA transaction-set usage overlay: which segments/loops each
 * transaction set (835/837/277) actually uses, their contextual name,
 * requirement, and max-use - on top of the generic SEGMENT_REFERENCE.
 * Scraped from Stedi's public EDI reference (see PLAN_EDI_REFERENCE.md).
 * Display-only reference data - does not replace the existing
 * schema-835.ts/schema-837.ts/schema-277.ts parse-time dispatch tables.
 */
`;
  const body = `const TRANSACTION_SET_REFERENCE: Record<string, {
  transactionSetId: string;
  name: string;
  purpose: string;
  heading: Array<Record<string, any>>;
  detail: Array<Record<string, any>>;
  summary: Array<Record<string, any>>;
}> = ${JSON.stringify(table, null, 2)};

// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TRANSACTION_SET_REFERENCE };
}
`;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'transaction-sets.ts'), header + body);
  console.log(`Wrote ${Object.keys(table).length} transaction sets -> src/schemas/reference/transaction-sets.ts`);
}

buildElements();
buildSegments();
buildTransactionSets();
