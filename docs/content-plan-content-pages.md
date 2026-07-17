# 内容方案：tips-and-strategies / how-to-play / word-tester（Backlinko 方法论）

> 独家资产（Skyscraper 2.0 核心）：全网唯一的 1399 期答案 + Top5 近邻词数据库，已算出：
> - 词长分布：峰值 5 字母（283期），4–7 字母占 73.6%，平均 6.02，最短 "tv"(2)，最长 "advertisement"(13)
> - 首字母 Top3：C(170) / S(159) / P(130)；最罕见 Z(4)、U(5)、Q(7)
> - 1399 期答案仅 2 个重复过（glass、firework）→ "答案几乎从不重复"
> - **85.6% 的谜题（1198/1399）Top5 近邻词里含有其他期的答案** → 独家策略"历史答案是最佳起始词池"
> 所有统计构建时从 JSON 实时计算，永远与数据同步。

---

## 页面 A：/tips-and-strategies/（目标 ~1900 词）

- **目标词**：contexto tips / contexto strategy / best starting words for contexto
- **意图**："我会玩但想玩得更好" → 进阶方法论 + 数据
- **Meta Title**：`Contexto Tips & Strategies: Best Starting Words + Data`（≤60）
- **Meta Desc**：`Proven Contexto strategies backed by data from all 1,399 puzzles: the best starting words, gradient reading, endgame technique, and the mistakes to avoid.`

### 结构（H2×8）
1. H1 + 副标题 + **TL;DR 速览卡**（5条要点，GEO 引用素材）
2. **H2 Best Starting Words**（Beginner）
   - H3 The Opener List（词卡展示）/ H3 The Domain Checklist / H3 **The Data-Backed Opener: Guess Past Answers**（85.6% 统计 → 独家策略，内链 /archive/）
3. **H2 What 1,399 Answers Taught Us**（独家数据区）
   - H3 Answer Length: Aim for 4–7 Letters（SVG 条形图）
   - H3 First Letters: C, S, and P Dominate（字母热度图）
   - H3 Answers Almost Never Repeat（glass/firework 案例）
4. **H2 Reading Gradients**（Intermediate）
   - H3 A Real Example: Puzzle #1395（EVIDENCE 案例，testimony→prove→conclusive，内链 /game/1395/）
   - H3 Branch from Your Best Word / H4 When a Line Stalls
5. **H2 The Endgame**（Advanced）
   - H3 Under Rank 100: Guess Things, Not Categories / H3 The Sense Trap / H4 Using Word-Shape Data
6. **H2 Common Mistakes**（4条，加粗句式）
7. **H2 FAQ**（5问：best starting word? / how many guesses average? / do answers repeat? / plural words? / improve speed?）→ FAQPage schema
8. Related 卡片区
- Schema：Article + FAQPage；内链：/、/archive/、/game/1395/、/word-tester/、/how-to-play/

## 页面 B：/how-to-play/（目标 ~1800 词）

- **目标词**：how to play contexto / contexto rules / contexto game explained
- **意图**：新手，"这游戏怎么玩、数字什么意思"
- **Meta Title**：`How to Play Contexto: Rules, Ranks & Colors Explained`
- **Meta Desc**：`Learn how to play Contexto in 2 minutes: how the AI ranking works, what the green, yellow, and red bars mean, and a step-by-step first game walkthrough.`

### 结构（H2×8）
1. H1 + 副标题 + 配图（rank-bars.svg 游戏界面示意）
2. **H2 The Rules in 30 Seconds**（3步卡片，HowTo schema）
3. **H2 How the Ranking Works**
   - H3 A Map of Meaning（embedding 解释 + semantic-map.svg 配图）
   - H4 What the Rank Number Means / H4 Green, Yellow & Red（色条图例 SVG）
4. **H2 Your First Game, Step by Step**（H3×3：开局/循梯度/收口，含真实例子）
5. **H2 How to Read Your Results**（独家资产：Rank 区间 → 含义 → 下一步行动 对照表）
6. **H2 Modes & Features**（H3 Give Up / H3 Archive Replay / H3 Streaks）
7. **H2 Contexto Glossary**（H3×4 可引用定义：Rank / Semantic Similarity / Embedding / Gradient——GEO 素材）
8. **H2 FAQ**（5问）+ Related
- Schema：Article + HowTo + FAQPage

## 页面 C：/word-tester/（Authority 工具页，工具在上 + ~1300 词教育内容）

- **目标词**：contexto word tester / contexto rank checker / check contexto word
- **Meta Title**：`Free Contexto Word Tester — Check Any Word's Rank`
- **Meta Desc**：`Type any word and instantly see its exact Contexto rank for today's puzzle — free, no signup, and it doesn't spend a guess or touch your stats.`

### 结构（工具置顶 + H2×7）
1. H1 + 副标题 + **工具 UI**（增强：结果热度 gauge、已测词排行、快捷试词 chips、复制结果）
2. **H2 Why Test a Word Here?**（3卖点：不花 guess/不动 stats/教学价值）
3. **H2 How to Use the Word Tester**（3步，HowTo schema）
4. **H2 What the Rank Tells You**（Rank 区间对照表，与 how-to-play 呼应但侧重工具）
5. **H2 What You Can Do With It**（用例网格×4：救streak/帮朋友/验证hint方向/训练语义直觉）
6. **H2 Word Tester vs. Guessing In-Game**（对比表）
7. **H2 FAQ**（6问，覆盖 Backlinko 六原型：免费?/要账号?/和游戏内猜有何区别?/准确吗?/多久用一次?/结果之后干什么?）
8. Related
- Schema：SoftwareApplication + HowTo + FAQPage

## UI 设计方案（frontend-design，沿用 Semantic Heat）

- **数据图表**：纯 SVG/CSS，条形用热度渐变（短词红→长词绿按频次上色）；首字母做 26 格字母热度网格（频次映射色阶）；所有图表构建时由真实数据生成，非贴图
- **TL;DR 卡**：左缘绿条引用卡变体，编号药丸列表
- **难度分层视觉**：Beginner/Intermediate/Advanced 各 H2 配等级徽章（1/2/3 格热度条）
- **案例教学块**：终端风卡片（mono 字体）模拟游戏猜词列表，每行词+排名+迷你热度条
- **Rank 对照表**：行首色点 + mono 排名区间
- **配图 SVG**（手绘，存 public/images/）：
  1. `semantic-map.svg`——词向量空间点云，红→绿热度路径通向目标词（tips hero + how-to-play 复用）
  2. `rank-bars.svg`——游戏猜词界面示意（4行猜词条，绿黄红）
  3. `color-legend.svg`——绿/黄/红区间图例
- **word-tester 工具增强**：结果行热度条已有，新增半圆 gauge SVG 动态显示最新测词的"接近度"；快捷 chips（thing/person/place…一键试）
- 移动端：图表横向自适应（字母网格 26→13×2），表格 overflow-x
