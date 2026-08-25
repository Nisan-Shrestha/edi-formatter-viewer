/**
 * Anonymization regression tests - plain Node, assert-based, no framework
 */

const fs = require('fs');
const path = require('path');
const { anonymizeEdi } = require('../dist/core/anonymize.js');
const { tokenize } = require('../dist/core/tokenize.js');
const { detectDelimiters } = require('../dist/core/format.js');

const fixtureDir = path.join(__dirname, 'fixtures');
const read = (file) => fs.readFileSync(path.join(fixtureDir, file), 'utf8');

let passed = 0, failed = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`  FAIL: ${message}`);
    failed++;
  } else {
    console.log(`  PASS: ${message}`);
    passed++;
  }
}

// Helper to extract elements from a segment string
function getSegmentElement(segmentStr, elemSep, elemIndex) {
  const parts = segmentStr.split(elemSep);
  return parts[elemIndex] || '';
}

// Helper to find all segments of a type in text
function findSegments(text, segmentType, elemSep, terminator) {
  const segments = [];
  const lines = text.split('\n');
  for (const line of lines) {
    const cleaned = line.trim();
    if (cleaned.startsWith(segmentType + elemSep) || cleaned.startsWith(segmentType + terminator)) {
      segments.push(cleaned.replace(terminator, ''));
    }
  }
  return segments;
}

// Test 1: Max level removes patient names from 837
console.log('\n=== Test 1: Max level removes patient names (837 only) ===');
{
  const raw837 = read('837-golden.edi');
  const anon837 = anonymizeEdi(raw837, 'max');

  // 837 has NM1*IL*1*PATIENT*JOHN*A and NM1*QC*1*PATIENT*JANE*B
  assert(!anon837.includes('NM1*IL*1*PATIENT*JOHN*A'), '837: NM1*IL*1*PATIENT*JOHN*A removed');
  assert(!anon837.includes('NM1*QC*1*PATIENT*JANE*B'), '837: NM1*QC*1*PATIENT*JANE*B removed');
  // 837 has DMG*D8*19800115*F which should change to 19800101 (and 19700101 stays same if already 0101)
  assert(!anon837.includes('19800115'), '837: DOB 19800115 changed');
  assert(anon837.includes('19800101'), '837: DOB changed to generalized 19800101');

  // But N3/N4 addresses should be changed (different check from billing provider)
  // 837 has N4*Springfield*IL*62701 (billing provider) and N4*SPRINGFIELD*IL*62702 (patient)
  // The patient one should be changed, billing provider should be unchanged
  const delim = detectDelimiters(raw837);
  const anonDelim = detectDelimiters(anon837);
  // Check that billing provider N4 unchanged but patient N4 changed
  assert(anon837.includes('N4*Springfield*IL*62701'), '837: Billing provider N4 unchanged');
  assert(!anon837.includes('N4*SPRINGFIELD*IL*62702'), '837: Patient N4 changed');
}

// Test 2: Light level preserves amounts (CLP03-09, SVC02-03, AMT02)
console.log('\n=== Test 2: Light level preserves financial amounts ===');
{
  const raw835 = read('835-golden.edi');
  const anon835Light = anonymizeEdi(raw835, 'light');

  // 835 has CLP*CLM001*1*5000.00*4500.00*500.00
  assert(anon835Light.includes('5000.00'), '835: CLP03 amount preserved');
  assert(anon835Light.includes('4500.00'), '835: CLP04 amount preserved');
  assert(anon835Light.includes('500.00'), '835: CLP05 amount preserved');

  // 837 has SV1*HC:99213:*150.00*UN*1*11 and SV1*HC:99214:*200.00*UN*1*11
  const raw837 = read('837-golden.edi');
  const anon837Light = anonymizeEdi(raw837, 'light');
  assert(anon837Light.includes('150.00'), '837: SVC02 amount preserved');
  assert(anon837Light.includes('200.00'), '837: SVC03 amount preserved (claim 2)');
}

// Test 3: Max level preserves control-number matching (ISA13==IEA02, GS06==GE02, ST02==SE02)
console.log('\n=== Test 3: Control numbers match after anonymization ===');
{
  const raw835 = read('835-golden.edi');
  const anon835Max = anonymizeEdi(raw835, 'max');

  // Extract control numbers from output
  const delim = detectDelimiters(anon835Max);
  const elemSep = delim.elementSeparator;
  const terminator = delim.segmentTerminator;

  // Find ISA and IEA segments
  let isa13 = '', iea02 = '', gs06 = '', ge02 = '', st02 = '', se02 = '';

  const lines = anon835Max.split('\n');
  for (const line of lines) {
    const cleaned = line.trim();
    if (cleaned.startsWith('ISA' + elemSep)) {
      const parts = cleaned.replace(terminator, '').split(elemSep);
      isa13 = parts[13] || '';
    }
    if (cleaned.startsWith('IEA' + elemSep)) {
      const parts = cleaned.replace(terminator, '').split(elemSep);
      iea02 = parts[2] || '';
    }
    if (cleaned.startsWith('GS' + elemSep)) {
      const parts = cleaned.replace(terminator, '').split(elemSep);
      gs06 = parts[6] || '';
    }
    if (cleaned.startsWith('GE' + elemSep)) {
      const parts = cleaned.replace(terminator, '').split(elemSep);
      ge02 = parts[2] || '';
    }
    if (cleaned.startsWith('ST' + elemSep)) {
      const parts = cleaned.replace(terminator, '').split(elemSep);
      st02 = parts[2] || '';
    }
    if (cleaned.startsWith('SE' + elemSep)) {
      const parts = cleaned.replace(terminator, '').split(elemSep);
      se02 = parts[2] || '';
    }
  }

  assert(isa13 === iea02, `ISA13 (${isa13}) == IEA02 (${iea02})`);
  assert(gs06 === ge02, `GS06 (${gs06}) == GE02 (${ge02})`);
  assert(st02 === se02, `ST02 (${st02}) == SE02 (${se02})`);
}

// Test 4: Determinism - same seed produces identical output
console.log('\n=== Test 4: Determinism (same seed = same output) ===');
{
  const raw835 = read('835-golden.edi');
  const testSeed = 12345;

  const anon1 = anonymizeEdi(raw835, 'max', undefined, testSeed);
  const anon2 = anonymizeEdi(raw835, 'max', undefined, testSeed);

  assert(anon1 === anon2, '835: Same seed produces identical output');

  const raw837 = read('837-golden.edi');
  const anon3 = anonymizeEdi(raw837, 'standard', undefined, testSeed);
  const anon4 = anonymizeEdi(raw837, 'standard', undefined, testSeed);

  assert(anon3 === anon4, '837: Same seed produces identical output');
}

// Test 5: Empty anonymization (no categories) should be byte-identical (smoke test)
console.log('\n=== Test 5: Smoke test - empty anonymization ===');
{
  const raw835 = read('835-golden.edi');
  const anon835Empty = anonymizeEdi(raw835, 'custom', []);

  assert(anon835Empty === raw835, '835: Empty anonymization is byte-identical');

  const raw837 = read('837-golden.edi');
  const anon837Empty = anonymizeEdi(raw837, 'custom', []);

  assert(anon837Empty === raw837, '837: Empty anonymization is byte-identical');
}

// Test 6: Service-date only applied in standard+
console.log('\n=== Test 6: Service-date only applied in standard+ ===');
{
  const raw837 = read('837-golden.edi');

  const testSeed = 77777;
  const anonLight = anonymizeEdi(raw837, 'light', undefined, testSeed);
  const anonStandard = anonymizeEdi(raw837, 'standard', undefined, testSeed);

  // Extract all DTP*472 values (service dates specifically)
  const getDTPServiceDates = (text) => {
    const dates = [];
    const segments = text.split('~');
    for (const seg of segments) {
      if (seg.includes('DTP*472*')) {
        // Extract the date value (element 3)
        const parts = seg.split('*');
        if (parts.length > 3) {
          dates.push(parts[3]);
        }
      }
    }
    return dates;
  };

  const lightDates = getDTPServiceDates(anonLight);
  const standardDates = getDTPServiceDates(anonStandard);

  // Light should have original dates (20240101), standard should have different dates (shifted)
  if (lightDates.length > 0) {
    assert(lightDates[0] === '20240101', 'Light: Service date unchanged (20240101)');
  }
  if (standardDates.length > 0) {
    assert(standardDates[0] !== '20240101', 'Standard: Service date changed (shifted)');
  }
}

// Test 7: Payer NM1*PR (non-patient) should not be anonymized as patient data
console.log('\n=== Test 7: Payer NM1*PR context isolation (regression for NM1 qualifier bug) ===');
{
  const raw837 = read('837-golden.edi');
  const anon837Max = anonymizeEdi(raw837, 'max', undefined, 12345);

  // Extract NM1*PR segment (Payer) - the golden fixture has: NM1*PR*2*ANYHEALTH PLAN*****ED*67890
  // Following N3/N4 are: N3*789 PLAN ST and N4*CHICAGO*IL*60601
  // These should be UNCHANGED because PR is not a patient-identity qualifier

  // Check payer organization name is unchanged
  assert(anon837Max.includes('NM1*PR*2*ANYHEALTH PLAN*'), '837: Payer NM1*PR org name unchanged');

  // Check payer address line 1 is unchanged
  assert(anon837Max.includes('N3*789 PLAN ST'), '837: Payer N3 street address unchanged');

  // Check payer city/state/zip is unchanged (first 3 digits of ZIP preserved as-is since we only truncate patient ZIP)
  // Actually, the N4 address field gets changed for patients but not for payers
  assert(anon837Max.includes('N4*CHICAGO*IL*60601'), '837: Payer N4 address unchanged');

  // But subscriber/patient NM1*IL name SHOULD be changed
  assert(!anon837Max.includes('NM1*IL*1*PATIENT*JOHN*A'), '837: Subscriber NM1*IL name IS changed');

  // And patient NM1*QC name SHOULD be changed
  assert(!anon837Max.includes('NM1*QC*1*PATIENT*JANE*B'), '837: Patient NM1*QC name IS changed');
}

// Test 8: Digit bijection - different values never collide (regression for fix #1)
console.log('\n=== Test 8: Digit remapping is bijective (no collisions) ===');
{
  const testSeed = 42;

  // Create two different control numbers differing only in single digits
  // e.g., 1111111111 and 2222222222 (all 1s vs all 2s)
  const val1 = '1111111111';
  const val2 = '2222222222';

  const raw837 = read('837-golden.edi');
  // Replace two CLM segments with distinct digit patterns
  const modified = raw837
    .replace(/CLM\*CLM001\*/, `CLM\*${val1}\*`)
    .replace(/CLM\*CLM002\*/, `CLM\*${val2}\*`);

  const anon = anonymizeEdi(modified, 'max', undefined, testSeed);

  // Extract the anonymized control numbers
  const clmLines = anon.split('~').filter(line => line.includes('CLM*'));
  const clm1 = clmLines[0]?.split('*')[1] || '';
  const clm2 = clmLines[1]?.split('*')[1] || '';

  // Assert that different inputs produce different outputs
  assert(clm1 !== clm2, `Bijection check: '${val1}' and '${val2}' map to different values (${clm1} vs ${clm2})`);

  // Also verify the transformed values are reasonable digit strings
  assert(/^\d+$/.test(clm1), `First remapped control number is all digits: ${clm1}`);
  assert(/^\d+$/.test(clm2), `Second remapped control number is all digits: ${clm2}`);
  assert(clm1.length === 10, `First remapped control number has correct length: ${clm1.length}`);
  assert(clm2.length === 10, `Second remapped control number has correct length: ${clm2.length}`);
}

// Test 9: ZIP anonymization handles ZIP+4 format correctly (regression for fix #2)
console.log('\n=== Test 9: ZIP+4 anonymization (5-char output) ===');
{
  const raw837 = read('837-golden.edi');
  // Replace patient ZIP (62702) with ZIP+4 format - only the upper case SPRINGFIELD (patient context)
  const modified = raw837.replace(/N4\*SPRINGFIELD\*IL\*62702/g, 'N4*SPRINGFIELD*IL*62702-1234');

  const anon837 = anonymizeEdi(modified, 'max', undefined, 54321);

  // Extract all N4 segments and filter: patient ones are those that transformed the ZIP from 62702 to 627XX
  // (billing provider stays as 62701, payer stays as 60601, patients become 62700)
  const n4Segments = [];
  const segments = anon837.split('~');
  for (const seg of segments) {
    const trimmed = seg.trim();
    if (trimmed.startsWith('N4*')) {
      const parts = trimmed.split('*');
      const zip = parts[3] || '';
      // Patient ZIPs that were 62702 should now be 62700 (note: not 62701 which is billing provider)
      if (zip === '62700') {
        n4Segments.push(trimmed);
      }
    }
  }

  assert(n4Segments.length >= 1, 'At least one patient N4 found in output');

  // Extract ZIP from anonymized N4 (element 3, after split by *)
  for (const n4Seg of n4Segments) {
    const parts = n4Seg.split('*');
    const zip = parts[3] || '';
    assert(zip.length === 5, `Patient ZIP+4 becomes exactly 5 chars (got '${zip}', length ${zip.length})`);
    assert(/^\d{5}$/.test(zip), `Patient ZIP is 5 digits (got '${zip}')`);
    assert(zip.endsWith('00'), `Patient ZIP ends with '00' (got '${zip}')`);
  }
}

// Test 10: PER qualifiers are respected (out-of-order qualifiers handled correctly - regression for fix #3)
console.log('\n=== Test 10: PER qualifier-based dispatch (positional correctness) ===');
{
  const raw837 = read('837-golden.edi');
  // Inject a PER segment under patient NM1*IL with qualifiers out of expected order
  // Expected default: first pair is TE (phone), second is EM (email)
  // Injected: first pair is EM (email), second is TE (phone)
  // PER elements: [0]=PER, [1]=ContactFunctionCode, [2]=Name, [3]=Qualifier1, [4]=Value1, [5]=Qualifier2, [6]=Value2
  const customPER = 'PER*IC*CUST*EM*patient@test.com*TE*5556789012';

  // Insert right after the patient NM1*IL segment
  const modified = raw837.replace(
    /(NM1\*IL\*1\*PATIENT\*JOHN\*A~)/,
    `$1${customPER}~`
  );

  const anon = anonymizeEdi(modified, 'max', undefined, 99999);

  // Find the injected PER in output and verify elements are transformed correctly
  const segments = anon.split('~');
  let foundPER = false;
  for (const seg of segments) {
    const trimmed = seg.trim();
    if (trimmed.startsWith('PER*IC*CUST')) {
      foundPER = true;
      const parts = trimmed.split('*');
      // parts[0] = PER
      // parts[1] = IC
      // parts[2] = CUST (name, unchanged)
      // parts[3] = EM (qualifier for first pair)
      // parts[4] = email value - should be transformed to fake email
      // parts[5] = TE (qualifier for second pair)
      // parts[6] = phone value - should be transformed to fake phone

      const qualifier1 = parts[3] || '';
      const value1 = parts[4] || '';
      const qualifier2 = parts[5] || '';
      const value2 = parts[6] || '';

      assert(qualifier1 === 'EM', `First qualifier is EM: ${qualifier1}`);
      assert(qualifier2 === 'TE', `Second qualifier is TE: ${qualifier2}`);
      assert(value1.includes('@'), `First value (email) has @ sign: ${value1}`);
      assert(value2.includes('-') && /^\d{3}-\d{4}$/.test(value2), `Second value (phone) has phone format: ${value2}`);
      assert(!value1.includes('patient@test.com'), `Email was transformed (no original email)`);
      assert(!value2.includes('5556789012'), `Phone was transformed (no original phone)`);
    }
  }

  assert(foundPER, 'Custom PER segment found in output');
}

// Test 11: REF qualifier gating - patient vs payer context (regression for fix #4)
console.log('\n=== Test 11: REF NM1 qualifier gating (patient vs payer) ===');
{
  const raw837 = read('837-golden.edi');

  // Inject a REF*SY under the patient context (Loop2000B, NM1*IL)
  // Insert right after NM1*IL to ensure it's in patient context
  const customREF = 'REF*SY*123456789';
  const patientLoopModified = raw837.replace(
    /(NM1\*IL\*1\*PATIENT\*JOHN\*A~)/,
    `$1${customREF}~`
  );

  const anon837 = anonymizeEdi(patientLoopModified, 'max', undefined, 77777);

  // The injected REF*SY*123456789 under patient context should be transformed
  assert(!anon837.includes('REF*SY*123456789'), 'Patient REF*SY*123456789 is transformed to a different value');

  // Also verify payer NM1*PR is not affected
  // Original: NM1*PR*2*ANYHEALTH PLAN
  assert(anon837.includes('NM1*PR*2*ANYHEALTH PLAN'), 'Payer NM1*PR org name unchanged (control for scope)');

  // Verify some REF values are still in output (just not the exact patient one)
  const refCount = (anon837.match(/~REF\*/g) || []).length;
  assert(refCount >= 1, `At least one REF segment in output (found ${refCount})`);
}

// Test 12: REF under dependent (Loop2000C, NM1*QC) is anonymized too, not just Loop2000B/IL
console.log('\n=== Test 12: REF NM1 qualifier gating covers dependents (Loop2000C/QC) ===');
{
  const raw837 = read('837-golden.edi');

  // Inject a REF*SY right after the dependent's NM1*QC (not the subscriber's NM1*IL)
  const customREF = 'REF*SY*555667777';
  const dependentModified = raw837.replace(
    /(NM1\*QC\*1\*PATIENT\*JANE\*B~)/,
    `$1${customREF}~`
  );

  const anon837 = anonymizeEdi(dependentModified, 'max', undefined, 77777);

  assert(!anon837.includes('REF*SY*555667777'), 'Dependent (Loop2000C/QC) REF*SY is transformed, not leaked');
}

// Test 13: SSN/member ID embedded directly on NM1 (NM109) is anonymized, not just via REF
console.log('\n=== Test 13: NM109 identification code (SSN/member ID on NM1 itself) ===');
{
  const raw837 = read('837-golden.edi');

  // Add an SSN (qualifier 34) directly onto the subscriber's own NM1 segment
  const ssnOnNM1 = raw837.replace(
    /NM1\*IL\*1\*PATIENT\*JOHN\*A~/,
    'NM1*IL*1*PATIENT*JOHN*A***34*444556666~'
  );
  const anonSsn = anonymizeEdi(ssnOnNM1, 'max', undefined, 77777);
  assert(!anonSsn.includes('444556666'), 'SSN embedded on NM1 (qualifier 34) is anonymized');

  // Add a member ID (qualifier MI) directly onto the dependent's own NM1 segment
  const midOnNM1 = raw837.replace(
    /NM1\*QC\*1\*PATIENT\*JANE\*B~/,
    'NM1*QC*1*PATIENT*JANE*B***MI*MEMBERID999~'
  );
  const anonMid = anonymizeEdi(midOnNM1, 'max', undefined, 77777);
  assert(!anonMid.includes('MEMBERID999'), 'Member ID embedded on NM1 (qualifier MI) is anonymized');
}

// Summary
console.log(`\n=== Summary ===`);
console.log(`Passed: ${passed}, Failed: ${failed}`);
if (failed > 0) {
  process.exit(1);
}
