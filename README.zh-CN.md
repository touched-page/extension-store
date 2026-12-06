<div align="center">

# touched-page / extension-store

[`touched.page` 浏览器扩展](https://github.com/touched-page/extension)的社区站点规则目录，使用纯 JSON 为更多书影音游网站添加一键收录支持。

[![Validate Registry](https://github.com/touched-page/extension-store/actions/workflows/validate.yml/badge.svg)](https://github.com/touched-page/extension-store/actions/workflows/validate.yml) [![Rule Validator](https://img.shields.io/badge/validator-Try%20in%20Browser-059669)](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE)

[English](./README.md) | 简体中文 | [在线规则校验器](https://touched-page.github.io/zh/guide/extension#%E5%9C%A8%E7%BA%BF%E8%A7%84%E5%88%99%E5%8C%85%E6%A0%A1%E9%AA%8C%E4%B8%8E-url-%E6%B5%8B%E8%AF%95%E5%99%A8) | [提交流程](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/zh/work-detail-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/zh/work-detail-light.png" />
  <img alt="作品页展示多个站点的来源圆标" src="https://touched-page.github.io/screenshots/zh/work-detail-light.png" />
</picture>

---

## 这个仓库用来做什么

- **自由扩展支持站点**：为垂直书站、影迷数据库、独立游戏商店、漫画站或播客平台添加一键收录，无需等待扩展发版。
- **纯 JSON，不执行远程代码**：规则包仅包含页面选择器、元数据路径与受限匹配表达式，严禁任何远程脚本。
- **提交即自动校验**：每个 PR 都会自动检查格式、体积上限、明确域名、正则安全性与平台徽标配置。
- **合入即可一键安装**：合入 [`registry.json`](./registry.json) 后，所有扩展用户都能在内置规则商店中一键安装。

## 三步提交站点规则

1. 在 **[在线规则校验器](https://touched-page.github.io/zh/guide/extension#%E5%9C%A8%E7%BA%BF%E8%A7%84%E5%88%99%E5%8C%85%E6%A0%A1%E9%AA%8C%E4%B8%8E-url-%E6%B5%8B%E8%AF%95%E5%99%A8)** 编写并测试你的 JSON 规则包，将文件托管到公开 GitHub 仓库。
2. 在 [`registry.json`](./registry.json) 中追加一条记录：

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

3. 本地校验通过后发起 Pull Request：

```bash
node scripts/validate-registry.mjs
```

## 相关文档

- 官方网站：[https://touched.page](https://touched.page)
- 站点规则格式与示例：[在线指南](https://touched-page.github.io/zh/guide/extension)

## 生态仓库

| 仓库 | 协议 | 用途 | 文档 |
| --- | --- | --- | --- |
| [`touched-page/touched-app`](https://github.com/touched-page/touched-app) | `AGPL-3.0` | 跨平台客户端（`touched`，支持 Windows、macOS、Linux、Android 与 iOS），支持离线阅读、本机游戏扫描、系统分享入库、本地海报导出与节点切换 | [客户端指南](https://touched-page.github.io/zh/guide/app) · [下载版本](https://github.com/touched-page/touched-app/releases) |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | 单人自建个人媒体库与博客节点，支持 Docker 一键启动、RSS、`touched.json` 与内置 MCP | [自建文档](https://touched-page.github.io/zh/guide/self-hosting) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | 独立 Cloudflare Worker，用于站内目录搜索与粘贴链接自动读取作品信息 | [一键部署](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | 可选 Chrome / Edge 浏览器扩展，浏览作品页时一键打分、归类与入库 | [扩展指南](https://touched-page.github.io/zh/guide/extension) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | 可自由定制的 Vercel 个人博客模板与可嵌入任意网页的 `<touched-work-card>` 卡片 | [前端模板](https://touched-page.github.io/zh/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | 浏览器扩展的社区纯 JSON 站点规则目录 | [提交规则](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | 官方 MCP 服务，让 Claude、Cursor、OpenCode 直接读取你的个人库与品味画像 | [MCP 指南](https://touched-page.github.io/zh/guide/mcp) |
| [`touched-page/feedback`](https://github.com/touched-page/feedback) | — | `touched.page` 公开问题反馈与功能建议 | [提交反馈](https://github.com/touched-page/feedback/issues) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | 官方网站、使用指南、开放协议文档与在线工具 | [中文文档](https://touched-page.github.io/zh/) · [协议演练场](https://touched-page.github.io/zh/guide/protocol#%E5%9C%A8%E7%BA%BF%E5%8D%8F%E8%AE%AE%E6%A0%A1%E9%AA%8C%E4%B8%8E%E9%A2%84%E8%A7%88%E6%BC%94%E7%BB%83%E5%9C%BA) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | 组织主页与公开仓库导航 | [中文简介](https://github.com/touched-page/.github/blob/main/profile/README.zh-CN.md) |

## 开源协议

本项目采用 [Apache-2.0](./LICENSE) 开源（详见 [NOTICE](./NOTICE)）。参与贡献请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。
