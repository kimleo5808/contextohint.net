# contextohint.net UI 设计方案（frontend-design）

> 参考对象：linkedinpinpointanswer.today（渐进披露最完整）、pinpointanswer.today（工程细节与视觉辨识度最强）
> 原则：抄结构、不抄皮——两个参考站分别是"LinkedIn蓝圆润风"和"等宽字体极客风"，我们要有自己的、源自 Contexto 游戏本身的视觉语言。

---

## 1. 设计概念："Semantic Heat"（语义热度）

Contexto 游戏的核心视觉记忆点是**排名条**：猜的词越接近答案，条越绿；越远越红。整站设计围绕这一母题展开——

- **绿→琥珀→红的"热度渐变"**作为唯一的强调色系统，出现在：hint 层级指示、排名条、难度评分、倒计时进度、卡片 hover 泛光
- 5 层 hint 的展开过程 = 一根从红到绿逐渐"变热"的进度条，用户每开一层，页面顶部的热度条前进一格——把"接近答案"的游戏体验搬进内容站
- 这是任何竞品（包括两个参考站）都没有的概念统一性：**页面本身就在玩 Contexto**

## 2. 设计基调

- **风格**：温暖纸感编辑风（editorial）× 游戏化组件。拒绝纯工具站的冰冷，也拒绝 AI 味紫渐变
- **浅色主题（默认）**：暖米白纸底 `#FAF7F2`，深墨绿文字 `#1A2E24`；**深色主题**：近黑绿 `#0E1512`，暖白文字——两套主题共用语义 token（学 pinpointanswer 的 shadcn 变量法，换主题只改 `:root`）
- 主色：**Contexto 绿** `#2E9E5B`（游戏排名条的绿）；热度渐变：`#2E9E5B → #E8A33D → #D9534F`
- 背景细节：极淡的点阵/噪点纹理（呼应词向量空间的"点云"），hero 区若干模糊的彩色词条漂浮装饰（像游戏里的猜词记录条）

## 3. 字体

- **展示字体（标题/数字）**：Bricolage Grotesque（Google Fonts，有性格的宽字重 grotesk，期号大数字非常出彩）——避开 Inter/Space Grotesk 俗套
- **正文**：Source Sans 3（高可读性人文无衬线；吸取 pinpointanswer 全站等宽导致长文难读的教训——正文绝不用 mono）
- **数据元素专用 mono**：JetBrains Mono 仅用于期号徽章、排名数字、倒计时数字——小面积等宽提供"游戏数据感"而不伤可读性
- 字阶：H1 `clamp(2rem, 5vw, 3.2rem)` / H2 `1.75rem` / H3 `1.25rem` / 正文 `1.0625rem`，行高 1.7

## 4. 页面区块与布局（首页，自上而下）

1. **粘性导航**（毛玻璃 backdrop-blur）：logo（"contexto**hint**" 双色字标）｜Today's Hints（锚点）/ Answer（锚点）/ Archive / Word Tester / How to Play｜主题切换（Sun/Moon）。≤6 项，走 pinpointanswer 的垂直专注路线，不做 LP 站 40 链接门户
2. **Hero（首屏即价值）**：`lg:grid-cols-2` 非对称两栏（左 55/右 45）
   - 左：期号徽章药丸（mono，"PUZZLE #1398 · JUL 17"）→ H1 → 每日解题叙事段 → 双CTA：**"Show Me Hints"**（实心绿，热度渐变描边，hover 上浮）+ "Reveal Answer"（幽灵按钮，弱化——先引导 hint 而非剧透）
   - 右：**"游戏卡"组件**（学 LP 站首屏右卡，但换成我们的语言）：一叠 5 条排名条样式的 hint 条，从红到绿排列，第一条默认解锁、其余带锁图标；卡片微倾 2°，角标一枚缓慢脉冲的绿点（"LIVE · updated 12:05 AM"）
   - 首屏不放广告（学 LP 站首屏直给价值；pinpointanswer 首屏被广告隔断是明确要避开的缺点）
3. **Today's Hints 区**：5 张 H3 手风琴卡，每张左缘一根热度色条（1=红 … 5=绿），点击展开时色条填充 + 顶部总进度条前进；已开层数持久化（localStorage），回访不丢状态
4. **Answer 区**：剧透警告框（虚线边框 + ⚠️）→ 大号 **Reveal 按钮**（脉冲动画引导，学 pinpointanswer 的 pulse；埋点记录揭示率）→ 逐字母翻牌揭示动画（学 word.tips 的字母瓦片，做成翻转卡）→ 揭示后展开：语义解析 + 难度投票（5 段热度条点选）+ Top 10 近邻词表（每行带迷你排名条，行 hover 时条从左侧生长）
5. **Yesterday + Countdown 双栏卡**：左"昨日答案"小卡；右倒计时卡（mono 大数字三格 时:分:秒，格底有缓慢流动的热度渐变）
6. **Recent Answers 网格**：`sm:2 / lg:4` 列；卡片＝期号方块徽章 + `<time>` 日期 + 答案词（默认模糊 blur-sm，hover/点按去模糊——列表级防剧透，竞品没有）+ "View hints →"；最新一张带 "Latest" 角标（学 pinpointanswer 卡片信息设计）
7. **What Is Contexto / How to Use Hints / Tips**：编辑风长文区。65ch 行宽单栏，定义块做成左缘绿条的引用卡；小节间用点阵分隔符。右侧 `lg:` 显示粘性目录（TOC）
8. **Word Tester 导流卡**：全宽横幅卡，内嵌一个真实可用的迷你输入框（输入即跳转工具页带参数）——让导流区本身就是工具的试用
9. **FAQ**：手风琴（首项默认展开，学 LP 站；不学 pinpointanswer 六问全平铺拉长页面）
10. **页脚**：三栏——品牌+免责声明（"Fan-made guide. Not affiliated with contexto.me."）｜最近 10 期直链（学 pinpointanswer 给新页输送内链权重）｜About/Contact/Privacy/Terms；右下角返回顶部悬浮球

## 5. 动效（少而准，一次编排 > 散点微动）

- 页面载入：hero 元素 stagger 淡入上移（80ms 步进，CSS-only）
- hint 展开：高度过渡 + 色条填充 300ms ease-out；总进度条弹性前进
- 答案揭示：字母瓦片依次 3D 翻转（120ms 步进）——全站唯一的"大动效时刻"
- 卡片 hover：`translateY(-3px)` + 热度渐变细描边浮现（克制版的 pinpointanswer 泛光）
- 倒计时数字：翻牌式换位
- `prefers-reduced-motion` 全部降级为透明度过渡

## 6. 移动端

- Hero 单列：文字在上，游戏卡收成横向 hint 条堆叠在下；双 CTA 纵排全宽
- hint 手风琴触控目标 ≥48px；Reveal 按钮 sticky 吸底出现在 Answer 区滚动范围内
- Recent 网格 1→2→4 列阶梯；TOC 移动端收成顶部横向滚动 chips
- 广告位（后期）一律预留 min-height 防 CLS（学 pinpointanswer）

## 7. 组件清单（Astro islands，除此以外零 JS）

| 组件 | 交互 | 说明 |
|---|---|---|
| HintAccordion | client:visible | 5层展开 + 进度条 + localStorage |
| AnswerReveal | client:visible | 剧透确认 + 翻牌动画 + 埋点 |
| Countdown | client:idle | 本地时区倒计时 |
| DifficultyVote | client:visible | 投票 + 结果条（Cloudflare Worker 计数） |
| ThemeToggle | client:load | 主题切换 |
| BlurCard | CSS-only | 存档卡答案模糊/去模糊 |
| WordTesterInline | client:visible | 迷你输入导流 |

## 8. 要规避的参考站缺点

- ✗ 全站 mono 正文（pinpointanswer）→ mono 只做数据点缀
- ✗ 首屏被广告切断、主按钮掉到第二屏（pinpointanswer）→ 首屏直给 hint 卡
- ✗ 40 链接大杂烩导航稀释主题（LP站）→ ≤6 项垂直导航
- ✗ 全年不变的模板文案（LP站）→ 每日生成叙事段
- ✗ FAQ 全平铺（pinpointanswer）→ 手风琴
