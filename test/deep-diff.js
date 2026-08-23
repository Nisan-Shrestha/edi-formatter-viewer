/**
 * Deep-diff two values, returning an array of mismatches with paths.
 * Checks both directions (missing and extra keys).
 * Test-only helper - not shipped to the browser.
 */
function deepDiff(actual, expected, path = 'root') {
  const diffs = [];

  if (actual === null || actual === undefined) {
    if (expected !== null && expected !== undefined) {
      diffs.push(`${path}: actual is ${actual}, expected is ${JSON.stringify(expected)}`);
    }
    return diffs;
  }
  if (expected === null || expected === undefined) {
    diffs.push(`${path}: actual is ${JSON.stringify(actual)}, expected is ${expected}`);
    return diffs;
  }

  if (typeof actual !== 'object' || typeof expected !== 'object') {
    if (actual !== expected) {
      diffs.push(`${path}: actual="${actual}", expected="${expected}"`);
    }
    return diffs;
  }

  if (Array.isArray(actual) && Array.isArray(expected)) {
    if (actual.length !== expected.length) {
      diffs.push(`${path}: array length mismatch, actual=${actual.length}, expected=${expected.length}`);
    }
    const minLen = Math.min(actual.length, expected.length);
    for (let i = 0; i < minLen; i++) {
      diffs.push(...deepDiff(actual[i], expected[i], `${path}[${i}]`));
    }
    return diffs;
  }

  if (Array.isArray(actual) !== Array.isArray(expected)) {
    diffs.push(`${path}: type mismatch, actual is ${Array.isArray(actual) ? 'array' : 'object'}, expected is ${Array.isArray(expected) ? 'array' : 'object'}`);
    return diffs;
  }

  const allKeys = new Set([...Object.keys(actual), ...Object.keys(expected)]);
  for (const key of allKeys) {
    const subPath = `${path}.${key}`;
    if (!(key in actual)) {
      diffs.push(`${subPath}: missing in actual`);
    } else if (!(key in expected)) {
      diffs.push(`${subPath}: extra in actual (value: ${JSON.stringify(actual[key])})`);
    } else {
      diffs.push(...deepDiff(actual[key], expected[key], subPath));
    }
  }

  return diffs;
}

module.exports = { deepDiff };
