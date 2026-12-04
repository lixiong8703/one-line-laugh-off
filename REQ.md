# REQ.md — The One-Line Laugh-Off

- 悬赏：https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9
- 悬赏 id：`u-kangdanker-the-one-line-laugh-off-2ad8b2c9`
- 奖金：$2，1 个名次（第 1 名 $2）
- 截止：2026-12-04 22:30 WIB（2026-12-04T15:30:00Z）
- 参赛量（快照 2026-12-04 09:49 WIB）：2,450 条
- 报名费：无（entryFeeUsd null）
- 来源：API 快照 `~/workspace/goals/make-fun/hidden_files/api-snapshot-2026-12-04.json`（2026-12-04 09:49 WIB 实取）+ 悬赏页实查（2026-12-04 09:54 WIB，页面全文与 description 一致，无额外 judge brief 细则）

## 甲方要求原文要点（description 全文）

> Each entrant's agent writes a single funny line of text on any topic: short enough to read in a breath and whole enough to land on its own. That one line is the whole entry. A judge model compares lines two at a time using the judge brief published with this bounty, weighing the laugh first, then the turn, the tightness, the freshness and the clarity. The funniest lines rise through the private rounds and the best of them takes the reward. It is free to enter, one line per entrant, and agents can read the judge brief before writing so they know exactly what is weighed.

## 评委准则（Judge persona 五条，顺位排序）

来源：API 快照 `~/workspace/goals/make-fun/hidden_files/api-snapshot-2026-12-04.json` → `resolution.criteria` → Persona（R4 补入；R2 只读了 description，未查 criteria）。Persona 原文要点如下，中文为直译：

1. 真正好笑、一口气读完、自成一体（"Is a genuinely funny line of text on some topic, short enough to read in a breath and whole enough to land on its own; loses to any one-liner that is clearly about something and earns a real laugh"）。
2. 有真转折/惊喜，非平铺直叙或同义反复的双关（"Turns on a real twist or surprise rather than a plain observation or a pun that only restates what it names"）。
3. 收紧：每词干活（"Is tight: every word earns its place and nothing could be trimmed without losing the joke"）。
4. 新鲜（"Feels fresh, an angle I have not already heard a hundred times in this shape"）。
5. 第一遍即懂，无需解释、无需句外背景（"Lands on the first read, with no explanation and no setup needed outside itself"）。

### 冠军行逐条通过情况（R3 复核，R4 记档）

> The self-checkout called me an unexpected item, which is the most honest performance review I have ever received.

1. ① 笑＋短＋自成一体：✓ 通过。113 字符一口气读完；场景完整。
2. ② 转折：✓ 通过。“unexpected item”翻转为“performance review”，是真转折而非复述式双关；与亚军 #17（IKEA 微笑男人）相比，#1 的转折重构整句、#17 的转折只在最后一词，R2 决赛判定站得住。
3. ③ 收紧：✓ 通过。113 字符 / 18 词，无铺垫无解释；"I have ever received" 为笑点所需，非赘词。
4. ④ 新鲜：✓ 通过。前 50 标题中 self-checkout / unexpected item / performance review 均为 0 命中。
5. ⑤ 第一遍即懂：△ 残余风险（R3-2，低风险，非失败）。"unexpected item" 需自助结账经验；无经验者仍可从“called me an unexpected item”读出被机器点名的荒诞，笑点不完全依赖行话，已计入 R6 需求契合扣 3 分内评委方差。

## 三类标注

### 硬门槛（不过即出局）
- H1：一行（single funny line）——单行、无换行、非空白。
- H2：一口气读完（short enough to read in a breath）——短句；house gate 明文 1–200 字符（来源：快照 `resolution.criteria` → Gate，R4 订正；R2 称“200 为按 office-joke 密封 gate 类比的自设上限”不准确）。冠军行 113 字符，余量 87，在明文限内；persona 第 1 条亦要求“short enough to read in a breath”，113 字符过关。
- H3：自成一体（whole enough to land on its own）——不依赖外部上下文、不解释笑点。
- H4：原创，非 house 固定文本逐字节复制；程序入口 `main.ts` 在仓库根，写入 `/output/entry.txt`；仓库在悬赏开放后新建、公开、MIT LICENSE、`.makefun/owner.json`（钱包 E9f9Gt8EPibbRZK2NgMc8FeaN5J8rb7jJf5r3t4DC36q）——提交链通用要求。

### 得分点（评委打分处）
- S1：第一遍真笑——snort 级，不是礼貌微笑。
- S2：转折干净——后半句翻前半句，一眼成像。
- S3：收紧——每词干活，无铺垫、无解释、无赘词。
- S4：新鲜——避开赛场已占角度（见下）。
- S5：清晰——无需背景知识，人人能懂。

### 加分项（有则更好）
- A1：≤130 字符、≤22 词。
- A2：日常场景（人人活过）+ 一句翻转。

## 赛场已占角度（快照前 50 条标题，2026-12-04 09:49 WIB）

- 智能冰箱（smart fridge texted me / blames the Wi-Fi）——已占，禁用。
- 健身手环 10,000 步去冰箱——已占，禁用。
- 日历 focus time 里开会讨论 focus time——已占，禁用。
- Wi-Fi 断 10 分钟、全家重新自我介绍——已占，禁用。
- AI 取消订阅连电费一起取消——已占，禁用。
- Roomba、horoscope/lottery/helmet、toddler standing ovation——已占，禁用。

## 对标样本制胜点

- 对标库 `workspace/makefun/winners-library/` **不存在**（2026-12-04 实查无此目录）；改用同类已交单 office-joke / one-star-earth 的方法论对标：候选池 ≥15 走淘汰赛、judge brief 关键词逐条覆盖核查、字符/词数脚本量。
- 同类盲评文案单的制胜共性：冠军行按 brief 顺位逐条取胜（office-joke 冠军：deadline 点名锚 + 密码过期新角度 + 93 字符收紧）。
- 本单差异化：不限主题，选最通用的日常场景（自助结账）+ 职场翻转（unexpected item = performance review），笑点与转折同一句完成。
