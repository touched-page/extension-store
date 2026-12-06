<div align="center">

# touched-page / extension-store

Community directory of plain-JSON site capture rules for the [`touched.page` browser extension](https://github.com/touched-page/extension).

[![Validate Registry](https://github.com/touched-page/extension-store/actions/workflows/validate.yml/badge.svg)](https://github.com/touched-page/extension-store/actions/workflows/validate.yml) [![Rule Validator](https://img.shields.io/badge/validator-Try%20in%20Browser-059669)](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE)

English | [简体中文](./README.zh-CN.md) | [Rule Validator](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) | [Submit a Rule](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/en/work-detail-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/en/work-detail-light.png" />
  <img alt="Work page showing linked platform badges" src="https://touched-page.github.io/screenshots/en/work-detail-light.png" />
</picture>

---

## What This Repository Does

- **Add any media site**: Support regional book archives, indie game stores, anime trackers, music catalogs, or podcast sites without waiting for an extension release.
- **Plain JSON only**: Rule packs use CSS selectors, page metadata paths, and safe patterns—no remote JavaScript is ever allowed.
- **Automated safety checks**: Every pull request is checked automatically for valid schema, file size, explicit hostnames, safe regex patterns, and safe platform badges.
- **One-click install**: Once merged into [`registry.json`](./registry.json), every extension user can install your rule pack directly inside the extension.

## Quick Start: Submit a Rule Pack (3 Steps)

1. Write and test your JSON rule pack in the **[Browser Rule Validator](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator)**, then host it in a public GitHub repository.
2. Add an entry to [`registry.json`](./registry.json):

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

3. Validate locally and open a pull request:

```bash
node scripts/validate-registry.mjs
```

## Documentation

- Main site: [https://touched.page](https://touched.page)
- Extension & site-rule format guide: [Online Guide](https://touched-page.github.io/guide/extension)

## Ecosystem

| Repository | License | What it does | Docs |
| --- | --- | --- | --- |
| [`touched-page/touched-app`](https://github.com/touched-page/touched-app) | `AGPL-3.0` | Cross-platform `touched` app for Windows, macOS, Linux, Android, and iOS with offline reading, local game scanning, share-to-add, local poster export, and node switching | [App Guide](https://touched-page.github.io/guide/app) · [Releases](https://github.com/touched-page/touched-app/releases) |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | Self-hosted personal media library and blog with Docker, RSS, `touched.json`, and built-in MCP | [Self-Hosting](https://touched-page.github.io/guide/self-hosting) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | Cloudflare Worker for searching public catalogs and reading work details from pasted links | [1-Click Deploy](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | Optional Chrome and Edge extension for one-click saving and rating while browsing | [Extension Guide](https://touched-page.github.io/guide/extension) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | Customizable Vercel personal blog template and embeddable `<touched-work-card>` widget | [Frontend Guide](https://touched-page.github.io/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | Community directory of plain-JSON site capture rules for the browser extension | [Submit a Rule](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | Official MCP server connecting your library and taste profile to Claude, Cursor, and OpenCode | [MCP Guide](https://touched-page.github.io/guide/mcp) |
| [`touched-page/feedback`](https://github.com/touched-page/feedback) | — | Public bug reports, product feedback, and feature requests for `touched.page` | [Open Issue](https://github.com/touched-page/feedback/issues) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | Official website, guides, open protocol docs, and browser tools | [Docs](https://touched-page.github.io/) · [Playground](https://touched-page.github.io/guide/protocol#interactive-protocol-playground) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | Organization profile and repository directory | [Profile](https://github.com/touched-page) |

## License

Released under [Apache-2.0](./LICENSE) with [NOTICE](./NOTICE). See [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute.
