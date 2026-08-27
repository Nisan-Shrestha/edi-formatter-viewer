/**
 * Business rules engine for EDI formatter claims view.
 * Lets users reclassify CAS (Claim Adjustment Segment) adjustment-group codes
 * based on custom reason-code mappings, e.g., treat reason codes 100, 187, 275
 * as group "PR" (Patient Responsibility) even if CAS01 says otherwise.
 *
 * Pure config load/save + evaluation; CRUD logic belongs in the UI layer.
 */

type RuleGroupCode = 'PR' | 'CO' | 'OA' | 'PI' | 'CR';

interface ReasonCodeGroupRule {
  id: string;
  type: 'reasonCodeAsGroup';
  name: string;
  enabled: boolean;
  reasonCodes: string[];
  targetGroup: RuleGroupCode;
}

type Rule = ReasonCodeGroupRule;

interface RulesConfig {
  version: 1;
  rules: Rule[];
}

const RULES_STORAGE_KEY = 'edi-formatter.rules.v1';

/**
 * Find the first rule that matches and its resulting group, or null if no match.
 * Private helper shared by effectiveAdjustmentGroup and resolveRuleOverride.
 */
function findRuleMatch(rules: Rule[], group: string, reasonCode: string): { rule: Rule; group: string } | null {
  for (const rule of rules) {
    if (!rule.enabled) continue;
    if (rule.type === 'reasonCodeAsGroup' && rule.reasonCodes.includes(reasonCode)) {
      return { rule, group: rule.targetGroup };
    }
  }
  return null;
}

/**
 * Evaluate all enabled rules in order. Return the first matched reclassification,
 * or the original group if no rules match.
 *
 * @param rules - List of rules to evaluate
 * @param group - Original CAS group code (e.g., 'CO')
 * @param reasonCode - CAS reason code (e.g., '100')
 * @returns Effective group code after rule evaluation
 */
function effectiveAdjustmentGroup(rules: Rule[], group: string, reasonCode: string): string {
  return findRuleMatch(rules, group, reasonCode)?.group ?? group;
}

/**
 * Determine if a rule override applies (a rule matched AND changed the group).
 * Returns null both when nothing matched AND when something matched but produced
 * the same group (no real override to disclose).
 *
 * @param rules - List of rules to evaluate
 * @param group - Original CAS group code (e.g., 'CO')
 * @param reasonCode - CAS reason code (e.g., '100')
 * @returns Override info (target group + rule name) if a real reclassification occurred, null otherwise
 */
function resolveRuleOverride(rules: Rule[], group: string, reasonCode: string): { targetGroup: string; ruleName: string } | null {
  const match = findRuleMatch(rules, group, reasonCode);
  if (!match || match.group === group) return null;
  return { targetGroup: match.group, ruleName: match.rule.name };
}

/**
 * Default rules configuration with a discoverable preset disabled by default.
 * Returns a fresh object on each call (safe for copying/mutating).
 */
function defaultRulesConfig(): RulesConfig {
  return {
    version: 1,
    rules: [
      {
        id: 'preset-pr-100-187-275',
        type: 'reasonCodeAsGroup',
        name: 'Patient responsibility codes (100, 187, 275)',
        enabled: false,
        reasonCodes: ['100', '187', '275'],
        targetGroup: 'PR'
      }
    ]
  };
}

/**
 * Load rules from localStorage. Guard against environments without localStorage (e.g., Node tests).
 * On first run (nothing stored), persist the default and return it.
 * On parse error or invalid structure, fall back to the default.
 *
 * @returns The loaded (or default) RulesConfig
 */
function loadRulesConfig(): RulesConfig {
  if (typeof localStorage === 'undefined') {
    return defaultRulesConfig();
  }

  let stored: string | null;
  try {
    stored = localStorage.getItem(RULES_STORAGE_KEY);
  } catch (e) {
    // localStorage exists but access throws (e.g. some private-browsing modes)
    return defaultRulesConfig();
  }
  if (stored === null) {
    // First run: persist the default so the preset is immediately visible.
    const config = defaultRulesConfig();
    saveRulesConfig(config);
    return config;
  }

  try {
    const parsed = JSON.parse(stored);
    // Validate structure: must be the current version with a rules array
    if (parsed && typeof parsed === 'object' && parsed.version === 1 && Array.isArray(parsed.rules)) {
      return parsed;
    }
  } catch (e) {
    // Ignore parse errors, fall through to default
  }

  // Invalid stored data: fall back to default (do not re-persist, let user decide)
  return defaultRulesConfig();
}

/**
 * Save rules to localStorage. Guard against environments without localStorage.
 *
 * @param config - The RulesConfig to persist
 */
function saveRulesConfig(config: RulesConfig): void {
  if (typeof localStorage === 'undefined') {
    return;
  }
  try {
    localStorage.setItem(RULES_STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    // Storage full or access blocked - rule changes just won't persist across reloads
  }
}

// Make functions available in browser/Node global scope
if (typeof globalThis !== 'undefined') {
  (globalThis as any).effectiveAdjustmentGroup = effectiveAdjustmentGroup;
  (globalThis as any).resolveRuleOverride = resolveRuleOverride;
}

// Export functions for use in the browser via script tag
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { effectiveAdjustmentGroup, resolveRuleOverride, defaultRulesConfig, loadRulesConfig, saveRulesConfig, RULES_STORAGE_KEY };
}
