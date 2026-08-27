"use strict";
/**
 * EDI anonymization - pure text transform for 835/837/277
 * Preserves structure, delimiters, segment count; remaps PII deterministically
 */
// Fake name/address/contact data - small, no external deps
const FAKE_FIRST_NAMES = ['Robert', 'James', 'Michael', 'David', 'William', 'Richard', 'Joseph', 'Charles', 'Christopher', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth', 'Kevin'];
const FAKE_LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const FAKE_STREET_NAMES = ['Oak', 'Elm', 'Maple', 'Pine', 'Cedar', 'Birch', 'Ash', 'Walnut', 'Cherry', 'Spruce', 'Linden', 'Willow', 'Poplar', 'Sycamore', 'Hickory', 'Beech', 'Chestnut', 'Cottonwood', 'Dogwood', 'Hazel'];
const FAKE_CITY_NAMES = ['Springfield', 'Shelbyville', 'Capital', 'Riverside', 'Pleasantville', 'Centerville', 'Maple Grove', 'Liberty', 'Evergreen', 'Sunnyville', 'Hillside', 'Pinewood', 'Meadowbrook', 'Cedar Park', 'Oak Valley', 'Crescent Hills', 'Summit', 'Brookside', 'Westfield', 'Northbrook'];
const FAKE_EMAILS = ['contact@example.com', 'support@example.com', 'info@example.com', 'admin@example.com', 'patient@example.com', 'user@example.com', 'care@example.com', 'help@example.com', 'service@example.com', 'provider@example.com'];
const FAKE_PHONES = ['555-0100', '555-0101', '555-0102', '555-0103', '555-0104', '555-0105', '555-0106', '555-0107', '555-0108', '555-0109'];
// Mulberry32 - seeded PRNG (~10 lines, no deps)
function mulberry32(a) {
    return function () {
        a |= 0;
        a = a + 0x6d2b79f5 | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
// Simple hash for string -> seeded value mapping
function hashString(s, seed) {
    let h = seed;
    for (let i = 0; i < s.length; i++) {
        h = ((h << 5) - h) + s.charCodeAt(i);
        h = h & h;
    }
    return Math.abs(h);
}
// Pick a fake value deterministically from an array based on original value + seed
function pickFake(original, seed, array) {
    const hash = hashString(original, seed);
    return array[hash % array.length];
}
// Parse EDI date formats (D8=YYYYMMDD, D6=YYMMDD) to Date object
function parseEdiDate(dateStr) {
    if (dateStr.length === 8 && /^\d{8}$/.test(dateStr)) {
        // D8 format: YYYYMMDD
        const y = parseInt(dateStr.substring(0, 4), 10);
        const m = parseInt(dateStr.substring(4, 6), 10);
        const d = parseInt(dateStr.substring(6, 8), 10);
        return { date: new Date(y, m - 1, d), format: 'D8' };
    }
    else if (dateStr.length === 6 && /^\d{6}$/.test(dateStr)) {
        // D6 format: YYMMDD (assume 19xx or 20xx based on value)
        const yy = parseInt(dateStr.substring(0, 2), 10);
        const y = yy >= 50 ? 1900 + yy : 2000 + yy;
        const m = parseInt(dateStr.substring(2, 4), 10);
        const d = parseInt(dateStr.substring(4, 6), 10);
        return { date: new Date(y, m - 1, d), format: 'D6' };
    }
    return { date: null, format: null };
}
// Format Date back to EDI format (D8 or D6)
function formatEdiDate(date, format) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    if (format === 'D8') {
        return `${year}${month}${day}`;
    }
    else if (format === 'D6') {
        const yy = String(year).substring(2);
        return `${yy}${month}${day}`;
    }
    return '';
}
// Format-preserving digit remap: same length, deterministic digit substitution, preserve non-digits
function remapDigits(original, digitMap, cache) {
    const key = 'digits:' + original;
    if (cache.has(key))
        return cache.get(key);
    let result = '';
    for (let i = 0; i < original.length; i++) {
        const ch = original[i];
        result += digitMap[ch] || ch; // remap digits, preserve non-digits
    }
    cache.set(key, result);
    return result;
}
// DOB transformation: keep YYYY, zero out MMDD (handles both D8 and D6 formats)
function transformDOB(original) {
    const { date, format } = parseEdiDate(original);
    if (date && format) {
        if (format === 'D8') {
            return original.substring(0, 4) + '0101';
        }
        else if (format === 'D6') {
            // D6: YYMMDD -> YY0101
            return original.substring(0, 2) + '0101';
        }
    }
    return original;
}
// Date shifting by a fixed offset (in calendar days)
function shiftDate(original, dayOffset) {
    if (dayOffset === 0)
        return original;
    const { date, format } = parseEdiDate(original);
    if (date && format) {
        date.setDate(date.getDate() + dayOffset);
        return formatEdiDate(date, format);
    }
    return original;
}
// Helper to check if a docType/hlKind/nm1Qualifier combination represents patient identity
// NOTE: Must stay in sync with schema837.nm1Contexts['Loop2000B']['IL'], ['Loop2000C']['QC'],
// and schema277.nm1ByLevel if schema ever changes the patient-context qualifiers.
function isPatientIdentityNM1(docType, hlKind, nm1Qualifier) {
    if (!hlKind)
        return false;
    // 837: IL (subscriber) and QC (patient) in Loop2000B/C are patient identity
    if (docType === '837' && (hlKind === 'Loop2000B' || hlKind === 'Loop2000C')) {
        return nm1Qualifier === 'IL' || nm1Qualifier === 'QC';
    }
    // 277: IL (subscriber/dependent) in Loop2000D/E are patient identity
    if (docType === '277' && (hlKind === 'Loop2000D' || hlKind === 'Loop2000E')) {
        return nm1Qualifier === 'IL';
    }
    return false;
}
// Hoisted patient-identity gates for NM1/N3/N4/PER/DMG rules (both 837 and 277)
const patientIdentityGate = (docType, currentHL, currentNM1Qualifier) => {
    return isPatientIdentityNM1(docType, currentHL?.kind ?? null, currentNM1Qualifier || '');
};
// 837-only patient-identity gate (for 837 DMG)
const patientIdentityGate837 = (docType, currentHL, currentNM1Qualifier) => {
    return docType === '837' && isPatientIdentityNM1(docType, currentHL?.kind ?? null, currentNM1Qualifier || '');
};
const ANONYMIZE_CATALOG = [
    // PATIENT-NAME: 837 NM1*IL/QC, 277 NM1*IL in Loop2000D/E (subscriber/dependent)
    {
        id: 'patient-name-first',
        label: 'Patient/Subscriber first name',
        category: 'patient-name',
        docTypes: ['837', '277'],
        segmentId: 'NM1',
        elemIndex: 4,
        isPatientContext: patientIdentityGate
    },
    {
        id: 'patient-name-last',
        label: 'Patient/Subscriber last name',
        category: 'patient-name',
        docTypes: ['837', '277'],
        segmentId: 'NM1',
        elemIndex: 3,
        isPatientContext: patientIdentityGate
    },
    {
        // NM109: an SSN or member ID embedded directly on the patient/subscriber
        // NM1 segment itself (qualified by NM108), not via a separate REF segment.
        id: 'patient-nm1-ssn',
        label: 'Patient/Subscriber SSN embedded on NM1 (qualifier 34)',
        category: 'ssn',
        docTypes: ['837', '277'],
        segmentId: 'NM1',
        elemIndex: 9,
        qualifierElemIndex: 8,
        qualifierValues: ['34'],
        isPatientContext: patientIdentityGate
    },
    {
        id: 'patient-nm1-member-id',
        label: 'Patient/Subscriber member ID embedded on NM1 (qualifier MI)',
        category: 'member-id',
        docTypes: ['837', '277'],
        segmentId: 'NM1',
        elemIndex: 9,
        qualifierElemIndex: 8,
        qualifierValues: ['MI'],
        isPatientContext: patientIdentityGate
    },
    // PATIENT-ADDRESS: N3/N4 under patient NM1 loops
    {
        id: 'patient-address-street1',
        label: 'Patient street address line 1',
        category: 'patient-address',
        docTypes: ['837', '277'],
        segmentId: 'N3',
        elemIndex: 1,
        isPatientContext: patientIdentityGate
    },
    {
        id: 'patient-address-street2',
        label: 'Patient street address line 2',
        category: 'patient-address',
        docTypes: ['837', '277'],
        segmentId: 'N3',
        elemIndex: 2,
        isPatientContext: patientIdentityGate
    },
    {
        id: 'patient-address-city',
        label: 'Patient city',
        category: 'patient-address',
        docTypes: ['837', '277'],
        segmentId: 'N4',
        elemIndex: 1,
        isPatientContext: patientIdentityGate
    },
    {
        id: 'patient-address-zip',
        label: 'Patient ZIP code (generalize to 3-digit + 00)',
        category: 'patient-address',
        docTypes: ['837', '277'],
        segmentId: 'N4',
        elemIndex: 3,
        isPatientContext: patientIdentityGate
    },
    // PATIENT-CONTACT: PER under patient NM1 loops (837 only per spec)
    // Unified rule: transform is chosen by qualifier code, not fixed element index
    {
        id: 'patient-contact',
        label: 'Patient contact phone/email',
        category: 'patient-contact',
        docTypes: ['837'],
        segmentId: 'PER',
        isPatientContext: patientIdentityGate837
    },
    // DOB-GENDER: DMG segment under patient NM1 loops
    {
        id: 'dob',
        label: 'Date of birth (generalize to YYYY0101)',
        category: 'dob-gender',
        docTypes: ['837'],
        segmentId: 'DMG',
        elemIndex: 2,
        isPatientContext: patientIdentityGate837
    },
    // SSN / MRN / MEMBER-ID: REF with specific qualifiers under patient NM1 context
    // Gates on Loop2000B + IL qualifier to exclude payer (PR) and other non-patient contexts
    // ponytail: these REF qualifiers are from parse.ts schema refs; if 837 schema differs, use 837's refQualifiers
    {
        id: 'ssn',
        label: 'SSN (SY qualifier)',
        category: 'ssn',
        docTypes: ['837'],
        segmentId: 'REF',
        elemIndex: 2,
        qualifierElemIndex: 1,
        qualifierValues: ['SY'],
        isPatientContext: patientIdentityGate
    },
    {
        id: 'mrn-ea',
        label: 'MRN (EA qualifier)',
        category: 'mrn',
        docTypes: ['837'],
        segmentId: 'REF',
        elemIndex: 2,
        qualifierElemIndex: 1,
        qualifierValues: ['EA'],
        isPatientContext: patientIdentityGate
    },
    {
        id: 'mrn-1w',
        label: 'MRN (1W qualifier)',
        category: 'mrn',
        docTypes: ['837'],
        segmentId: 'REF',
        elemIndex: 2,
        qualifierElemIndex: 1,
        qualifierValues: ['1W'],
        isPatientContext: patientIdentityGate
    },
    {
        id: 'member-id',
        label: 'Member ID (MI qualifier)',
        category: 'member-id',
        docTypes: ['837'],
        segmentId: 'REF',
        elemIndex: 2,
        qualifierElemIndex: 1,
        qualifierValues: ['MI'],
        isPatientContext: patientIdentityGate
    },
    // PATIENT-ACCOUNT-NUMBER: CLP01 (835), CLM01 (837)
    {
        id: 'patient-account-835',
        label: 'Claim payment account number (835 CLP01)',
        category: 'patient-account-number',
        docTypes: ['835'],
        segmentId: 'CLP',
        elemIndex: 1
    },
    {
        id: 'patient-account-837',
        label: 'Claim control number (837 CLM01)',
        category: 'patient-account-number',
        docTypes: ['837'],
        segmentId: 'CLM',
        elemIndex: 1
    },
    // CONTROL-NUMBER: ISA13, GS06, ST02, BHT03, TRN02, CLP07, and trailers SE02, GE02, IEA02
    {
        id: 'control-isa13',
        label: 'ISA segment control number (element 13)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'ISA',
        elemIndex: 13
    },
    {
        id: 'control-gs06',
        label: 'Group control number (GS element 6)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'GS',
        elemIndex: 6
    },
    {
        id: 'control-st02',
        label: 'Transaction set control number (ST element 2)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'ST',
        elemIndex: 2
    },
    {
        id: 'control-se02',
        label: 'Transaction set control number trailer (SE element 2)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'SE',
        elemIndex: 2
    },
    {
        id: 'control-ge02',
        label: 'Group control number trailer (GE element 2)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'GE',
        elemIndex: 2
    },
    {
        id: 'control-iea02',
        label: 'Interchange control number trailer (IEA element 2)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'IEA',
        elemIndex: 2
    },
    {
        id: 'control-bht03',
        label: 'Transaction identifier (BHT element 3)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'BHT',
        elemIndex: 3
    },
    {
        id: 'control-trn02',
        label: 'Trace number (TRN element 2)',
        category: 'control-number',
        docTypes: ['835', '837', '277'],
        segmentId: 'TRN',
        elemIndex: 2
    },
    {
        id: 'control-clp07',
        label: 'Claim control number (CLP element 7)',
        category: 'control-number',
        docTypes: ['835'],
        segmentId: 'CLP',
        elemIndex: 7
    },
    // SERVICE-DATE: DTP/DTM segments not already classified
    {
        id: 'service-date-dtp',
        label: 'Service date (DTP element 3)',
        category: 'service-date',
        docTypes: ['837', '277'],
        segmentId: 'DTP',
        elemIndex: 3
    },
    {
        id: 'service-date-dtm',
        label: 'Service date (DTM element 2)',
        category: 'service-date',
        docTypes: ['835'],
        segmentId: 'DTM',
        elemIndex: 2
    }
];
// Level -> categories map
const ANONYMIZE_LEVELS = {
    'light': ['patient-name', 'ssn', 'mrn', 'member-id', 'dob-gender', 'patient-address', 'patient-contact'],
    'standard': ['patient-name', 'ssn', 'mrn', 'member-id', 'dob-gender', 'patient-address', 'patient-contact', 'service-date'],
    'max': ['patient-name', 'ssn', 'mrn', 'member-id', 'dob-gender', 'patient-address', 'patient-contact', 'service-date', 'patient-account-number', 'control-number']
};
// Main anonymization function
function anonymizeEdi(text, level, customFieldIds, seed) {
    if (!text || text.trim().length === 0)
        return text;
    // Use cross-file requires for Node compatibility
    const detectDelimitersFn = typeof detectDelimiters !== 'undefined' ? detectDelimiters :
        require('./format.js').detectDelimiters;
    const tokenizeFn = typeof tokenize !== 'undefined' ? tokenize :
        require('./tokenize.js').tokenize;
    const delimiters = detectDelimitersFn(text);
    const { segmentTerminator, elementSeparator } = delimiters;
    const segments = tokenizeFn(text, delimiters);
    // Determine which categories/rules to apply
    const appliedRuleIds = new Set();
    if (level === 'custom' && customFieldIds) {
        customFieldIds.forEach(id => appliedRuleIds.add(id));
    }
    else {
        const categories = ANONYMIZE_LEVELS[level] || [];
        ANONYMIZE_CATALOG.forEach(rule => {
            if (categories.includes(rule.category)) {
                appliedRuleIds.add(rule.id);
            }
        });
    }
    // Initialize RNG, cache, and digit map
    const actualSeed = seed ?? Date.now();
    const cache = new Map();
    // Build digit map once at the start as a Fisher-Yates shuffled permutation
    // This ensures bijection (each output digit used exactly once)
    const digitMap = {};
    const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const digitPrng = mulberry32(actualSeed);
    // Fisher-Yates shuffle
    for (let i = digits.length - 1; i > 0; i--) {
        const j = Math.floor(digitPrng() * (i + 1));
        [digits[i], digits[j]] = [digits[j], digits[i]];
    }
    for (let d = 0; d < 10; d++) {
        digitMap[String(d)] = String(digits[d]);
    }
    // Draw service-date offset once at the start (eagerly, not lazily)
    const prng = mulberry32(actualSeed);
    const serviceDateOffset = Math.floor((prng() * 2 - 1) * 365); // -365 to +365
    // Build index of rules by segmentId for efficiency
    const rulesBySegmentId = new Map();
    for (const rule of ANONYMIZE_CATALOG) {
        if (appliedRuleIds.has(rule.id)) {
            if (!rulesBySegmentId.has(rule.segmentId)) {
                rulesBySegmentId.set(rule.segmentId, []);
            }
            rulesBySegmentId.get(rule.segmentId).push(rule);
        }
    }
    // Track state for context gating
    let currentDocType = null;
    let currentHL = null;
    let currentNM1Qualifier = '';
    // Process segments
    for (let i = 0; i < segments.length; i++) {
        const segment = segments[i];
        const elements = segment.elements;
        const segmentId = elements[0];
        // Update doc type on ST segment
        if (segmentId === 'ST' && elements.length > 1) {
            currentDocType = elements[1];
            currentHL = null;
            currentNM1Qualifier = '';
        }
        // Track NM1 qualifier for patient context gating
        if (segmentId === 'NM1' && elements.length > 1) {
            currentNM1Qualifier = elements[1];
        }
        // Update HL context on HL segment (837/277)
        if (segmentId === 'HL' && elements.length > 3) {
            const levelCode = elements[3];
            if (currentDocType === '837') {
                const schema837 = typeof X12_837_SCHEMA !== 'undefined' ? { X12_837_SCHEMA } : require('../schemas/schema-837');
                const hlInfo = schema837.X12_837_SCHEMA.hlLevels[levelCode];
                currentHL = hlInfo ? { kind: hlInfo.kind } : null;
            }
            else if (currentDocType === '277') {
                const schema277 = typeof X12_277_SCHEMA !== 'undefined' ? { X12_277_SCHEMA } : require('../schemas/schema-277');
                const hlInfo = schema277.X12_277_SCHEMA.hlLevels[levelCode];
                currentHL = hlInfo ? { kind: hlInfo.kind } : null;
            }
            currentNM1Qualifier = '';
        }
        // Apply rules to this segment
        const segmentRules = rulesBySegmentId.get(segmentId);
        if (segmentRules) {
            for (const rule of segmentRules) {
                // Envelope segments (ISA, GS, GE, IEA, ST, SE) apply regardless of docType
                // since they appear in all transaction types
                const isEnvelopeSegment = ['ISA', 'GS', 'GE', 'IEA', 'ST', 'SE'].includes(segmentId);
                if (!isEnvelopeSegment && !rule.docTypes.includes(currentDocType))
                    continue;
                // Check if element index is valid (fix: use !== undefined instead of truthy check for elemIndex 0)
                if (rule.elemIndex !== undefined && rule.elemIndex >= elements.length)
                    continue;
                // Check patient context gating if needed
                if (rule.isPatientContext) {
                    if (!rule.isPatientContext(currentDocType, currentHL, currentNM1Qualifier))
                        continue;
                }
                // Check qualifier gating if needed
                if (rule.qualifierElemIndex !== undefined && rule.qualifierValues) {
                    const qualifierElem = rule.qualifierElemIndex < elements.length ? elements[rule.qualifierElemIndex] : '';
                    if (!rule.qualifierValues.includes(qualifierElem))
                        continue;
                }
                // Special handling for patient-contact: walk all three PER qualifier/value pairs
                if (rule.category === 'patient-contact' && segmentId === 'PER') {
                    // PER structure: PER03=qualifier1, PER04=value1, PER05=qualifier2, PER06=value2, PER07=qualifier3, PER08=value3
                    // Walk pairs at positions (3,4), (5,6), (7,8)
                    for (let pairIdx = 3; pairIdx <= 7; pairIdx += 2) {
                        const qualifier = elements[pairIdx];
                        const valueIdx = pairIdx + 1;
                        const value = elements[valueIdx];
                        if (!qualifier || !value)
                            continue;
                        // EM qualifiers map to email, everything else to phone
                        if (qualifier === 'EM') {
                            elements[valueIdx] = pickFake(value, actualSeed, FAKE_EMAILS);
                        }
                        else {
                            elements[valueIdx] = pickFake(value, actualSeed, FAKE_PHONES);
                        }
                    }
                    continue; // Done with this rule
                }
                // Apply the transformation for non-PER rules
                if (rule.elemIndex === undefined)
                    continue; // Skip rules without elemIndex that aren't patient-contact
                const elemIdx = rule.elemIndex;
                const originalValue = elements[elemIdx];
                if (!originalValue)
                    continue;
                let transformedValue = originalValue;
                if (rule.category === 'patient-name') {
                    if (rule.id.includes('first')) {
                        transformedValue = pickFake(originalValue, actualSeed, FAKE_FIRST_NAMES);
                    }
                    else if (rule.id.includes('last')) {
                        transformedValue = pickFake(originalValue, actualSeed, FAKE_LAST_NAMES);
                    }
                }
                else if (rule.category === 'patient-address') {
                    if (rule.id.includes('street')) {
                        const streetNum = Math.floor(hashString(originalValue, actualSeed) / 1000) % 900 + 100;
                        const streetName = pickFake(originalValue, actualSeed, FAKE_STREET_NAMES);
                        transformedValue = `${streetNum} ${streetName}`;
                    }
                    else if (rule.id.includes('city')) {
                        transformedValue = pickFake(originalValue, actualSeed, FAKE_CITY_NAMES);
                    }
                    else if (rule.id.includes('zip')) {
                        // Output always exactly 5 chars: first 3 digits + "00"
                        // Drops ZIP+4 suffix and hyphens entirely (HIPAA Safe Harbor compliant)
                        if (/^\d{3}/.test(originalValue)) {
                            transformedValue = originalValue.substring(0, 3) + '00';
                        }
                    }
                }
                else if (rule.category === 'dob-gender') {
                    transformedValue = transformDOB(originalValue);
                }
                else if (['ssn', 'mrn', 'member-id', 'patient-account-number', 'control-number'].includes(rule.category)) {
                    transformedValue = remapDigits(originalValue, digitMap, cache);
                }
                else if (rule.category === 'service-date') {
                    transformedValue = shiftDate(originalValue, serviceDateOffset);
                }
                elements[elemIdx] = transformedValue;
            }
        }
    }
    // Reconstruct text from segments, preserving line breaks and structure
    let output = '';
    for (let i = 0; i < segments.length; i++) {
        const segment = segments[i];
        // Preserve leading whitespace from original
        const lead = segment.raw.match(/^[\r\n]+/)?.[0] ?? '';
        output += lead + segment.elements.join(elementSeparator) + segmentTerminator;
    }
    // Append any trailing content after the last segment terminator
    if (segments.length > 0) {
        const lastSeg = segments[segments.length - 1];
        const trailingStart = lastSeg.endOffset + segmentTerminator.length;
        if (trailingStart < text.length) {
            output += text.slice(trailingStart);
        }
    }
    return output;
}
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { anonymizeEdi, ANONYMIZE_CATALOG, ANONYMIZE_LEVELS };
}
