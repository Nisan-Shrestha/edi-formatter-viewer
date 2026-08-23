"use strict";
/**
 * EDI to JSON converter - schema-free envelope walker
 * Converts any X12 file to JSON structure, applies schema when available
 */
/**
 * Parse a composite element (sub-elements joined by component separator)
 * @param element - Composite element string
 * @param componentSeparator - Component separator character
 * @returns Array of sub-elements
 */
function parseComposite(element, componentSeparator) {
    return element.split(componentSeparator);
}
/**
 * Parse EDI text to JSON structure with segment path tracking
 * @param text - Raw EDI text
 * @returns {envelope, segmentPaths}
 */
function parseWithPaths(text) {
    // Load schemas if available (browser globals first, then try require for Node)
    let schema = null;
    let schema277 = null;
    let schema837 = null;
    if (typeof X12_835_SCHEMA !== 'undefined') {
        schema = X12_835_SCHEMA;
    }
    else if (typeof require !== 'undefined') {
        try {
            schema = require('../schemas/schema-835.js').X12_835_SCHEMA;
        }
        catch (e) {
            // Schema not available
        }
    }
    if (typeof X12_277_SCHEMA !== 'undefined') {
        schema277 = X12_277_SCHEMA;
    }
    else if (typeof require !== 'undefined') {
        try {
            schema277 = require('../schemas/schema-277.js').X12_277_SCHEMA;
        }
        catch (e) {
            // Schema not available
        }
    }
    if (typeof X12_837_SCHEMA !== 'undefined') {
        schema837 = X12_837_SCHEMA;
    }
    else if (typeof require !== 'undefined') {
        try {
            schema837 = require('../schemas/schema-837.js').X12_837_SCHEMA;
        }
        catch (e) {
            // Schema not available
        }
    }
    // Import detectDelimiters and tokenize - works in both browser and Node
    const detectDelimitersFn = typeof detectDelimiters !== 'undefined' ? detectDelimiters :
        require('./format.js').detectDelimiters;
    const tokenizeFn = typeof tokenize !== 'undefined' ? tokenize :
        require('./tokenize.js').tokenize;
    const delimiters = detectDelimitersFn(text);
    const { segmentTerminator, elementSeparator, componentSeparator } = delimiters;
    // Tokenize into segments
    const segments = tokenizeFn(text, delimiters);
    // Track container objects and their key-paths for segmentPaths mapping
    const containerPaths = new WeakMap();
    // Array of key-paths indexed by segment index (undefined if segment not attached)
    const segmentPaths = [];
    const segmentSchemaKind = [];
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
    // 277-specific state (HL-based hierarchical dispatch)
    let is277 = false;
    let hlContext = new Map();
    let currentHL = null;
    let currentSubLoop = null;
    // 837-specific state (HL-based hierarchical dispatch + NM1 context tracking)
    let is837 = false;
    let current837NM1Loop = null;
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
        const compositeInfo = schemaEntry.composite || {};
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
                }
                else {
                    key = fieldName + '_' + String(idx + 1).padStart(2, '0');
                    obj[key] = val;
                }
            }
        }
        return obj;
    }
    // Helper to set a property and optionally track its path
    function setAt(obj, basePath, key, value) {
        obj[key] = value;
        return basePath ? basePath.concat([key]) : undefined;
    }
    // Helper to push to an array property and optionally track its path
    function pushAt(obj, basePath, key, value) {
        if (!obj[key]) {
            obj[key] = [];
        }
        obj[key].push(value);
        return basePath ? basePath.concat([key, obj[key].length - 1]) : undefined;
    }
    // Helper to open a new loop: pushes to parent array, registers in containerPaths, returns attachment path
    function openLoop(parentObj, parentPath, key, seed) {
        const path = pushAt(parentObj, parentPath, key, seed);
        if (path) {
            containerPaths.set(seed, path);
        }
        return path;
    }
    // Dispatch qualifier-based segment (look up qualifier code, resolve wrapper/array, attach to container)
    // Returns the key-path where the segment was attached, or undefined if not attached
    function dispatchQualifierSegment(segmentId, elements, schemaEntry, segmentIndex) {
        if (!schemaEntry || !schemaEntry.qualifiers) {
            return;
        }
        const qualifier = elements[schemaEntry.qualifierField + 1];
        const qualMeta = schemaEntry.qualifiers[qualifier];
        if (qualMeta) {
            // Build the field object
            const fieldObj = buildSchemaSegment(segmentId, elements.slice(1), schemaEntry);
            // Add with wrapper and qualifier key
            const container = currentLoop2110 || currentLoop2100 || currentLoop2000 || currentLoop1000B || currentLoop1000A || currentTransaction;
            if (container) {
                const basePath = containerPaths.get(container);
                const wrapper = qualMeta.wrapper;
                const key = qualMeta.keyPrefix;
                if (wrapper) {
                    if (!container[wrapper]) {
                        container[wrapper] = {};
                    }
                    if (qualMeta.array === false || !qualMeta.array) {
                        container[wrapper][key] = fieldObj;
                        if (basePath)
                            segmentPaths[segmentIndex] = basePath.concat([wrapper, key]);
                    }
                    else {
                        if (!container[wrapper][key]) {
                            container[wrapper][key] = [];
                        }
                        container[wrapper][key].push(fieldObj);
                        if (basePath)
                            segmentPaths[segmentIndex] = basePath.concat([wrapper, key, container[wrapper][key].length - 1]);
                    }
                }
                else {
                    if (qualMeta.array === false || !qualMeta.array) {
                        container[key] = fieldObj;
                        if (basePath)
                            segmentPaths[segmentIndex] = basePath.concat([key]);
                    }
                    else {
                        if (!container[key]) {
                            container[key] = [];
                        }
                        container[key].push(fieldObj);
                        if (basePath)
                            segmentPaths[segmentIndex] = basePath.concat([key, container[key].length - 1]);
                    }
                }
            }
        }
        else {
            // Unknown qualifier - use positional keys
            const obj = buildPositionalKeys(elements.slice(1));
            segmentPaths[segmentIndex] = addSegmentToContainer(segmentId, obj, { keyPrefix: segmentId });
        }
    }
    // Add segment to appropriate container with wrapper/array handling
    // Returns the key-path where the segment was attached, or undefined if not attached
    function addSegmentToContainer(segmentId, elementObj, schemaEntry) {
        let container = null;
        // Determine container based on current context
        if (currentLoop2110) {
            container = currentLoop2110;
        }
        else if (currentLoop2100) {
            container = currentLoop2100;
        }
        else if (currentLoop2000) {
            container = currentLoop2000;
        }
        else if (currentLoop1000B) {
            container = currentLoop1000B;
        }
        else if (currentLoop1000A) {
            container = currentLoop1000A;
        }
        else if (currentTransaction) {
            container = currentTransaction;
        }
        if (!container)
            return;
        // Get key from schema or use default
        let key;
        if (schemaEntry && schemaEntry.keyPrefix) {
            key = schemaEntry.keyPrefix;
        }
        else {
            key = segmentId;
        }
        // Get the container's base path (may be missing for malformed input -
        // data still attaches below regardless, only the path is then omitted)
        const basePath = containerPaths.get(container);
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
                // Path includes the array index after the push
                return basePath ? basePath.concat([wrapper, key, container[wrapper][key].length - 1]) : undefined;
            }
            else {
                container[wrapper][key] = elementObj;
                return basePath ? basePath.concat([wrapper, key]) : undefined;
            }
        }
        else {
            // No wrapper
            if (schemaEntry && schemaEntry.array) {
                if (!container[key]) {
                    container[key] = [];
                }
                container[key].push(elementObj);
                // Path includes the array index after the push
                return basePath ? basePath.concat([key, container[key].length - 1]) : undefined;
            }
            else {
                container[key] = elementObj;
                return basePath ? basePath.concat([key]) : undefined;
            }
        }
    }
    // Process segments
    for (let i = 0; i < segments.length; i++) {
        const elements = segments[i].elements;
        const segmentId = segments[i].id;
        segmentSchemaKind[i] = is835 ? '835' : is277 ? '277' : is837 ? '837' : null;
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
            segmentPaths[i] = ['ISA'];
        }
        else if (segmentId === 'GS') {
            const gsKeys = ['CodeIdentifyingInformationType_1', 'SenderIDCode_2',
                'ReceiverIDCode_3', 'Date_4', 'Time_5', 'GroupControlNumber_6',
                'TransactionTypeCode_7', 'VersionAndRelease_8'];
            currentGroup = {
                GS: buildEnvelopeKeys(elements.slice(1), gsKeys),
                Transactions: [],
                GETrailers: []
            };
            envelope.Groups.push(currentGroup);
            containerPaths.set(currentGroup, ['Groups', envelope.Groups.length - 1]);
            segmentPaths[i] = ['Groups', envelope.Groups.length - 1, 'GS'];
        }
        else if (segmentId === 'GE') {
            if (currentGroup) {
                const geKeys = ['NumberOfIncludedSets_1', 'GroupControlNumber_2'];
                currentGroup.GETrailers.push(buildEnvelopeKeys(elements.slice(1), geKeys));
                const basePath = containerPaths.get(currentGroup);
                segmentPaths[i] = basePath.concat(['GETrailers', currentGroup.GETrailers.length - 1]);
            }
        }
        else if (segmentId === 'IEA') {
            const ieaKeys = ['NumberOfIncludedGroups_1', 'InterchangeControlNumber_2'];
            envelope.IEATrailers.push(buildEnvelopeKeys(elements.slice(1), ieaKeys));
            segmentPaths[i] = ['IEATrailers', envelope.IEATrailers.length - 1];
        }
        else if (segmentId === 'ST') {
            const stKeys = ['TransactionSetIdentifierCode_01', 'TransactionSetControlNumber_02'];
            is835 = elements[1] === '835';
            is277 = elements[1] === '277';
            is837 = elements[1] === '837';
            if (currentGroup) {
                currentTransaction = {
                    ST: buildEnvelopeKeys(elements.slice(1), stKeys)
                };
                currentGroup.Transactions.push(currentTransaction);
                containerPaths.set(currentTransaction, containerPaths.get(currentGroup).concat(['Transactions', currentGroup.Transactions.length - 1]));
                segmentPaths[i] = containerPaths.get(currentTransaction).concat(['ST']);
            }
            else {
                // No enclosing GS - this ST can't be attached anywhere, so it must
                // not become a "current" container either (later segments check
                // currentTransaction for truthiness and assume it's registered).
                currentTransaction = null;
            }
            currentLoop1000A = null;
            currentLoop1000B = null;
            currentLoop2000 = null;
            currentLoop2100 = null;
            currentLoop2110 = null;
            // Reset 277-specific state
            hlContext = new Map();
            currentHL = null;
            currentSubLoop = null;
            // Reset 837-specific state
            current837NM1Loop = null;
        }
        else if (segmentId === 'SE') {
            if (currentTransaction) {
                const seKeys = ['NumberOfIncludedSegments_01', 'TransactionSetControlNumber_02'];
                currentTransaction.SE = buildEnvelopeKeys(elements.slice(1), seKeys);
                segmentPaths[i] = containerPaths.get(currentTransaction).concat(['SE']);
            }
        }
        else if (segmentId === 'N3') {
            // 837 N3 - attaches under the most recent NM1 context
            if (is837 && current837NM1Loop && current837NM1Loop.ctx && current837NM1Loop.ctx.n3Field) {
                const n3Obj = schema837 && schema837['N3'] ? buildSchemaSegment('N3', elements.slice(1), schema837['N3']) : buildPositionalKeys(elements.slice(1));
                segmentPaths[i] = setAt(current837NM1Loop.obj, current837NM1Loop.path, current837NM1Loop.ctx.n3Field, n3Obj);
            }
            else {
                // 835 N3 - original behavior
                const schemaEntry = is835 && schema && schema['N3'];
                const n3Obj = schemaEntry ? buildSchemaSegment('N3', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
                if (currentLoop1000A) {
                    segmentPaths[i] = setAt(currentLoop1000A, containerPaths.get(currentLoop1000A), 'N3_PayerAddress', n3Obj);
                }
                else if (currentLoop1000B) {
                    segmentPaths[i] = setAt(currentLoop1000B, containerPaths.get(currentLoop1000B), 'N3_PayeeAddress', n3Obj);
                }
            }
        }
        else if (segmentId === 'N4') {
            // 837 N4 - attaches under the most recent NM1 context
            if (is837 && current837NM1Loop && current837NM1Loop.ctx && current837NM1Loop.ctx.n4Field) {
                const n4Obj = schema837 && schema837['N4'] ? buildSchemaSegment('N4', elements.slice(1), schema837['N4']) : buildPositionalKeys(elements.slice(1));
                segmentPaths[i] = setAt(current837NM1Loop.obj, current837NM1Loop.path, current837NM1Loop.ctx.n4Field, n4Obj);
            }
            else {
                // 835 N4 - original behavior
                const schemaEntry = is835 && schema && schema['N4'];
                const n4Obj = schemaEntry ? buildSchemaSegment('N4', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
                if (currentLoop1000A) {
                    segmentPaths[i] = setAt(currentLoop1000A, containerPaths.get(currentLoop1000A), 'N4_PayerCity_State_ZIPCode', n4Obj);
                }
                else if (currentLoop1000B) {
                    segmentPaths[i] = setAt(currentLoop1000B, containerPaths.get(currentLoop1000B), 'N4_PayeeCity_State_ZIPCode', n4Obj);
                }
            }
        }
        else if (segmentId === 'N1') {
            // Start of N1 loop
            const n1Type = elements[1];
            const schemaEntry = is835 && schema && schema['N1'];
            const n1Obj = schemaEntry ? buildSchemaSegment('N1', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
            if (n1Type === 'PR') {
                if (currentTransaction) {
                    currentLoop1000A = {
                        N1_PayerIdentification: n1Obj
                    };
                    if (!currentTransaction.AllN1) {
                        currentTransaction.AllN1 = {};
                    }
                    currentTransaction.AllN1.Loop1000A = currentLoop1000A;
                    containerPaths.set(currentLoop1000A, containerPaths.get(currentTransaction).concat(['AllN1', 'Loop1000A']));
                    segmentPaths[i] = containerPaths.get(currentLoop1000A).concat(['N1_PayerIdentification']);
                }
                else {
                    currentLoop1000A = null;
                }
                currentLoop1000B = null;
                currentLoop2000 = null;
                currentLoop2100 = null;
                currentLoop2110 = null;
            }
            else if (n1Type === 'PE') {
                if (currentTransaction) {
                    currentLoop1000B = {
                        N1_PayeeIdentification: n1Obj
                    };
                    if (!currentTransaction.AllN1) {
                        currentTransaction.AllN1 = {};
                    }
                    currentTransaction.AllN1.Loop1000B = currentLoop1000B;
                    containerPaths.set(currentLoop1000B, containerPaths.get(currentTransaction).concat(['AllN1', 'Loop1000B']));
                    segmentPaths[i] = containerPaths.get(currentLoop1000B).concat(['N1_PayeeIdentification']);
                }
                else {
                    currentLoop1000B = null;
                }
                currentLoop1000A = null;
                currentLoop2000 = null;
                currentLoop2100 = null;
                currentLoop2110 = null;
            }
        }
        else if (segmentId === 'LX') {
            // 837 LX - service line dispatch (creates Loop2400 under Loop2300 claim context)
            if (is837 && currentSubLoop && currentSubLoop.kind === 'Loop2300') {
                const lxObj = schema837 && schema837['LX'] ? buildSchemaSegment('LX', elements.slice(1), schema837['LX']) : buildPositionalKeys(elements.slice(1));
                const newServiceLine = { LX_ServiceLineNumber: lxObj };
                const attachPath = openLoop(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), 'Loop2400', newServiceLine);
                if (attachPath) {
                    segmentPaths[i] = attachPath.concat(['LX_ServiceLineNumber']);
                    currentSubLoop = { obj: newServiceLine, kind: 'Loop2400' };
                }
                current837NM1Loop = null;
            }
            else {
                // 835 LX - original behavior (Loop2000)
                const schemaEntry = is835 && schema && schema['LX'];
                const lxObj = schemaEntry ? buildSchemaSegment('LX', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
                if (currentTransaction) {
                    currentLoop2000 = {
                        LX_HeaderNumber: lxObj,
                        Loop2100: []
                    };
                    const attachPath = openLoop(currentTransaction, containerPaths.get(currentTransaction), 'Loop2000', currentLoop2000);
                    segmentPaths[i] = attachPath ? attachPath.concat(['LX_HeaderNumber']) : undefined;
                }
                else {
                    currentLoop2000 = null;
                }
                currentLoop1000A = null;
                currentLoop1000B = null;
                currentLoop2100 = null;
                currentLoop2110 = null;
            }
        }
        else if (segmentId === 'CLP') {
            // Start of Loop2100
            const schemaEntry = is835 && schema && schema['CLP'];
            const clpObj = schemaEntry ? buildSchemaSegment('CLP', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
            if (currentLoop2000) {
                currentLoop2100 = {
                    CLP_ClaimPaymentInformation: clpObj,
                    Loop2110: []
                };
                const attachPath = openLoop(currentLoop2000, containerPaths.get(currentLoop2000), 'Loop2100', currentLoop2100);
                segmentPaths[i] = attachPath ? attachPath.concat(['CLP_ClaimPaymentInformation']) : undefined;
            }
            else {
                currentLoop2100 = null;
            }
            currentLoop2110 = null;
        }
        else if (segmentId === 'CAS') {
            // CAS dispatch based on context (claim-level vs service-level)
            const schemaEntry = is835 && schema && schema['CAS'];
            const casObj = schemaEntry ? buildSchemaSegment('CAS', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
            segmentPaths[i] = addSegmentToContainer('CAS', casObj, {
                keyPrefix: currentLoop2110 ? 'CAS_ServiceAdjustment' : 'CAS_ClaimsAdjustment',
                array: true
            });
        }
        else if (segmentId === 'PLB') {
            // Transaction-trailer segment, not part of any claim loop - reset loop context
            currentLoop1000A = null;
            currentLoop1000B = null;
            currentLoop2000 = null;
            currentLoop2100 = null;
            currentLoop2110 = null;
            const schemaEntry = is835 && schema && schema['PLB'];
            const plbObj = schemaEntry ? buildSchemaSegment('PLB', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
            if (currentTransaction) {
                segmentPaths[i] = pushAt(currentTransaction, containerPaths.get(currentTransaction), 'PLB_ProviderAdjustment', plbObj);
            }
        }
        else if (segmentId === 'HL') {
            // 837 or 277 hierarchical level dispatch
            if (is837 || is277) {
                const id = elements[1];
                const parentId = elements[2];
                const levelCode = elements[3];
                currentSubLoop = null;
                current837NM1Loop = null;
                const hs = is837 ? schema837 : schema277;
                const levelDef = hs && hs.hlLevels && hs.hlLevels[levelCode];
                let parentObj = null;
                let parentPath;
                if (parentId && hlContext.has(parentId)) {
                    const p = hlContext.get(parentId);
                    parentObj = p.obj;
                    parentPath = p.path;
                }
                else if (!parentId) {
                    parentObj = currentTransaction;
                    parentPath = currentTransaction ? containerPaths.get(currentTransaction) : undefined;
                }
                if (parentObj && levelDef) {
                    const hlObj = buildSchemaSegment('HL', elements.slice(1), hs['HL']);
                    const newLoop = { [levelDef.segmentKey]: hlObj };
                    if (!parentObj[levelDef.key]) {
                        parentObj[levelDef.key] = [];
                    }
                    parentObj[levelDef.key].push(newLoop);
                    const attachPath = parentPath ? parentPath.concat([levelDef.key, parentObj[levelDef.key].length - 1]) : undefined;
                    if (attachPath) {
                        containerPaths.set(newLoop, attachPath);
                    }
                    currentHL = { obj: newLoop, path: attachPath, levelCode, kind: levelDef.kind };
                    hlContext.set(id, currentHL);
                    segmentPaths[i] = attachPath ? attachPath.concat([levelDef.segmentKey]) : undefined;
                }
                else {
                    currentHL = null;
                    // Deliberately do NOT register `id` in hlContext when parent/level resolution failed
                }
            }
        }
        else if (segmentId === 'BHT') {
            // Beginning of Hierarchical Transaction - 277 or 837
            if ((is277 || is837) && currentTransaction) {
                const hs = is837 ? schema837 : schema277;
                if (hs) {
                    const bhtObj = buildSchemaSegment('BHT', elements.slice(1), hs['BHT']);
                    segmentPaths[i] = setAt(currentTransaction, containerPaths.get(currentTransaction), 'BHT_BeginningOfHierarchicalTransaction', bhtObj);
                }
            }
        }
        else if (segmentId === 'TRN') {
            // 277 or 835 Trace dispatch
            if (is277 && currentHL && schema277) {
                const trnObj = buildSchemaSegment('TRN', elements.slice(1), schema277['TRN']);
                if (currentHL.kind === 'Loop2000B') {
                    // Start Loop2200B
                    if (!currentHL.obj.Loop2200B) {
                        currentHL.obj.Loop2200B = {
                            TRN_InformationReceiverTraceIdentifier: trnObj,
                            STC_InformationReceiverStatusInformation: []
                        };
                        const attachPath = currentHL.path ? currentHL.path.concat(['Loop2200B']) : undefined;
                        if (attachPath) {
                            containerPaths.set(currentHL.obj.Loop2200B, attachPath);
                        }
                        currentSubLoop = { obj: currentHL.obj.Loop2200B, kind: 'Loop2200B' };
                        segmentPaths[i] = attachPath ? attachPath.concat(['TRN_InformationReceiverTraceIdentifier']) : undefined;
                    }
                }
                else if (currentHL.kind === 'Loop2000C') {
                    // Start Loop2200C
                    if (!currentHL.obj.Loop2200C) {
                        currentHL.obj.Loop2200C = {
                            TRN_ProviderofServiceTraceIdentifier: trnObj,
                            STC_ProviderStatusInformation: []
                        };
                        const attachPath = currentHL.path ? currentHL.path.concat(['Loop2200C']) : undefined;
                        if (attachPath) {
                            containerPaths.set(currentHL.obj.Loop2200C, attachPath);
                        }
                        currentSubLoop = { obj: currentHL.obj.Loop2200C, kind: 'Loop2200C' };
                        segmentPaths[i] = attachPath ? attachPath.concat(['TRN_ProviderofServiceTraceIdentifier']) : undefined;
                    }
                }
                else if (currentHL.kind === 'Loop2000D' || currentHL.kind === 'Loop2000E') {
                    // Start a Loop2200D or Loop2200E claim entry (array)
                    const loopKey = currentHL.kind === 'Loop2000D' ? 'Loop2200D' : 'Loop2200E';
                    const claimEntry = {
                        TRN_ClaimStatusTrackingNumber: trnObj,
                        STC_ClaimLevelStatusInformation: []
                    };
                    const attachPath = openLoop(currentHL.obj, currentHL.path, loopKey, claimEntry);
                    currentSubLoop = { obj: claimEntry, kind: 'Loop2200', parentKind: currentHL.kind === 'Loop2000D' ? 'D' : 'E' };
                    segmentPaths[i] = attachPath ? attachPath.concat(['TRN_ClaimStatusTrackingNumber']) : undefined;
                }
            }
            else {
                // 835 or generic TRN handling
                const schemaEntry = is835 && schema && schema['TRN'];
                const trnObj = schemaEntry ? buildSchemaSegment('TRN', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
                segmentPaths[i] = addSegmentToContainer('TRN', trnObj, schemaEntry || { keyPrefix: 'TRN' });
            }
        }
        else if (segmentId === 'STC') {
            // 277 Status - attaches to the currently open sub-loop context
            if (is277 && currentHL && currentSubLoop && schema277) {
                const stcObj = buildSchemaSegment('STC', elements.slice(1), schema277['STC']);
                if (currentSubLoop.kind === 'Loop2220') {
                    // Service-line status array
                    segmentPaths[i] = pushAt(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), 'STC_ServiceLineStatusInformation', stcObj);
                }
                else if (currentSubLoop.kind === 'Loop2200') {
                    // Claim-level status array
                    segmentPaths[i] = pushAt(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), 'STC_ClaimLevelStatusInformation', stcObj);
                }
                else if (currentSubLoop.kind === 'Loop2200B' || currentSubLoop.kind === 'Loop2200C') {
                    // Information Receiver or Provider status array
                    const stcKey = currentSubLoop.kind === 'Loop2200B' ? 'STC_InformationReceiverStatusInformation' : 'STC_ProviderStatusInformation';
                    segmentPaths[i] = pushAt(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), stcKey, stcObj);
                }
            }
        }
        else if (segmentId === 'DTP') {
            // 837 Date/Time dispatch (claim-level or service-line)
            if (is837 && currentSubLoop && schema837) {
                const dtpObj = buildSchemaSegment('DTP', elements.slice(1), schema837['DTP']);
                const qualifier = elements[1];
                if (currentSubLoop.kind === 'Loop2400') {
                    // Service-line date - always 472 (service date)
                    if (!currentSubLoop.obj.AllDTP) {
                        currentSubLoop.obj.AllDTP = {};
                    }
                    currentSubLoop.obj.AllDTP.DTP_Date_ServiceDate = dtpObj;
                    const basePath = containerPaths.get(currentSubLoop.obj);
                    if (basePath) {
                        segmentPaths[i] = basePath.concat(['AllDTP', 'DTP_Date_ServiceDate']);
                    }
                }
                else if (currentSubLoop.kind === 'Loop2300') {
                    // Claim-level date - qualifier-based dispatch
                    const dtpKey = schema837.dtpClaimQualifiers[qualifier];
                    if (dtpKey) {
                        if (!currentSubLoop.obj.AllDTP) {
                            currentSubLoop.obj.AllDTP = {};
                        }
                        currentSubLoop.obj.AllDTP[dtpKey] = dtpObj;
                        const basePath = containerPaths.get(currentSubLoop.obj);
                        if (basePath) {
                            segmentPaths[i] = basePath.concat(['AllDTP', dtpKey]);
                        }
                    }
                    else {
                        // Unknown qualifier - graceful degradation
                        if (!currentSubLoop.obj.AllDTP) {
                            currentSubLoop.obj.AllDTP = {};
                        }
                        const fallbackKey = `DTP_${qualifier}`;
                        currentSubLoop.obj.AllDTP[fallbackKey] = dtpObj;
                        const basePath = containerPaths.get(currentSubLoop.obj);
                        if (basePath) {
                            segmentPaths[i] = basePath.concat(['AllDTP', fallbackKey]);
                        }
                    }
                }
            }
            else if (is277 && currentSubLoop && schema277) {
                // 277 Date/Time - original behavior
                const dtpObj = buildSchemaSegment('DTP', elements.slice(1), schema277['DTP']);
                if (currentSubLoop.kind === 'Loop2220') {
                    // Service-line date
                    segmentPaths[i] = setAt(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), 'DTP_ServiceLineDate', dtpObj);
                }
                else if (currentSubLoop.kind === 'Loop2200') {
                    // Claim service date
                    segmentPaths[i] = setAt(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), 'DTP_ClaimServiceDate', dtpObj);
                }
            }
        }
        else if (segmentId === 'NM1') {
            // 837 NM1 dispatch - context-sensitive, creates sub-loops with wrapper/path tracking
            if (is837 && schema837) {
                const nm1Qual = elements[1];
                const contextKey = currentHL ? currentHL.kind : 'null';
                const contexts = schema837.nm1Contexts[contextKey];
                const ctx = contexts ? contexts[nm1Qual] : null;
                if (ctx && schema837['NM1']) {
                    // Build the NM1 object
                    const nm1Obj = buildSchemaSegment('NM1', elements.slice(1), schema837['NM1']);
                    // Determine the container and path for this sub-loop
                    let container = currentHL ? currentHL.obj : currentTransaction;
                    let containerPath = currentHL ? currentHL.path : (currentTransaction ? containerPaths.get(currentTransaction) : undefined);
                    if (container && containerPath) {
                        // Create or reuse the wrapper if needed
                        let targetObj;
                        let targetPath;
                        if (ctx.wrapper) {
                            // Wrapped context (AllNM1)
                            if (!container[ctx.wrapper]) {
                                container[ctx.wrapper] = {};
                            }
                            const wrapperPath = containerPath.concat([ctx.wrapper]);
                            // Create the loop object
                            if (!container[ctx.wrapper][ctx.loopKey]) {
                                container[ctx.wrapper][ctx.loopKey] = {};
                            }
                            targetObj = container[ctx.wrapper][ctx.loopKey];
                            targetPath = wrapperPath.concat([ctx.loopKey]);
                        }
                        else {
                            // Unwrapped context (Loop2010CA under Loop2000C)
                            if (!container[ctx.loopKey]) {
                                container[ctx.loopKey] = {};
                            }
                            targetObj = container[ctx.loopKey];
                            targetPath = containerPath.concat([ctx.loopKey]);
                        }
                        // Attach the NM1
                        targetObj[ctx.nm1Field] = nm1Obj;
                        const finalPath = targetPath.concat([ctx.nm1Field]);
                        // Register this loop for N3/N4/PER/REF/DMG attachment
                        if (!containerPaths.has(targetObj)) {
                            containerPaths.set(targetObj, targetPath);
                        }
                        current837NM1Loop = { obj: targetObj, path: targetPath, ctx };
                        segmentPaths[i] = finalPath;
                    }
                }
                else {
                    // Unknown qualifier or missing context - graceful degradation
                    const nm1Obj = buildSchemaSegment('NM1', elements.slice(1), schema837['NM1']);
                    const obj = buildPositionalKeys(elements.slice(1));
                    segmentPaths[i] = addSegmentToContainer('NM1', obj, { keyPrefix: 'NM1' });
                }
            }
            else if (is277 && currentHL && schema277) {
                // 277 NM1 dispatch - attaches to Loop2100X wrapper under currentHL
                const nm1Obj = buildSchemaSegment('NM1', elements.slice(1), schema277['NM1']);
                const loopLetter = currentHL.kind.slice(-1); // 'A', 'B', 'C', 'D', 'E'
                const loop2100Key = `Loop2100${loopLetter}`;
                const nm1Key = schema277.nm1ByLevel[currentHL.kind];
                if (nm1Key) {
                    // For 277, create Loop2100X wrapper if needed and attach NM1
                    if (!currentHL.obj[loop2100Key]) {
                        currentHL.obj[loop2100Key] = {};
                    }
                    currentHL.obj[loop2100Key][nm1Key] = nm1Obj;
                    const basePath = currentHL.path;
                    if (basePath) {
                        segmentPaths[i] = basePath.concat([loop2100Key, nm1Key]);
                    }
                }
            }
            else {
                // 835 or generic handling - use existing qualifier-based dispatch
                const schemaEntry = is835 && schema && schema['NM1'];
                dispatchQualifierSegment('NM1', elements, schemaEntry, i);
            }
        }
        else if (segmentId === 'PER') {
            // 837 PER - attaches under the most recent NM1 context if array field, else single
            if (is837 && current837NM1Loop && current837NM1Loop.ctx && current837NM1Loop.ctx.perField) {
                const perObj = schema837 && schema837['PER'] ? buildSchemaSegment('PER', elements.slice(1), schema837['PER']) : buildPositionalKeys(elements.slice(1));
                if (current837NM1Loop.ctx.perArray) {
                    // Array field - push to array
                    segmentPaths[i] = pushAt(current837NM1Loop.obj, current837NM1Loop.path, current837NM1Loop.ctx.perField, perObj);
                }
                else {
                    // Single field
                    segmentPaths[i] = setAt(current837NM1Loop.obj, current837NM1Loop.path, current837NM1Loop.ctx.perField, perObj);
                }
            }
            else if (is277 && currentHL && currentHL.kind === 'Loop2000A' && schema277) {
                // 277 PER for billing provider
                const perObj = buildSchemaSegment('PER', elements.slice(1), schema277['PER']);
                if (!currentHL.obj.Loop2100A) {
                    currentHL.obj.Loop2100A = {};
                }
                currentHL.obj.Loop2100A.PER_PayerContactInformation = perObj;
                const basePath = currentHL.path;
                if (basePath) {
                    segmentPaths[i] = basePath.concat(['Loop2100A', 'PER_PayerContactInformation']);
                }
            }
            else {
                // 835 or generic PER handling - use qualifier-based dispatch
                const schemaEntry = is835 && schema && schema['PER'];
                dispatchQualifierSegment('PER', elements, schemaEntry, i);
            }
        }
        else if (segmentId === 'REF') {
            // 837 REF - attaches under the most recent NM1 context using context's refQualifiers
            if (is837 && current837NM1Loop && current837NM1Loop.ctx) {
                const qualifier = elements[1];
                const refQualifiers = current837NM1Loop.ctx.refQualifiers || {};
                const refKey = refQualifiers[qualifier];
                if (refKey) {
                    const refObj = schema837 && schema837['REF'] ? buildSchemaSegment('REF', elements.slice(1), schema837['REF']) : buildPositionalKeys(elements.slice(1));
                    if (!current837NM1Loop.obj.AllREF) {
                        current837NM1Loop.obj.AllREF = {};
                    }
                    current837NM1Loop.obj.AllREF[refKey] = refObj;
                    if (current837NM1Loop.path) {
                        segmentPaths[i] = current837NM1Loop.path.concat(['AllREF', refKey]);
                    }
                }
                else {
                    // Unknown qualifier - graceful degradation
                    const refObj = buildPositionalKeys(elements.slice(1));
                    if (!current837NM1Loop.obj.AllREF) {
                        current837NM1Loop.obj.AllREF = {};
                    }
                    const fallbackKey = `REF_${qualifier}`;
                    current837NM1Loop.obj.AllREF[fallbackKey] = refObj;
                    if (current837NM1Loop.path) {
                        segmentPaths[i] = current837NM1Loop.path.concat(['AllREF', fallbackKey]);
                    }
                }
            }
            else if (is277 && currentSubLoop && schema277) {
                // 277 REF dispatch - original behavior
                const refObj = buildSchemaSegment('REF', elements.slice(1), schema277['REF']);
                const qualifier = elements[1];
                if (currentSubLoop.kind === 'Loop2220') {
                    // Service-line reference
                    currentSubLoop.obj.REF_ServiceLineItemIdentification = refObj;
                    const basePath = containerPaths.get(currentSubLoop.obj);
                    if (basePath) {
                        segmentPaths[i] = basePath.concat(['REF_ServiceLineItemIdentification']);
                    }
                }
                else if (currentSubLoop.kind === 'Loop2200') {
                    // Claim-level reference - qualifier-based dispatch
                    const refKey = schema277.refClaimQualifiers[qualifier];
                    if (refKey) {
                        if (!currentSubLoop.obj.AllREF) {
                            currentSubLoop.obj.AllREF = {};
                        }
                        currentSubLoop.obj.AllREF[refKey] = refObj;
                        const basePath = containerPaths.get(currentSubLoop.obj);
                        if (basePath) {
                            segmentPaths[i] = basePath.concat(['AllREF', refKey]);
                        }
                    }
                    else {
                        // Unknown qualifier - graceful degradation: store as positional
                        const refPositional = buildPositionalKeys(elements.slice(1));
                        if (!currentSubLoop.obj.AllREF) {
                            currentSubLoop.obj.AllREF = {};
                        }
                        const fallbackKey = `REF_${qualifier}`;
                        currentSubLoop.obj.AllREF[fallbackKey] = refPositional;
                        const basePath = containerPaths.get(currentSubLoop.obj);
                        if (basePath) {
                            segmentPaths[i] = basePath.concat(['AllREF', fallbackKey]);
                        }
                    }
                }
            }
            else {
                // 835 REF dispatch
                const contextSchemaKey = currentLoop2110 ? 'REF_SERVICE' : currentLoop2100 ? 'REF_CLAIM' : 'REF';
                const schemaEntry = is835 && schema && schema[contextSchemaKey];
                dispatchQualifierSegment('REF', elements, schemaEntry, i);
            }
        }
        else if (segmentId === 'SVC') {
            // 835 or 277 SVC dispatch
            if (is835) {
                // Existing 835 behavior
                const schemaEntry = is835 && schema && schema['SVC'];
                const svcObj = schemaEntry ? buildSchemaSegment('SVC', elements.slice(1), schemaEntry) : buildPositionalKeys(elements.slice(1));
                if (currentLoop2100) {
                    currentLoop2110 = {
                        SVC_ServicePaymentInformation: svcObj
                    };
                    const attachPath = openLoop(currentLoop2100, containerPaths.get(currentLoop2100), 'Loop2110', currentLoop2110);
                    segmentPaths[i] = attachPath ? attachPath.concat(['SVC_ServicePaymentInformation']) : undefined;
                }
                else {
                    currentLoop2110 = null;
                }
            }
            else if (is277 && currentSubLoop && currentSubLoop.kind === 'Loop2200' && schema277) {
                // 277 service-line start
                const svcObj = buildSchemaSegment('SVC', elements.slice(1), schema277['SVC']);
                const loopKey = currentSubLoop.parentKind === 'D' ? 'Loop2220D' : 'Loop2220E';
                const serviceLineEntry = {
                    SVC_ServiceLineInformation: svcObj,
                    STC_ServiceLineStatusInformation: []
                };
                const attachPath = openLoop(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), loopKey, serviceLineEntry);
                if (attachPath) {
                    segmentPaths[i] = attachPath.concat(['SVC_ServiceLineInformation']);
                    currentSubLoop = { obj: serviceLineEntry, kind: 'Loop2220' };
                }
            }
        }
        else if (segmentId === 'PRV') {
            // 837 Provider Specialty Information
            if (is837 && currentHL && currentHL.kind === 'Loop2000A' && schema837) {
                const prvObj = buildSchemaSegment('PRV', elements.slice(1), schema837['PRV']);
                segmentPaths[i] = setAt(currentHL.obj, currentHL.path, 'PRV_BillingProviderSpecialtyInformation', prvObj);
            }
        }
        else if (segmentId === 'SBR') {
            // 837 Subscriber Information
            if (is837 && currentHL && currentHL.kind === 'Loop2000B' && schema837) {
                const sbrObj = buildSchemaSegment('SBR', elements.slice(1), schema837['SBR']);
                segmentPaths[i] = setAt(currentHL.obj, currentHL.path, 'SBR_SubscriberInformation', sbrObj);
            }
        }
        else if (segmentId === 'PAT') {
            // 837 Patient Information
            if (is837 && currentHL && schema837) {
                const patObj = buildSchemaSegment('PAT', elements.slice(1), schema837['PAT']);
                segmentPaths[i] = setAt(currentHL.obj, currentHL.path, 'PAT_PatientInformation', patObj);
            }
        }
        else if (segmentId === 'DMG') {
            // 837 Demographic Information - attaches under the most recent NM1 context
            if (is837 && current837NM1Loop && current837NM1Loop.ctx && current837NM1Loop.ctx.dmgField && schema837) {
                const dmgObj = buildSchemaSegment('DMG', elements.slice(1), schema837['DMG']);
                segmentPaths[i] = setAt(current837NM1Loop.obj, current837NM1Loop.path, current837NM1Loop.ctx.dmgField, dmgObj);
            }
        }
        else if (segmentId === 'CLM') {
            // 837 Claim Information
            if (is837 && currentHL && currentHL.kind === 'Loop2000B' && schema837) {
                // Claims attach under Loop2000B (or Loop2000C if patient-specific)
                let claimParent = currentHL.obj;
                let claimParentPath = currentHL.path;
                // If there's a Loop2000C (patient), claims go there instead
                // For this simplified pass, we'll attach under the current HL
                // In practice, you'd check if Loop2000C exists and use its path
                const clmObj = buildSchemaSegment('CLM', elements.slice(1), schema837['CLM']);
                const newClaim = { CLM_ClaimInformation: clmObj };
                const attachPath = openLoop(claimParent, claimParentPath, 'Loop2300', newClaim);
                if (attachPath) {
                    segmentPaths[i] = attachPath.concat(['CLM_ClaimInformation']);
                    currentSubLoop = { obj: newClaim, kind: 'Loop2300' };
                    current837NM1Loop = null;
                }
            }
            else if (is837 && currentHL && currentHL.kind === 'Loop2000C' && schema837) {
                // Claims under Loop2000C (patient)
                const clmObj = buildSchemaSegment('CLM', elements.slice(1), schema837['CLM']);
                const newClaim = { CLM_ClaimInformation: clmObj };
                const attachPath = openLoop(currentHL.obj, currentHL.path, 'Loop2300', newClaim);
                if (attachPath) {
                    segmentPaths[i] = attachPath.concat(['CLM_ClaimInformation']);
                    currentSubLoop = { obj: newClaim, kind: 'Loop2300' };
                    current837NM1Loop = null;
                }
            }
        }
        else if (segmentId === 'HI') {
            // 837 Health Care Code Information - simplified for this pass
            // First HI under a claim becomes HI_HealthCareDiagnosisCode
            // Additional HIs push into HI_ConditionInformation array
            if (is837 && currentSubLoop && currentSubLoop.kind === 'Loop2300' && schema837) {
                const hiObj = buildSchemaSegment('HI', elements.slice(1), schema837['HI']);
                if (!currentSubLoop.obj.AllHI) {
                    // First HI
                    currentSubLoop.obj.AllHI = { HI_HealthCareDiagnosisCode: hiObj };
                    const basePath = containerPaths.get(currentSubLoop.obj);
                    if (basePath) {
                        segmentPaths[i] = basePath.concat(['AllHI', 'HI_HealthCareDiagnosisCode']);
                    }
                }
                else {
                    // Subsequent HIs go to condition information array
                    if (!currentSubLoop.obj.AllHI.HI_ConditionInformation) {
                        currentSubLoop.obj.AllHI.HI_ConditionInformation = [];
                    }
                    currentSubLoop.obj.AllHI.HI_ConditionInformation.push(hiObj);
                    const basePath = containerPaths.get(currentSubLoop.obj);
                    if (basePath) {
                        segmentPaths[i] = basePath.concat(['AllHI', 'HI_ConditionInformation', currentSubLoop.obj.AllHI.HI_ConditionInformation.length - 1]);
                    }
                }
            }
        }
        else if (segmentId === 'SV1') {
            // 837 Professional Service - attaches under Loop2400 service line
            if (is837 && currentSubLoop && currentSubLoop.kind === 'Loop2400' && schema837) {
                const sv1Obj = buildSchemaSegment('SV1', elements.slice(1), schema837['SV1']);
                segmentPaths[i] = setAt(currentSubLoop.obj, containerPaths.get(currentSubLoop.obj), 'SV1_ProfessionalService', sv1Obj);
            }
        }
        else {
            // Generic segment handling
            const schemaEntry = is835 && schema && schema[segmentId];
            if (schemaEntry && schemaEntry.qualifiers) {
                // Qualifier-based segment
                dispatchQualifierSegment(segmentId, elements, schemaEntry, i);
            }
            else if (schemaEntry) {
                // Non-qualifier schema segment
                const obj = buildSchemaSegment(segmentId, elements.slice(1), schemaEntry);
                segmentPaths[i] = addSegmentToContainer(segmentId, obj, schemaEntry);
            }
            else {
                // No schema - use positional keys
                const obj = buildPositionalKeys(elements.slice(1));
                segmentPaths[i] = addSegmentToContainer(segmentId, obj, { keyPrefix: segmentId });
            }
        }
    }
    // Key order is what the JSON and Tree views render, so hand the envelope back
    // in the order the interchange itself reads: header, groups, trailers. ISA is
    // only discovered partway through the loop, so left alone it lands last.
    const ordered = {};
    for (const key of ['SegmentDelimiter', 'DataElementDelimiter', 'ISA', 'Groups', 'IEATrailers']) {
        if (key in envelope)
            ordered[key] = envelope[key];
    }
    for (const key of Object.keys(envelope)) {
        if (!(key in ordered))
            ordered[key] = envelope[key];
    }
    return { envelope: ordered, segmentPaths, segmentSchemaKind };
}
/**
 * Convert EDI text to JSON structure
 * @param text - Raw EDI text
 * @returns Array containing single envelope object (for backward compatibility)
 */
function ediToJson(text) {
    return [parseWithPaths(text).envelope];
}
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ediToJson, parseWithPaths };
}
