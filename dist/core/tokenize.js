"use strict";
/**
 * Tokenize EDI text into segments with precise offsets
 * @param text - Raw EDI text
 * @param delimiters - {segmentTerminator, elementSeparator, componentSeparator}
 * @returns Array of Segment objects: {index, id, raw, elements, startOffset, endOffset}
 *   - index: filtered index (0-based)
 *   - id: segment identifier (elements[0])
 *   - raw: untouched segment substring
 *   - elements: parsed elements (with leading/trailing newlines stripped)
 *   - startOffset: byte offset in original text (inclusive)
 *   - endOffset: byte offset in original text (exclusive, at the terminator)
 */
function tokenize(text, delimiters) {
    const { segmentTerminator, elementSeparator } = delimiters;
    const segments = [];
    let searchStart = 0;
    while (searchStart < text.length) {
        const terminatorPos = text.indexOf(segmentTerminator, searchStart);
        let segmentText;
        let endOffset;
        if (terminatorPos === -1) {
            segmentText = text.substring(searchStart);
            endOffset = text.length;
        }
        else {
            segmentText = text.substring(searchStart, terminatorPos);
            endOffset = terminatorPos;
        }
        // Filter: keep only segments where raw.trim().length > 0
        if (segmentText.trim().length > 0) {
            const startOffset = searchStart;
            // Elements: strip leading/trailing newlines, then split
            const elements = segmentText.replace(/^[\r\n]+|[\r\n]+$/g, '').split(elementSeparator);
            const id = elements[0];
            segments.push({
                index: segments.length,
                id,
                raw: segmentText,
                elements,
                startOffset,
                endOffset
            });
        }
        if (terminatorPos === -1) {
            break;
        }
        searchStart = terminatorPos + segmentTerminator.length;
    }
    return segments;
}
/**
 * Which element of `segment` a caret sitting at `offset` (an index into the
 * original text) belongs to. Returns 0 for the segment identifier itself.
 *
 * Two details this has to get right:
 *
 *  - `segment.startOffset` points at whatever follows the previous
 *    terminator, so on formatted input it lands on the newline BEFORE the
 *    segment. `segment.elements` were split from the newline-stripped text,
 *    so the caret must be rebased past that whitespace before it can be
 *    compared against element offsets.
 *
 *  - A caret is a position between characters, not a character. It therefore
 *    lands legitimately on an element's closing boundary ("143|*"), on a
 *    separator ("143*|"), and inside a zero-length element ("100*|*MB").
 *    Element ranges are closed at both ends so those positions resolve to a
 *    real element; the separator still leaves a gap, so no two ranges overlap.
 */
function elementIndexAt(segment, offset, elementSeparator) {
    const leadingWhitespace = segment.raw.match(/^[\r\n]+/);
    const caret = offset - segment.startOffset - (leadingWhitespace ? leadingWhitespace[0].length : 0);
    if (caret <= 0)
        return 0;
    let elementStart = 0;
    for (let i = 0; i < segment.elements.length; i++) {
        const elementEnd = elementStart + segment.elements[i].length;
        if (caret <= elementEnd)
            return i;
        elementStart = elementEnd + elementSeparator.length;
    }
    // Past the last element (on the terminator): stay on the final element.
    return segment.elements.length - 1;
}
// Export functions for use in the browser via script tag
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tokenize, elementIndexAt };
}
