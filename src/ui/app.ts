/**
 * EDI Formatter UI Application
 * DOM logic and event handlers for the web interface
 */

// Cache DOM elements
const inputText = document.getElementById('inputText') as HTMLTextAreaElement;
const outputText = document.getElementById('outputText') as HTMLDivElement;
const segmentCountDisplay = document.getElementById('segmentCount') as HTMLDivElement;
const elementSepDisplay = document.getElementById('elementSepDisplay') as HTMLDivElement;
const termDisplay = document.getElementById('termDisplay') as HTMLDivElement;
const componentSepDisplay = document.getElementById('componentSepDisplay') as HTMLDivElement;
const copyBtn = document.getElementById('copyBtn') as HTMLButtonElement;
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;
const fileInput = document.getElementById('fileInput') as HTMLInputElement;
const dropZone = document.getElementById('dropZone') as HTMLDivElement;
const formatBtn = document.getElementById('formatBtn') as HTMLButtonElement;
const seekCheckbox = document.getElementById('seekCheckbox') as HTMLInputElement;
const wrapCheckbox = document.getElementById('wrapCheckbox') as HTMLInputElement;
const statsDisplay = document.getElementById('statsDisplay') as HTMLDivElement;
const rulesBtn = document.getElementById('rulesBtn') as HTMLButtonElement;
const rulesDialog = document.getElementById('rulesDialog') as HTMLDialogElement;
const rulesList = document.getElementById('rulesList') as HTMLDivElement;
const ruleError = document.getElementById('ruleError') as HTMLElement;
const ruleName = document.getElementById('ruleName') as HTMLInputElement;
const ruleReasonCodes = document.getElementById('ruleReasonCodes') as HTMLInputElement;
const ruleTargetGroup = document.getElementById('ruleTargetGroup') as HTMLSelectElement;
const addRuleBtn = document.getElementById('addRuleBtn') as HTMLButtonElement;
const exportRulesBtn = document.getElementById('exportRulesBtn') as HTMLButtonElement;
const importRulesBtn = document.getElementById('importRulesBtn') as HTMLButtonElement;
const rulesFileInput = document.getElementById('rulesFileInput') as HTMLInputElement;

// Debounce timer for formatting
let formatTimeout: number;
let seekTimeout: number;
let lastDelimiters: Delimiters = { elementSeparator: '*', segmentTerminator: '~', componentSeparator: ':' };

// Current view state and cached data
let currentView: string = 'json';
let cachedJsonObject: Record<string, any> | null = null;
let cachedJsonText: string = '';
let cachedTreeHtml: string = '';
let cachedValidateHtml: string = '';
let cachedClaimsHtml: string = '';
let cachedSegments: Segment[] | null = null;
let cachedSegmentPaths: (Array<string | number> | undefined)[] | null = null;
let cachedSegmentSchemaKind: (string | null)[] | null = null;
let cachedLineIndex: Map<string, number> | null = null;
let cachedInputHighlightHtml: string = '';

// Rules configuration
let rulesConfig: RulesConfig = loadRulesConfig();

// Get active (enabled) rules
function activeRules(): Rule[] {
  return rulesConfig.rules.filter(r => r.enabled);
}

// Populate cachedClaimsHtml from cached JSON and current rules - the single
// place that decides claims-cache content, so updateOutput and rule-change
// handlers can't drift apart on the condition/render-call.
function updateClaimsCache(): void {
  if (inputText.value.trim().length > 0 && cachedJsonObject) {
    cachedClaimsHtml = renderClaimsView(cachedJsonObject, activeRules());
  } else {
    cachedClaimsHtml = '';
  }
}

// Refresh claims view from cached JSON and current rules
function refreshClaimsView(): void {
  updateClaimsCache();
  if (currentView === 'claims') {
    renderCurrentView();
  }
}

// Render rules list from current config
function renderRulesList(): void {
  if (rulesConfig.rules.length === 0) {
    rulesList.innerHTML = '<p class="rules-empty">No rules yet. Add one below to get started.</p>';
    return;
  }

  const rows = rulesConfig.rules.map(rule => `
    <div class="rule-item" data-rule-id="${escapeHtml(rule.id)}">
      <div class="rule-info">
        <div class="rule-name">${escapeHtml(rule.name)}</div>
        <div class="rule-detail">Codes: ${escapeHtml(rule.reasonCodes.join(', '))} → ${escapeHtml(rule.targetGroup)}</div>
      </div>
      <label class="rule-checkbox">
        <input type="checkbox" class="rule-enabled" ${rule.enabled ? 'checked' : ''}>
        <span>Enabled</span>
      </label>
      <button type="button" class="rule-delete btn-ghost" title="Delete rule">Delete</button>
    </div>
  `).join('');
  rulesList.innerHTML = `<div class="rules-items">${rows}</div>`;
}

// Event delegation for checkbox and delete - registered once on the persistent
// rulesList container (innerHTML is rebuilt on every renderRulesList() call,
// but the container itself never is, so these must live outside that function).
rulesList.addEventListener('change', (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (!target.classList.contains('rule-enabled')) return;
  const ruleId = target.closest('.rule-item')?.getAttribute('data-rule-id');
  if (!ruleId) return;
  const rule = rulesConfig.rules.find(r => r.id === ruleId);
  if (rule) {
    rule.enabled = target.checked;
    saveRulesConfig(rulesConfig);
    refreshClaimsView();
  }
});

rulesList.addEventListener('click', (e: Event) => {
  const target = e.target as HTMLElement;
  const deleteBtn = target.closest('.rule-delete') as HTMLButtonElement | null;
  if (!deleteBtn) return;
  const ruleId = deleteBtn.closest('.rule-item')?.getAttribute('data-rule-id');
  if (!ruleId) return;
  rulesConfig.rules = rulesConfig.rules.filter(r => r.id !== ruleId);
  saveRulesConfig(rulesConfig);
  renderRulesList();
  refreshClaimsView();
});

// Build line index mapping from JSON paths to line numbers in stringified JSON
function buildLineIndex(jsonText: string): Map<string, number> {
  const lineIndex = new Map<string, number>();
  const lines = jsonText.split('\n');

  const pathStack: Array<string | number> = [];  // Proper stack - no sparse arrays
  const arrayCounters: Record<number, number> = {};  // depth -> array element counter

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
    } else if (trimmed === '[' || trimmed === '[,') {
      // Array opening - mark next depth as array
      arrayCounters[depth + 1] = 0;
    } else if (trimmed === ']' || trimmed === '],' || trimmed === '}' || trimmed === '},') {
      // Closing bracket - clean up array counter
      if (trimmed === ']' || trimmed === '],') {
        delete arrayCounters[depth];
      }
    } else if (trimmed && !trimmed.startsWith('"')) {
      // Non-key line - skip
    } else if (trimmed) {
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
        } else if (depth + 1 in arrayCounters) {
          delete arrayCounters[depth + 1];
        }
      }
    }
  }

  return lineIndex;
}

// Format and update output when input changes
function updateOutput(): void {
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
  } else {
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
  } else {
    cachedTreeHtml = '';
  }

  // Render validate view
  if (text.trim().length > 0) {
    const validationResults = validateEdi(text);
    cachedValidateHtml = renderValidateView(validationResults);
  } else {
    cachedValidateHtml = '';
  }

  // Render claims view
  if (text.trim().length > 0 && cachedJsonObject) {
    cachedClaimsHtml = renderClaimsView(cachedJsonObject, activeRules());
  } else {
    cachedClaimsHtml = '';
  }

  // Update input highlight layer
  const inputHighlight = document.getElementById('inputHighlight');
  if (inputHighlight) {
    inputHighlight.innerHTML = cachedInputHighlightHtml;
  }

  // Render current view
  renderCurrentView();

  segmentCountDisplay.textContent = String(result.segmentCount);
  elementSepDisplay.textContent = result.delimiters.elementSeparator;
  termDisplay.textContent = result.delimiters.segmentTerminator;
  componentSepDisplay.textContent = result.delimiters.componentSeparator;
}

// Render the currently active view
function renderCurrentView(): void {
  // Toggle stats visibility based on current view
  if (currentView === 'json' || currentView === 'tree') {
    statsDisplay.classList.remove('stats-hidden');
  } else {
    statsDisplay.classList.add('stats-hidden');
  }

  if (currentView === 'json') {
    if (!cachedJsonText.trim()) {
      outputText.innerHTML = '';
      outputText.dataset.jsonText = '';
    } else {
      const lines = cachedJsonText.split('\n');
      const htmlLines = lines.map((line: string, i: number) => {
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
  } else if (currentView === 'tree') {
    outputText.innerHTML = cachedTreeHtml;
    outputText.dataset.jsonText = cachedJsonText; // keep for reference
  } else if (currentView === 'validate') {
    outputText.innerHTML = cachedValidateHtml;
    outputText.dataset.jsonText = cachedJsonText; // keep for reference
  } else if (currentView === 'claims') {
    outputText.innerHTML = cachedClaimsHtml;
    outputText.dataset.jsonText = cachedJsonText; // keep for reference
  }
}

// Debounced input handler
function onInput(): void {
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
document.querySelectorAll('.view-toggle').forEach((btn: Element) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-toggle').forEach((b: Element) => b.classList.remove('active'));
    btn.classList.add('active');
    currentView = (btn as HTMLElement).dataset.view || 'json';
    renderCurrentView();
    performSeek();
  });
});

// Get text content for current view
function getCurrentViewText(): string {
  if (currentView === 'json') {
    return outputText.dataset.jsonText || '';
  } else if (currentView === 'tree') {
    return outputText.textContent || '';
  } else if (currentView === 'validate') {
    return outputText.textContent || '';
  } else if (currentView === 'claims') {
    return outputText.textContent || '';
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

  let filename: string;
  let mimeType: string;
  if (currentView === 'json') {
    filename = `edi-${new Date().toISOString().slice(0, 10)}.json`;
    mimeType = 'application/json';
  } else {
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
fileInput.addEventListener('change', (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event: ProgressEvent<FileReader>) => {
      inputText.value = event.target?.result as string;
      updateOutput();
    };
    reader.readAsText(file);
  }
});

// Drag and drop support
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e: DragEvent) => {
  e.preventDefault();
  e.stopPropagation();
  dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', (e: DragEvent) => {
  e.preventDefault();
  e.stopPropagation();
  dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e: DragEvent) => {
  e.preventDefault();
  e.stopPropagation();
  dropZone.classList.remove('drag-over');

  const files = e.dataTransfer?.files;
  if (files && files.length > 0) {
    const file = files[0];
    const reader = new FileReader();
    reader.onload = (event: ProgressEvent<FileReader>) => {
      inputText.value = event.target?.result as string;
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
function applyWrapPreference(): void {
  outputText.classList.toggle('no-wrap', !wrapCheckbox.checked);
}

wrapCheckbox.checked = localStorage.getItem('edi-wrap-enabled') !== 'false';
applyWrapPreference();

wrapCheckbox.addEventListener('change', () => {
  localStorage.setItem('edi-wrap-enabled', wrapCheckbox.checked ? 'true' : 'false');
  applyWrapPreference();
});

// Helper to resolve the JSON path for a specific element within a segment
function resolveSeekPath(segmentIndex: number, elemIndex: number): Array<string | number> | undefined {
  if (!cachedSegments || segmentIndex >= cachedSegments.length) return undefined;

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
  let table: any = null;
  if (schemaKind === '835' && typeof X12_835_SCHEMA !== 'undefined') {
    table = X12_835_SCHEMA;
  } else if (schemaKind === '277' && typeof X12_277_SCHEMA !== 'undefined') {
    table = X12_277_SCHEMA;
  } else if (schemaKind === '837' && typeof X12_837_SCHEMA !== 'undefined') {
    table = X12_837_SCHEMA;
  }

  if (!table) return basePath; // Fall back to segment-level

  const schemaEntry = table[segment.id];
  if (!schemaEntry || !schemaEntry.fields) return basePath;

  const fieldName = schemaEntry.fields[slicedIdx];
  if (!fieldName) return basePath; // Unknown field - fall back to segment-level

  const pad = (n: number) => String(n).padStart(2, '0');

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
function renderInputHighlight(text: string, delimiters: Delimiters): string {
  if (!text.trim()) return '';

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
    let table: any = null;
    if (schemaKind === '835' && typeof X12_835_SCHEMA !== 'undefined') {
      table = X12_835_SCHEMA;
    } else if (schemaKind === '277' && typeof X12_277_SCHEMA !== 'undefined') {
      table = X12_277_SCHEMA;
    } else if (schemaKind === '837' && typeof X12_837_SCHEMA !== 'undefined') {
      table = X12_837_SCHEMA;
    }
    const schemaEntry = table ? table[segment.id] : null;

    for (let elemIdx = 0; elemIdx < segment.elements.length; elemIdx++) {
      const element = segment.elements[elemIdx];

      if (elemIdx === 0) {
        // Segment ID - render bold
        html += '<b>' + escapeHtml(element) + '</b>';
      } else {
        // Regular element - check for highlighting
        const slicedIdx = elemIdx - 1;
        let hlClass = '';

        if (schemaEntry && schemaEntry.fields && schemaEntry.fields[slicedIdx]) {
          const fieldName = schemaEntry.fields[slicedIdx];
          const pad = (n: number) => String(n).padStart(2, '0');
          const key = fieldName + '_' + pad(slicedIdx + 1);
          hlClass = getHighlightClass(key, element);
        }

        if (hlClass && element) {
          html += '<span class="' + hlClass + '">' + escapeHtml(element) + '</span>';
        } else {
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
function seekTreeRow(path: Array<string | number>): void {
  for (let end = path.length; end > 0; end--) {
    const selector = `.tree-row[data-path="${CSS.escape(path.slice(0, end).join('/'))}"]`;
    const rowElement = outputText.querySelector(selector) as HTMLElement | null;
    if (!rowElement) continue;

    let ancestor = rowElement.parentElement;
    while (ancestor && ancestor !== outputText) {
      if (ancestor instanceof HTMLDetailsElement) ancestor.open = true;
      ancestor = ancestor.parentElement;
    }

    rowElement.classList.add('seek-highlight');
    rowElement.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return;
  }
}

function performSeek(): void {
  // Clear any existing highlights (even if seek is off)
  document.querySelectorAll('.seek-highlight').forEach((el: Element) => el.classList.remove('seek-highlight'));

  // Seek targets the two views that mirror the JSON structure
  if (!seekCheckbox.checked || (currentView !== 'json' && currentView !== 'tree')) return;

  // Need cached data for seek to work
  if (!cachedSegments || !cachedSegmentPaths || !cachedLineIndex) return;

  const caret = inputText.selectionStart;

  // Last segment that starts at or before the caret is the one containing it
  let segmentIndex = -1;
  for (let i = cachedSegments.length - 1; i >= 0; i--) {
    if (cachedSegments[i].startOffset <= caret) {
      segmentIndex = i;
      break;
    }
  }

  if (segmentIndex === -1 || segmentIndex >= cachedSegments.length) return;

  const segment = cachedSegments[segmentIndex];
  const elemIndex = elementIndexAt(segment, caret, lastDelimiters.elementSeparator);

  // Resolve the path for this element (handles both segment-level and element-level)
  const path = resolveSeekPath(segmentIndex, elemIndex);
  if (path === undefined || path === null) return;

  if (currentView === 'tree') {
    seekTreeRow(path);
    return;
  }

  // Look up line number for this path
  const pathStr = path.join('/');
  const lineNum = cachedLineIndex.get(pathStr);

  if (lineNum === undefined) return;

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
const panes = document.getElementById('panes') as HTMLDivElement;
const inputPane = document.getElementById('inputPane') as HTMLDivElement;
const resizeHandle = document.getElementById('resizeHandle') as HTMLDivElement;
const MIN_PANE_PX = 240;

function setInputPaneWidth(px: number): void {
  const max = panes.getBoundingClientRect().width - MIN_PANE_PX - resizeHandle.getBoundingClientRect().width;
  const clamped = Math.max(MIN_PANE_PX, Math.min(px, max));
  inputPane.style.flex = `0 0 ${clamped}px`;
}

function startResize(startX: number, isVertical: boolean): void {
  resizeHandle.classList.add('dragging');
  document.body.style.userSelect = 'none';
  document.body.style.cursor = isVertical ? 'row-resize' : 'col-resize';
  const startRect = inputPane.getBoundingClientRect();
  const startSize = isVertical ? startRect.height : startRect.width;

  function onMove(clientPos: number): void {
    const delta = clientPos - startX;
    if (isVertical) {
      inputPane.style.flex = `0 0 ${Math.max(120, startSize + delta)}px`;
    } else {
      setInputPaneWidth(startSize + delta);
    }
  }

  function onMouseMove(e: MouseEvent): void { onMove(isVertical ? e.clientY : e.clientX); }
  function onTouchMove(e: TouchEvent): void { onMove(isVertical ? e.touches[0].clientY : e.touches[0].clientX); }
  function stop(): void {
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

resizeHandle.addEventListener('mousedown', (e: MouseEvent) => {
  e.preventDefault();
  const isVertical = window.matchMedia('(max-width: 768px)').matches;
  startResize(isVertical ? e.clientY : e.clientX, isVertical);
});

resizeHandle.addEventListener('touchstart', (e: TouchEvent) => {
  const isVertical = window.matchMedia('(max-width: 768px)').matches;
  startResize(isVertical ? e.touches[0].clientY : e.touches[0].clientX, isVertical);
}, { passive: true });

resizeHandle.addEventListener('keydown', (e: KeyboardEvent) => {
  const isVertical = window.matchMedia('(max-width: 768px)').matches;
  const step = 24;
  if (!isVertical && e.key === 'ArrowLeft') {
    setInputPaneWidth(inputPane.getBoundingClientRect().width - step);
  } else if (!isVertical && e.key === 'ArrowRight') {
    setInputPaneWidth(inputPane.getBoundingClientRect().width + step);
  } else if (isVertical && e.key === 'ArrowUp') {
    inputPane.style.flex = `0 0 ${Math.max(120, inputPane.getBoundingClientRect().height - step)}px`;
  } else if (isVertical && e.key === 'ArrowDown') {
    inputPane.style.flex = `0 0 ${inputPane.getBoundingClientRect().height + step}px`;
  } else {
    return;
  }
  e.preventDefault();
});

// Sample data: entirely synthetic, so it is safe to ship as the app's
// starting state. Every identifier below is fictitious - no real payer,
// provider, or patient exists behind any of these values.
const SAMPLE_835 =
  'ISA*00*          *00*          *01*1234567890ABC  *01*0987654321DEF  *200815*1200*^*00501*000000001*1*T*:~' +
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

function loadSample(): void {
  inputText.value = SAMPLE_835;
  updateOutput();
}

const loadSampleBtn = document.getElementById('loadSampleBtn') as HTMLButtonElement | null;
loadSampleBtn?.addEventListener('click', loadSample);

// Rules dialog
rulesBtn.addEventListener('click', () => {
  renderRulesList();
  rulesDialog.showModal();
});

// Close button is type="button" (not a form submit) so pressing Enter in the
// Name/Reason-Codes inputs can't implicitly trigger it and silently discard
// what the user typed instead of adding the rule.
const closeRulesBtn = document.getElementById('closeRulesBtn') as HTMLButtonElement;
closeRulesBtn.addEventListener('click', () => {
  rulesDialog.close();
});

addRuleBtn.addEventListener('click', () => {
  const nameVal = ruleName.value.trim();
  const codesVal = ruleReasonCodes.value.trim();
  const groupVal = ruleTargetGroup.value;

  // Validate inputs
  if (!nameVal) {
    ruleError.textContent = 'Rule name is required.';
    ruleError.hidden = false;
    return;
  }

  const parsedCodes = codesVal
    .split(',')
    .map(c => c.trim())
    .filter(c => c.length > 0);

  if (parsedCodes.length === 0) {
    ruleError.textContent = 'At least one reason code is required.';
    ruleError.hidden = false;
    return;
  }

  // Clear error on success
  ruleError.hidden = true;

  // Create and add rule
  const newRule: ReasonCodeGroupRule = {
    id: crypto.randomUUID(),
    type: 'reasonCodeAsGroup',
    name: nameVal,
    enabled: true,
    reasonCodes: parsedCodes,
    targetGroup: groupVal as RuleGroupCode
  };

  rulesConfig.rules.push(newRule);
  saveRulesConfig(rulesConfig);

  // Clear form
  ruleName.value = '';
  ruleReasonCodes.value = '';
  ruleTargetGroup.value = 'PR';

  // Update UI
  renderRulesList();
  refreshClaimsView();
});

// Export rules to JSON file
exportRulesBtn.addEventListener('click', () => {
  const json = JSON.stringify(rulesConfig, null, 2);
  const filename = `edi-formatter-rules-${new Date().toISOString().slice(0, 10)}.json`;
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// Import rules from file - button opens file picker
importRulesBtn.addEventListener('click', () => {
  rulesFileInput.click();
});

// Handle file selection for import
rulesFileInput.addEventListener('change', (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event: ProgressEvent<FileReader>) => {
    const content = event.target?.result as string;

    // Parse and validate JSON
    let importedConfig: any;
    try {
      importedConfig = JSON.parse(content);
    } catch (err) {
      ruleError.textContent = 'Invalid JSON: ' + (err instanceof Error ? err.message : 'parse error');
      ruleError.hidden = false;
      return;
    }

    // Validate structure
    if (!importedConfig || typeof importedConfig !== 'object') {
      ruleError.textContent = 'Invalid config: must be a JSON object.';
      ruleError.hidden = false;
      return;
    }

    if (importedConfig.version !== 1) {
      ruleError.textContent = 'Invalid config: version must be 1.';
      ruleError.hidden = false;
      return;
    }

    if (!Array.isArray(importedConfig.rules)) {
      ruleError.textContent = 'Invalid config: rules must be an array.';
      ruleError.hidden = false;
      return;
    }

    // Validate each rule
    for (let i = 0; i < importedConfig.rules.length; i++) {
      const rule = importedConfig.rules[i];
      if (!rule || typeof rule !== 'object') {
        ruleError.textContent = `Invalid config: rule ${i} is not an object.`;
        ruleError.hidden = false;
        return;
      }
      if (typeof rule.id !== 'string' || !rule.id) {
        ruleError.textContent = `Invalid config: rule ${i} must have an id.`;
        ruleError.hidden = false;
        return;
      }
      if (rule.type !== 'reasonCodeAsGroup') {
        ruleError.textContent = `Invalid config: rule ${i} type must be 'reasonCodeAsGroup'.`;
        ruleError.hidden = false;
        return;
      }
      if (typeof rule.name !== 'string' || !rule.name) {
        ruleError.textContent = `Invalid config: rule ${i} must have a name.`;
        ruleError.hidden = false;
        return;
      }
      if (typeof rule.enabled !== 'boolean') {
        ruleError.textContent = `Invalid config: rule ${i} enabled must be a boolean.`;
        ruleError.hidden = false;
        return;
      }
      if (!Array.isArray(rule.reasonCodes)) {
        ruleError.textContent = `Invalid config: rule ${i} reasonCodes must be an array.`;
        ruleError.hidden = false;
        return;
      }
      if (!['PR', 'CO', 'OA', 'PI', 'CR'].includes(rule.targetGroup)) {
        ruleError.textContent = `Invalid config: rule ${i} targetGroup must be one of PR, CO, OA, PI, CR.`;
        ruleError.hidden = false;
        return;
      }
    }

    // Merge rules by ID: replace existing, add new
    const importedRulesById = new Map(importedConfig.rules.map((r: any) => [r.id, r as Rule]));

    // Replace or keep existing rules
    for (let i = 0; i < rulesConfig.rules.length; i++) {
      const existingRule = rulesConfig.rules[i];
      if (importedRulesById.has(existingRule.id)) {
        rulesConfig.rules[i] = importedRulesById.get(existingRule.id) as Rule;
        importedRulesById.delete(existingRule.id);
      }
    }

    // Add new rules
    for (const newRule of importedRulesById.values()) {
      rulesConfig.rules.push(newRule as Rule);
    }

    // Save and refresh UI
    saveRulesConfig(rulesConfig);
    ruleError.hidden = true;
    renderRulesList();
    refreshClaimsView();
  };

  reader.readAsText(file);

  // Reset file input so the same file can be imported again
  rulesFileInput.value = '';
});

// Initial state: a synthetic 835 so the app shows real output on first load,
// not an empty pane. No PHI risk - see SAMPLE_835 above.
loadSample();
