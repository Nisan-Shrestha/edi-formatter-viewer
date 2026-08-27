"use strict";
/**
 * Output renderers - pure functions that turn parsed EDI data into HTML strings.
 * No DOM access, no module state: every function takes data and returns markup.
 */
const HTML_ESCAPES = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
};
function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}
/**
 * X12 field keys arrive as "InterchangeSenderID_06": a camel-cased name plus the
 * element's position in the segment. Readers need both, but not with equal weight.
 */
function splitFieldKey(key) {
    const match = key.match(/^(.*?)_(\d{1,2})$/);
    return match ? { name: match[1], position: match[2] } : { name: key, position: '' };
}
/** "InterchangeSenderID" -> "Interchange Sender ID" */
function humanizeName(name) {
    return name
        .replace(/_/g, ' ')
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .trim();
}
/** Format an X12 monetary string for display: 2 decimals, grouped thousands. */
function formatAmount(value) {
    const n = parseFloat(String(value));
    if (!isFinite(n))
        return String(value ?? '');
    return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function amountHtml(value, extraClass = '') {
    const n = parseFloat(String(value));
    const negative = isFinite(n) && n < 0;
    const cls = ['amount', negative ? 'is-negative' : '', extraClass].filter(Boolean).join(' ');
    return `<span class="${cls}">${escapeHtml(formatAmount(value))}</span>`;
}
// Field-level accent colors, shared by the tree, claims, and input-overlay views.
function getHighlightClass(key, value) {
    if (!key || !value)
        return '';
    if (key === 'PatientControlNumber_01')
        return 'hl-account';
    if (['ClaimPaymentAmount_04', 'TotalClaimChargeAmount_03', 'LineItemChargeAmount_02', 'MonetaryAmount_03'].includes(key)) {
        return 'hl-amount';
    }
    if (key === 'ProcedureCode_02')
        return 'hl-code';
    if (key === 'CheckIssueorEFTEffectiveDate_16')
        return 'hl-date';
    if (key === 'CurrentTransactionTraceNumber_02')
        return 'hl-checknum';
    if (key.startsWith('ClaimAdjustmentGroupCode_')) {
        if (value === 'PR')
            return 'hl-group-pr';
        if (['CO', 'OA', 'PI', 'CR'].includes(value))
            return 'hl-group-other';
    }
    return '';
}
/* ------------------------------------------------------------------ *
 * Tree view
 * ------------------------------------------------------------------ */
function renderTreeView(envelope) {
    if (!envelope)
        return '<div class="tree-view"></div>';
    const segmentInfo = (id) => (typeof SEGMENT_INFO !== 'undefined' && id && SEGMENT_INFO[id]) ? SEGMENT_INFO[id] : null;
    /** A key like "CLP_ClaimPaymentInformation" names segment CLP. */
    const segmentIdOf = (key) => {
        if (!key)
            return null;
        const head = key.split('_')[0];
        return segmentInfo(head) ? head : null;
    };
    // data-path mirrors the JSON pointer that buildLineIndex() produces, so the
    // caret-to-output seek resolves against the tree with the same path string.
    const pathAttr = (path) => ` data-path="${escapeHtml(path.join('/'))}"`;
    const row = (depth, className, path, inner) => `<div class="tree-row ${className}" style="--depth:${depth}"${pathAttr(path)}>${inner}</div>`;
    const summary = (depth, className, path, title, inner) => `<summary class="tree-row ${className}" style="--depth:${depth}"${pathAttr(path)}` +
        `${title ? ` title="${escapeHtml(title)}"` : ''}>${inner}</summary>`;
    const labelHtml = (key) => {
        const { name, position } = splitFieldKey(key);
        const readable = humanizeName(name);
        const pos = position ? `<i class="tree-pos">${escapeHtml(position)}</i>` : '';
        // The name truncates rather than squeezing the value column; title recovers it.
        return `<span class="tree-label" title="${escapeHtml(readable)}">` +
            `<span class="tree-name">${escapeHtml(readable)}</span>${pos}</span>`;
    };
    /**
     * A one-line identity for an array entry, so a collapsed row says something
     * better than its index: the entry's leading segment plus its first value.
     */
    function previewOf(value) {
        if (!value || typeof value !== 'object' || Array.isArray(value))
            return '';
        const firstKey = Object.keys(value)[0];
        if (!firstKey)
            return '';
        const segId = segmentIdOf(firstKey) || humanizeName(splitFieldKey(firstKey).name);
        let firstValue = '';
        (function findValue(node, depth) {
            if (firstValue || depth > 3 || !node || typeof node !== 'object')
                return;
            for (const k of Object.keys(node)) {
                const v = node[k];
                if (v && typeof v === 'object')
                    findValue(v, depth + 1);
                else if (v !== '' && v !== undefined && v !== null) {
                    firstValue = String(v);
                    return;
                }
                if (firstValue)
                    return;
            }
        })(value, 0);
        const tail = firstValue ? ` <span class="tree-preview-value">${escapeHtml(firstValue)}</span>` : '';
        return `<span class="tree-preview">${escapeHtml(segId)}${tail}</span>`;
    }
    /**
     * Expand the parts of the tree that carry no choice: the top levels, and any
     * node with a single child (envelopes are mostly pass-through wrappers).
     */
    const shouldOpen = (value, depth) => depth < 2 || (Array.isArray(value) ? value.length === 1 : Object.keys(value).length <= 2);
    function renderNode(key, value, depth, ordinal, path) {
        if (value === null || value === undefined)
            return '';
        if (depth > 20)
            return '';
        // Leaf
        if (typeof value !== 'object') {
            const raw = String(value);
            const highlight = getHighlightClass(key || '', raw);
            const valueHtml = raw.trim() === ''
                ? '<span class="tree-value is-empty">blank</span>'
                : `<span class="tree-value${highlight ? ' ' + highlight : ''}">${escapeHtml(raw)}</span>`;
            return row(depth, 'is-leaf', path, (key ? labelHtml(key) : '') + valueHtml);
        }
        if (Array.isArray(value)) {
            const head = summary(depth, 'is-array', path, '', `${labelHtml(key || '')}<span class="tree-count">${value.length}</span>`);
            const children = value
                .map((item, i) => renderNode(null, item, depth + 1, i + 1, path.concat([i])))
                .join('');
            return `<details class="tree-node"${shouldOpen(value, depth) ? ' open' : ''}>${head}${children}</details>`;
        }
        const keys = Object.keys(value);
        if (keys.length === 0) {
            return row(depth, 'is-leaf', path, (key ? labelHtml(key) : '') + '<span class="tree-value is-empty">empty</span>');
        }
        const children = keys
            .map((childKey) => renderNode(childKey, value[childKey], depth + 1, null, path.concat([childKey])))
            .join('');
        // Array entry: an ordinal chip plus a preview of what is inside.
        if (ordinal !== null) {
            const head = summary(depth, 'is-entry', path, '', `<span class="tree-ordinal">${ordinal}</span>${previewOf(value)}`);
            return `<details class="tree-node"${shouldOpen(value, depth) ? ' open' : ''}>${head}${children}</details>`;
        }
        const segId = segmentIdOf(key);
        const info = segmentInfo(segId);
        let head;
        let description = '';
        if (segId && info) {
            const rest = key.slice(segId.length + 1);
            const name = rest ? `<span class="tree-seg-name">${escapeHtml(humanizeName(rest))}</span>` : '';
            head = summary(depth, 'is-segment', path, info, `<span class="tree-seg">${escapeHtml(segId)}</span>${name}`);
            // The description belongs to the expanded segment, not to the header row:
            // inline it would either clip or shove the row's own content off-screen.
            description = `<p class="tree-desc" style="--depth:${depth + 1}">${escapeHtml(info)}</p>`;
        }
        else {
            head = summary(depth, 'is-object', path, '', labelHtml(key || ''));
        }
        return `<details class="tree-node"${shouldOpen(value, depth) ? ' open' : ''}>${head}${description}${children}</details>`;
    }
    const body = Object.keys(envelope)
        .map((key) => renderNode(key, envelope[key], 0, null, [key]))
        .join('');
    return `<div class="tree-view">${body}</div>`;
}
/* ------------------------------------------------------------------ *
 * Validate view
 * ------------------------------------------------------------------ */
function renderValidateView(validationResults) {
    if (!validationResults || validationResults.length === 0) {
        return '<div class="validate-view"><div class="empty-state">Nothing to validate yet.</div></div>';
    }
    const passed = validationResults.filter((r) => r.pass).length;
    const total = validationResults.length;
    const allPass = passed === total;
    let html = '<div class="validate-view">';
    html += `<div class="validate-summary${allPass ? ' is-pass' : ' is-fail'}">` +
        `<span class="validate-summary-count">${passed}/${total}</span>` +
        `<span class="validate-summary-label">${allPass ? 'envelope checks passed' : 'envelope checks passed - see failures below'}</span>` +
        '</div>';
    for (const result of validationResults) {
        html += `<div class="validate-item ${result.pass ? 'validate-pass' : 'validate-fail'}">`;
        html += `<span class="validate-icon" aria-hidden="true">${result.pass ? '&#10003;' : '&#10007;'}</span>`;
        html += '<div class="validate-content">';
        html += `<div class="validate-label">${escapeHtml(result.label)}</div>`;
        html += `<div class="validate-detail">${escapeHtml(result.detail)}</div>`;
        html += '</div></div>';
    }
    return html + '</div>';
}
/* ------------------------------------------------------------------ *
 * Claims view (X12 835)
 * ------------------------------------------------------------------ */
const CLAIM_STATUS = {
    '1': 'Processed as Primary',
    '2': 'Processed as Secondary',
    '3': 'Processed as Tertiary',
    '4': 'Denied',
    '19': 'Processed as Primary, Forwarded to Additional Payer',
    '20': 'Processed as Secondary, Forwarded',
    '21': 'Processed as Tertiary, Forwarded',
    '22': 'Reversal of Previous Payment',
    '23': 'Not Our Claim, Forwarded',
    '25': 'Predetermination Pricing Only'
};
const ADJUSTMENT_GROUP = {
    PR: 'Patient Responsibility',
    CO: 'Contractual Obligation',
    OA: 'Other Adjustment',
    PI: 'Payer Initiated Reduction',
    CR: 'Correction/Reversal'
};
/** Denials and reversals need to stand out from the routine "processed" cases. */
function claimStatusTone(code) {
    if (code === '4')
        return 'is-denied';
    if (code === '22' || code === '23')
        return 'is-notice';
    return 'is-processed';
}
/**
 * A CAS segment carries one group code and up to six (reason, amount, quantity)
 * triples. Flatten it into one row per triple.
 */
function casAdjustments(casArray, rules = []) {
    if (!casArray || !Array.isArray(casArray))
        return [];
    const rows = [];
    for (const cas of casArray) {
        const group = cas['ClaimAdjustmentGroupCode_01'];
        for (let i = 0; i < 6; i++) {
            const reason = cas[`AdjustmentReasonCode_${String(i * 3 + 2).padStart(2, '0')}`];
            if (!reason)
                continue;
            rows.push({
                group,
                reason,
                amount: cas[`AdjustmentAmount_${String(i * 3 + 3).padStart(2, '0')}`],
                quantity: cas[`Quantity_${String(i * 3 + 4).padStart(2, '0')}`],
                effectiveGroup: effectiveAdjustmentGroup(rules, group, reason),
                ruleOverride: resolveRuleOverride(rules, group, reason)
            });
        }
    }
    return rows;
}
function sumAdjustments(casArrays, rules = []) {
    let pr = 0;
    let other = 0;
    for (const casArray of casArrays) {
        for (const row of casAdjustments(casArray, rules)) {
            const amount = parseFloat(row.amount);
            if (isNaN(amount))
                continue;
            if (row.effectiveGroup === 'PR')
                pr += amount;
            else
                other += amount;
        }
    }
    return { pr, other };
}
function renderAdjustmentTable(casArray, title, rules = []) {
    const rows = casAdjustments(casArray, rules);
    if (rows.length === 0)
        return '';
    let html = `<section class="adjustments"><h4 class="adjustments-title">${escapeHtml(title)}</h4>`;
    for (const { group, reason, amount, quantity, ruleOverride } of rows) {
        const groupClass = getHighlightClass('ClaimAdjustmentGroupCode_01', group);
        const groupTitle = ADJUSTMENT_GROUP[group] || group;
        const reasonTitle = REASON_CODES[reason] || '';
        const isHighlightReason = ['1', '2', '3'].includes(reason);
        let reasonHtml;
        const infoIcon = reasonTitle ? ' <span class="info-icon">ⓘ</span>' : '';
        if (isHighlightReason && reasonTitle) {
            reasonHtml = `<span class="adjustment-reason adjustment-reason-highlighted">Reason ${escapeHtml(reason)} - ${escapeHtml(reasonTitle)}</span>`;
        }
        else if (reasonTitle) {
            reasonHtml = `<span class="adjustment-reason" title="${escapeHtml(reasonTitle)}">Reason ${escapeHtml(reason)}${infoIcon}</span>`;
        }
        else {
            reasonHtml = `<span class="adjustment-reason">Reason ${escapeHtml(reason)}</span>`;
        }
        const ruleNoteHtml = ruleOverride
            ? ` <span class="adjustment-rule-note" title="Reclassified by custom rule: ${escapeHtml(ruleOverride.ruleName)}">→ treated as ${escapeHtml(ruleOverride.targetGroup)}</span>`
            : '';
        html += '<div class="adjustment-row">' +
            `<span class="adjustment-group ${groupClass}" title="${escapeHtml(groupTitle)}">${escapeHtml(group || '')}</span>` +
            ruleNoteHtml +
            reasonHtml +
            (quantity ? `<span class="adjustment-qty">&times;${escapeHtml(quantity)}</span>` : '<span class="adjustment-qty"></span>') +
            amountHtml(amount) +
            '</div>';
    }
    return html + '</section>';
}
function factRow(label, valueHtml) {
    return `<div class="fact"><dt>${escapeHtml(label)}</dt><dd>${valueHtml}</dd></div>`;
}
function figureHtml(label, valueHtml) {
    return `<span class="figure"><span class="figure-label">${escapeHtml(label)}</span>${valueHtml}</span>`;
}
function renderClaimsView(envelope, rules = []) {
    if (!envelope)
        return '<div class="claims-view"></div>';
    let claimsHtml = '';
    let claimCount = 0;
    let totalBilled = 0;
    let totalPaid = 0;
    let totalPatientResp = 0;
    let totalPr = 0;
    let totalOther = 0;
    const groups = Array.isArray(envelope.Groups) ? envelope.Groups : [];
    for (const group of groups) {
        for (const transaction of (Array.isArray(group.Transactions) ? group.Transactions : [])) {
            for (const loop2000 of (Array.isArray(transaction.Loop2000) ? transaction.Loop2000 : [])) {
                for (const claim of (Array.isArray(loop2000.Loop2100) ? loop2000.Loop2100 : [])) {
                    const clp = claim.CLP_ClaimPaymentInformation || {};
                    const claimNum = clp['PatientControlNumber_01'];
                    const statusCode = clp['ClaimStatusCode_02'];
                    const billed = clp['TotalClaimChargeAmount_03'];
                    const paid = clp['ClaimPaymentAmount_04'];
                    const patientResp = clp['PatientResponsibilityAmount_05'];
                    const payerClaimNum = clp['PayerClaimControlNumber_07'];
                    const filingCode = clp['ClaimFilingIndicatorCode_06'];
                    const services = Array.isArray(claim.Loop2110) ? claim.Loop2110 : [];
                    const claimCas = claim.CAS_ClaimsAdjustment;
                    const totals = sumAdjustments([claimCas, ...services.map((s) => s.CAS_ServiceAdjustment)], rules);
                    claimCount++;
                    totalBilled += parseFloat(billed) || 0;
                    totalPaid += parseFloat(paid) || 0;
                    totalPatientResp += parseFloat(patientResp) || 0;
                    totalPr += totals.pr;
                    totalOther += totals.other;
                    claimsHtml += '<details class="claim" open><summary class="claim-head">';
                    claimsHtml += '<span class="claim-title">';
                    claimsHtml += `<span class="claim-id">${escapeHtml(claimNum || 'Claim')}</span>`;
                    if (statusCode) {
                        const label = CLAIM_STATUS[statusCode] || `Status ${statusCode}`;
                        claimsHtml += `<span class="status-pill ${claimStatusTone(statusCode)}" title="CLP02 claim status code ${escapeHtml(statusCode)}">${escapeHtml(label)}</span>`;
                    }
                    claimsHtml += '</span>';
                    // PR and the remaining adjustments determine what the claim actually
                    // nets to, same as Paid does - they sit in the header, not buried below.
                    claimsHtml += '<span class="figures">';
                    if (billed)
                        claimsHtml += figureHtml('Billed', amountHtml(billed));
                    if (totals.pr)
                        claimsHtml += figureHtml('PR', amountHtml(totals.pr, 'is-pr'));
                    if (totals.other)
                        claimsHtml += figureHtml('Other adj', amountHtml(totals.other, 'is-other-adj'));
                    if (paid)
                        claimsHtml += figureHtml('Paid', amountHtml(paid, 'is-primary'));
                    claimsHtml += '</span></summary>';
                    claimsHtml += '<div class="claim-body">';
                    let facts = '';
                    if (payerClaimNum)
                        facts += factRow('Payer claim #', escapeHtml(payerClaimNum));
                    if (patientResp)
                        facts += factRow('Patient responsibility (CLP05)', amountHtml(patientResp));
                    if (filingCode)
                        facts += factRow('Filing indicator', escapeHtml(filingCode));
                    if (facts)
                        claimsHtml += `<dl class="facts">${facts}</dl>`;
                    claimsHtml += renderAdjustmentTable(claimCas, 'Claim adjustments', rules);
                    if (services.length > 0) {
                        claimsHtml += `<div class="service-lines"><h4 class="service-lines-title">Service lines<span class="tree-count">${services.length}</span></h4>`;
                        for (const service of services) {
                            const svc = service.SVC_ServicePaymentInformation || {};
                            const composite = svc['CompositeMedicalProcedureIdentifier_01'] || {};
                            const procCode = composite['ProcedureCode_02'];
                            const modifiers = [];
                            for (let j = 3; j <= 6; j++) {
                                const mod = composite[`ProcedureModifier_${String(j).padStart(2, '0')}`];
                                if (mod)
                                    modifiers.push(mod);
                            }
                            const lineBilled = svc['LineItemChargeAmount_02'];
                            const linePaid = svc['MonetaryAmount_03'];
                            const revenueCode = svc['RevenueCode_04'];
                            const units = svc['UnitsofServiceCount_07'];
                            claimsHtml += '<details class="service"><summary class="service-head">';
                            claimsHtml += '<span class="claim-title">';
                            claimsHtml += `<span class="proc-code">${escapeHtml(procCode || 'Line')}</span>`;
                            if (modifiers.length > 0) {
                                claimsHtml += `<span class="proc-modifiers" title="Procedure modifiers">${escapeHtml(modifiers.join(' '))}</span>`;
                            }
                            claimsHtml += '</span>';
                            const lineTotals = sumAdjustments([service.CAS_ServiceAdjustment], rules);
                            // Same principle as the claim header: PR and the other adjustments
                            // are what turned Billed into Paid, not a footnote to it.
                            claimsHtml += '<span class="figures">';
                            if (lineBilled)
                                claimsHtml += figureHtml('Billed', amountHtml(lineBilled));
                            if (lineTotals.pr)
                                claimsHtml += figureHtml('PR', amountHtml(lineTotals.pr, 'is-pr'));
                            if (lineTotals.other)
                                claimsHtml += figureHtml('Other adj', amountHtml(lineTotals.other, 'is-other-adj'));
                            if (linePaid)
                                claimsHtml += figureHtml('Paid', amountHtml(linePaid, 'is-primary'));
                            claimsHtml += '</span></summary>';
                            claimsHtml += '<div class="service-body">';
                            let serviceFacts = '';
                            if (units)
                                serviceFacts += factRow('Units', escapeHtml(units));
                            if (revenueCode)
                                serviceFacts += factRow('Revenue code', escapeHtml(revenueCode));
                            if (serviceFacts)
                                claimsHtml += `<dl class="facts">${serviceFacts}</dl>`;
                            claimsHtml += renderAdjustmentTable(service.CAS_ServiceAdjustment, 'Line adjustments', rules);
                            claimsHtml += '</div></details>';
                        }
                        claimsHtml += '</div>';
                    }
                    claimsHtml += '</div></details>';
                }
            }
        }
    }
    if (claimCount === 0) {
        return '<div class="claims-view"><div class="empty-state">No X12 835 claim data in this document. Claims appear here when the file contains CLP segments.</div></div>';
    }
    const summary = '<div class="remit-summary">' +
        `<div class="remit-stat"><span class="remit-label">Claims</span><span class="remit-value">${claimCount}</span></div>` +
        `<div class="remit-stat"><span class="remit-label">Billed</span><span class="remit-value">${escapeHtml(formatAmount(totalBilled))}</span></div>` +
        `<div class="remit-stat" title="All CAS adjustments, claim and service level"><span class="remit-label">Adjustments</span><span class="remit-value">${escapeHtml(formatAmount(totalPr + totalOther))}</span></div>` +
        `<div class="remit-stat" title="CLP05 across all claims"><span class="remit-label">Patient resp</span><span class="remit-value">${escapeHtml(formatAmount(totalPatientResp))}</span></div>` +
        `<div class="remit-stat is-primary"><span class="remit-label">Paid</span><span class="remit-value">${escapeHtml(formatAmount(totalPaid))}</span></div>` +
        '</div>';
    return `<div class="claims-view">${summary}<div class="claim-list">${claimsHtml}</div></div>`;
}
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { escapeHtml, getHighlightClass, formatAmount, renderTreeView, renderValidateView, renderClaimsView };
}
