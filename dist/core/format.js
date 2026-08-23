"use strict";
/**
 * EDI X12 formatter - pure functions for parsing and formatting
 * No DOM dependencies - these are testable utilities
 */
/**
 * Detects delimiters from the ISA segment
 * Falls back to defaults if no valid ISA segment found
 *
 * ISA segment has exactly 16 elements (after the ISA literal):
 *   Position 0-2: "ISA" (literal)
 *   Position 3: Element separator character
 *   Elements 1-16: ISA data fields
 * Element 16 contains the component separator (first char) and segment terminator (second char)
 *
 * @param text - Raw EDI text
 * @returns {segmentTerminator, elementSeparator, componentSeparator}
 */
function detectDelimiters(text) {
    const defaults = {
        segmentTerminator: '~',
        elementSeparator: '*',
        componentSeparator: ':'
    };
    if (!text || text.length < 107) {
        return defaults;
    }
    // Check for ISA at start
    if (text.substring(0, 3) !== 'ISA') {
        return defaults;
    }
    try {
        const elementSeparator = text[3];
        // Split by element separator to extract ISA element 16 (component sep + segment terminator)
        const parts = text.split(elementSeparator);
        if (parts.length < 17) {
            return defaults;
        }
        const element16 = parts[16]; // Contains componentSeparator + segmentTerminator
        const componentSeparator = element16[0];
        const segmentTerminator = element16[1];
        // Sanity check: separators should be printable, single characters (but not whitespace for separators)
        if (elementSeparator && componentSeparator && segmentTerminator &&
            elementSeparator.length === 1 && componentSeparator.length === 1 && segmentTerminator.length === 1 &&
            elementSeparator.trim() && componentSeparator.trim() && segmentTerminator.trim()) {
            return {
                segmentTerminator,
                elementSeparator,
                componentSeparator
            };
        }
    }
    catch (e) {
        // Fall back to defaults if anything goes wrong
    }
    return defaults;
}
/**
 * Formats EDI text with one segment per line
 *
 * @param text - Raw EDI text (may be one long line)
 * @returns {formatted, segmentCount, delimiters}
 */
function formatEdi(text) {
    if (!text || text.trim().length === 0) {
        return {
            formatted: '',
            segmentCount: 0,
            delimiters: detectDelimiters('')
        };
    }
    const delimiters = detectDelimiters(text);
    const { segmentTerminator } = delimiters;
    // Use tokenize to get segments - need cross-file require fallback for Node
    const tokenizeFn = typeof tokenize !== 'undefined' ? tokenize : require('./tokenize.js').tokenize;
    const segments = tokenizeFn(text, delimiters);
    // Reconstruct with proper line breaks
    // Each line should end with the segment terminator
    const formatted = segments.map((s) => s.raw.trim() + segmentTerminator).join('\n');
    return {
        formatted,
        segmentCount: segments.length,
        delimiters
    };
}
/**
 * Get the segment ID (first element) from a segment string
 * @param segment - A single segment (may or may not end with terminator)
 * @param elementSeparator - The element separator character
 * @returns The segment ID (e.g., "ISA", "GS", "ST")
 */
function getSegmentId(segment, elementSeparator) {
    if (!segment)
        return '';
    // Remove trailing terminator if present
    const clean = segment.replace(/[~\n]$/, '');
    const parts = clean.split(elementSeparator);
    return parts[0] || '';
}
// Export functions for use in the browser via script tag
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { detectDelimiters, formatEdi, getSegmentId };
}
