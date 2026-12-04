<div align="center">

# touched-page / extension-store

**可选伴侣扩展 [`touched-page/extension`](https://github.com/touched-page/extension) 的官方社区声明式规则商店——零远程 JavaScript，10 行 PR 在 84 个认证权威来源与 `v1.2.0` 12 站点 14 条入门规则之上继续扩展。**

[![Validate Registry](https://github.com/touched-page/extension-store/actions/workflows/validate.yml/badge.svg)](https://github.com/touched-page/extension-store/actions/workflows/validate.yml) [![Protocol](https://img.shields.io/badge/protocol-site--rules%2Fv1-2563EB)](https://touched-page.github.io/guide/extension) [![Rule Validator](https://img.shields.io/badge/validator-Try%20in%20Browser-059669)](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE)

[English](./README.md) | 简体中文 | [在线规则校验器](https://touched-page.github.io/zh/guide/extension#%E5%9C%A8%E7%BA%BF%E8%A7%84%E5%88%99%E5%8C%85%E6%A0%A1%E9%AA%8C%E4%B8%8E-url-%E6%B5%8B%E8%AF%95%E5%99%A8) | [提交流程](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99) | [系统架构](https://touched-page.github.io/zh/guide/architecture)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/zh/work-detail-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/zh/work-detail-light.png" />
  <img alt="由 site-rules/v1 与 84 个认证来源统一驱动的 Simple Icons 官方标与几何来源圆标" src="https://touched-page.github.io/screenshots/zh/work-detail-light.png" />
</picture>

---

## 为什么做 `extension-store`

垂直书站、影迷数据库、独立游戏库、黑胶目录与播客平台成百上千，任何核心团队都不该垄断「哪些网站能被一键收录」。`/works/search` 与 `https://catalog.touched.page` 已经免扩展覆盖 **84 个认证权威来源**；在此之上，`extension-store` 让社区能在官方 `v1.2.0` 12 站点 14 条入门规则之外独立扩展：发布一份纯声明式 JSON 规则包，全网可选伴侣扩展用户即可一键安装，其中的安全 `badge` 字段作为圆形徽标单一真源，在作品页与个人库统一呈现 Simple Icons 官方矢量标与饱满 `VN` 级几何字标。

## 校验与分发流程

```mermaid
flowchart LR
  Author["社区贡献者 PR (registry.json 追加 10 行)"] --> CI["GitHub Actions: validate-registry.mjs"]
  CI -- "Schema + ReDoS + 512KB + 零 JS 安全校验" --> Reg["main 分支 registry.json"]
  Reg --> Ext["touched-page/extension 内置社区规则商店"]
  Ext -- "一键安装更新" --> Users["touched.page 与 touched-node 全体用户"]
```

## 安全保障（每个 PR 自动强制校验）

`scripts/validate-registry.mjs` 会拉取 [`registry.json`](./registry.json) 中每条记录的远程 `packUrl` 并执行以下硬性检查：

| 安全边界 | 强制限制 |
| --- | --- |
| **零远程代码** | 仅允许纯声明式 JSON（`touched.page/site-rules/v1`），拦截 `<script>`、`javascript:`、`eval(`、`new Function` |
| **体积上限** | 单包 UTF-8 体积不超过 `512 KB`（`524,288` 字节） |
| **规则数量** | 单包 `1`–`100` 条规则，单条规则最多 `20` 个明确主机名 |
| **显式域名** | 禁止 `<all_urls>` 与裸 `*` 通配符 |
| **防 ReDoS 正则** | 单条正则不超过 `200` 字符，拦截嵌套量词、反向引用与重叠分支回溯 |
| **安全声明式 `badge`** | 可选 `{ label, bg, fg, icon? }`：1–3 位 ASCII、6 位十六进制色与 17 个白名单图标键；严禁原始 `<svg>`、HTML、URL 与未知字段 |
| **安全 JSON-LD 路径** | 仅支持安全点路径，禁止 `__proto__`、`prototype`、`constructor` |

## 4 步提交社区规则包（浏览器校验 → 2 分钟提 PR）

1. **在浏览器校验规则包**：用[规则包校验器](https://touched-page.github.io/zh/guide/extension#%E5%9C%A8%E7%BA%BF%E8%A7%84%E5%88%99%E5%8C%85%E6%A0%A1%E9%AA%8C%E4%B8%8E-url-%E6%B5%8B%E8%AF%95%E5%99%A8)检查 JSON、测试样本 URL，并复制 `registry.json` 条目草稿。发布后的规则包仍需通过 CI 校验。
2. **托管到公开仓库**：将 `touched.page/site-rules/v1` JSON 推送到你的公开 GitHub 仓库并复制 `https://raw.githubusercontent.com/...` Raw 链接。
3. **在 [`registry.json`](./registry.json) 的 `packs` 中追加条目**：

```json
{
  "id": "my-community-pack",
  "name": "我的站点规则包",
  "description": "支持站点 A 与站点 B 的一键作品收录。",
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

4. **本地跑通校验后发起 PR**：

```bash
node scripts/validate-registry.mjs
# 离线仅校验 registry.json 结构：
node scripts/validate-registry.mjs --offline
```

## 开源生态矩阵

| 仓库 | 协议 | 定位 | 文档与在线工具 |
| --- | --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | 单人自建个人媒体库与博客（评价 + 随笔），内置嵌入式 PGlite / PostgreSQL、`/t/:id` 主题页与 `/mcp`，可选对接独立 [`catalog-edge`](https://github.com/touched-page/catalog-edge) | [自建部署](https://touched-page.github.io/zh/guide/self-hosting) · [系统架构](https://touched-page.github.io/zh/guide/architecture) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | 独立 Cloudflare Worker 目录边缘服务：覆盖 84 个认证来源的防 SSRF 链接解析（`/v1/extract`）、免密钥与中日韩书库联邦搜索及可选 HMAC `catalogSig` 签名（零运行时依赖） | [一键部署](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) · [系统架构](https://touched-page.github.io/zh/guide/architecture) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | 可选 Chrome / Edge（MV3）采集伴侣，用于 Cloudflare/WAF/需登录站点与浏览时一键收录（`84` 个认证来源 + `v1.2.0` 12 站点 14 条声明式规则） | [扩展指南](https://touched-page.github.io/zh/guide/extension) · [规则校验器](https://touched-page.github.io/zh/guide/extension#%E5%9C%A8%E7%BA%BF%E8%A7%84%E5%88%99%E5%8C%85%E6%A0%A1%E9%AA%8C%E4%B8%8E-url-%E6%B5%8B%E8%AF%95%E5%99%A8) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | `AGPL-3.0` | 轻量级 Android 薄壳客户端（桌面短名 `touched`），配合 Mobile PWA `/share` 与 [`catalog-edge`](https://github.com/touched-page/catalog-edge)，支持系统分享直收、端侧零跨域桥接与原生软切页 | [Android 客户端](https://touched-page.github.io/zh/guide/android) · [下载 APK](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | 零数据库 Vercel 独立前端模板（`我 · 随笔 · 库`）与 `<touched-work-card>` 独立嵌入卡片 | [前端与卡片](https://touched-page.github.io/zh/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | 社区声明式站点规则商店注册表（`registry.json` + 自动 ReDoS/徽标/Schema 校验） | [提交规则 PR](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | 官方 Model Context Protocol (MCP) 服务端（远程 Streamable HTTP `/mcp` + 本地 `stdio` CLI，12 个安全工具） | [MCP 指南](https://touched-page.github.io/zh/guide/mcp) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | 官方网站、产品理念、系统架构、`touched.json v1` 演练场与规则/徽标校验器 | [中文文档](https://touched-page.github.io/zh/) · [协议演练场](https://touched-page.github.io/zh/guide/protocol#%E5%9C%A8%E7%BA%BF%E5%8D%8F%E8%AE%AE%E6%A0%A1%E9%AA%8C%E4%B8%8E%E9%A2%84%E8%A7%88%E6%BC%94%E7%BB%83%E5%9C%BA) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | 开源组织主页、全生态 9 仓导航与社区协作约定 | [English](https://github.com/touched-page) · [简体中文](https://github.com/touched-page/.github/blob/main/profile/README.zh-CN.md) |

## 参与共建与协议

欢迎阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 或使用 **Site Rule Request** 模板提交想支持的站点。本项目采用 [Apache License 2.0](./LICENSE) 开源（详见 [NOTICE](./NOTICE)）。
