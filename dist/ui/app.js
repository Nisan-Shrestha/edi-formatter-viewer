"use strict";
/**
 * EDI Formatter UI Application
 * DOM logic and event handlers for the web interface
 */
// Cache DOM elements
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const segmentCountDisplay = document.getElementById('segmentCount');
const elementSepDisplay = document.getElementById('elementSepDisplay');
const termDisplay = document.getElementById('termDisplay');
const componentSepDisplay = document.getElementById('componentSepDisplay');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const formatBtn = document.getElementById('formatBtn');
const seekCheckbox = document.getElementById('seekCheckbox');
const wrapCheckbox = document.getElementById('wrapCheckbox');
const statsDisplay = document.getElementById('statsDisplay');
const anonymizeControls = document.getElementById('anonymizeControls');
const anonymizeCustomFields = document.getElementById('anonymizeCustomFields');
const useAsInputBtn = document.getElementById('useAsInputBtn');
// Debounce timer for formatting
let formatTimeout;
let seekTimeout;
let lastDelimiters = { elementSeparator: '*', segmentTerminator: '~', componentSeparator: ':' };
// Current view state and cached data
let currentView = 'json';
let cachedJsonObject = null;
let cachedJsonText = '';
let cachedTreeHtml = '';
let cachedValidateHtml = '';
let cachedClaimsHtml = '';
let cachedAnonymizeText = '';
let cachedSegments = null;
let cachedSegmentPaths = null;
let cachedSegmentSchemaKind = null;
let cachedLineIndex = null;
let cachedInputHighlightHtml = '';
// Anonymization state
let currentAnonLevel = 'light';
let currentCustomFieldIds = new Set();
// Build line index mapping from JSON paths to line numbers in stringified JSON
function buildLineIndex(jsonText) {
    const lineIndex = new Map();
    const lines = jsonText.split('\n');
    const pathStack = []; // Proper stack - no sparse arrays
    const arrayCounters = {}; // depth -> array element counter
    for (let lineNum = 0; lineNum < lines.length; lineNum++) {
        const line = lines[lineNum];
        const match = line.match(/^(\s*)/);
        const indent = match ? match[1].length : 0;
        const depth = Math.floor(indent / 2);
        const trimmed = line.trim();
        // Clean up array counters for deeper levels
        for (const dStr of Object.keys(arrayCounters)) {
            const d = parseInt(dStr);
            if (d > depth) {
                delete arrayCounters[d];
            }
        }
        // Trim pathStack so it has depth - 1 elements (we're about to add element at depth)
        // Only use pop() to avoid sparse arrays
        while (pathStack.length > Math.max(0, depth - 1)) {
            pathStack.pop();
        }
        // Handle different line types
        if (trimmed === '{' || trimmed === '{,') {
            // Array element object
            if (depth in arrayCounters) {
                const idx = arrayCounters[depth];
                // pathStack is already trimmed to depth - 1 elements
                pathStack.push(String(idx));
                const pathStr = pathStack.join('/');
                lineIndex.set(pathStr, lineNum);
                arrayCounters[depth]++;
            }
        }
        else if (trimmed === '[' || trimmed === '[,') {
            // Array opening - mark next depth as array
            arrayCounters[depth + 1] = 0;
        }
        else if (trimmed === ']' || trimmed === '],' || trimmed === '}' || trimmed === '},') {
            // Closing bracket - clean up array counter
            if (trimmed === ']' || trimmed === '],') {
                delete arrayCounters[depth];
            }
        }
        else if (trimmed && !trimmed.startsWith('"')) {
            // Non-key line - skip
        }
        else if (trimmed) {
            // Key line: "key": value
            const keyMatch = trimmed.match(/^"([^"]+)":(.*)$/);
            if (keyMatch) {
                const key = keyMatch[1];
                const afterColon = keyMatch[2].trim();
                // Push the key (pathStack should already be trimmed to depth elements)
                pathStack.push(key);
                // Record the path
                const pathStr = pathStack.join('/');
                lineIndex.set(pathStr, lineNum);
                // Update array counters for next level
                if (afterColon.startsWith('[')) {
                    arrayCounters[depth + 1] = 0;
                }
                else if (depth + 1 in arrayCounters) {
                    delete arrayCounters[depth + 1];
                }
            }
        }
    }
    return lineIndex;
}
// Update anonymized text cache
function updateAnonymizeCache() {
    const text = inputText.value;
    if (text.trim().length === 0) {
        cachedAnonymizeText = '';
        return;
    }
    try {
        // Determine which args to pass to anonymizeEdi
        let customFieldIds;
        let level;
        if (currentAnonLevel === 'custom') {
            level = 'custom';
            customFieldIds = Array.from(currentCustomFieldIds);
        }
        else {
            level = currentAnonLevel;
            customFieldIds = undefined;
        }
        // Fixed seed for stable output
        cachedAnonymizeText = anonymizeEdi(text, level, customFieldIds, 1);
    }
    catch (err) {
        cachedAnonymizeText = `Error during anonymization: ${err instanceof Error ? err.message : String(err)}`;
    }
}
// Format and update output when input changes
function updateOutput() {
    const text = inputText.value;
    const result = formatEdi(text);
    // Store delimiters for seek behavior
    lastDelimiters = result.delimiters;
    // Parse and cache JSON + segment data for seek
    if (text.trim().length > 0) {
        const parsed = parseWithPaths(text);
        cachedJsonObject = parsed.envelope;
        cachedJsonText = JSON.stringify(cachedJsonObject, null, 2);
        cachedSegmentPaths = parsed.segmentPaths;
        cachedSegmentSchemaKind = parsed.segmentSchemaKind;
        cachedSegments = tokenize(text, lastDelimiters);
        cachedLineIndex = buildLineIndex(cachedJsonText);
        cachedInputHighlightHtml = renderInputHighlight(text, lastDelimiters);
    }
    else {
        cachedJsonObject = null;
        cachedJsonText = '';
        cachedSegmentPaths = null;
        cachedSegmentSchemaKind = null;
        cachedSegments = null;
        cachedLineIndex = null;
        cachedInputHighlightHtml = '';
    }
    // Render tree view
    if (text.trim().length > 0 && cachedJsonObject) {
        cachedTreeHtml = renderTreeView(cachedJsonObject);
    }
    else {
        cachedTreeHtml = '';
    }
    // Render validate view
    if (text.trim().length > 0) {
        const validationResults = validateEdi(text);
        cachedValidateHtml = renderValidateView(validationResults);
    }
    else {
        cachedValidateHtml = '';
    }
    // Render claims view
    if (text.trim().length > 0 && cachedJsonObject) {
        cachedClaimsHtml = renderClaimsView(cachedJsonObject);
    }
    else {
        cachedClaimsHtml = '';
    }
    // Update input highlight layer
    const inputHighlight = document.getElementById('inputHighlight');
    if (inputHighlight) {
        inputHighlight.innerHTML = cachedInputHighlightHtml;
    }
    // Update anonymize cache only when on the anonymize tab
    if (currentView === 'anonymize') {
        updateAnonymizeCache();
    }
    // Render current view
    renderCurrentView();
    segmentCountDisplay.textContent = String(result.segmentCount);
    elementSepDisplay.textContent = result.delimiters.elementSeparator;
    termDisplay.textContent = result.delimiters.segmentTerminator;
    componentSepDisplay.textContent = result.delimiters.componentSeparator;
}
// Render the currently active view
function renderCurrentView() {
    // Toggle stats visibility based on current view
    if (currentView === 'json' || currentView === 'tree') {
        statsDisplay.classList.remove('stats-hidden');
    }
    else {
        statsDisplay.classList.add('stats-hidden');
    }
    // Toggle anonymize controls visibility
    if (currentView === 'anonymize') {
        anonymizeControls.classList.remove('stats-hidden');
    }
    else {
        anonymizeControls.classList.add('stats-hidden');
    }
    if (currentView === 'json') {
        if (!cachedJsonText.trim()) {
            outputText.innerHTML = '';
            outputText.dataset.jsonText = '';
        }
        else {
            const lines = cachedJsonText.split('\n');
            const htmlLines = lines.map((line, i) => {
                const match = line.match(/^(\s*)/);
                const leadingSpaces = match ? match[1].length : 0;
                const depth = Math.floor(leadingSpaces / 2);
                const restOfLine = line.substring(leadingSpaces);
                const escaped = restOfLine.replace(/&/g, '&amp;').replace(/</g, '&lt;');
                // Build indent guides
                let indentHtml = '';
                for (let j = 0; j < depth; j++) {
                    indentHtml += '<span class="indent-guide">&#8203;</span>';
                }
                return `<span class="json-line" id="jsonLine${i}">${indentHtml}${escaped}</span>`;
            }).join('\n');
            outputText.innerHTML = '<pre>' + htmlLines + '</pre>';
            outputText.dataset.jsonText = cachedJsonText;
        }
    }
    else if (currentView === 'tree') {
        outputText.innerHTML = cachedTreeHtml;
        outputText.dataset.jsonText = cachedJsonText; // keep for reference
    }
    else if (currentView === 'validate') {
        outputText.innerHTML = cachedValidateHtml;
        outputText.dataset.jsonText = cachedJsonText; // keep for reference
    }
    else if (currentView === 'claims') {
        outputText.innerHTML = cachedClaimsHtml;
        outputText.dataset.jsonText = cachedJsonText; // keep for reference
    }
    else if (currentView === 'anonymize') {
        if (!cachedAnonymizeText.trim()) {
            outputText.innerHTML = '';
        }
        else {
            const escaped = cachedAnonymizeText.replace(/&/g, '&amp;').replace(/</g, '&lt;');
            outputText.innerHTML = '<pre>' + escaped + '</pre>';
        }
    }
}
// Debounced input handler
function onInput() {
    clearTimeout(formatTimeout);
    formatTimeout = window.setTimeout(updateOutput, 200);
}
// Format button
formatBtn.addEventListener('click', () => {
    const text = inputText.value;
    if (!text) {
        alert('No input to format');
        return;
    }
    const result = formatEdi(text);
    inputText.value = result.formatted;
    updateOutput();
});
// View toggle handlers
document.querySelectorAll('.view-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.view-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentView = btn.dataset.view || 'json';
        if (currentView === 'anonymize') {
            updateAnonymizeCache();
        }
        renderCurrentView();
        performSeek();
    });
});
// Get text content for current view
function getCurrentViewText() {
    if (currentView === 'json') {
        return outputText.dataset.jsonText || '';
    }
    else if (currentView === 'tree') {
        return outputText.textContent || '';
    }
    else if (currentView === 'validate') {
        return outputText.textContent || '';
    }
    else if (currentView === 'claims') {
        return outputText.textContent || '';
    }
    else if (currentView === 'anonymize') {
        return cachedAnonymizeText;
    }
    return '';
}
// Copy output to clipboard
copyBtn.addEventListener('click', () => {
    const text = getCurrentViewText();
    if (!text) {
        alert('No output to copy');
        return;
    }
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(() => {
        alert('Failed to copy to clipboard');
    });
});
// Download output as file
downloadBtn.addEventListener('click', () => {
    const text = getCurrentViewText();
    if (!text) {
        alert('No output to download');
        return;
    }
    let filename;
    let mimeType;
    if (currentView === 'json') {
        filename = `edi-${new Date().toISOString().slice(0, 10)}.json`;
        mimeType = 'application/json';
    }
    else {
        filename = `edi-${new Date().toISOString().slice(0, 10)}-${currentView}.txt`;
        mimeType = 'text/plain';
    }
    const blob = new Blob([text], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});
// File input change
fileInput.addEventListener('change', (e) => {
    const target = e.target;
    const file = target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            inputText.value = event.target?.result;
            updateOutput();
        };
        reader.readAsText(file);
    }
});
// Drag and drop support
dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.add('drag-over');
});
dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('drag-over');
});
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZone.classList.remove('drag-over');
    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
        const file = files[0];
        const reader = new FileReader();
        reader.onload = (event) => {
            inputText.value = event.target?.result;
            updateOutput();
        };
        reader.readAsText(file);
    }
});
// Input event listener with debounce
inputText.addEventListener('input', onInput);
// Scroll sync for input highlight
inputText.addEventListener('scroll', () => {
    const inputHighlight = document.getElementById('inputHighlight');
    if (inputHighlight) {
        inputHighlight.scrollTop = inputText.scrollTop;
        inputHighlight.scrollLeft = inputText.scrollLeft;
    }
});
// Seek checkbox initialization and handler
const seekEnabledDefault = localStorage.getItem('edi-seek-enabled') !== 'false';
seekCheckbox.checked = seekEnabledDefault;
seekCheckbox.addEventListener('change', () => {
    localStorage.setItem('edi-seek-enabled', seekCheckbox.checked ? 'true' : 'false');
});
// Wrap checkbox: JSON view's raw text either wraps in the pane (default) or
// stays on one line with a horizontal scrollbar. Only the JSON view has a
// real <pre> to apply this to; Tree/Validate/Claims already wrap by design
// and are unaffected by the class either way.
function applyWrapPreference() {
    outputText.classList.toggle('no-wrap', !wrapCheckbox.checked);
}
wrapCheckbox.checked = localStorage.getItem('edi-wrap-enabled') !== 'false';
applyWrapPreference();
wrapCheckbox.addEventListener('change', () => {
    localStorage.setItem('edi-wrap-enabled', wrapCheckbox.checked ? 'true' : 'false');
    applyWrapPreference();
});
// Anonymize controls initialization and handlers
function humanizeCategory(category) {
    return category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
function buildCustomFieldCheckboxes() {
    if (typeof ANONYMIZE_CATALOG === 'undefined')
        return;
    // Group catalog by category
    const byCategory = {};
    for (const rule of ANONYMIZE_CATALOG) {
        if (!byCategory[rule.category]) {
            byCategory[rule.category] = [];
        }
        byCategory[rule.category].push(rule);
    }
    // Build HTML
    let html = '';
    const categories = Object.keys(byCategory).sort();
    for (const category of categories) {
        html += `<div class="anon-category-group"><div class="anon-category-label">${escapeHtml(humanizeCategory(category))}</div>`;
        for (const rule of byCategory[category]) {
            const checked = currentCustomFieldIds.has(rule.id) ? 'checked' : '';
            html += `<label class="anon-field-checkbox"><input type="checkbox" data-field-id="${escapeHtml(rule.id)}" ${checked}> ${escapeHtml(rule.label)}</label>`;
        }
        html += '</div>';
    }
    anonymizeCustomFields.innerHTML = html;
    // Add event listeners
    anonymizeCustomFields.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
        checkbox.addEventListener('change', (e) => {
            const target = e.target;
            const fieldId = target.dataset.fieldId || '';
            if (target.checked) {
                currentCustomFieldIds.add(fieldId);
            }
            else {
                currentCustomFieldIds.delete(fieldId);
            }
            saveAnonymizeCustomFields();
            updateAnonymizeCache();
            renderCurrentView();
        });
    });
}
function saveAnonymizeLevel() {
    localStorage.setItem('edi-anonymize-level', currentAnonLevel);
}
function saveAnonymizeCustomFields() {
    const fieldsArray = Array.from(currentCustomFieldIds);
    localStorage.setItem('edi-anonymize-custom-fields', JSON.stringify(fieldsArray));
}
function loadAnonymizeSettings() {
    // Load level
    const savedLevel = localStorage.getItem('edi-anonymize-level');
    if (savedLevel && ['light', 'standard', 'max', 'custom'].includes(savedLevel)) {
        currentAnonLevel = savedLevel;
    }
    else {
        currentAnonLevel = 'light';
    }
    // Load custom fields
    try {
        const savedCustom = localStorage.getItem('edi-anonymize-custom-fields');
        if (savedCustom) {
            const fieldsArray = JSON.parse(savedCustom);
            if (Array.isArray(fieldsArray)) {
                currentCustomFieldIds = new Set(fieldsArray);
            }
        }
        else if (currentAnonLevel === 'custom') {
            // If in custom mode but no saved fields, default to light preset
            if (typeof ANONYMIZE_CATALOG !== 'undefined' && typeof ANONYMIZE_LEVELS !== 'undefined') {
                const lightCategories = ANONYMIZE_LEVELS['light'];
                for (const rule of ANONYMIZE_CATALOG) {
                    if (lightCategories.includes(rule.category)) {
                        currentCustomFieldIds.add(rule.id);
                    }
                }
            }
        }
    }
    catch (err) {
        currentCustomFieldIds = new Set();
    }
}
function updateAnonymizeUI() {
    // Update radio buttons
    const radios = document.querySelectorAll('input[name="anonLevel"]');
    radios.forEach(radio => {
        radio.checked = radio.value === currentAnonLevel;
    });
    // Show/hide custom fields based on level
    if (currentAnonLevel === 'custom') {
        anonymizeCustomFields.classList.remove('stats-hidden');
    }
    else {
        anonymizeCustomFields.classList.add('stats-hidden');
    }
    // Rebuild checkboxes if needed
    if (currentAnonLevel === 'custom' && anonymizeCustomFields.innerHTML === '') {
        buildCustomFieldCheckboxes();
    }
}
// Initialize anonymize settings
loadAnonymizeSettings();
updateAnonymizeUI();
// Level radio button listeners
document.querySelectorAll('input[name="anonLevel"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
        const target = e.target;
        currentAnonLevel = target.value;
        saveAnonymizeLevel();
        updateAnonymizeUI();
        updateAnonymizeCache();
        renderCurrentView();
    });
});
// Use as input button
useAsInputBtn.addEventListener('click', () => {
    if (!cachedAnonymizeText) {
        alert('No anonymized output to use');
        return;
    }
    inputText.value = cachedAnonymizeText;
    updateOutput();
});
// Helper to resolve the JSON path for a specific element within a segment
function resolveSeekPath(segmentIndex, elemIndex) {
    if (!cachedSegments || segmentIndex >= cachedSegments.length)
        return undefined;
    const segment = cachedSegments[segmentIndex];
    const basePath = cachedSegmentPaths?.[segmentIndex];
    // Element 0 is the segment ID itself - fall back to segment-level seek
    if (elemIndex === 0 || !basePath) {
        return basePath;
    }
    // Convert element index to schema field index (0-based)
    const slicedIdx = elemIndex - 1;
    const schemaKind = cachedSegmentSchemaKind?.[segmentIndex];
    // Get the appropriate schema table
    let table = null;
    if (schemaKind === '835' && typeof X12_835_SCHEMA !== 'undefined') {
        table = X12_835_SCHEMA;
    }
    else if (schemaKind === '277' && typeof X12_277_SCHEMA !== 'undefined') {
        table = X12_277_SCHEMA;
    }
    else if (schemaKind === '837' && typeof X12_837_SCHEMA !== 'undefined') {
        table = X12_837_SCHEMA;
    }
    if (!table)
        return basePath; // Fall back to segment-level
    const schemaEntry = table[segment.id];
    if (!schemaEntry || !schemaEntry.fields)
        return basePath;
    const fieldName = schemaEntry.fields[slicedIdx];
    if (!fieldName)
        return basePath; // Unknown field - fall back to segment-level
    const pad = (n) => String(n).padStart(2, '0');
    // Check if this is a composite field
    if (schemaEntry.composite && schemaEntry.composite[slicedIdx]) {
        // For now, return the top-level composite field key
        // (determining which sub-component requires further logic)
        const topKey = fieldName + '_' + pad(slicedIdx + 1);
        const candidatePath = basePath.concat([topKey]);
        // Check if this path exists in the line index
        if (cachedLineIndex?.has(candidatePath.join('/'))) {
            return candidatePath;
        }
        return basePath;
    }
    // Plain field
    const key = fieldName + '_' + pad(slicedIdx + 1);
    const candidatePath = basePath.concat([key]);
    // Check if path exists in line index, otherwise fall back to segment-level
    if (cachedLineIndex?.has(candidatePath.join('/'))) {
        return candidatePath;
    }
    return basePath;
}
// Render input highlight HTML with color spans
function renderInputHighlight(text, delimiters) {
    if (!text.trim())
        return '';
    const segments = tokenize(text, delimiters);
    let html = '';
    let lastOffset = 0;
    for (let segIdx = 0; segIdx < segments.length; segIdx++) {
        const segment = segments[segIdx];
        // segment.startOffset sits right after the previous segment's terminator,
        // so any leading newline/whitespace is inside THIS segment's raw span
        // (already stripped out of .elements) rather than in a gap before startOffset.
        const leadingWs = segment.raw.match(/^[\r\n]+/);
        if (leadingWs) {
            html += escapeHtml(leadingWs[0]);
        }
        // Get schema for this segment
        const schemaKind = cachedSegmentSchemaKind?.[segIdx];
        let table = null;
        if (schemaKind === '835' && typeof X12_835_SCHEMA !== 'undefined') {
            table = X12_835_SCHEMA;
        }
        else if (schemaKind === '277' && typeof X12_277_SCHEMA !== 'undefined') {
            table = X12_277_SCHEMA;
        }
        else if (schemaKind === '837' && typeof X12_837_SCHEMA !== 'undefined') {
            table = X12_837_SCHEMA;
        }
        const schemaEntry = table ? table[segment.id] : null;
        for (let elemIdx = 0; elemIdx < segment.elements.length; elemIdx++) {
            const element = segment.elements[elemIdx];
            if (elemIdx === 0) {
                // Segment ID - render bold
                html += '<b>' + escapeHtml(element) + '</b>';
            }
            else {
                // Regular element - check for highlighting
                const slicedIdx = elemIdx - 1;
                let hlClass = '';
                if (schemaEntry && schemaEntry.fields && schemaEntry.fields[slicedIdx]) {
                    const fieldName = schemaEntry.fields[slicedIdx];
                    const pad = (n) => String(n).padStart(2, '0');
                    const key = fieldName + '_' + pad(slicedIdx + 1);
                    hlClass = getHighlightClass(key, element);
                }
                if (hlClass && element) {
                    html += '<span class="' + hlClass + '">' + escapeHtml(element) + '</span>';
                }
                else {
                    html += escapeHtml(element);
                }
            }
            // Add element separator if not the last element
            if (elemIdx < segment.elements.length - 1) {
                html += escapeHtml(delimiters.elementSeparator);
            }
        }
        // Add segment terminator
        html += escapeHtml(delimiters.segmentTerminator);
        lastOffset = segment.endOffset + delimiters.segmentTerminator.length;
    }
    // Output any trailing content (like final newlines)
    if (lastOffset < text.length) {
        html += escapeHtml(text.substring(lastOffset));
    }
    return html;
}
// Seek behavior: highlight JSON line when selecting EDI text
// Only applies to JSON view; skip if on Tree/Validate tabs
/**
 * Reveal a resolved JSON path in the Tree view: the row may sit inside several
 * collapsed <details>, so open its ancestors first. If the exact path has no
 * row (a composite sub-component, say), fall back to its nearest rendered
 * ancestor rather than seeking nowhere.
 */
function seekTreeRow(path) {
    for (let end = path.length; end > 0; end--) {
        const selector = `.tree-row[data-path="${CSS.escape(path.slice(0, end).join('/'))}"]`;
        const rowElement = outputText.querySelector(selector);
        if (!rowElement)
            continue;
        let ancestor = rowElement.parentElement;
        while (ancestor && ancestor !== outputText) {
            if (ancestor instanceof HTMLDetailsElement)
                ancestor.open = true;
            ancestor = ancestor.parentElement;
        }
        rowElement.classList.add('seek-highlight');
        rowElement.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
    }
}
function performSeek() {
    // Clear any existing highlights (even if seek is off)
    document.querySelectorAll('.seek-highlight').forEach((el) => el.classList.remove('seek-highlight'));
    // Seek targets the two views that mirror the JSON structure
    if (!seekCheckbox.checked || (currentView !== 'json' && currentView !== 'tree'))
        return;
    // Need cached data for seek to work
    if (!cachedSegments || !cachedSegmentPaths || !cachedLineIndex)
        return;
    const caret = inputText.selectionStart;
    // Last segment that starts at or before the caret is the one containing it
    let segmentIndex = -1;
    for (let i = cachedSegments.length - 1; i >= 0; i--) {
        if (cachedSegments[i].startOffset <= caret) {
            segmentIndex = i;
            break;
        }
    }
    if (segmentIndex === -1 || segmentIndex >= cachedSegments.length)
        return;
    const segment = cachedSegments[segmentIndex];
    const elemIndex = elementIndexAt(segment, caret, lastDelimiters.elementSeparator);
    // Resolve the path for this element (handles both segment-level and element-level)
    const path = resolveSeekPath(segmentIndex, elemIndex);
    if (path === undefined || path === null)
        return;
    if (currentView === 'tree') {
        seekTreeRow(path);
        return;
    }
    // Look up line number for this path
    const pathStr = path.join('/');
    const lineNum = cachedLineIndex.get(pathStr);
    if (lineNum === undefined)
        return;
    // Highlight the line
    const lineElement = document.getElementById('jsonLine' + lineNum);
    if (lineElement) {
        lineElement.classList.add('seek-highlight');
        lineElement.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
}
inputText.addEventListener('click', () => {
    clearTimeout(seekTimeout);
    seekTimeout = window.setTimeout(performSeek, 80);
});
inputText.addEventListener('keyup', () => {
    clearTimeout(seekTimeout);
    seekTimeout = window.setTimeout(performSeek, 80);
});
inputText.addEventListener('select', () => {
    clearTimeout(seekTimeout);
    seekTimeout = window.setTimeout(performSeek, 80);
});
// Resizable panes
const panes = document.getElementById('panes');
const inputPane = document.getElementById('inputPane');
const resizeHandle = document.getElementById('resizeHandle');
const MIN_PANE_PX = 240;
function setInputPaneWidth(px) {
    const max = panes.getBoundingClientRect().width - MIN_PANE_PX - resizeHandle.getBoundingClientRect().width;
    const clamped = Math.max(MIN_PANE_PX, Math.min(px, max));
    inputPane.style.flex = `0 0 ${clamped}px`;
}
function startResize(startX, isVertical) {
    resizeHandle.classList.add('dragging');
    document.body.style.userSelect = 'none';
    document.body.style.cursor = isVertical ? 'row-resize' : 'col-resize';
    const startRect = inputPane.getBoundingClientRect();
    const startSize = isVertical ? startRect.height : startRect.width;
    function onMove(clientPos) {
        const delta = clientPos - startX;
        if (isVertical) {
            inputPane.style.flex = `0 0 ${Math.max(120, startSize + delta)}px`;
        }
        else {
            setInputPaneWidth(startSize + delta);
        }
    }
    function onMouseMove(e) { onMove(isVertical ? e.clientY : e.clientX); }
    function onTouchMove(e) { onMove(isVertical ? e.touches[0].clientY : e.touches[0].clientX); }
    function stop() {
        resizeHandle.classList.remove('dragging');
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', stop);
        document.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('touchend', stop);
    }
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', stop);
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    document.addEventListener('touchend', stop);
}
resizeHandle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const isVertical = window.matchMedia('(max-width: 768px)').matches;
    startResize(isVertical ? e.clientY : e.clientX, isVertical);
});
resizeHandle.addEventListener('touchstart', (e) => {
    const isVertical = window.matchMedia('(max-width: 768px)').matches;
    startResize(isVertical ? e.touches[0].clientY : e.touches[0].clientX, isVertical);
}, { passive: true });
resizeHandle.addEventListener('keydown', (e) => {
    const isVertical = window.matchMedia('(max-width: 768px)').matches;
    const step = 24;
    if (!isVertical && e.key === 'ArrowLeft') {
        setInputPaneWidth(inputPane.getBoundingClientRect().width - step);
    }
    else if (!isVertical && e.key === 'ArrowRight') {
        setInputPaneWidth(inputPane.getBoundingClientRect().width + step);
    }
    else if (isVertical && e.key === 'ArrowUp') {
        inputPane.style.flex = `0 0 ${Math.max(120, inputPane.getBoundingClientRect().height - step)}px`;
    }
    else if (isVertical && e.key === 'ArrowDown') {
        inputPane.style.flex = `0 0 ${inputPane.getBoundingClientRect().height + step}px`;
    }
    else {
        return;
    }
    e.preventDefault();
});
// Sample data: entirely synthetic, so it is safe to ship as the app's
// starting state. Every identifier below is fictitious - no real payer,
// provider, or patient exists behind any of these values.
const SAMPLE_835 = 'ISA*00*          *00*          *01*1234567890ABC  *01*0987654321DEF  *200815*1200*^*00501*000000001*1*T*:~' +
    'GS*HP*APP1*APP2*20200815*120000*000000001*X*005010X221A1~' +
    'ST*835*000001~' +
    'BPR*I*4500.00*C*ACH*CTX*01*021000021*DA*123456789*1512345678**01*021000089*DA*555000111*20200815~' +
    'TRN*1*1512345678*1999999999~' +
    'REF*EV*HEADER_REF~' +
    'DTM*405*20200815~' +
    'N1*PR*SAMPLE PAYER INSURANCE CO*XV*99999~' +
    'N3*1 SAMPLE PLAZA~' +
    'N4*SAMPLETON*CA*90000~' +
    'N1*PE*SAMPLE MEDICAL GROUP*XX*1999999999~' +
    'N3*2 DEMO STREET*SUITE 100~' +
    'N4*DEMOVILLE*NY*10000~' +
    'PER*CX*SAMPLE CONTACT*TE*5005550100~' +
    'LX*1~' +
    'CLP*SAMPLE-CLAIM-0001*1*500.00*400.00*100.00**MB*SAMPLE-PAYER-CLAIM-0001*11*1~' +
    'CAS*PR*1*100.00~' +
    'NM1*QC*1*DOE*JANE****MI*SAMPLE-MEMBER-0001~' +
    'SVC*HC:99213*250.00*200.00**1~' +
    'DTM*472*20200810~' +
    'CAS*CO*45*50.00~' +
    'AMT*B6*200.00~' +
    'SVC*HC:99214*250.00*200.00**1~' +
    'DTM*472*20200811~' +
    'CAS*PR*2*50.00~' +
    'AMT*B6*200.00~' +
    'PLB*1999999999*20200815*CV:SAMPLE-ADJ*-25.00~' +
    'SE*24*000001~' +
    'GE*1*000000001~' +
    'IEA*1*000000001~';
function loadSample() {
    inputText.value = SAMPLE_835;
    updateOutput();
}
const loadSampleBtn = document.getElementById('loadSampleBtn');
loadSampleBtn?.addEventListener('click', loadSample);
// Initial state: a synthetic 835 so the app shows real output on first load,
// not an empty pane. No PHI risk - see SAMPLE_835 above.
loadSample();
