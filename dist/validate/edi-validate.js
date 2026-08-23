"use strict";
/**
 * EDI X12 Validation - envelope integrity checks
 * Schema-independent validation for any X12 file
 */
/**
 * Validate EDI envelope structure
 * @param text - Raw EDI text
 * @returns Array of validation result objects: {id, label, pass, detail}
 */
function validateEdi(text) {
    const results = [];
    // Import detectDelimiters and tokenize - works in both browser and Node
    const detectDelimitersFn = typeof detectDelimiters !== 'undefined' ? detectDelimiters :
        require('../core/format.js').detectDelimiters;
    const tokenizeFn = typeof tokenize !== 'undefined' ? tokenize :
        require('../core/tokenize.js').tokenize;
    const delimiters = detectDelimitersFn(text);
    const { segmentTerminator, elementSeparator, componentSeparator } = delimiters;
    // Tokenize into segments
    const segments = tokenizeFn(text, delimiters);
    // Helper to find segment by ID
    function findSegmentIndices(id) {
        return segments.filter((s) => s.id === id).map((s) => s.index);
    }
    // Check 1: ISA present, IEA present, and ISA13 === IEA02
    const isaIndices = findSegmentIndices('ISA');
    const ieaIndices = findSegmentIndices('IEA');
    if (isaIndices.length === 0) {
        results.push({
            id: 'isa-iea-control',
            label: 'ISA/IEA control number match',
            pass: false,
            detail: 'ISA segment not found'
        });
    }
    else if (ieaIndices.length === 0) {
        results.push({
            id: 'isa-iea-control',
            label: 'ISA/IEA control number match',
            pass: false,
            detail: 'IEA segment not found'
        });
    }
    else {
        const isaElements = segments[isaIndices[0]].elements;
        const ieaElements = segments[ieaIndices[0]].elements;
        const isa13 = isaElements[13] ? isaElements[13].trim() : '';
        const iea02 = ieaElements[2] ? ieaElements[2].trim() : '';
        const pass = isa13 === iea02 && isa13 !== '';
        results.push({
            id: 'isa-iea-control',
            label: 'ISA/IEA control number match',
            pass,
            detail: `ISA13=${isaElements[13]}, IEA02=${ieaElements[2]}`
        });
    }
    // Check 2: For each GS/GE pair (in order of appearance): GS06 === GE02
    const gsIndices = findSegmentIndices('GS');
    const geIndices = findSegmentIndices('GE');
    if (gsIndices.length === 0) {
        results.push({
            id: 'gs-ge-control',
            label: 'GS/GE control number match',
            pass: false,
            detail: 'GS segment not found'
        });
    }
    else if (geIndices.length === 0) {
        results.push({
            id: 'gs-ge-control',
            label: 'GS/GE control number match',
            pass: false,
            detail: 'GE segment not found'
        });
    }
    else if (gsIndices.length !== geIndices.length) {
        results.push({
            id: 'gs-ge-control',
            label: 'GS/GE control number match',
            pass: false,
            detail: `Found ${gsIndices.length} GS segments but ${geIndices.length} GE segments`
        });
    }
    else {
        let allMatch = true;
        const details = [];
        for (let i = 0; i < gsIndices.length; i++) {
            const gsElements = segments[gsIndices[i]].elements;
            const geElements = segments[geIndices[i]].elements;
            const gs06 = gsElements[6] ? gsElements[6].trim() : '';
            const ge02 = geElements[2] ? geElements[2].trim() : '';
            details.push(`Group ${i}: GS06=${gs06}, GE02=${ge02}`);
            if (gs06 !== ge02 || gs06 === '') {
                allMatch = false;
            }
        }
        results.push({
            id: 'gs-ge-control',
            label: 'GS/GE control number match',
            pass: allMatch,
            detail: details.join('; ')
        });
    }
    // Check 3: For each ST/SE pair (matched by nesting order): ST02 === SE02
    const stIndices = findSegmentIndices('ST');
    const seIndices = findSegmentIndices('SE');
    if (stIndices.length === 0) {
        results.push({
            id: 'st-se-control',
            label: 'ST/SE control number match',
            pass: false,
            detail: 'ST segment not found'
        });
    }
    else if (seIndices.length === 0) {
        results.push({
            id: 'st-se-control',
            label: 'ST/SE control number match',
            pass: false,
            detail: 'SE segment not found'
        });
    }
    else if (stIndices.length !== seIndices.length) {
        results.push({
            id: 'st-se-control',
            label: 'ST/SE control number match',
            pass: false,
            detail: `Found ${stIndices.length} ST segments but ${seIndices.length} SE segments`
        });
    }
    else {
        let allMatch = true;
        const details = [];
        for (let i = 0; i < stIndices.length; i++) {
            const stElements = segments[stIndices[i]].elements;
            const seElements = segments[seIndices[i]].elements;
            const st02 = stElements[2] ? stElements[2].trim() : '';
            const se02 = seElements[2] ? seElements[2].trim() : '';
            details.push(`Transaction ${i}: ST02=${st02}, SE02=${se02}`);
            if (st02 !== se02 || st02 === '') {
                allMatch = false;
            }
        }
        results.push({
            id: 'st-se-control',
            label: 'ST/SE control number match',
            pass: allMatch,
            detail: details.join('; ')
        });
    }
    // Check 4: For each ST/SE pair: SE01 (segment count) matches actual segment count from ST through SE inclusive
    if (stIndices.length === seIndices.length && stIndices.length > 0) {
        let allCountsMatch = true;
        const countDetails = [];
        for (let i = 0; i < stIndices.length; i++) {
            const stIdx = stIndices[i];
            const seIdx = seIndices[i];
            const seElements = segments[seIdx].elements;
            const se01 = parseInt(seElements[1], 10);
            const actualCount = (seIdx - stIdx + 1); // inclusive count from ST through SE
            countDetails.push(`Transaction ${i}: SE01=${se01}, actual count=${actualCount}`);
            if (se01 !== actualCount) {
                allCountsMatch = false;
            }
        }
        results.push({
            id: 'se-segment-count',
            label: 'SE segment count accuracy',
            pass: allCountsMatch,
            detail: countDetails.join('; ')
        });
    }
    // Check 5: Required envelope segments present at least once
    const requiredSegments = ['ISA', 'GS', 'ST', 'SE', 'GE', 'IEA'];
    const missingSegments = [];
    for (const seg of requiredSegments) {
        const indices = findSegmentIndices(seg);
        if (indices.length === 0) {
            missingSegments.push(seg);
        }
    }
    results.push({
        id: 'required-segments',
        label: 'Required envelope segments present',
        pass: missingSegments.length === 0,
        detail: missingSegments.length === 0 ? 'All required segments found' : `Missing: ${missingSegments.join(', ')}`
    });
    return results;
}
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateEdi };
}
