# touched-page / extension-store

`touched.page` 浏览器扩展的官方社区站点规则索引仓库。扩展内置的 **社区规则商店** 直接拉取本仓库根目录的 [`registry.json`](./registry.json)，供用户一键安装或更新声明式作品采集规则包。

Official community declarative site-rules registry for [`touched-page/extension`](https://github.com/touched-page/extension).

---

## 索引格式（`registry.json`）

```json
{
  "schema_version": 1,
  "packs": [
    {
      "id": "touched-community-starter",
      "name": "Touched Community Starter",
      "description": "Curated capture rules for 12 cross-media sites.",
      "author": "touched-page",
      "repository": "https://github.com/touched-page/extension",
      "packUrl": "https://raw.githubusercontent.com/touched-page/extension/main/rules/starter.json",
      "sites": ["Letterboxd", "MyAnimeList", "Goodreads", "TMDB"],
      "categories": ["game", "book", "video", "music"],
      "tags": ["official", "starter"],
      "license": "MIT",
      "version": "1.1.0"
    }
  ]
}
```

- 官方 `touched-page` 组织维护的规则包在客户端商店中默认置顶展示。
- 每个规则包必须满足 `touched.page/site-rules/v1` 声明式 JSON 协议：零远程 JavaScript、零 `eval` / `new Function`、单包最多 `100` 条规则且不超过 `512 KB`、仅允许具体主机名（禁止 `<all_urls>` 与裸 `*`），以及通过 ReDoS 安全正则校验。

---

## 提交社区规则包（Pull Request）

1. 在公开 GitHub 仓库托管符合 `touched.page/site-rules/v1` 协议的 JSON 文件（规范见 [`touched-page/extension/docs/SITE-RULES.md`](https://github.com/touched-page/extension/blob/main/docs/SITE-RULES.md)）。
2. Fork 本仓库并在 `registry.json` 的 `packs` 数组中追加你的条目（`id` 全局唯一，`repository` 为精确的 `https://github.com/<owner>/<repo>`，`packUrl` 为 HTTPS Raw 链接）。
3. 在本地运行校验脚本确认通过后再发起 PR：

```bash
node scripts/validate-registry.mjs
```

GitHub Actions 会在每个 PR 上自动拉取 `packUrl` 并执行全量协议与安全校验。

## License

[MIT](./LICENSE) © touched.page
