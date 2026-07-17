# contextohint.net

Daily spoiler-safe hints & answers for the Contexto word game. Astro static site,
deployed on Cloudflare Pages via GitHub.

## 架构

- **Astro 5** 全静态生成，7 个轻量交互组件（hint 手风琴、答案揭示、倒计时、主题切换等），其余零 JS
- **数据**：`src/data/answers.json`（#0 至今全量答案）+ `src/data/today.json`（今日 hints/closest words/叙事）
- **每日管线**：`.github/workflows/daily-update.yml` 每天 10:10 UTC（新谜题最早出现的时区过午夜后）运行 `scripts/daily-update.mjs` → 提交数据 → Cloudflare Pages 自动重建部署
- **Word Tester 代理**：`functions/api/guess.js` 是 Cloudflare Pages Function，解决 contexto API 无 CORS 的问题（本地 `astro dev` 下不可用，属正常）

## 本地开发

```sh
npm install
npm run dev        # http://localhost:4321（word tester 需部署后才能用）
npm run build      # 产出 dist/
```

## 数据脚本

```sh
npm run daily              # 拉取今日答案+closest words，生成 today.json
npm run backfill           # 回填全部历史答案（增量，已有的跳过）
node scripts/og-render.mjs # 重新渲染 OG 分享图 png
```

`daily-update.mjs` 支持可选环境变量 `ANTHROPIC_API_KEY`：设置后用 LLM 生成更高质量的
hints/叙事/难度评分；未设置时使用确定性模板（同样可用）。建议在 GitHub 仓库
Secrets 里添加该 key。

## 部署（GitHub + Cloudflare Pages）

1. 推送本仓库到 GitHub
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → 连接该仓库
   - Build command: `npm run build`
   - Build output directory: `dist`
3. 绑定自定义域名 `contextohint.net`（Cloudflare DNS 下自动签发证书）
4. GitHub 仓库 Settings → Secrets 添加 `ANTHROPIC_API_KEY`（可选）
5. Actions 页手动跑一次 `Daily puzzle update` 验证管线

## 注意事项

- 数据源是 contexto.me 的非官方公开接口，若未来加鉴权/限流，`daily-update.mjs`
  会重试失败并让 Action 报红——届时需切换为浏览器自动化方案
- 站点为 fan-made，页脚已含免责声明；勿使用官方视觉资产
- 变现路线：流量起量后先 AdSense（接入前需在 privacy 页补充 consent 管理），
  月 5 万 session 后申请 Mediavine/Raptive
