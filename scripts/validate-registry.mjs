#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const PROTOCOL = "touched.page/site-rules/v1";
const MAX_PACK_BYTES = 512 * 1024;
const MAX_RULES_PER_PACK = 100;
const MAX_HOSTS_PER_RULE = 20;
const MAX_EXTRACTOR_STEPS = 12;
const MAX_REGEX_LENGTH = 200;
const VALID_CATEGORIES = new Set(["game", "book", "video", "music", "other"]);
const VALID_EXTERNAL_ID_FROM = new Set(["path", "query", "selector", "meta"]);
const VALID_BADGE_ICONS = new Set(["steam", "bangumi", "douban", "bilibili", "vndb", "tmdb", "qidian", "weread", "dlsite", "fanza", "spotify", "netease", "game", "film", "book", "music", "globe"]);
const ALLOWED_BADGE_KEYS = new Set(["label", "bg", "fg", "icon"]);
const BADGE_LABEL_RE = /^[A-Za-z0-9.+]{1,3}(?![\s\S])/;
const BADGE_HEX_RE = /^#[0-9A-Fa-f]{6}(?![\s\S])/;
const ID_RE = /^[a-z0-9][a-z0-9._-]{0,99}(?![\s\S])/i;
const NS_RE = /^[a-z0-9][a-z0-9_-]{0,59}(?![\s\S])/i;
const GITHUB_REPO_RE = /^https:\/\/github\.com\/([A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?)\/([A-Za-z0-9._-]+)$/;
const REMOTE_JS_RE = /(?:^|\s|["'`])(?:javascript:|data:text\/javascript|<script\b|\beval\s*\(|\bnew\s+Function\b)/i;

function quantifierAt(pattern, start) {
  const token = pattern[start];
  if (token === "+" || token === "*") return { length: 1, repeats: true, unbounded: true, variable: true, max: 0 };
  if (token === "?") return { length: 1, repeats: false, unbounded: false, variable: true, max: 1 };
  if (token !== "{") return undefined;
  const match = /^\{(\d+)(?:,(\d*))?\}/.exec(pattern.slice(start));
  if (!match) return undefined;
  const unbounded = match[2] === "";
  const max = Number(match[2] ?? match[1]);
  return { length: match[0].length, repeats: unbounded || max > 1, unbounded, variable: unbounded || max !== Number(match[1]), max };
}

function disjointLiteralPrefixes(branches) {
  const prefixes = [];
  for (const branch of branches) {
    const prefix = /^[-A-Za-z0-9_/:]+/.exec(branch)?.[0];
    if (!prefix || prefixes.some(other => prefix.startsWith(other) || other.startsWith(prefix))) return false;
    prefixes.push(prefix);
  }
  return true;
}

function validateSafeRegex(pattern) {
  if (typeof pattern !== "string" || !pattern || pattern.length > MAX_REGEX_LENGTH) return "invalid regex length";
  const groups = [];
  let inClass = false;
  let wildcardEnd = -1;
  let variableRepeats = 0;
  let backtrackingChoices = 0;
  for (let i = 0; i < pattern.length; i += 1) {
    const token = pattern[i];
    const current = groups.at(-1);
    if (token === "\\") {
      if (!inClass && /^(?:[1-9]|k<)/.test(pattern.slice(i + 1))) return "regex backreferences are disallowed";
      i += 1;
      continue;
    }
    if (inClass) { if (token === "]") inClass = false; continue; }
    if (token === "[") { inClass = true; continue; }
    if (token === "(") {
      const prefix = /^\(\?(?::|[=!]|<[=!]|<[^>]+>)/.exec(pattern.slice(i));
      groups.push({ branchStart: i + (prefix?.[0].length ?? 1), branches: [], hasQuantifier: false, hasNestedAlternation: false });
      if (prefix) i += prefix[0].length - 1;
      continue;
    }
    if (token === "|") {
      backtrackingChoices += 1;
      if (current) { current.branches.push(pattern.slice(current.branchStart, i)); current.branchStart = i + 1; }
      continue;
    }
    if (token === ")" && current) {
      groups.pop();
      const next = quantifierAt(pattern, i + 1);
      if (next?.repeats) {
        if (current.hasQuantifier) return "nested regex quantifiers are disallowed";
        if (current.hasNestedAlternation || (current.branches.length && !disjointLiteralPrefixes([...current.branches, pattern.slice(current.branchStart, i)]))) {
          return "overlapping repeated regex alternatives are disallowed";
        }
      }
      const parent = groups.at(-1);
      if (parent) {
        parent.hasQuantifier ||= current.hasQuantifier;
        parent.hasNestedAlternation ||= current.hasNestedAlternation || current.branches.length > 0;
      }
      continue;
    }
    if (token === ".") {
      const next = quantifierAt(pattern, i + 1);
      if (next?.unbounded) {
        if (wildcardEnd === i) return "consecutive unbounded wildcards are disallowed";
        wildcardEnd = i + 1 + next.length;
        if (pattern[wildcardEnd] === "?") wildcardEnd += 1;
      }
    }
    const q = quantifierAt(pattern, i);
    if (q) {
      if (current) current.hasQuantifier = true;
      if (q.variable && q.repeats) variableRepeats += 1;
      if (q.variable && !q.repeats) backtrackingChoices += 1;
      if (q.max > 4096 || variableRepeats > 2 || backtrackingChoices > 12) return "regex complexity exceeds safety limit";
      i += q.length - 1;
      if (pattern[i + 1] === "?") i += 1;
    }
  }
  if (backtrackingChoices > 12) return "regex complexity exceeds safety limit";
  try { new RegExp(pattern); } catch { return "invalid regex syntax"; }
  return null;
}

function isValidHost(host) {
  if (typeof host !== "string" || host === "*" || host === "<all_urls>") return false;
  const domain = host.startsWith("*.") ? host.slice(2) : host;
  if (!domain || domain.length > 253 || /\s/.test(domain)) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && /^[a-z]{2,63}$/i.test(labels.at(-1)) &&
    labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

function isSafeJsonLdPath(path) {
  return typeof path === "string" && path.length > 0 && path.length <= 200 && !/[^A-Za-z0-9_@$.[\]-]/.test(path) &&
    !path.split(/[.[\]]/).some(seg => ["__proto__", "constructor", "prototype"].includes(seg));
}

function validateSteps(steps, label, errors) {
  if (!Array.isArray(steps) || steps.length > MAX_EXTRACTOR_STEPS) { errors.push(`${label}: invalid steps array`); return; }
  for (let i = 0; i < steps.length; i += 1) {
    const step = steps[i];
    if (!step || typeof step !== "object" || (!step.selector && !step.jsonLdPath)) {
      errors.push(`${label}[${i}]: selector or jsonLdPath required`);
      continue;
    }
    if (step.jsonLdPath !== undefined && !isSafeJsonLdPath(step.jsonLdPath)) {
      errors.push(`${label}[${i}]: unsafe jsonLdPath`);
    }
    if (step.regex !== undefined) {
      const reason = validateSafeRegex(step.regex);
      if (reason) errors.push(`${label}[${i}].regex: ${reason}`);
    }
  }
}

function validateBadge(badge, prefix, errors) {
  if (badge === undefined) return;
  if (!badge || typeof badge !== "object" || Array.isArray(badge)) {
    errors.push(`${prefix}.badge: must be an object`);
    return;
  }
  for (const key of Object.keys(badge)) {
    if (!ALLOWED_BADGE_KEYS.has(key)) errors.push(`${prefix}.badge.${key}: unsupported badge key (remote icon URLs/SVG/HTML disallowed)`);
  }
  if (typeof badge.label !== "string" || !BADGE_LABEL_RE.test(badge.label)) {
    errors.push(`${prefix}.badge.label: must match /^[A-Za-z0-9.+]{1,3}$/`);
  }
  if (typeof badge.bg !== "string" || !BADGE_HEX_RE.test(badge.bg)) {
    errors.push(`${prefix}.badge.bg: must be a 6-digit hex color (#RRGGBB)`);
  }
  if (typeof badge.fg !== "string" || !BADGE_HEX_RE.test(badge.fg)) {
    errors.push(`${prefix}.badge.fg: must be a 6-digit hex color (#RRGGBB)`);
  }
  if (badge.icon !== undefined && (typeof badge.icon !== "string" || !VALID_BADGE_ICONS.has(badge.icon))) {
    errors.push(`${prefix}.badge.icon: must be an allowlisted built-in icon key`);
  }
}

function validateRemoteRulePack(rawText, expectedId, errors) {
  const byteLength = Buffer.byteLength(rawText, "utf8");
  if (byteLength > MAX_PACK_BYTES) {
    errors.push(`${expectedId}: pack exceeds 512 KB (${byteLength} bytes)`);
    return;
  }
  if (REMOTE_JS_RE.test(rawText)) {
    errors.push(`${expectedId}: remote JavaScript or eval patterns are forbidden`);
    return;
  }
  let pack;
  try { pack = JSON.parse(rawText); } catch {
    errors.push(`${expectedId}: invalid JSON payload`);
    return;
  }
  if (!pack || typeof pack !== "object" || Array.isArray(pack)) { errors.push(`${expectedId}: root must be object`); return; }
  if (pack.protocol !== PROTOCOL) errors.push(`${expectedId}: expected protocol ${PROTOCOL}`);
  if (pack.id !== expectedId) errors.push(`${expectedId}: remote pack.id (${pack.id}) must match registry id`);
  if (typeof pack.name !== "string" || !pack.name.trim()) errors.push(`${expectedId}: pack.name required`);
  if (typeof pack.version !== "string" || !pack.version.trim()) errors.push(`${expectedId}: pack.version required`);
  if (!Array.isArray(pack.rules) || pack.rules.length < 1 || pack.rules.length > MAX_RULES_PER_PACK) {
    errors.push(`${expectedId}: rules must have 1..${MAX_RULES_PER_PACK} entries`);
    return;
  }
  const ruleIds = new Set();
  for (const rule of pack.rules) {
    const prefix = `${expectedId}:${rule?.id ?? "?"}`;
    if (!rule || typeof rule !== "object") { errors.push(`${prefix}: invalid rule object`); continue; }
    if (typeof rule.id !== "string" || !ID_RE.test(rule.id)) errors.push(`${prefix}: invalid rule.id`);
    else if (ruleIds.has(rule.id)) errors.push(`${prefix}: duplicate rule.id`);
    else ruleIds.add(rule.id);
    if (typeof rule.namespace !== "string" || !NS_RE.test(rule.namespace)) errors.push(`${prefix}: invalid namespace`);
    if (!Array.isArray(rule.hosts) || rule.hosts.length < 1 || rule.hosts.length > MAX_HOSTS_PER_RULE || !rule.hosts.every(isValidHost)) {
      errors.push(`${prefix}: hosts must list concrete hostnames (no <all_urls> or bare *)`);
    }
    const pathErr = validateSafeRegex(rule.pathPattern);
    if (pathErr) errors.push(`${prefix}.pathPattern: ${pathErr}`);
    if (!VALID_CATEGORIES.has(rule.category)) errors.push(`${prefix}: invalid category`);
    if (rule.canonicalUrlTemplate !== undefined && !/^https?:\/\//.test(String(rule.canonicalUrlTemplate))) {
      errors.push(`${prefix}: canonicalUrlTemplate must start with http(s)://`);
    }
    validateBadge(rule.badge, prefix, errors);
    if (!rule.externalId || !VALID_EXTERNAL_ID_FROM.has(rule.externalId.from)) {
      errors.push(`${prefix}: invalid externalId.from`);
    } else if (rule.externalId.pattern !== undefined) {
      const extErr = validateSafeRegex(rule.externalId.pattern);
      if (extErr) errors.push(`${prefix}.externalId.pattern: ${extErr}`);
    }
    if (!rule.extract || !Array.isArray(rule.extract.title) || rule.extract.title.length < 1) {
      errors.push(`${prefix}: extract.title must be non-empty`);
    } else {
      for (const field of ["title", "originalTitle", "localizedTitles", "cover", "creator", "releaseYear", "subtype"]) {
        if (rule.extract[field] !== undefined) validateSteps(rule.extract[field], `${prefix}.extract.${field}`, errors);
      }
    }
  }
}

async function main() {
  const offline = process.argv.includes("--offline");
  const registryPath = resolve("registry.json");
  const registry = JSON.parse(readFileSync(registryPath, "utf8"));
  const errors = [];

  if (!registry || typeof registry !== "object" || Array.isArray(registry)) {
    throw new Error("registry.json root must be an object");
  }
  if (registry.schema_version !== 1) errors.push("schema_version must equal 1");
  if (!Array.isArray(registry.packs) || registry.packs.length === 0) errors.push("packs must be a non-empty array");

  const seenIds = new Set();
  for (const [idx, entry] of (registry.packs ?? []).entries()) {
    const label = `packs[${idx}](${entry?.id ?? "?"})`;
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) { errors.push(`${label}: must be object`); continue; }
    if (typeof entry.id !== "string" || !ID_RE.test(entry.id)) errors.push(`${label}: invalid id`);
    else if (seenIds.has(entry.id)) errors.push(`${label}: duplicate id`);
    else seenIds.add(entry.id);
    for (const key of ["name", "description", "author", "license"]) {
      if (typeof entry[key] !== "string" || !entry[key].trim()) errors.push(`${label}: ${key} is required`);
    }
    if (typeof entry.repository !== "string" || !GITHUB_REPO_RE.test(entry.repository)) {
      errors.push(`${label}: repository must match https://github.com/<owner>/<repo>`);
    }
    let parsedUrl;
    try { parsedUrl = new URL(entry.packUrl); } catch { parsedUrl = null; }
    if (!parsedUrl || parsedUrl.protocol !== "https:" || parsedUrl.username || parsedUrl.password) {
      errors.push(`${label}: packUrl must be a clean HTTPS URL`);
    }
    if (!Array.isArray(entry.sites) || entry.sites.length === 0 || !entry.sites.every(s => typeof s === "string" && s.trim())) {
      errors.push(`${label}: sites must be a non-empty string array`);
    }
    if (!Array.isArray(entry.categories) || entry.categories.length === 0 || !entry.categories.every(c => VALID_CATEGORIES.has(c))) {
      errors.push(`${label}: categories must contain valid work categories`);
    }
    if (!Array.isArray(entry.tags) || !entry.tags.every(t => typeof t === "string" && t.trim())) {
      errors.push(`${label}: tags must be an array of strings`);
    }

    if (!offline && parsedUrl?.protocol === "https:") {
      const res = await fetch(parsedUrl.href, { headers: { accept: "application/json" } });
      if (!res.ok) {
        errors.push(`${label}: failed to fetch packUrl (HTTP ${res.status})`);
      } else {
        const rawText = await res.text();
        validateRemoteRulePack(rawText, entry.id, errors);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[validate-registry] FAILED (${errors.length} error(s)):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }
  console.log(`[validate-registry] PASS (${registry.packs.length} pack(s) verified${offline ? ", offline schema mode" : ", remote rule packs validated"})`);
}

main().catch(err => {
  console.error("[validate-registry] Fatal error:", err);
  process.exit(1);
});
