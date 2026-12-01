<div align="center">

# touched-page / extension-store

**Community declarative site-rules registry for [`touched-page/extension`](https://github.com/touched-page/extension) — zero remote JavaScript, 10-line PR to add any media site.**

[![Validate Registry](https://github.com/touched-page/extension-store/actions/workflows/validate.yml/badge.svg)](https://github.com/touched-page/extension-store/actions/workflows/validate.yml) [![Protocol](https://img.shields.io/badge/protocol-site--rules%2Fv1-2563EB)](https://touched-page.github.io/guide/extension) [![License: MIT](https://img.shields.io/badge/license-MIT-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr)

English | [简体中文](./README.zh-CN.md) | [Rule Authoring Guide](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr)

</div>

---

## Why `extension-store` Exists

Cultural niches span hundreds of regional book archives, indie game stores, anime trackers, vinyl catalogs, and podcast directories—no core team should gatekeep which sites work with your Personal Media Library. `extension-store` decouples site coverage from extension releases: anyone can publish a declarative JSON pack and make it 1-click installable across `touched.page` and `touched-node`.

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
| **Safe JSON-LD paths** | Dot-paths only; forbids `__proto__`, `prototype`, and `constructor` |

## 4-Step PR Guide (Add Your Rule Pack in 10 Minutes)

1. **Author & test locally**: Write a `touched.page/site-rules/v1` JSON pack ([spec](https://touched-page.github.io/guide/extension)), import it in the extension **Site Rules** panel, and verify with **Test current page**.
2. **Host on GitHub**: Push the JSON pack to a public GitHub repo and copy its `https://raw.githubusercontent.com/...` URL.
3. **Add one entry to [`registry.json`](./registry.json)**:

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
  "license": "MIT",
  "version": "1.0.0"
}
```

4. **Run the validator locally and open a PR**:

```bash
node scripts/validate-registry.mjs
# Or schema-only without network fetch:
node scripts/validate-registry.mjs --offline
```

## Ecosystem

| Repository | Role | Docs |
| --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | Single-user self-hosted Personal Media Library, blog & open-protocol node (Docker + embedded PGlite / PostgreSQL) | [Self-Hosting](https://touched-page.github.io/guide/self-hosting) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | Zero-DB Vercel personal blog & library template + `<touched-work-card>` Web Component | [Frontend & Embeds](https://touched-page.github.io/guide/frontend) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | Chrome / Edge Manifest V3 1-click capture extension & 12-site starter rule pack | [Extension Guide](https://touched-page.github.io/guide/extension) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | Community declarative site-rules registry (`registry.json` + automated security validator) | [Submit Rule PR](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | Lightweight Android WebView thin-shell with `ACTION_SEND` share capture & zero-CORS native bridge | [Android Shell](https://touched-page.github.io/guide/android) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | Official website, manifesto, `touched.json v1` open protocol & bilingual developer docs | [Live Docs](https://touched-page.github.io/) |

## Contributing & License

Read [CONTRIBUTING.md](./CONTRIBUTING.md) or file a **Site Rule Request** issue. Released under the [MIT License](./LICENSE).
