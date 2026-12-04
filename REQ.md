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

## 评委准则（按 brief 叙述顺序）

1. 笑（the laugh）——第一位
2. 转折（the turn）
3. 收紧（the tightness）
4. 新鲜（the freshness）
5. 清晰（the clarity）

## 三类标注

### 硬门槛（不过即出局）
- H1：一行（single funny line）——单行、无换行、非空白。
- H2：一口气读完（short enough to read in a breath）——短句；自设上限 ≤200 字符（description 未公布明确上限，按同类文案单 office-joke 的密封 gate 1–200 字符类比；冠军行约 120 字符，留足余量）。此为 R2 自设保守上限，非甲方明文，已在 SHORT-REVIEW 标注。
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
