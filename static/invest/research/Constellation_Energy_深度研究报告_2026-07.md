# Constellation Energy 深度研究报告 - AI 电力约束的核电与 Calpine 综合电力锚

标的收录日期：2026-07-04
最近更新日期：2026-12-22
代码：NASDAQ: CEG
免责声明：本报告仅用于信息与研究交流，不构成任何投资建议，请自行完成尽职调查。

---

## 执行摘要

> **2026-12-05 事实更新（发行人公告日期为 2026-11-25）：** Constellation 确认已完成向 LS Power 出售约 4.4 GW 的 PJM 发电资产，以天然气发电为主，涉及特拉华州和宾夕法尼亚州的 Bethlehem、York 1、York 2、Hay Road 和 Edge Moor 五处设施。公司称该交易完成了 Calpine 收购所需的剥离。公告未披露成交对价、净所得款或对净债务与自由现金流的影响。`debt-capex-discipline` 仍为读数不明，待交割后财报给出可比数据及变动明细。报告估值沿用 2026-07-30 的历史口径，已发布的立场与确信度维持原样。[Constellation 交割公告](https://www.constellationenergy.com/news/2026/11/constellation-completes-divestiture-of-legacy-calpine-pjm-generation-assets-to-ls-power.html)

> **2026-11-10 事实更新**：Q3 2026（季度截至 2026-09-30；8-K Ex 99.1，2026-11-09 盘前；10-Q 同日）GAAP 每股净利 $5.19（上年同期 $2.97），调整后营运每股收益 $5.06（$3.04）；全年调整后营运 EPS 指引收窄至 $12.50–12.80。拟以 $715M 收购 609MW 燃气联合循环 RISEC（待监管批准）；首笔 Peak+ 20 年 270MW 协议（对手方未具名，2028 年起）；与 DOE 签有条件贷款承诺（签署贷款协议后才发出至多 $5.0B 担保）。Amazon 690MW 与 Google 约 890MW 扩容 PPA＋2,700MW 负荷跟随协议已分别于 2026-09-30、2026-10-06 记入 signal，本包不重复计入。9-30 毛债务 $23,387M、扣现金 $22,784M（推算，Q2 口径 $24,700M／$24,003M），待售资产 $5,661M；九个月经营现金流 $4,979M、资本开支 $3,461M（上年同期 $1,963M）。10 月以 $860M（调整前）出售 Brazos Valley。PJM 一次性兜底容量采购暂缓至 2027 年，PJM 10-29 提案 2027-05-10 公布结果。
>
> **2026-11-10 监测复核**：crane-restart-regulatory 阈内；nuclear-ppa-execution（价格未披露）、pjm-capacity-pricing（尚无采购价格结果）、debt-capex-discipline 不明。来源：[8-K Ex 99.1](https://www.sec.gov/Archives/edgar/data/1868275/000186827526000116/ceg-20261109991.htm)、[Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1868275/000186827526000119/ceg-20260930.htm)。电话会与 Ex 99.2 未逐项复核。
>
> **前九个月现金流桥接**：经营现金流减资本开支为 $1,518M（$4,979M 减 $3,461M），上年同期为 $1,469M（$3,432M 减 $1,963M），同比增加 $49M。该差额由报表推算，未另扣单列的并购价款。净债务较年初明显增加，期间 Calpine 纳入合并报表。披露未拆分各项目的现金流及融资影响，`debt-capex-discipline` 的完整触发条件仍不明。[Q3 附件](https://www.sec.gov/Archives/edgar/data/1868275/000186827526000116/ceg-20261109991.htm)
>
> **估值边界（2026-11-10，Mode A）：**估值与立场仍按 2026-07-30 历史基础（$263.56）；新的 2026 EPS 指引、Q3 债务与 RISEC 待 Mode B 重算，价格、估值数字、立场和确信度本包未更新。ai-power-valuation-risk 本包未更新。发布后首个完整交易时段是 2026-11-09。

> **框架角色：** Constellation Energy 是 AI 基建 电力与能源 层的公共约束。本报告的任务是验证链条信号，而不是把单一公司数据直接变成投资建议。

**一句话论点：** AI 基础设施 power 层可调度电力公共约束覆盖。Constellation 不是 GPU 供应商，也不再是纯核电故事；2026-01-07 完成 Calpine 后，它是核电主导、叠加天然气/地热容量的综合电力平台。2026Q1 收入 $11.12B、净利润 $1.59B，报道 EPS $2.74、核电发电量约 44,666 GWh，公司维持 2026 EPS 指引 $11-12；Microsoft/Crane Clean Energy Center（Three Mile Island Unit 1）重启目标指向 2027，Meta 也已与 CEG 签过约 1.1GW 核电 PPA，Calpine 则带来约 55GW 合并平台里的可调度容量与 powered-land optionality。以 2026-07-30 收盘 $263.56 计、市值约 $94.1B、企业价值约 $116B，估值已经反映 AI 电力稀缺，且溢价较旧锚点更大，后续应重点验证 PPA 执行、Crane restart 监管路径、Calpine 整合、PJM 容量价格和资产负债表资本纪律。中性观察 / 中确信：30%牛市/50%基准/20%熊市情景显示高质量资产与高预期大致平衡。

**当前判断：** **中性观察，中确信（暂定）。** Q2 新指引、PPA 与 Crane 审批为正向证据，但债务方向与 FCF 压力尚未完成桥接；$263.56 仅是 2026-07-30 历史估值锚，不作为本次财报后的当前价格结论。

> **旧价格复核批注 —— 按其写法已失效，被下方的重新裁定取代。** ~~2026-07-31 价格复核：CEG 于 2026-07-29 收于 $257.95，对照 $239.25 锚点为 +7.8%，因此下文锚点在该误差范围内依然准确，估值框架、情景网格、立场与确信度均不变，无需修改。~~

> **2026-07-31 立场重新裁定（锚定 2026-07-30 收盘）。** 业主裁决（2026-07-31）：已发布的立场及其理由必须在**当前价格**上成立。CEG 于 **2026-07-30** 收于 **$263.56**，较 2026-07-02 的旧锚点 $239.25 为 **+10.2%**。按约 3.569 亿股与约 $21.6B 净债务计，市值约 **$94.1B**、企业价值约 **$116B**；对照未变的 2026 EPS 指引 $11-12，约为 **22.9x forward EPS**（旧 20.8x）、约 **3.9x EV/TTM sales**（旧 3.6x）。本次没有改动任何预估或实际值，只改了价格输入。**上涨与下跌受到同等严格的审视。** 本轮对 digital-realty-2026 使用的那项检验——当前价格是否已经要求超过报告自身最优情景所能兑现的水平——在此同样跑了一遍，但**没有触发**：与 DLR 不同，本报告的牛市与基准情景都没有给出量化的 EPS 增速，因此不存在可供比对并被超越的情景数字。能够精确表述的是重定价把溢价推高了：在本报告自身 16-18x 高质量发电框架下，当前价格需要约 **$14.6-16.5** 的可持续 EPS，而不再是约 $13.3-15.0，对照 2026 指引 $11-12。降级条件也都未触发——AI capex 预期没有被下修、Crane 重启未见延迟、Calpine 未抬高杠杆、PJM 价格未回落。**因此立场维持中性观察（中确信），并按更高倍数重新表述：** “多数正面要素已被资本化、当前价格没有明显安全边际”这一判断在 $263.56 上比在 $239.25 上更成立，而这正是中性观察所描述的状态。

> **2026-08-06 雷达更新：2026 Q2 财报已落地，取代上方区块与 §8 中使用的「2026 EPS 指引 $11-12」这一分母。** Constellation 于 **2026-08-06** 盘前发布 2026 Q2 业绩：GAAP 归属普通股东每股净利润 **$1.42**（2025 Q2 为 $2.67），调整后（非 GAAP）运营每股收益 **$2.55**（2025 Q2 为 $1.91），对应调整后运营利润 $920M（2025 Q2 为 $599M）。**公司将 2026 全年调整后运营每股收益指引上调至 $11.50-12.50**，此前为本报告前瞻倍数算术所采用的 $11-12 区间。公司新增签署 **920MW** 长期购电协议，期限 15-20 年、供电起始时间分布在 **2029 至 2032 年**，对手方仅被描述为「一组多元化的投资级客户」；唯一具名者为 **176MW** 的沃尔玛协议，该协议将带动 Dresden 核电站 30MW 扩容。Crane 方面：**FERC** 批准将 Eddystone 3、4 号机组现有并网容量权转移至 Crane Clean Energy Center，**NRC** 批准其燃料许可修订申请，2027 年重启目标不变；公司另就 Ginna 与 Nine Mile Point 1 号机组提交延寿至 2049 年的许可更新申请。公司还与 LS Power 签约，以 **$860M**（未计交割调整）出售位于 ERCOT 的 606MW 燃气电厂 **Brazos Valley Energy Center**，~~为 Calpine 收购监管承诺项下最后一项资产出售，交割尚待 DOJ 批准~~（**2026-10-23 更正：该出售已于 2026-10-14 交割；「最后一项」措辞与仍待交割的 PJM 资产出售见下方 2026-10-23 区块**）。运营数据：核电发电量 44,160GWh（2025 Q2 为 45,170GWh），不含 Salem 与 STP 的容量因子 93.0%（2025 Q2 为 94.8%），计划换料停堆 86 天（对照 41 天）。
>
> **本次为仅监测更新，未重算任何估值。** 价格、市值、企业价值、前瞻倍数、情景网格与立场（**中性观察 / 中确信**）仍全部锚定于 **2026-07-30 收盘价 $263.56**，其历史价格/日期边界见上方区块。**已被取代但本次刻意不重算**的是 **$11-12 的 EPS 分母**：§8 的「约 22.9x forward EPS」与基准情景行的「2026 EPS 指引 $11-12 兑现」均写于上调之前，需要一次独立完整研究更新。监测项方面：`nuclear-ppa-execution` 为**读数不明**；`crane-restart-regulatory` 为**阈内**。Q2 附件列示现金 $0.697B、短期借款 $5.226B、一年内到期债务 $0.363B、长期债务 $19.111B，扣现金债务约 $24.0B，高于报告原 Q1 约 $21.7B；但增量归因与 FCF 压力未完整披露，因此 `debt-capex-discipline` 为**读数不明**。来源：[Constellation 2026 Q2 业绩，8-K 附件 99.1（2026-08-06）](https://www.sec.gov/Archives/edgar/data/1868275/000186827526000097/ceg-20260806991.htm)。

> **2026-10-23 事实更新（Mode A；仅记录 Brazos Valley 剥离交割，未重算任何估值）。** Constellation 于 **2026-10-14** 宣布已完成向 **LS Power** 出售 **Brazos Valley Energy Center**——位于休斯顿郊外、在 **ERCOT** 市场运营的 **606MW** 天然气联合循环电厂；交割稿称该交易是满足 Calpine 收购相关监管承诺的「持续进展」，双方于 2026 年 8 月签约（见上方 2026-08-06 区块）。**「最后一项」措辞的边界：** 2026-08-06 Q2 业绩稿称 Brazos 是「收购项下监管承诺所要求的最后一项资产出售」；2026-10-14 交割稿未沿用这一说法，而是写明公司此前已宣布另一项协议——向 LS Power 出售位于特拉华州与宾夕法尼亚州、约 **4.4GW**、以天然气为主的发电资产（Bethlehem、York 1、York 2、Hay Road 与 Edge Moor），**该 PJM 资产出售预计于 2026 年底前交割，尚需满足惯常交割条件**；并称上述剥离均属公司与美国司法部（DOJ）就 Calpine 收购所达成协议的一部分。**证据边界：** 交割稿未披露对价、所得款或对净债务的影响；8 月协议所列 $860M 是未计交割调整的签约价格，不能视为已收到的现金。
>
> **估值边界（2026-10-23）：** 估值仍按 **2026-07-30** 锚定的旧口径（$263.56、约 3.569 亿股、净债务约 $21.6B、企业价值约 $116B），价格、倍数、情景网格与立场（**中性观察 / 中确信**）本次均未改动；Brazos 交割所得款及其对净债务的影响，待 Q3 财报（日历 2026-11-09，estimated）及 Q3 10-Q 披露后由 Mode B 重算。来源：[Constellation 交割稿：Constellation Completes Sale of Brazos Valley Energy Center to LS Power（2026-10-14）](https://www.constellationenergy.com/news/2026/10/constellation-completes-sale-of-brazos-valley-energy-center-to-ls-power.html)。

| 指标 | 当前读数 |
| --- | --- |
| Report id | constellation-energy-2026 |
| 链条层级 / 角色 | power / common-constraint |
| 最新报告期 | Q2 2026 监测更新 |
| 价格快照 | $263.56，截至 2026-07-30（历史估值锚） |
| 本次升级后 coverageTier | full |
| Stance | 中性观察 / 中确信 |
| 估值用途 | 情景与风险容错率，不是目标价 |

## 1. 业务与链条角色

业务问题不是泛泛介绍公司，而是说明 Constellation Energy 在 AI 基建价值链里承担什么验证工作。原报告已经建立核心事实：它是 电力与能源 层的公共约束，因此只有当订单、收入结构、资产负债表和 monitoring 项能确认或证伪链条时，公司数据才有研究意义。

补齐 AI 基建 power 层可调度电力公共约束：CEG 用既有核电 fleet、Calpine 天然气/地热容量、长期 PPA 和 PJM 容量价格验证 AI 数据中心是否真的愿意为稳定清洁电力与可调度容量付溢价

| 链条变量 | 当前事实基础 | 研究含义 |
| --- | --- | --- |
| Layer job | power / common-constraint | 限定本报告能证明的问题 |
| 需求信号 | 补齐 AI 基建 power 层可调度电力公共约束：CEG 用既有核电 fleet、Calpine 天然气/地热容量、长期 PPA 和 PJM 容量价格验证 AI 数据中心是否真的愿意为稳定清洁电力与可调度容量付溢价 | 应确认真实 AI 基建拉动 |
| 财务锚点 | 2026Q1 收入 $11.12B、净利润 $1.59B、报道 EPS $2.74，核电发电量约 44,666 GWh，公司维持 2026 EPS 指引 $11-12 | 必须体现在收入、利润率、backlog 或现金流 |
| 估值锚点 | Microsoft/Crane Clean Energy Center（Three Mile Island Unit 1）重启目标指向 2027，Meta 约 1.1GW 核电 PPA 说明 hyperscaler 电力需求正在合同化；Calpine 把叙事从纯核电扩展到可调度容量 | 决定失望容错率 |
| 交叉校验 | 与相邻报告和 coverage-map crossChecks 对照 | 避免单公司叙事 |

## 2. 行业与竞争格局

竞争判断不是普通行业排名，而是相邻节点是否确认同一条建设链。强报告应获得附近 layer 的支持；如果 peer 分化，链条解释就要降权。

| 可比 / cross-check | 为什么重要 | 如何确认 thesis |
| --- | --- | --- |
| VST | nuclear/gas merchant peer | 证据方向与本报告一致 |
| NRG | merchant + retail dashboard | 证据方向与本报告一致 |
| OKLO | nuclear optionality risk anchor | 证据方向与本报告一致 |
| GEV | grid/turbine equipment | 证据方向与本报告一致 |

竞争风险也有非对称性。公司可以很优质，但如果市场已经充分定价，或真实瓶颈转移到其他 layer，它仍可能不是好的确认信号。

## 3. 财务健康矩阵

财务部分把原报告 prose fact base 转为可复核 scorecard。评分是分析 shorthand，不是信用评级。

| 维度 | 当前证据 | 链条读法 | 评分 |
| --- | --- | --- | --- |
| 收入 / 需求 | 2026Q1 收入 $11.12B、净利润 $1.59B、报道 EPS $2.74，核电发电量约 44,666 GWh，公司维持 2026 EPS 指引 $11-12 | 确认链条信号是否进入报告数字 | A-/B+ |
| 利润率 / 盈利 | 沿用原报告披露的报告期利润率、EPS、EBITDA、AFFO 或 FCF 口径 | 检验增长是有利润还是仅有规模 | B+ |
| 现金流 / 资产负债表 | 债务、现金、FCF、AFFO、EBITDA 或回购背景保留自原报告披露 | 决定公司能否承受本轮周期 | B |
| Backlog / bookings / RPO | Microsoft/Crane Clean Energy Center（Three Mile Island Unit 1）重启目标指向 2027，Meta 约 1.1GW 核电 PPA 说明 hyperscaler 电力需求正在合同化；Calpine 把叙事从纯核电扩展到可调度容量 | 区分承诺需求和叙事需求 | B+ |
| 估值容错率 | 当前价格锚点：$263.56（2026-07-30） | 高预期标的必须有更干净的兑现 | Caution |

## 4. 管理层与口径校验

这一节检查管理层执行和数据口径，而不是添加未经验证的新预测。核心规则是把公司披露 actuals 与推导估值情景分开。

| 检查项 | 当前处理 | 为什么重要 |
| --- | --- | --- |
| 公司披露 actuals | 报告期和财务数字保留自原报告 | 避免发明新季度 |
| 市场数据 | 价格快照重新锚定为 $263.56，日期 2026-07-30 | 防止 stale valuation math |
| 情景权重 | 用 bull/base/bear 权重推导风险偏斜 | 不是建议或目标价 |
| 来源质量 | 公司公告、filing、issuer page 或已列 source 继续留在附录 | 保持审计线索 |

管理层在报告数字和链条角色一致时得分；如果 guidance、bookings 或资本配置依赖本报告无法验证的假设，则需要降权。

## 5. 牛市逻辑

牛市逻辑是本报告链条信号继续增强的最强版本。

| 牛市驱动 | 证据 | 更强确认 |
| --- | --- | --- |
| 需求穿透 | 补齐 AI 基建 power 层可调度电力公共约束：CEG 用既有核电 fleet、Calpine 天然气/地热容量、长期 PPA 和 PJM 容量价格验证 AI 数据中心是否真的愿意为稳定清洁电力与可调度容量付溢价 | 下一报告期继续确认同一方向 |
| 财务转化 | 2026Q1 收入 $11.12B、净利润 $1.59B、报道 EPS $2.74，核电发电量约 44,666 GWh，公司维持 2026 EPS 指引 $11-12 | 收入转化为利润率、现金流或 backlog |
| 交叉校验支持 | VST, NRG, OKLO | 相邻报告同向移动 |
| 估值韧性 | PPA 执行、Calpine 整合、PJM 容量价格和监管路径同时改善 | 基本面继续验证，倍数不收缩 |

建设性情景不只是股价上涨，而是支持本公司的同一组数据也让整条链条 read-through 更紧。

## 6. 熊市逻辑

熊市逻辑是本报告链条信号可能误导、或已经被估值充分反映的最强版本。

| 熊市驱动 | 风险证据 | thesis-breaking signal |
| --- | --- | --- |
| 预期风险 | 当前价格锚点 $263.56（2026-07-30） | 公司表现不错但已经无法超过内嵌预期 |
| 链条分化 | 相邻报告无法确认同一信号 | 瓶颈在其他 layer，或需求被提前拉动 |
| 执行风险 | guidance、backlog 或产能转化放缓 | 报告证据停止支持该角色 |
| 估值压缩 | 监管延误、容量价格回落或资产负债表压力上升 | 长期故事未变但倍数先收缩 |

偏空读法不否认公司质量，而是追问质量是否已经被资本化，以及本报告是否过度外推了现有证据。

## 7. 关键不确定性与失效条件

| 不确定性 | 为什么重要 | 何时复核 |
| --- | --- | --- |
| 核电 PPA 合同化 | Microsoft/Meta 等 hyperscaler PPA 容量、价格和上线时间继续明确 | PPA 细节与上线进度 / PPA terms and delivery timing |
| Crane/Three Mile Island 重启审批 | FERC/NRC/州层面审批、成本分摊或居民电价争议加速或延误 | 监管进度 / regulatory milestones |
| PJM 容量价格 | PJM 数据中心容量采购提前至 2026-09 后，容量价格明显上行或回落 | PJM 容量拍卖/采购结果 |
| Calpine 整合、净债务与 capex 纪律 | Calpine 整合、核电延寿、重启或 uprate 投入导致净债务和 FCF 压力扩大 | 2026-Q2 整合、现金流与债务 / Q2 integration, cash flow and debt |
| AI 电力估值溢价 | AI capex 或数据中心建设预期下修，但 CEG 仍按高电力稀缺溢价交易 | AI capex 指引与电力股估值 / AI capex guides and power-equity multiples |

失效条件：

- 牛市逻辑失效：下一次报告显示需求、转化或 peer confirmation 变弱。
- 熊市逻辑失效：基本面继续改善，同时估值由现金流、backlog 或订单证据支撑。
- 链条读法失效：本报告单独移动，但相邻 layer 没有确认。

## 8. 估值背景

> **估值边界（2026-10-23，Mode A）：** 本节仍按 2026-07-30 锚定的旧口径（$263.56、约 3.569 亿股、净债务约 $21.6B、企业价值约 $116B）。2026-10-14 Brazos Valley 剥离已交割，但交割稿未披露所得款，其对净债务的影响待 Q3 财报（日历 2026-11-09，estimated）及 10-Q 后由 Mode B 重算；下文倍数不是按当前市价的估值。

估值只作为风险背景，不是投资建议。当前 $263.56 股价可用 2026 EPS 指引 $11-12 做情景锚定，同时约 3.9x EV/TTM sales 说明市场已经在资本化 power-scarcity premium。

**情景网格：**

| 情景 | 驱动假设（PPA / 监管 / 容量价格 / 资产负债表） | 估值含义（贵 / 合理 / 便宜 vs 现价） | 概率权重 |
| --- | --- | --- | --- |
| 牛市情景 | Microsoft/Meta 等 hyperscaler PPA 的容量、价格和上线节奏更清晰；Crane/Three Mile Island 重启监管路径推进；Calpine 可调度容量和 powered-land optionality 被 PJM 容量价格确认；净债务和 FCF 压力可控 | 当前价格会显得合理到略便宜，因为 CEG 同时拿到 24/7 clean power 和 dispatchable capacity 的稀缺溢价 | 30% |
| 基准情景 | 2026 EPS 指引 $11-12 兑现；PPA 与 Crane 重启继续推进但细节仍待验证；Calpine 整合按计划进行，PJM 容量价格偏强但不线性上行；资产负债表纪律维持 | 当前价格大体定价基准情景：资产质量高，但 AI power premium 已经明显 | 50% |
| 熊市情景 | Crane 重启审批、成本分摊或居民电价争议延误；Calpine/capex 抬高净债务和 FCF 压力；PJM 容量价格回落，AI capex 预期下修 | 当前价格会显得偏贵，风险来自稀缺性溢价压缩而不是资产质量崩坏 | 20% |

**已定价预期与预期差（2026-07-31 按 2026-07-30 收盘重新推导）：** 以 $263.56 和 2026 EPS 指引中点约 $11.50 计，CEG 约为 22.9x forward EPS；若市场回到 16-18x 的高质量发电/utility-plus 框架，同一价格需要约 $14.6-16.5 的可持续 EPS 或持续的容量稀缺溢价来支撑——门槛高于旧锚点隐含的约 $13-15。我们的基准情景承认核电 fleet、Calpine 和 PPA 的质量，但认为多数正面要素已被当前带日期价格资本化。30% 牛市 / 50% 基准 / 20% 熊市给出的预期差接近平衡，因此中性是情景工作的结果，而不是回避判断。

关键估值问题是：下一组证据能否让 EPS 和 capacity-value denominator 增长快于市场给的 multiple 增长。

## 9. 催化与监测

> **2026-12-22 PJM 容量拍卖更新**. Constellation 12 月 22 日提交的 8-K 披露，2029/30 交付年 PJM 基础剩余拍卖中，公司位于 PJM 的电厂全部中标，合计 18,625 MW，其中核电 15,650 MW、化石及其他电源 2,975 MW。分区表所列中标价格约为 338 美元／MW-日，结果自 2029 年 6 月 1 日生效。 该结果给出了公司 PJM 容量的远期清算读数。公司称核电容量收入计入生产税收抵免的总收入计算。原监测条件所指的 PJM 一次性可靠性兜底采购仍待单独核查。 已发布的观点与确信度沿用原文。估值数字沿用原报告的历史截点。 [来源 1](https://www.sec.gov/Archives/edgar/data/1868275/000186827526000134/ceg-20261222.htm)

| 监测项 | 最新读数 | 触发器 | 下次检查 |
| --- | --- | --- | --- |
| 核电 PPA 合同化 | Meta 约 1.1GW 核电 PPA；Microsoft/Crane restart 目标 2027 | Microsoft/Meta 等 hyperscaler PPA 容量、价格和上线时间继续明确 | PPA 细节与上线进度 / PPA terms and delivery timing |
| Crane/Three Mile Island 重启审批 | Crane Clean Energy Center 目标 2027 重启 | FERC/NRC/州层面审批、成本分摊或居民电价争议加速或延误 | 监管进度 / regulatory milestones |
| PJM 容量价格 | PJM 已将数据中心容量采购节奏提前至 2026-09 | PJM 数据中心容量采购提前至 2026-09 后，容量价格明显上行或回落 | PJM 容量拍卖/采购结果 |
| Calpine 整合、净债务与 capex 纪律 | Calpine 已于 2026-01-07 完成；Q1 净债务约 $21.7B，EV 约 $107B；**2026-10-14 Brazos Valley（606MW）出售已交割，交割稿未披露所得款，净债务影响待 Q3 10-Q；约 4.4GW PJM 资产出售预计 2026 年底前交割（2026-10-23 更新）** | Calpine 整合、核电延寿、重启或 uprate 投入导致净债务和 FCF 压力扩大 | 2026-Q2 整合、现金流与债务 / Q2 integration, cash flow and debt |
| AI 电力估值溢价 | $263.56、约 $94.1B 市值、约 3.9x EV/TTM sales | AI capex 或数据中心建设预期下修，但 CEG 仍按高电力稀缺溢价交易 | AI capex 指引与电力股估值 / AI capex guides and power-equity multiples |

未来 rerun 应由这些项目触发。只有当 monitoring update 改变链条 read-through 或估值容错率时，报告才需要实质更新。

## 10. 同行比较与结论复盘

| Peer / benchmark | 研究书中的角色 | 与本报告如何对照 |
| --- | --- | --- |
| VST | nuclear/gas merchant peer | 确认、反驳或限定同一链条问题 |
| NRG | merchant + retail dashboard | 确认、反驳或限定同一链条问题 |
| OKLO | nuclear optionality risk anchor | 确认、反驳或限定同一链条问题 |
| GEV | grid/turbine equipment | 确认、反驳或限定同一链条问题 |

Constellation Energy 的链条验证任务，是判断 AI 数据中心是否愿意为 clean baseload、可调度容量和 PJM 可靠性稀缺支付持久溢价。CEG 的资产质量高于普通发电商：既有核电 fleet、Microsoft/Meta PPA、Calpine 可调度容量和 PJM 容量价格共同构成 power common-constraint。但研究判断必须把资产质量和估值分开。

预期差接近平衡但溢价更重：在 $263.56、约 22.9x 2026 EPS 指引中点和约 3.9x EV/TTM sales 上，市场为核电 PPA、Calpine 可调度容量和 PJM 容量稀缺付出的溢价高于旧锚点；我们的基准情景认可方向，但认为当前价格留下的安全边际更少，因此立场维持中性观察而非移动。

当前立场是 **中性观察，中确信**。30% 牛市 / 50% 基准 / 20% 熊市的情景网格说明，CEG 是高质量 power anchor，但基准情景已经基本被资本化。中性不是没有观点，而是高质量资产与高预期在当前价格大致平衡。

升级触发条件：如果Microsoft/Meta等PPA的容量、价格和上线时间更明确，Crane/Three Mile Island重启监管路径按期推进，Calpine整合不推高净债务/FCF压力，且PJM容量价格继续强化，则上调至constructive。降级触发条件：如果Crane重启审批或成本分摊延误、Calpine整合抬高杠杆和capex压力，PJM容量价格回落，或AI capex预期下修而CEG仍按高电力稀缺溢价交易，则下调至cautious。

## 附录：来源与假设

- Brazos Valley Energy Center（606MW，ERCOT）于 2026-10-14 完成出售给 LS Power、约 4.4GW PJM 资产出售预计 2026 年底前交割，参考 Constellation 交割稿：https://www.constellationenergy.com/news/2026/10/constellation-completes-sale-of-brazos-valley-energy-center-to-ls-power.html。仅用于 2026-10-23 Mode A 事实更新；交割稿未披露对价或所得款，未重算任何估值输入。
- 2026Q1 收入 $11.122B、EPS $2.74、核电发电量 44,666 GWh、2026 EPS 指引 $11-12、Crane/Three Mile Island restart 目标，参考 Investor's Business Daily 报道：https://www.investors.com/news/nuclear-stock-constellation-energy-affirms-goal-guidance-earnings-beat/。
- Constellation 于 2026-01-07 完成 Calpine 收购、合并平台约 55GW、覆盖核电/天然气/地热等资产，参考 SEC 8-K press release exhibit：https://www.sec.gov/Archives/edgar/data/1868275/000110465926001780/tm2532248d1_ex99-1.htm。
- 2026Q1 业绩已反映 Calpine 加入，Q1 operating revenue $11.122B、net income attributable to common shareholders $1.590B，参考 SEC Q1 2026 earnings release：https://www.sec.gov/Archives/edgar/data/1868275/000186827526000063/ceg-20260511991.htm。
- PJM 将数据中心容量采购提前至 2026-09、市场对 CEG/VST/NRG 的反应，参考 MarketWatch 报道：https://www.marketwatch.com/story/constellations-and-vistras-stocks-rally-as-power-grid-operator-speeds-up-data-center-deals-67b95021。
- Meta 与 Constellation 约 1.1GW 长期核电 PPA 的背景，参考 Axios 报道：https://www.axios.com/2026/01/09/meta-nuclear-deal-vistra-terrapower-oklo。
- CEG 价格锚点为 2026-07-30 收盘 $263.56、约 $94.1B 市值；现金/债务/现金流与季度财务表沿用 2026-07-04 经 Yahoo Finance/yfinance 拉取的口径。

- 2026-07-06 深度升级保留原先已核验事实基础，并补齐结构、表格、同行比较、情景权重和 monitoring parity。
- v5 情景网格与已定价预期段落使用同一个 2026-07-02 价格锚点；权重用于说明预期差和偏斜，不构成投资建议、预测或目标价。
