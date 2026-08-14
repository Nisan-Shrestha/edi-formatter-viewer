/**
 * EDI to JSON converter - schema-free envelope walker
 * Converts any X12 file to JSON structure, applies schema when available
 */

/**
 * Deep-diff two values, returning array of mismatches with paths
 * Checks both directions (missing and extra keys)
 * @param {*} actual - The actual value
 * @param {*} expected - The expected value
 * @param {string} path - Current path in the structure (for error reporting)
 * @returns {string[]} Array of mismatch messages
 */
function deepDiff(actual, expected, path = 'root') {
  const diffs = [];

  // Handle null/undefined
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

  // Primitive types
  if (typeof actual !== 'object' || typeof expected !== 'object') {
    if (actual !== expected) {
      diffs.push(`${path}: actual="${actual}", expected="${expected}"`);
    }
    return diffs;
  }

  // Arrays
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

  // Objects - check all keys in both directions
  const actualKeys = Object.keys(actual);
  const expectedKeys = Object.keys(expected);
  const allKeys = new Set([...actualKeys, ...expectedKeys]);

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

/**
 * Parse a single segment into elements
 * @param {string} segment - Segment string (without terminator)
 * @param {string} elementSeparator - Element separator character
 * @returns {string[]} Array of elements
 */
function parseSegment(segment, elementSeparator) {
  return segment.split(elementSeparator);
}

/**
 * Parse a composite element (sub-elements joined by component separator)
 * @param {string} element - Composite element string
 * @param {string} componentSeparator - Component separator character
 * @returns {string[]} Array of sub-elements
 */
function parseComposite(element, componentSeparator) {
  return element.split(componentSeparator);
}

/**
 * Convert EDI text to JSON structure
 * @param {string} text - Raw EDI text
 * @returns {Object[]} Array containing single envelope object
 */
function ediToJson(text) {
  // Load schema if available (browser globals first, then try require for Node)
  let schema = null;
  if (typeof X12_835_SCHEMA !== 'undefined') {
    schema = X12_835_SCHEMA;
  } else if (typeof require !== 'undefined') {
    try {
      schema = require('./schema-835.js').X12_835_SCHEMA;
    } catch (e) {
      // Schema not available
    }
  }

  // Import detectDelimiters - works in both browser and Node
  const detectDelimitersFn = typeof detectDelimiters !== 'undefined' ? detectDelimiters :
    require('./edi.js').detectDelimiters;

  const delimiters = detectDelimitersFn(text);
  const { segmentTerminator, elementSeparator, componentSeparator } = delimiters;

  // Split into segments, keeping non-empty ones
  const rawSegments = text.split(segmentTerminator).filter(seg => seg.trim().length > 0);

  // Initialize result envelope
  const envelope = {
    SegmentDelimiter: segmentTerminator,
    DataElementDelimiter: elementSeparator,
    Groups: [],
    IEATrailers: []
  };

  let currentGroup = null;
  let currentTransaction = null;
  let currentLoop1000A = null;
  let currentLoop1000B = null;
  let currentLoop2000 = null;
  let currentLoop2100 = null;
  let currentLoop2110 = null;
  let is835 = false;

  // Helper to build positional keys for unknown segments
  function buildPositionalKeys(elements) {
    const obj = {};
    for (let idx = 0; idx < elements.length; idx++) {
      const val = elements[idx];
      // Only omit empty strings (preserve whitespace-only)
      if (val !== '') {
        const key = String(idx + 1).padStart(2, '0');
        obj[key] = val;
      }
    }
    return obj;
  }

  // Helper to format envelope segment keys (single digit, no padding)
  function buildEnvelopeKeys(elements, keyNames) {
    const obj = {};
    for (let idx = 0; idx < Math.min(elements.length, keyNames.length); idx++) {
      const val = elements[idx];
      if (val !== '') {
        obj[keyNames[idx]] = val;
      }
    }
    return obj;
  }

  // Helper to build schemaed segment based on schema entry
  function buildSchemaSegment(segmentId, elements, schemaEntry, qualifier) {
    const obj = {};
    const fields = schemaEntry.fields || [];

    // Handle composite fields if defined
    let compositeInfo = schemaEntry.composite || {};

    for (let idx = 0; idx < elements.length; idx++) {
      const val = elements[idx];
      if (val !== '') {
        let key;
        const fieldName = fields[idx] || `Unknown${idx + 1}`;

        // Check if this field is composite
        if (compositeInfo[idx]) {
          const subFields = compositeInfo[idx].subFields || [];
          const subs = parseComposite(val, componentSeparator);
          const composite = {};
          for (let subIdx = 0; subIdx < subs.length; subIdx++) {
            const subVal = subs[subIdx];
            if (subVal !== '') {
              const subKey = (subFields[subIdx] || `Component${subIdx + 1}`) + '_' + String(subIdx + 1).padStart(2, '0');
              composite[subKey] = subVal;
            }
          }
          key = fieldName + '_' + String(idx + 1).padStart(2, '0');
          obj[key] = composite;
        } else {
          key = fieldName + '_' + String(idx + 1).padStart(2, '0');
          obj[key] = val;
        }
      }
    }

    return obj;
  }

  // Add segment to appropriate container with wrapper/array handling
  function addSegmentToContainer(segmentId, elementObj, schemaEntry) {
    let container = null;

    // Determine container based on current context
    if (currentLoop2110) {
      container = currentLoop2110;
    } else if (currentLoop2100) {
      container = currentLoop2100;
    } else if (currentLoop2000) {
      container = currentLoop2000;
    } else if (currentLoop1000B) {
      container = currentLoop1000B;
    } else if (currentLoop1000A) {
      container = currentLoop1000A;
    } else if (currentTransaction) {
      container = currentTransaction;
    }

    if (!container) return;

    // Get key from schema or use default
    let key;
    if (schemaEntry && schemaEntry.keyPrefix) {
      key = schemaEntry.keyPrefix;
    } else {
      key = segmentId;
    }

    // Handle wrapper if specified
    const wrapper = schemaEntry && schemaEntry.wrapper;
    if (wrapper) {
      if (!container[wrapper]) {
        container[wrapper] = {};
      }
      if (schemaEntry.array) {
        if (!container[wrapper][key]) {
          container[wrapper][key] = [];
        }
        container[wrapper][key].push(elementObj);
      } else {
        container[wrapper][key] = elementObj;
      }
    } else {
      // No wrapper
      if (schemaEntry && schemaEntry.array) {
        if (!container[key]) {
          container[key] = [];
        }
        container[key].push(elementObj);
      } else {
        container[key] = elementObj;
      }
    }
  }

  // Process segments
  for (let i = 0; i < rawSegments.length; i++) {
    const segStr = rawSegments[i].replace(/^[\r\n]+|[\r\n]+$/g, '');
    const elements = parseSegment(segStr, elementSeparator);
    const segmentId = elements[0];

    if (segmentId === 'ISA') {
      const isaKeys = ['AuthorizationInformationQualifier_1', 'AuthorizationInformation_2',
                        'SecurityInformationQualifier_3', 'SecurityInformation_4',
                        'SenderIDQualifier_5', 'InterchangeSenderID_6',
                        'ReceiverIDQualifier_7', 'InterchangeReceiverID_8',
                        'InterchangeDate_9', 'InterchangeTime_10',
                        'InterchangeControlStandardsIdentifier_11', 'InterchangeControlVersionNumber_12',
                        'InterchangeControlNumber_13', 'AcknowledgementRequested_14',
                        'UsageIndicator_15', 'ComponentElementSeparator_16'];
      envelope.ISA = buildEnvelopeKeys(elements.slice(1), isaKeys);
    } else if (segmentId === 'GS') {
      const gsKeys = ['CodeIdentifyingInformationType_1', 'SenderIDCode_2',
                      'ReceiverIDCode_3', 'Date_4', 'Time_5', 'GroupControlNumber_6',
                      'TransactionTypeCode_7', 'VersionAndRelease_8'];
      currentGroup = {
        GS: buildEnvelopeKeys(elements.slice(1), gsKeys),
        Transactions: [],
        GETrailers: []
      };
      envelope.Groups.push(currentGroup);
    } else if (segmentId === 'GE') {
      const geKeys = ['NumberOfIncludedSets_1', 'GroupControlNumber_2'];
      currentGroup.GETrailers.push(buildEnvelopeKeys(elements.slice(1), geKeys));
    } else if (segmentId === 'IEA') {
      const ieaKeys = ['NumberOfIncludedGroups_1', 'InterchangeControlNumber_2'];
      envelope.IEATrailers.push(buildEnvelopeKeys(elements.slice(1), ieaKeys));
    } else if (segmentId === 'ST') {
      const stKeys = ['TransactionSetIdentifierCode_01', 'TransactionSetControlNumber_02'];
      currentTransaction = {
        ST: buildEnvelopeKeys(elements.slice(1), stKeys)
      };
      is835 = elements[1] === '835';
      currentGroup.Transactions.push(currentTransaction);
      currentLoop1000A = null;
      currentLoop1000B = null;
      currentLoop2000 = null;
      currentLoop2100 = null;
      currentLoop2110 = null;
    } else if (segmentId === 'SE') {
      const seKeys = ['NumberofIncludedSegments_01', 'TransactionSetControlNumber_02'];
      currentTransaction.SE = buildEnvelopeKeys(elements.slice(1), seKeys);
    } else if (segmentId === 'N3') {
      const schemaEntry = is835 && schema && schema['N3'];
      const n3Obj = schemaEntry ? buildSchemaSegment('N3', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
      if (currentLoop1000A) currentLoop1000A.N3_PayerAddress = n3Obj;
      else if (currentLoop1000B) currentLoop1000B.N3_PayeeAddress = n3Obj;
    } else if (segmentId === 'N4') {
      const schemaEntry = is835 && schema && schema['N4'];
      const n4Obj = schemaEntry ? buildSchemaSegment('N4', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
      if (currentLoop1000A) currentLoop1000A.N4_PayerCity_State_ZIPCode = n4Obj;
      else if (currentLoop1000B) currentLoop1000B.N4_PayeeCity_State_ZIPCode = n4Obj;
    } else if (segmentId === 'N1') {
      // Start of N1 loop
      const n1Type = elements[1];
      const schemaEntry = is835 && schema && schema['N1'];
      const n1Obj = schemaEntry ? buildSchemaSegment('N1', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));

      if (n1Type === 'PR') {
        currentLoop1000A = {
          N1_PayerIdentification: n1Obj
        };
        if (!currentTransaction.AllN1) {
          currentTransaction.AllN1 = {};
        }
        currentTransaction.AllN1.Loop1000A = currentLoop1000A;
        currentLoop1000B = null;
        currentLoop2000 = null;
        currentLoop2100 = null;
        currentLoop2110 = null;
      } else if (n1Type === 'PE') {
        currentLoop1000B = {
          N1_PayeeIdentification: n1Obj
        };
        if (!currentTransaction.AllN1) {
          currentTransaction.AllN1 = {};
        }
        currentTransaction.AllN1.Loop1000B = currentLoop1000B;
        currentLoop1000A = null;
        currentLoop2000 = null;
        currentLoop2100 = null;
        currentLoop2110 = null;
      }
    } else if (segmentId === 'LX') {
      // Start of Loop2000
      const schemaEntry = is835 && schema && schema['LX'];
      const lxObj = schemaEntry ? buildSchemaSegment('LX', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
      currentLoop2000 = {
        LX_HeaderNumber: lxObj,
        Loop2100: []
      };
      if (!currentTransaction.Loop2000) {
        currentTransaction.Loop2000 = [];
      }
      currentTransaction.Loop2000.push(currentLoop2000);
      currentLoop1000A = null;
      currentLoop1000B = null;
      currentLoop2100 = null;
      currentLoop2110 = null;
    } else if (segmentId === 'CLP') {
      // Start of Loop2100
      const schemaEntry = is835 && schema && schema['CLP'];
      const clpObj = schemaEntry ? buildSchemaSegment('CLP', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
      currentLoop2100 = {
        CLP_ClaimPaymentInformation: clpObj,
        Loop2110: []
      };
      currentLoop2000.Loop2100.push(currentLoop2100);
      currentLoop2110 = null;
    } else if (segmentId === 'SVC') {
      // Start of Loop2110
      const schemaEntry = is835 && schema && schema['SVC'];
      const svcObj = schemaEntry ? buildSchemaSegment('SVC', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
      currentLoop2110 = {
        SVC_ServicePaymentInformation: svcObj
      };
      currentLoop2100.Loop2110.push(currentLoop2110);
    } else if (segmentId === 'CAS') {
      // CAS dispatch based on context (claim-level vs service-level)
      const schemaEntry = is835 && schema && schema['CAS'];
      const casObj = schemaEntry ? buildSchemaSegment('CAS', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));

      addSegmentToContainer('CAS', casObj, {
        keyPrefix: currentLoop2110 ? 'CAS_ServiceAdjustment' : 'CAS_ClaimsAdjustment',
        array: true
      });
    } else if (segmentId === 'PLB') {
      // Transaction-trailer segment, not part of any claim loop - reset loop context
      currentLoop1000A = null;
      currentLoop1000B = null;
      currentLoop2000 = null;
      currentLoop2100 = null;
      currentLoop2110 = null;
      const schemaEntry = is835 && schema && schema['PLB'];
      const plbObj = schemaEntry ? buildSchemaSegment('PLB', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
      if (!currentTransaction.PLB_ProviderAdjustment) {
        currentTransaction.PLB_ProviderAdjustment = [];
      }
      currentTransaction.PLB_ProviderAdjustment.push(plbObj);
    } else {
      // Generic segment handling
      const schemaEntry = is835 && schema && schema[segmentId];

      if (schemaEntry && schemaEntry.qualifiers) {
        // Qualifier-based segment
        const qualifier = elements[schemaEntry.qualifierField + 1];
        const qualMeta = schemaEntry.qualifiers[qualifier];

        if (qualMeta) {
          // Build the field object
          const fieldObj = buildSchemaSegment(segmentId, elements.slice(1), schemaEntry);

          // Add with wrapper and qualifier key
          const container = currentLoop2110 || currentLoop2100 || currentLoop2000 || currentLoop1000B || currentLoop1000A || currentTransaction;
          if (container) {
            const wrapper = qualMeta.wrapper;
            const key = qualMeta.keyPrefix;

            if (wrapper) {
              if (!container[wrapper]) {
                container[wrapper] = {};
              }
              if (qualMeta.array === false || !qualMeta.array) {
                container[wrapper][key] = fieldObj;
              } else {
                if (!container[wrapper][key]) {
                  container[wrapper][key] = [];
                }
                container[wrapper][key].push(fieldObj);
              }
            } else {
              if (qualMeta.array === false || !qualMeta.array) {
                container[key] = fieldObj;
              } else {
                if (!container[key]) {
                  container[key] = [];
                }
                container[key].push(fieldObj);
              }
            }
          }
        } else {
          // Unknown qualifier - use positional keys
          const obj = buildPositionalKeys(elements.slice(1));
          addSegmentToContainer(segmentId, obj, { keyPrefix: segmentId });
        }
      } else if (schemaEntry) {
        // Non-qualifier schema segment
        const obj = buildSchemaSegment(segmentId, elements.slice(1), schemaEntry);
        addSegmentToContainer(segmentId, obj, schemaEntry);
      } else {
        // No schema - use positional keys
        const obj = buildPositionalKeys(elements.slice(1));
        addSegmentToContainer(segmentId, obj, { keyPrefix: segmentId });
      }
    }
  }

  return [envelope];
}

// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ediToJson, deepDiff };
}
