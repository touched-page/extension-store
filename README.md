<div align="center">

# touched-page / extension-store

**Community declarative site-rules registry for the optional [`touched-page/extension`](https://github.com/touched-page/extension) companion — zero remote JavaScript, 10-line PR to extend coverage beyond the 84 verified authoritative sources & `v1.2.0` 12-site / 14-rule starter pack.**

[![Validate Registry](https://github.com/touched-page/extension-store/actions/workflows/validate.yml/badge.svg)](https://github.com/touched-page/extension-store/actions/workflows/validate.yml) [![Protocol](https://img.shields.io/badge/protocol-site--rules%2Fv1-2563EB)](https://touched-page.github.io/guide/extension) [![Rule Validator](https://img.shields.io/badge/validator-Try%20in%20Browser-059669)](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE)

English | [简体中文](./README.zh-CN.md) | [Interactive Rule Validator](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) | [PR Guide](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) | [Architecture](https://touched-page.github.io/guide/architecture)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/en/work-detail-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/en/work-detail-light.png" />
  <img alt="Official Simple Icons (Steam, Bangumi) and geometric VN circular badges across 84 verified sources" src="https://touched-page.github.io/screenshots/en/work-detail-light.png" />
</picture>

---

## Why `extension-store` Exists

Regional book archives, indie game stores, anime trackers, vinyl catalogs, and podcast directories number in the hundreds—no single team should decide which sites work with your Personal Media Library. While `/works/search` and `https://catalog.touched.page` already handle **84 verified authoritative sources** without installing an extension, `extension-store` lets the community expand 1-click capture and Cloudflare/login-walled browser extraction independently of extension releases: publish a pure declarative JSON pack once (complementing the official `v1.2.0` 12-site / 14-rule starter pack), and its safe `badge` powers official Simple Icons vectors and bold geometric monograms (`VN`, `ES`, `DL`) across every work page and library stage.

## Validation & Distribution Pipeline

```mermaid
flowchart LR
  Author["Contributor PR (+10 lines in registry.json)"] --> CI["GitHub Actions: validate-registry.mjs"]
  CI -- "Schema + ReDoS + 512KB + Zero-JS Check" --> Reg["registry.json on main"]
  Reg --> Ext["touched-page/extension Built-in Rule Store"]
  Ext -- "1-Click Install" --> Users["touched.page & touched-node Users"]
```

## Security Guarantees (Enforced Automatically on Every PR)

`scripts/validate-registry.mjs` fetches every remote `packUrl` in [`registry.json`](./registry.json) and rejects unsafe packs before merge:

| Guarantee | Enforced Limit |
| --- | --- |
| **Zero remote code** | Pure declarative JSON (`touched.page/site-rules/v1`); rejects `<script>`, `javascript:`, `eval(`, `new Function` |
| **Payload size** | Max `512 KB` (`524,288` UTF-8 bytes) per pack |
| **Rule budget** | `1` to `100` rules per pack, max `20` concrete hosts per rule |
| **Explicit hosts** | Rejects `<all_urls>` and bare `*` wildcards |
| **ReDoS protection** | Max `200`-char regexes; rejects nested quantifiers, backreferences, and overlapping repeated alternations |
| **Safe declarative `badge`** | Optional `{ label, bg, fg, icon? }`: 1–3 ASCII chars, 6-digit hex colors, 17 allowlisted icon keys; rejects raw `<svg>`, HTML, URLs, and unknown keys |
| **Safe JSON-LD paths** | Dot-paths only; forbids `__proto__`, `prototype`, and `constructor` |

## 4-Step PR Guide (Test in Browser -> Open PR in 2 Minutes)

1. **Check the pack in your browser**: Use the [Rule Pack Validator](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) to check the JSON, test a sample URL, and copy a draft `registry.json` entry. CI still checks the hosted pack.
2. **Host the JSON pack**: Push your `touched.page/site-rules/v1` pack to a public GitHub repo and copy its `https://raw.githubusercontent.com/...` URL.
3. **Append your entry to [`registry.json`](./registry.json)**:

```json
{
  "id": "my-community-pack",
  "name": "My Site Rules",
  "description": "One-click capture rules for Site A and Site B.",
  "author": "your-github-handle",
  "repository": "https://github.com/you/your-rules-repo",
  "packUrl": "https://raw.githubusercontent.com/you/your-rules-repo/main/rules.json",
  "sites": ["Site A", "Site B"],
  "categories": ["book", "game"],
  "tags": ["community"],
  "license": "Apache-2.0",
  "version": "1.0.0"
}
```

4. **Run the validator locally and open a PR**:

```bash
node scripts/validate-registry.mjs
# Schema-only without network fetch:
node scripts/validate-registry.mjs --offline
```

## Ecosystem

| Repository | License | Role | Docs & Tools |
| --- | --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | Single-user self-hosted Personal Media Library & blog (Reviews + Posts) with `/t/:id` topics, `/mcp`, embedded PGlite / PostgreSQL, and optional [`catalog-edge`](https://github.com/touched-page/catalog-edge) integration | [Self-Hosting](https://touched-page.github.io/guide/self-hosting) · [Architecture](https://touched-page.github.io/guide/architecture) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | Standalone Cloudflare Worker for 84-site SSRF-hardened URL metadata extraction (`/v1/extract`), keyless & CJK book federated search, and optional HMAC `catalogSig` signing (zero runtime deps) | [1-Click Deploy](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) · [Architecture](https://touched-page.github.io/guide/architecture) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | Optional Chrome / Edge (MV3) companion for Cloudflare/login-walled sites & 1-click capture while browsing (`84` verified sources + `v1.2.0` 12-site / 14-rule starter pack with safe circular badges) | [Extension Guide](https://touched-page.github.io/guide/extension) · [Rule Validator](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | `AGPL-3.0` | Lightweight Android thin-shell (`touched`) complementing Mobile PWA `/share` & [`catalog-edge`](https://github.com/touched-page/catalog-edge) with `ACTION_SEND`, zero-CORS on-device bridge & native Soft-Nav shell | [Android Shell](https://touched-page.github.io/guide/android) · [Preview APK](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | Zero-DB Vercel personal blog (`Me · Posts · Library`) & `<touched-work-card>` Web Component | [Frontend Guide](https://touched-page.github.io/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | Community declarative site-rules registry (`registry.json` + automated ReDoS/badge/schema validator) | [Submit Rule PR](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | Official Model Context Protocol (MCP) server (Remote Streamable HTTP `/mcp` + local `stdio` CLI) with 12 safe tools | [MCP Guide](https://touched-page.github.io/guide/mcp) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | Official site, manifesto, Open-Core architecture, `touched.json v1` playground & badge/rule validator | [Live Docs](https://touched-page.github.io/) · [Playground](https://touched-page.github.io/guide/protocol#interactive-protocol-playground) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | Organization profile, 9-repo ecosystem index & community standards | [EN Profile](https://github.com/touched-page) · [简体中文](https://github.com/touched-page/.github/blob/main/profile/README.zh-CN.md) |

## Contributing & License

Read [CONTRIBUTING.md](./CONTRIBUTING.md) or file a **Site Rule Request** issue. Released under the [Apache License 2.0](./LICENSE) with [NOTICE](./NOTICE).
