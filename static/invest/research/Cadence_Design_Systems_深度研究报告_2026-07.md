# Cadence Design Systems 深度研究报告 - AI 设计复杂度的 EDA/IP backlog 仪表盘

标的收录日期：2026-07-05
最近更新日期：2026-12-28
代码：NASDAQ: CDNS
免责声明：本报告仅用于信息与研究交流，不构成任何投资建议，请自行完成尽职调查。

---

## 执行摘要

> **框架角色：** Cadence Design Systems 是 AI 基建 EDA/IP 层的仪表盘。本报告的任务是验证链条信号，而不是把单一公司数据直接变成投资建议。

**一句话论点：** AI 基础设施 eda-ip 层的 backlog / execution 仪表盘：CDNS 验证 AI demand 是否出现在 design automation、IP、simulation、backlog、RPO 和 agentic design workflows。~~Q1 2026 revenue $1.474B、non-GAAP operating margin 44.7%、non-GAAP EPS $1.96；季度末 backlog $8.0B，未来 12 个月预计从 RPO 确认收入 $4.0B。FY2026 指引 revenue $6.125-6.225B、non-GAAP EPS $7.85-7.95。~~ **2026-07-27 事实更新：** Q2 2026 revenue $1.584B（同比 +24%）、non-GAAP operating margin 45.5%、non-GAAP EPS $2.11；季度末 backlog $8.1B（公司口径 record），next-12-month RPO revenue $4.2B；Core EDA / Semiconductor IP / System Design & Analysis 收入同比 +18% / 超过 +40% / +37%；FY2026 指引上修至 revenue $6.26-6.34B、non-GAAP EPS $8.05-8.15、operating cash flow 约 $2B。~~$373.14、市值约 $102.9B、EV 约 $104.5B、约 16.9x EV/sales 与约 47.2x non-GAAP P/E 均为基于当时 Q1 指引的 2026-07-02 初始估值快照；本次不使用旧价格对 Q2 新指引重新估值。谨慎 / 中确信维持不变。~~ **2026-07-31 更新 —— 此前推迟的估值复核已完成（见下方重新裁定批注）：** <del>以 2026-07-30 收盘 $332.82 计，市值约 $91.8B、EV 约 $93.4B，对照上修后的 FY2026 指引约为 14.8x EV/sales、约 41.1x non-GAAP P/E。立场调整为 neutral-watch / 中确信。</del>（历史，已被下文取代）**2026-12-28 重新估值：** 以 12 月 24 日收盘 $279.62 计，市值 $77.0B、EV $78.2B，对照 10 月上修的 FY2026 指引为 **12.2x EV/sales**、**33.3x non-GAAP P/E**。2028 年底情景加权价值为每股 **$300.25**，比现价高 7.4%，年化约 +3.6%，低于我们作参考的每年 8%。立场维持 **neutral-watch / 中确信**。

**立场（2026-12-28 按 2026-12-24 收盘复核；不变）：** **neutral-watch / 中确信。** 现价给出的预期回报为正但很小，按情景表约每年 +3.6%，而且取决于退出倍数：低 3 倍为每年 −2.2%，高 3 倍为 +9.1%。下调条件有几部分按字面已成立（IP 增速放缓，近期收购拉低 GAAP 营业利润率），但按现价重算的情景表并不指向下调。这取决于 12 月 22 日单日 13.9% 的下跌；按前一日收盘，加权价值比股价低 6.9%。上调条件只满足一部分：Q3 收入高于指引，EV/sales 降到 12.2x，但 AI agent 采用仍没有付费或收入口径。见第 8 节和第 10 节的触发条件核对。<del>2026-07-31 的理由：此前判定为谨慎，理由是在冻结的 2026-07-02 框架下，价格已经前置资本化 backlog、RPO、IP 和 agentic design workflows 的大部分好消息。旧框架推迟的“单独当前价格与估值复核”已于 2026-07-30 收盘完成：对照上修后的 FY2026 指引约 14.8x EV/sales、约 41.1x non-GAAP P/E。倍数已被价格下行与分母上行两个方向同时消化，因此支撑谨慎判断的那句具体主张不再成立；但 Q3 确认仍未到位。</del>

> **旧价格复核批注 —— 按其写法已失效，被下方的重新裁定取代。** ~~2026-07-31 价格复核：CDNS 于 2026-07-29 收于 $332.76，对照 $373.14 锚点为 -10.8%；下文数字按其标签阅读，估值框架、情景网格、立场与确信度均不变，`priceAsOf` 刻意保留。~~

> **2026-07-31 立场重新裁定（锚定 2026-07-30 收盘）—— 立场由谨慎调整为 neutral-watch。** 业主裁决（2026-07-31）：已发布的立场及其理由必须在**当前价格**上成立。本次即为冻结的 2026-07-02 框架明确推迟的那次“单独当前估值复核”。CDNS 于 **2026-07-30** 收于 **$332.82**，较 2026-07-02 的旧锚点 $373.14 为 **-10.8%**。按约 2.758 亿股与约 $1.6B 净债务计，市值约 **$91.8B**、企业价值约 **$93.4B**。对照 2026-07-27 上修并已记录于上文的 FY2026 指引（revenue $6.26-6.34B、non-GAAP EPS $8.05-8.15），约为 **14.8x EV/sales**、约 **41.1x non-GAAP P/E**；若仍用旧 Q1 指引则约为 15.1x 与 42.1x。冻结框架为约 16.9x 与约 47.2x。本次没有新增任何预估：只改了价格输入，分母用的是公司自己上修后的指引。**谨慎判断此前几乎完全建立在估值上**——原文表述是价格“已经前置资本化大部分好消息”——**而该前提已被两个方向同时消化：** 分子下跌约 11%，同时指引、backlog（$8.1B，公司口径 record）与 next-12-month RPO（$4.2B）全部上行。也没有独立的执行腿支撑谨慎：熊市情景要求 backlog/RPO 转化延迟、IP 增速不足、Hexagon 稀释 margin，而 Q2 在每一项上都给出相反证据（Core EDA +18%、IP 超过 +40%、System Design & Analysis +37%、non-GAAP operating margin 45.5%）。**因此立场调整为 neutral-watch（中确信）。** 不直接上调至 constructive：上调触发条件要求 Q3 2026 确认 record backlog 与 RPO 继续干净转化，该证据尚不存在。**2026-12-28 补注：** 本条为历史记录。它依据的 Q2 读数有两项已经变化：IP 增速在 Q3 放缓到 24%；按本站估算，两年都计入 Hexagon D&E 时，System Design & Analysis 在 Q2 和 Q3 都大致持平，报告口径是 +37% 和 +30%（见第 9 节）。当前数字见下方 2026-12-28 批注。

> **2026-10-27 事实更新（Mode A；2026Q3，截至 2026-09-30 的季度；2026-10-26 发布）：** revenue **$1.633B**（同比 +22%，2025 Q3 为 $1.339B），高于 $1.595-1.625B 的 Q3 指引上沿；GAAP 营业利润率 **26.2%**（2025 Q3 31.8%），non-GAAP 营业利润率 **44.1%**（2025 Q3 47.6%；2026 Q2 45.5%）；摊薄 EPS GAAP **$1.05**／non-GAAP **$2.11**。季度末 **backlog 为公司口径 record $8.2B**（Q2 $8.1B），**未来 12 个月 RPO 收入 $4.2B**（与 Q2 持平）。Core EDA／Semiconductor IP／System Design & Analysis 收入同比 **+20%／+24%／+30%**（产品结构 69%／15%／16%）。AI Super Agents 逾 100 个 active customer engagements，并发布 Maestro 领域模型组合；两者均未量化为收入。**FY2026 指引再上修**至 revenue **$6.387-6.417B**（约 +21%；前值 $6.26-6.34B）、non-GAAP EPS **$8.37-8.43**（前值 $8.05-8.15）、operating cash flow 约 $2.0B；Q4 指引 revenue $1.695-1.725B、non-GAAP EPS $2.19-2.25。Q3 回购 $400M，董事会 2026-10-23 另授权 $2.5B。来源：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cdns10262026ex9901.htm)、[CFO commentary Exhibit 99.02](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)。<del>估值边界：下文估值数字（2026-07-30 收盘 $332.82、约 14.8x EV/sales、约 41.1x non-GAAP P/E）以 2026-07-30 为基础、以当时的 FY2026 指引为分母；上修后的指引改变了分母，当前股价、股本与现金债务待 Mode B 重算。本次未重新裁定立场。</del>重算已于 2026-12-28 完成，见下一条批注。

> **2026-12-28 重新估值（按 2026-12-24 收盘）：立场维持 neutral-watch、中确信。** CDNS 于 12 月 24 日收于 **$279.62**，比 7 月锚点 $332.82 低 16.0%。按稀释股数 275.278M 计，市值 $76,973M。9 月 30 日现金 $1,452M、债务本金 $2,650M，净债务 $1,198M，EV 为 **$78,171M**。对照 10 月 FY2026 指引中值（收入 $6,402M、non-GAAP EPS $8.40），为 **12.2x EV/sales**、**33.3x non-GAAP P/E**。只换价格、其余沿用 7 月数字，则为 12.5x 和 34.5x。
>
> - **价值。** 2028 年底情景为牛市 $429.01、基准 $319.03、熊市 $183.11，按 20/50/30 加权为 **$300.25**，累计 +7.4%，**年化 +3.6%**。这是情景表第一次给出每股价值（第 8 节）。
> - **价格变化集中在一天。** 按本站价格记录，CDNS 在 12 月 22 日由 $322.41 跌到 $277.71，跌 13.9%；Synopsys 同日跌 10.7%。按 12 月 21 日收盘价，同一组情景价值比股价低 6.9%，而不是高 7.4%。预期回报转正，以及“情景表不支持下调”的判断，都取决于这次下跌。没有找到公司解释下跌原因的申报或公告。
> - **下调条件。** 各部分之间是“或”，其中几部分按字面已成立：IP 增速由 Q2 的超过 40% 放缓到 Q3 的 24%；10-Q 把近期收购列为 GAAP 营业利润率下降的首要原因，Hexagon D&E 是其中最大的一笔，远超其他几笔。改变立场还需要按现价重算的情景表指向同一方向，而它没有：加权价值比现价高 7.4%，按 7 月价格算则低 9.8%。立场不变。
> - **两年都计入 Hexagon D&E 的增长。** Q3 收入报告口径增长 22.0%；两年都计入 Hexagon D&E，则为 16.9%。按本站估算，System Design & Analysis 在这一口径下大致持平，报告口径是 +30%，其中一部分可能是 D&E 自身收入下降（第 9 节）。
> - **新的出口规则。** 自 12 月 15 日起，美国规则要求用于背面供电芯片的设计软件向全球出口都须取得许可。没有找到 Cadence 关于其影响的披露，本报告没有量化（第 7 节）。
> - **外部 AI 模型。** OpenAI 在 12 月展示了一个能设计 CPU 内核的模型，结果来自仿真。它可能分走设计工具的工作，也可能增加工具用量。OpenAI 还在 9 月与 Cadence 最接近的同行 Synopsys 签约，共同开发芯片设计模型。目前没有证据能估算影响大小（第 7 节）。
>
> 来源：[2026Q3 10-Q](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm) · [Q3 CFO commentary](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm) · [Q3 业绩稿](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cdns10262026ex9901.htm) · [12 月 15 日出口规则](https://www.govinfo.gov/content/pkg/FR-2026-12-15/pdf/2026-25447.pdf) · [OpenAI](https://openai.com/index/voyager/) · [OpenAI 与 Synopsys](https://investor.synopsys.com/news/news-details/2026/OpenAI-and-Synopsys-Announce-GPT-Synopsys-Frontier-Intelligence-to-Revolutionize-Chip-Design/default.aspx)

| 指标 | 当前读数 |
| --- | --- |
| Report id | cadence-2026 |
| 链条层级 / 角色 | eda-ip / dashboard |
| 最新报告期 | ~~2026Q1~~ ~~2026Q2（2026-07-27 更新）~~ **2026Q3（2026-10-27 事实更新；<del>估值仍按 2026-07-30 基础</del>估值已重新锚定 2026-12-24）** |
| 价格快照 | <del>$332.82，截至 2026-07-30 （历史2026-07-30估值基础，当前估值待Mode B）</del> **$279.62，截至 2026-12-24**（−16.0%） |
| 本次升级后 coverageTier | full |
| Stance | ~~谨慎 / 中确信~~ **neutral-watch / 中确信（2026-10-27措辞纠正：对齐2026-07-31既有裁定；未重判）；2026-12-28 重新估值后不变** |
| 估值用途 | 情景与风险容错率，不是目标价 |

## 1. 业务与链条角色

业务问题不是泛泛介绍公司，而是说明 Cadence Design Systems 在 AI 基建价值链里承担什么验证工作。原报告已经建立核心事实：它是 EDA/IP 层的仪表盘，因此只有当订单、收入结构、资产负债表和 monitoring 项能确认或证伪链条时，公司数据才有研究意义。

补齐 EDA/IP backlog 仪表盘：CDNS 验证 AI 复杂度是否进入 backlog、RPO、IP 和 agentic design flow

| 链条变量 | 当前事实基础 | 研究含义 |
| --- | --- | --- |
| Layer job | eda-ip / dashboard | 限定本报告能证明的问题 |
| 需求信号 | 补齐 EDA/IP backlog 仪表盘：CDNS 验证 AI 复杂度是否进入 backlog、RPO、IP 和 agentic design flow | 应确认真实 AI 基建拉动 |
| 财务锚点 | ~~Q1 2026 revenue $1.474B、non-GAAP operating margin 44.7%、non-GAAP EPS $1.96~~ ~~Q2 2026 revenue $1.584B、non-GAAP operating margin 45.5%、non-GAAP EPS $2.11~~ **Q3 2026 revenue $1.633B、non-GAAP operating margin 44.1%、non-GAAP EPS $2.11（2026-10-27 更新）** | 必须体现在收入、利润率、backlog 或现金流 |
| 估值锚点 | <del>2026-07-30 重新锚定：$332.82、EV 约 $93.4B、按上修后 FY2026 指引约 14.8x EV/sales 与约 41.1x non-GAAP P/E（旧冻结框架：约 16.9x / 约 47.2x）</del> **2026-12-24 重新锚定：** $279.62、EV $78.2B、按 10 月 FY2026 指引 12.2x EV/sales 与 33.3x non-GAAP P/E | 决定失望容错率 |
| 交叉校验 | 与相邻报告和 coverage-map crossChecks 对照 | 避免单公司叙事 |

## 2. 行业与竞争格局

竞争判断不是普通行业排名，而是相邻节点是否确认同一条建设链。强报告应获得附近 layer 的支持；如果 peer 分化，链条解释就要降权。

| 可比 / cross-check | 为什么重要 | 如何确认 thesis |
| --- | --- | --- |
| SNPS | EDA common constraint | 证据方向与本报告一致 |
| TSM | advanced-node design pull | 证据方向与本报告一致 |
| AVGO | custom silicon demand | 证据方向与本报告一致 |
| MRVL | custom ASIC architecture check | 证据方向与本报告一致 |

竞争风险也有非对称性。公司可以很优质，但如果市场已经充分定价，或真实瓶颈转移到其他 layer，它仍可能不是好的确认信号。

**Synopsys 与 Amazon 的 IP 协议（2026-12-28 新增）。** 9 月 30 日，Synopsys [宣布与 Amazon 签订多年协议](https://investor.synopsys.com/news/news-details/2026/Synopsys-and-Amazon-Announce-Strategic-Multi-year-IP-Agreement-for-Custom-Silicon-Collaboration-Also-Extends-to-Cloud-and-AI-Powered-Engineering/default.aspx)，金额超过 $1B。协议涵盖为 Amazon 自研芯片定制的芯片 IP，按授权费加版税收费，并扩大 Amazon 对 Synopsys 设计工具和 AI 工具的使用。大型云厂商在向外采购芯片 IP，这也是 Cadence 解释自身 IP 增长的原因之一，但这份合同给了它最接近的同行。没有找到这份协议是否取代 Cadence 业务的说法，第 9 节的 IP 读数不变。

## 3. 财务健康矩阵

财务部分把原报告 prose fact base 转为可复核 scorecard。评分是分析 shorthand，不是信用评级。

| 维度 | 当前证据 | 链条读法 | 评分 |
| --- | --- | --- | --- |
| 收入 / 需求 | ~~Q1 2026 revenue $1.474B、non-GAAP operating margin 44.7%、non-GAAP EPS $1.96~~ ~~Q2 2026 revenue $1.584B、non-GAAP operating margin 45.5%、non-GAAP EPS $2.11~~ **Q3 2026 revenue $1.633B、non-GAAP operating margin 44.1%、non-GAAP EPS $2.11（2026-10-27 更新）** | 确认链条信号是否进入报告数字 | A-/B+ |
| 利润率 / 盈利 | 沿用原报告披露的报告期利润率、EPS、EBITDA、AFFO 或 FCF 口径。**2026Q3：GAAP 营业利润率 26.2%、non-GAAP 44.1%；FY2026 non-GAAP 指引 44.2%-45.2%** | 检验增长是有利润还是仅有规模 | B+ |
| 现金流 / 资产负债表 | 债务、现金、FCF、AFFO、EBITDA 或回购背景保留自原报告披露。**2026-09-30：现金 $1,452M，约 85% 由境外子公司持有；债务本金 $2,650M，其中 $500M 票据 2027 年 9 月到期；FY2026 指引经营现金流约 $2.0B、资本开支约 $240M** | 决定公司能否承受本轮周期 | B |
| Backlog / bookings / RPO | ~~季度末 backlog $8.0B，next-12-month RPO revenue $4.0B；IP revenue 同比 +22%~~ ~~2026Q2：backlog $8.1B（record），next-12-month RPO revenue $4.2B；revenue $1.584B（同比 +24%）~~ **2026Q3：backlog $8.2B（record），next-12-month RPO revenue $4.2B（环比持平）；revenue $1.633B（同比 +22%）（2026-10-27 更新）** | 区分承诺需求和叙事需求 | B+ |
| 估值容错率 | <del>当前价格锚点：$332.82（2026-07-30） （历史2026-07-30估值基础，当前估值待Mode B）</del> **2026-12-24 收盘 $279.62：33.3x non-GAAP P/E；把股权激励算作成本为 41.9x** | 高预期标的必须有更干净的兑现 | Caution |

## 4. 管理层与口径校验

这一节检查管理层执行和数据口径，而不是添加未经验证的新预测。核心规则是把公司披露 actuals 与推导估值情景分开。

| 检查项 | 当前处理 | 为什么重要 |
| --- | --- | --- |
| 公司披露 actuals | 报告期和财务数字保留自原报告 | 避免发明新季度 |
| 市场数据 | <del>价格快照重新锚定为 $332.82，日期 2026-07-30</del> **价格快照重新锚定为 $279.62，日期 2026-12-24** | 防止 stale valuation math |
| 情景假设 | 用 backlog、IP、margin 与 multiple regime 反推市场预期 | 不是建议或目标价 |
| 来源质量 | 公司公告、filing、issuer page 或已列 source 继续留在附录 | 保持审计线索 |

管理层在报告数字和链条角色一致时得分；如果 guidance、bookings 或资本配置依赖本报告无法验证的假设，则需要降权。

## 5. 牛市逻辑

牛市逻辑是本报告链条信号继续增强的最强版本。

| 牛市驱动 | 证据 | 更强确认 |
| --- | --- | --- |
| 需求穿透 | 补齐 EDA/IP backlog 仪表盘：CDNS 验证 AI 复杂度是否进入 backlog、RPO、IP 和 agentic design flow | 下一报告期继续确认同一方向 |
| 财务转化 | ~~Q1 2026 revenue $1.474B、non-GAAP operating margin 44.7%、non-GAAP EPS $1.96~~ ~~Q2 2026 revenue $1.584B、non-GAAP operating margin 45.5%、non-GAAP EPS $2.11~~ **Q3 2026 revenue $1.633B、non-GAAP operating margin 44.1%、non-GAAP EPS $2.11（2026-10-27 更新）** | 收入转化为利润率、现金流或 backlog |
| 交叉校验支持 | SNPS, TSM, AVGO | 相邻报告同向移动 |
| 估值韧性 | <del>2026-07-30：$332.82 按上修后 FY2026 指引对应约 14.8x EV/sales、约 41.1x non-GAAP P/E （历史2026-07-30估值基础，当前估值待Mode B）</del> **2026-12-24：$279.62 按 10 月 FY2026 指引对应 12.2x EV/sales、33.3x non-GAAP P/E** | 需要 backlog/RPO 与 IP 增长同时兑现，不能只靠叙事维持倍数 |

建设性情景不只是股价上涨，而是支持本公司的同一组数据也让整条链条 read-through 更紧。

## 6. 熊市逻辑

熊市逻辑是本报告链条信号可能误导、或已经被估值充分反映的最强版本。

| 熊市驱动 | 风险证据 | thesis-breaking signal |
| --- | --- | --- |
| 预期风险 | <del>当前价格锚点 $332.82（2026-07-30）</del> **2026-12-24 收盘 $279.62** | 内嵌预期已低于旧框架，但要求仍然不低：**按 28x 退出，要拿到每年 8% 的回报，到 2028 年收入需年增约 14.8%** |
| 链条分化 | 相邻报告无法确认同一信号 | 瓶颈在其他 layer，或需求被提前拉动 |
| 执行风险 | guidance、backlog 或产能转化放缓 | 报告证据停止支持该角色 |
| 估值压缩 | 任何 backlog、margin、Hexagon/Physical AI 或 agentic adoption 失误仍会被<del>当前约 41x P/E 框架放大，但放大倍数低于旧的约 47x 框架</del> **33.3x P/E（2026-12-24）放大，但程度低于 7 月的约 41x** | 长期故事未变但 multiple regime 先收缩 |

偏空读法不否认公司质量，而是追问质量是否已经被资本化，以及本报告是否过度外推了现有证据。

## 7. 关键不确定性与失效条件

| 不确定性 | 为什么重要 | 何时复核 |
| --- | --- | --- |
| Backlog / RPO 转化 | <del>$8.1B</del> **$8.2B（2026Q3）** backlog 与 $4.2B next-12-month RPO 按上修后的指引转收入 | ~~Q3 2026 results~~ **Q4 2026 results（发行人尚未公布发布日）** |
| Agentic design workflow | AgentStack / ChipStack / ViraStack / InnoStack 从产品叙事转为可衡量采用 | AI design-flow product adoption |
| 外部 AI 模型做芯片设计（2026-12-28 新增） | OpenAI 已展示能设计 CPU 内核的模型，并与 Synopsys 共同开发另一个。这类模型可能分走 EDA 工具的工作，也可能因为设计仍需检查而增加工具用量，但这部分用量可能流向 Synopsys | Q4 2026 results；首次披露量产使用 |
| IP / HBM / SerDes 增长 | IP revenue 继续由 AI infrastructure、HBM、PCIe、SerDes 拉动 | IP and protocol demand update |
| Hexagon / Physical AI 整合 | Hexagon D&E 扩展 system simulation 而不稀释 margin | SDA and Hexagon integration update |
| 估值与执行容错率 | <del>约 41x FY2026E non-GAAP EPS 下</del> **33.3x FY2026E non-GAAP EPS（2026-12-24）下**，backlog、margin 或 AI adoption 任一失误仍会放大 | valuation reset and guidance update |
| 出口管制（2026-12-28 新增） | 中国占前九个月收入 14.5%，12 月的一项规则又把部分 EDA 软件纳入全球许可 | 2027-01-10 关联方规则暂停到期；Q4 2026 results |

失效条件：

- 牛市逻辑失效：下一次报告显示需求、转化或 peer confirmation 变弱。
- 熊市逻辑失效：基本面继续改善，同时估值由现金流、backlog 或订单证据支撑。
- 链条读法失效：本报告单独移动，但相邻 layer 没有确认。

**外部 AI 模型（2026-12-28）。**

- **OpenAI 的 CPU 演示。** 12 月，[OpenAI 称](https://openai.com/index/voyager/)其 GPT-Ada 模型根据书面规格从头设计了一个 64 位 RISC-V CPU 内核。通过检查的设计，平均估算吞吐量是参考内核的 5.0 倍。这些是估算和仿真结果，没有找到制成芯片的说法。OpenAI 还说，检查设计和估算性能时全程使用 EDA 工具。
- **OpenAI 与 Synopsys。** 9 月 30 日，OpenAI 与 Cadence 最接近的同行 Synopsys [宣布签订多年协议](https://investor.synopsys.com/news/news-details/2026/OpenAI-and-Synopsys-Announce-GPT-Synopsys-Frontier-Intelligence-to-Revolutionize-Chip-Design/default.aspx)，共同开发 GPT-Synopsys。这是一个为使用 Synopsys 工具而优化的芯片设计模型，双方分享收入并联合销售。公告称双方互为“优先合作伙伴”（preferred partners），已与领先的半导体客户开始早期技术合作，没有给出推出日期。
- **Anthropic 的电路板测试。** 12 月 21 日，[Anthropic 称](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)其 Claude Opus 5.6 模型为一块电路板选择元件、设计电路并完成布局，五次尝试中有三次通过 Anthropic 的全部检查。这些电路板只做了仿真，没有实际制造。电路板设计工具属于 Cadence 的 System Design & Analysis 业务。
- **Cadence 自己的模型。** Cadence 在 10 月 26 日发布芯片和系统设计模型组合 Maestro，[称](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cdns10262026ex9901.htm)初步结果与通用模型相比，质量最多高 30%，token 效率最多为 5 倍，并称 Maestro 可以[与外部前沿模型配合使用](https://cadence.com/en_US/home/company/newsroom/press-releases/pr/2026/cadence-introduces-maestro-a-domain-specialized-ai-model.html)。这些是公司自己的说法。据[第三方转写](https://www.roic.ai/quote/CDNS/transcripts/2026-year/3-quarter)，CEO 在 Q3 电话会上说，Cadence “从一开始”（from the very beginning）就与 OpenAI 合作。
- **本站看法。** 这类模型对 Cadence 有两面：可能取代部分设计工作、压低其 AI agent 的定价，也可能在 EDA 工具上跑更多检查。有了 Synopsys 的协议，新增用量可能有一部分流向对手的工具。Synopsys 自己在 [10-K](https://www.sec.gov/Archives/edgar/data/883241/000088324126000027/snps-20261031.htm) 中说，客户或其他方开发的 AI 模型可能减少其部分工具的使用，或取代这些工具。Cadence 的 [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/813672/000081367226000016/cdns-20251231.htm) 只笼统提示了 AI 竞争风险。没有找到 Cadence 说明外部模型如何影响其收入的申报或公告，本报告没有量化。

**出口管制（2026-12-28）。**

- **背面供电规则。** 美国商务部的[暂行最终规则](https://www.govinfo.gov/content/pkg/FR-2026-12-15/pdf/2026-25447.pdf)于 12 月 15 日生效，新增出口分类 3D007（专为开发背面供电芯片设计的 ECAD 软件）和 3E005（相关技术）。出口到任何目的地都须取得许可，申请逐案审查，只保留两项许可例外：美国政府使用，以及战略贸易授权（STA）的一部分，规则序言称后者限于 A:5 国家组目的地。这项许可要求不包括视同出口（向外籍人员释放技术），但最近国籍或永久居留地在 D:1 或 D:5 国家组的人员除外。同一规则还新增 3D008（用于在 4.5 K 或更低温度下工作的芯片的 ECAD 软件），同样要求全球许可，并修订已有的 3D006（环绕栅极晶体管设计软件）；3D006 的修订实际改变了什么，尚未确认。意见征询截至 2027 年 2 月 16 日。没有找到 Cadence 关于其影响的申报或公告，也没有找到上述各类软件占收入多少的数字。
- **中国。** 前九个月收入 $680.7M，占 14.5%，同比 +35%。部分原因是上年基数低：2025 年 5 月 23 日至 7 月 2 日，美国曾临时要求对华 EDA 销售取得许可，压低了上年收入。Q3 为 $255.1M，占 15.6%，同比 +4%。10-Q 称美国可能考虑重新施加这类限制。
- **日期。** 50% 关联方规则的暂停[延至 2027 年 1 月 10 日](https://www.federalregister.gov/d/2026-22793)。出口管制法案 S. 6088 于 12 月 21 日送交总统，12 月 28 日读到的[状态文件](https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s6088.xml)没有成为法律的记录。通过的版本要求向受关注国家出口先进 AI 芯片须取得许可：其中性能最强的一类必须拒发许可，其余的须先向国会提交申请和一系列证明。法案还收紧对当地芯片制造设备及其维修的管制。在[送签文本](https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm)里没有找到提到电子设计自动化的地方。如果成为法律，仍可能通过中国芯片客户间接影响 Cadence。
- **量级。** 在基准情景下，中国收入减少一半，2028 年底价值由 $319.03 降到 $275.64 至 $293.51；全部失去则降到 $232.26 至 $267.99。区间对应减少的收入有 85% 或 50% 转为营业利润损失。

## 8. 估值背景

> **估值边界（2026-10-27；历史，已被下方 2026-12-28 重新估值取代）：** <del>第 8 节仍以 2026-07-30 为基础（$332.82；对照当时 $6.26-6.34B／$8.05-8.15 的 FY2026 指引约 14.8x EV/sales、约 41.1x non-GAAP P/E）。2026Q3 财报已把该指引上修至 revenue $6.387-6.417B、non-GAAP EPS $8.37-8.43，分母已过时；当前股价、股本与现金债务待 Mode B 重算。旧倍数不是按当前市价的估值。</del>

**2026-12-28 重新估值（按 2026-12-24 收盘）。** 7 月的情景表只有文字和权重，没有每股价值，所以旧判断在新价格下只能换算成倍数：

| 口径 | EV/sales | non-GAAP P/E |
| --- | --- | --- |
| 7 月价格 $332.82、7 月指引 | 14.8x | 41.1x |
| 新价格 $279.62，其余沿用 7 月数字 | 12.5x | 34.5x |
| 新价格、Q3 股数与净债务、10 月指引 | 12.2x | 33.3x |

按新价格，GAAP P/E 为 57.4x（指引中值 $4.87）。自由现金流约 $1,760M（经营现金流约 $2.0B 减资本开支约 $240M），对应 44.4x EV/FCF，占市值 2.3%。把股权激励算作成本（税前每股 $2.07，按 16.5% 的 non-GAAP 税率约合税后 $1.73），EPS 约 $6.67，P/E 为 41.9x。没有对 9 月 30 日之后的事项做调整：Q4 的 $400M 回购是计划，没有找到已完成金额。

**到 2028-12-31 的情景（首次写成数字）。** 价值等于退出 P/E 乘以本站 FY2028 non-GAAP EPS。所有输入都是研究假设；公司申报文件和业绩稿里没有找到 2026 年以后的指引。

| | 牛市 | 基准 | 熊市 |
| --- | --- | --- | --- |
| 权重 | 20% | 50% | 30% |
| 收入增速，2027 / 2028 | 18% / 16% | 14% / 13% | 7% / 6% |
| 2028 年收入 | $8,763M | $8,247M | $7,261M |
| 2028 年 non-GAAP 营业利润率 | 48.0% | 46.5% | 43.0% |
| 稀释股数 | 272M | 274M | 276M |
| 2028 年 non-GAAP EPS | $12.62 | $11.39 | $9.16 |
| 退出 P/E | 34x | 28x | 20x |
| 每股价值 | $429.01 | $319.03 | $183.11 |
| 累计 / 年化回报 | +53.4% / +23.6% | +14.1% / +6.7% | −34.5% / −18.9% |

**加权：$300.25，累计 +7.4%，2.02 年年化 +3.6%。** 加权价值对应每年 8% 回报的价格是 $257.01，10% 是 $247.66。这些是假设推出的结果，不是目标价。

输入的依据：

- **增速。** 两年都计入 Hexagon D&E，Q3 收入增长 16.9%（10 月 28 日 10-Q），报告口径为 22.0%。D&E 于 2026 年 2 月 23 日并入，等两年都含它，这约 5 个百分点的差距就会消失，所以基准情景低于 16.9%。公司公布的 12 个月内可从履约义务确认的收入为 $4.2B，比上年同期的 $3.5B 多约 20%（[2025Q3 业绩稿](https://www.sec.gov/Archives/edgar/data/813672/000081367225000144/cdns10272025ex9901.htm)）；今年的数字应含随 D&E 并入的合同，没有找到其金额。
- **利润率。** 按公司数字计算，2021-2025 年新增收入中有 54% 转为 non-GAAP 营业利润，2026 年指引为 45%。基准情景隐含 53%，牛市 57%，熊市 30%。7 月的基准情景写利润率“维持高 40% 附近”，而 FY2026 指引是 44.2%-45.2%，该说法偏高。CFO 关于 D&E 如何影响利润率的说法见第 9 节，只作背景，不作为输入。
- **退出倍数。** 最接近的同行 Synopsys 在 12 月 24 日为刚结束财年 EPS 的 27.6x、FY2027 指引中值的 22.3x（[12 月 8 日业绩稿](https://www.sec.gov/Archives/edgar/data/883241/000119312526491035/d165275dex991.htm)）。基准用 28x，牛市接近现在的 33.3x，熊市 20x。只有一个同行，依据偏薄；Synopsys 现在还包含 Ansys。
- **其他输入。** 其他支出沿用 2026 年指引中值 $96M。16.5% 的 non-GAAP 税率，公司只说预计用到 2026 财年。假设回购大致抵消股权激励。
- **权重。** 维持 20/50/30。指引上修和创纪录的 backlog 偏正面，出口规则、IP 增速放缓、收购费用和外部 AI 模型的风险偏负面，没有哪一项能支持具体调整多少。出口规则使熊市情景在方向上更可能，外部 AI 模型在这一边再加一项风险；若权重移向熊市，影响见下表 15/50/35 和 20/40/40 两行。
- **没有另加现金。** 假设自由现金流大部分用于回购，已反映在股数里。如果两年自由现金流（按 2026 年水平）留下一半，价值里约少算每股 $6.4。

| 变化 | 加权价值 | 年化回报 |
| --- | --- | --- |
| 退出 P/E −3 / +3 | $267.35 / $333.15 | −2.2% / +9.1% |
| 增速每年 −2 / +2 个百分点 | $289.45 / $311.25 | +1.7% / +5.4% |
| 利润率 −1.5 / +1.5 个百分点 | $290.25 / $310.25 | +1.9% / +5.3% |
| 税率 18.5% | $293.06 | +2.4% |
| 权重 15/50/35 | $287.96 | +1.5% |
| 权重 20/40/40 | $286.66 | +1.2% |
| 权重 25/50/25 | $312.55 | +5.7% |
| 权重 30/50/20 | $324.84 | +7.7% |

这些变化里，只有退出倍数高 3 倍能超过每年 8%，也只有低 3 倍会变成亏损。

**已定价预期与预期差（2026-12-28）。** 按 28x 退出和基准情景的利润率、股数，要拿到每年 8%，2027-2028 年收入需年增约 14.8%；只守住现价需约 6.4%。按 24x 退出，分别是 23.8% 和 14.7%。预期差略为正：现价不再要求每件事都做对，但也不足以补偿倍数继续下降的风险。同一组情景价值放在 7 月价格 $332.82 上是 −9.8%，放在 12 月 21 日收盘价 $322.41 上是 −6.9%。

估值只作为风险背景，不是投资建议。**本段其余文字和下面的旧表是 7 月的记录，作为历史保留。** <del>下表原本冻结于 2026-07-02 的价格和当时 Q1 指引；经 2026-07-31 重新裁定后，按 2026-07-30 收盘 $332.82 与上修后 FY2026 指引阅读。v5 用 backlog/RPO、IP 增长、margin、multiple regime 和概率权重解释当前 $332.82 计入了什么。 （历史2026-07-30估值基础，当前估值待Mode B）</del>

**情景网格（历史，2026-07-30 基础；已被上方 2026-12-28 情景取代）：**

| 情景 | 驱动假设（backlog / IP / margin / multiple regime） | 估值含义（贵 / 合理 / 便宜 vs 现价） | 主观概率权重 |
| --- | --- | --- | --- |
| 牛市情景 | $8.0B backlog 与 $4.0B next-12-month RPO 按指引转收入；IP/HBM/SerDes 延续 20%+ 增长；AgentStack / ChipStack / ViraStack / InnoStack 从叙事转为可量化采用；Hexagon/Physical AI 扩大 system simulation 而不稀释 margin；市场维持 mid-teens EV/Sales 溢价 | 只有 AI design complexity 同时进入订单、IP 和 margin，7 月 2 日快照才显得合理到略便宜 | 20% |
| 基准情景 | backlog/RPO 大体转化，IP 增长仍快但从 Q1 的 +22% 正常化；agentic design workflow 采用逐步出现但收入贡献有限；Hexagon 整合有短期成本；non-GAAP margin 维持高 40% 附近；multiple 从当前约 14.8x sales 继续向低十几倍收敛 （历史2026-07-30估值基础，<del>当前估值待Mode B</del>已被2026-12-28重新估值取代） | 现价偏满但不再紧绷：公司质量很好，基准情景仍大体被资本化，安全边际主要来自继续执行 | 50% |
| 熊市情景 | backlog/RPO 转化延迟，IP/HBM/SerDes 增速低于 AI 基建叙事；agentic workflow 采用不可量化；Hexagon/Physical AI 稀释 margin；客户预算或出口限制造成 EDA/IP 周期性；市场把当前 41x EPS multiple 压回普通高质量软件区间 （历史2026-07-30估值基础，<del>当前估值待Mode B</del>已被2026-12-28重新估值取代） | 现价会显得偏贵：denominator 与 multiple 同时承压，对执行瑕疵容忍度低 | 30% |

**已定价预期与预期差（2026-07-30 基础；历史，已被上方 2026-12-28 版本取代）：** <del>以收盘 $332.82、EV 约 $93.4B 和上修后 FY2026 指引计，CDNS 约为 14.8x EV/sales、41.1x non-GAAP P/E；旧的冻结 2026-07-02 框架按当时 Q1 指引为约 16.9x 与约 47.2x。当前价格仍要求 $8.1B record backlog 与 $4.2B next-12-month RPO 几乎无摩擦转化、IP/HBM/SerDes 延续高增长，并且 agentic design workflow 不是单纯产品叙事——但这些要求对应的内嵌倍数已明显下移，因此预期差由偏负转为大体均衡。</del>

## 9. 催化与监测

| 监测项 | 最新读数 | 触发器 | 下次检查 |
| --- | --- | --- | --- |
| Backlog / RPO 转化 | ~~Q1 2026 quarter-end backlog $8.0B，next-12-month RPO revenue $4.0B~~ ~~2026Q2（2026-07-27）：backlog $8.1B（record，环比约持平），next-12-month RPO revenue $4.2B；Q2 revenue $1.584B（+24% YoY）、non-GAAP EPS $2.11，FY2026 指引上修~~ **2026Q3（2026-10-26）：backlog $8.2B（record；Q2 $8.1B），next-12-month RPO revenue $4.2B（环比持平）；Q3 revenue $1.633B（同比 +22%），高于 Q3 指引上沿；FY2026 指引再上修至 revenue $6.387-6.417B、non-GAAP EPS $8.37-8.43；backlog gross additions／burn 仍未披露（读数：within，截至 2026-10-26）** **2026-12-28 补充（读数仍为 within，截至 2026-10-28）：** backlog 同比由 $7.0B 增长 17%，但较年初只增 5%；今年余额应含随 D&E 并入的合同；公司估计 FY2026 收入约 64% 来自年初 backlog，约 $4.10B | $8.1B backlog 与 $4.2B next-12-month RPO 按上修后指引转收入 | ~~Q2 2026 results~~ ~~Q3 2026 results（2026-10）~~ **Q4 2026 results（发行人尚未公布发布日）** |
| Agentic design workflow | ~~2026Q2：公司称 AI Super Agents 已出现 early traction 与初步客户结果，但未量化 agentic workflow 收入~~ **2026Q3（2026-10-26）：AI Super Agents 逾 100 个 active customer engagements，发布 Maestro 领域模型组合、多家客户部署进行中；engagement 是计数而非付费采用或收入，agentic workflow 收入仍未量化（读数：unclear，截至 2026-10-26）** | AgentStack / ChipStack / ViraStack / InnoStack 从产品叙事转为可衡量采用 | ~~AI design-flow product adoption~~ **Q4 2026 results（发行人尚未公布发布日）** |
| IP / HBM / SerDes 增长 | ~~Q1 IP business 同比 +22%，受 AI infrastructure、HPC、automotive 驱动~~ ~~2026Q2：Semiconductor IP 收入同比超过 +40%，公司归因于 Star IP、与 Intel 的重要协议及其他领先半导体客户 wins；未披露本季 HBM、PCIe 或 SerDes 拆分~~ **2026Q3（2026-10-26）：IP 收入同比 +24%，公司归因于 Star IP 在 interface、memory、foundation IP 的需求及与领先 hyperscaler、半导体公司和晶圆厂的合作；IP 占收入 15%；未披露 HBM、PCIe 或 SerDes 拆分（读数：unclear，截至 2026-10-26）** **2026-12-28 补充：** 增速由 Q2 的超过 40% 放缓到 Q3 的 24%，下调条件中“IP 增速放缓”一条按字面成立 | IP revenue 继续由 AI infrastructure、HBM、PCIe、SerDes 拉动 | ~~IP and protocol demand update~~ ~~Q3 2026 results（2026-10）~~ **Q4 2026 results（发行人尚未公布发布日）** |
| Hexagon / Physical AI 整合 | ~~System Design and Analysis revenue 同比 +18%，Hexagon D&E 增加 structural / multibody dynamics~~ ~~2026Q2：System Design & Analysis 收入同比 +37%，公司归因于 PCB、advanced packaging 采用与 Hexagon D&E 整合；官方未单列 Hexagon margin 稀释~~ **2026Q3（2026-10-26）：SDA 收入同比 +30%，归因于 PCB 与 advanced packaging 方案、Millennium 平台采用及 physical SDA 组合（占收入 16%；新闻稿本季未提及 Hexagon）；合并口径 non-GAAP 营业利润率 44.1%（上年同期 47.6%），acquired intangibles 摊销占收入由 1.9% 升至 4.9%，但新闻稿与 CFO commentary 均未把利润率下行归因于 Hexagon D&E，也未单列其利润率（<del>读数：unclear，截至 2026-10-26</del>）** **2026-12-28 改为 breached（GAAP 口径，截至 2026-10-28）：** 10-Q 把近期收购的费用超过其收入列为 GAAP 营业利润率下降的首要原因，D&E 是其中最大的一笔，远超其他几笔；10-Q、业绩稿和 CFO commentary 没有量化对 non-GAAP 利润率的影响。据[第三方转写](https://www.roic.ai/quote/CDNS/transcripts/2026-year/3-quarter)，CFO 在 Q3 电话会上说 D&E 今年几乎不贡献营业利润、拖累新增利润率（只作背景） | Hexagon D&E 扩展 system simulation 而不稀释 margin | ~~SDA and Hexagon integration update~~ ~~Q3 2026 results（2026-10）~~ **Q4 2026 results（发行人尚未公布发布日）** |
| 估值与执行容错率 | <del>基于上修后 FY2026 指引的 2026-07-30 读数：约 14.8x EV/sales、约 41.1x non-GAAP P/E</del> **2026-12-24 按 10 月指引：12.2x EV/sales、33.3x non-GAAP P/E。Q3 GAAP 营业利润率低于指引下限 1.3 个百分点；指引未计入的重组费占收入 2.6 个百分点，足以解释这一差距（读数：unclear，截至 2026-12-24）** | backlog、margin 或 AI adoption 任一失误仍会放大，但低于旧的约 47x 框架 | <del>Q3 2026 backlog/RPO 转化</del> **Q4 2026 results（发行人尚未公布发布日）** |

**2026-07-27 监测更新（不改变立场）：** Cadence 官方 Q2 2026 财报（8-K Exhibits 99.01/99.02，2026-07-27）显示：revenue $1,584.5M（同比 +24.2%，Q2 2025 为 $1,275.4M）、GAAP 营业利润率 28.4%、non-GAAP 营业利润率 45.5%、GAAP 摊薄 EPS $1.33、non-GAAP 摊薄 EPS $2.11。季度末 backlog 为公司口径 record $8.1B（环比 Q1 $8.0B 约持平），未来 12 个月预计从 remaining performance obligations 确认收入 $4.2B（Q1 为 $4.0B）。Core EDA / Semiconductor IP / System Design & Analysis 收入同比 +18% / 超过 +40% / +37%；IP 增长归因于 Star IP、与 Intel 的重要协议及其他领先半导体客户 wins，SDA 增长归因于 PCB、advanced packaging 与 Hexagon D&E 整合。管理层把 FY2026 指引上修至 revenue $6.26-6.34B、non-GAAP EPS $8.05-8.15、operating cash flow 约 $2B；Q3 收入指引 $1.595-1.625B。作为 semicap-eda-capex-commitment 读数，EDA/IP backlog 与 RPO 没有和下游 capex 上修背离，只降低而不消除 design-completion 风险。证据边界：backlog 环比约持平、公司未披露 gross backlog additions / burn、未量化 agentic workflow 收入，也未把 Q2 IP 增长拆分到 HBM、PCIe 或 SerDes。<del>2026-07-02 估值快照使用当时 Q1 指引，本次不重算；谨慎 / 中确信留待单独的当前价格估值复核。</del>（该复核已于 2026-07-31 和 2026-12-28 完成。）

**Q3 backlog 与 RPO 明细（10 月 28 日提交）。** 10-Q 附注 3 显示，$8.2B 尚未履约金额包含 $0.9B 不可取消的承诺，客户仍须选定产品与数量。剔除这类承诺后，公司预计未来 12 个月确认余额的 58%，按披露的舍入值计算约 $4.23B，与业绩稿的 $4.2B 预期一致。Q3 实际确认 $104.3M 年初递延收入，上年同期为 $102.5M。该实际兑现口径覆盖范围较窄，Q2 backlog 的总体转化率及上修后全年指引是否兑现仍待核实。**2026-12-28 补充：** 公司估计 FY2026 收入约 64% 来自年初 backlog，按指引中值约 $4.10B；2025 年 10-K 隐含的 12 个月内可确认金额（剔除承诺）约 $3.82B。两个口径覆盖的合同未必相同，所以这只能佐证转化，不能算出转化率。待客户选定产品的承诺一年内由 $0.4B 增至 $0.9B。[CFO commentary](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm) · [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/813672/000081367226000016/cdns-20251231.htm) · [Q3 2025 10-Q](https://www.sec.gov/Archives/edgar/data/813672/000081367225000148/cdns-20250930.htm) · [Q3 2026 Form 10-Q 附注 3](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm)

**Hexagon D&E 整合（10 月 28 日提交）。** Cadence 表示收购扩大了 System Design & Analysis 产品组合。Q3 产品与维护成本中的并购无形资产摊销由 $15.8M 增至 $46.1M，同比增加 $30.3M。公司将该增量主要归因于 D&E 的有限寿命无形资产，将合并 GAAP 营业利润率下降归因于近期收购的增量费用超过增量收入、非营利捐赠增加及产品服务组合。申报未量化 D&E 对 GAAP 或 non-GAAP 营业利润率的净贡献，<del>完整整合条件仍待核实。历史估值口径以及已发布的立场与确信度沿用原值。</del>所读申报文件也没有量化对 non-GAAP 的影响。[Q3 Form 10-Q 管理层讨论](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm)

**Q3 执行容错监测（10 月 26 日业绩）。** GAAP 营业利润率为 26.2%，较 7 月 27 日给出的 27.5%–28.5% 指引下限低 1.3 个百分点。Non-GAAP 营业利润率为 44.1%，处于 43.5%–44.5% 的原指引区间。GAAP 利润率低于指引，触及执行触发条件中的利润率一项。Backlog 转化及各产品的 AI 采用仍待核实。<del>历史估值口径以及已发布的立场与确信度沿用原值。</del>**2026-12-28 补充：** Q3 有 $42.2M 重组费，占收入 2.6%，来自 9 月启动的计划；7 月的指引表对这一项假设为 0%。剔除后 GAAP 营业利润率为 28.8%，高于指引区间。这是本站算法，不是公司的解释。[Q2 CFO commentary](https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm) · [Q3 CFO commentary](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)

**两年都计入 Hexagon D&E 的增长与利润率（2026-12-28 新增）。** 10-Q 附注 2 给出未经审计的备考数字，假设各期期初就已拥有 D&E：

| 期间 | 收入增速，报告口径 | 收入增速，备考口径 | 上年同期 GAAP 净利率，报告 → 备考 |
| --- | --- | --- | --- |
| 2026Q3 | 22.0% | 16.9% | 21.4% → 19.0% |
| 2026 年前九个月 | 21.7% | 16.8% | 18.7% → 16.4% |

净利率一列含收购摊销、股权激励和融资利息，不是营业利润率。由此得到两点：

- **System Design & Analysis。** 如果 D&E 上年同期收入（Q3 为 $58.7M）全部归入该类别，Q3 增速就由报告的 30% 降到约 0.6%，舍入误差范围为 −0.4% 到 +1.6%。同一方法算 Q2 约为 −0.2%，报告口径是 37%。这是本站按舍入后的占比估算的，不是公司披露的有机增速。这一口径还包含 D&E 自身收入的下降。据[第三方转写](https://www.roic.ai/quote/CDNS/transcripts/2026-year/3-quarter)，CFO 在 Q3 电话会上说，原预计 D&E 在 2026 年贡献约 $160M（本站理解为收入），实际略好。从 2 月 23 日并入起按约十个月平摊，$160M 约合每季 $48M，低于上年同季的 $58.7M。所以仅凭备考口径持平，不能说明 Cadence 在这一类别的原有产品没有增长。
- **Hexagon 利润率条件。** 本站判断“不稀释 margin”在 GAAP 口径下不成立。10-Q 把近期收购的增量费用（含摊销）超过增量收入，列为 Q3 营业利润率下降的首要原因。原文说的是近期收购整体。D&E 的收购对价约 $3.0B，2026 年另外三笔合计现金 $83.8M，公司称其业绩不重大。7 月 29 日提交的 Q2 10-Q 已提到这些费用超过新增收入，但 Q2 营业利润率因上年基数低仍然上升；Q3 是它首次成为利润率下降的首要原因。所读申报文件没有量化对 non-GAAP 利润率的影响。据[同一份转写](https://www.roic.ai/quote/CDNS/transcripts/2026-year/3-quarter)，CFO 在 Q3 电话会上说，D&E 今年几乎没有贡献营业利润，拖累了 2026 年的新增利润率，预计明年会有帮助。这里只作背景，不影响读数。

[2026Q3 10-Q 附注 2 与管理层讨论](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm) · [2026Q2 10-Q](https://www.sec.gov/Archives/edgar/data/813672/000081367226000092/cdns-20260630.htm)

未来 rerun 应由这些项目触发。只有当 monitoring update 改变链条 read-through 或估值容错率时，报告才需要实质更新。

## 10. 同行比较与结论

| Peer / benchmark | 研究书中的角色 | 与本报告如何对照 |
| --- | --- | --- |
| SNPS | EDA common constraint | 确认、反驳或限定同一链条问题 |
| TSM | advanced-node design pull | 确认、反驳或限定同一链条问题 |
| AVGO | custom silicon demand | 确认、反驳或限定同一链条问题 |
| MRVL | custom ASIC architecture check | 确认、反驳或限定同一链条问题 |

链条验证工作不变：Cadence Design Systems 是 EDA/IP 层的 backlog / execution 仪表盘，用来确认 AI design complexity 是否进入 design automation、IP、simulation、backlog、RPO 和 agentic design workflows。

<del>预期差现为大体均衡：以 2026-07-30 收盘 $332.82、按上修后 FY2026 指引约 14.8x EV/sales 和约 41.1x non-GAAP P/E 计，市场仍要求 backlog/RPO、IP/HBM/SerDes、agentic design workflow 与 Hexagon/Physical AI 整合同时兑现，但旧框架约 16.9x / 约 47.2x 的溢价已被价格下行与分母上行共同消化，因此立场由谨慎调整为 neutral-watch。</del>（2026-07-31 结论，历史。）**2026-12-28 结论：** 按 $279.62、12.2x EV/sales 和 33.3x non-GAAP P/E，预期差略为正，但不够大：情景加权约每年 +3.6%，低于 8% 的参考线。基准情景要求 2027、2028 年收入增长 14% 和 13%、non-GAAP 营业利润率 46.5%，并且已经假设倍数降到 28x。

~~当前 stance 是 **谨慎，中确信**。20% 牛市 / 50% 基准 / 30% 熊市的情景网格给出负偏斜：牛市必须看到 backlog、IP、agentic workflow 和 margin 同步验证，基准情景已大体被当前价格资本化，熊市则来自任一环节失误引发 multiple compression。中确信来自 backlog/RPO 与 IP 数据较清楚，但 agentic workflow 和 Hexagon 整合仍缺少足够长的验证期。~~

**2026-10-27措辞纠正：** 既有立场为neutral-watch / 中确信，与2026-07-31裁定和metadata一致。<del>旧情景数字仅为历史基础，当前情景与立场待Mode B；本次没有重新裁定。</del>2026-12-28 重新估值已取代旧情景，立场不变。

升级触发条件：若 Q3 2026 继续证明 $8.1B backlog 与 $4.2B next-12-month RPO 干净转收入，Star IP 与 AI Super Agents 采用保持可量化，且 EV/sales 从当前约 14.8x 继续被消化而不是重新扩张，则上调至 constructive。降级触发条件：若 backlog/RPO 转化低于指引、IP 增速放缓、Hexagon/Physical AI 稀释 margin，或在当前约 41x P/E 估值框架下出现执行失误，则下调至 cautious。 （<del>历史2026-07-30估值基础，当前估值待Mode B</del>条件文字未改，读数见下）

**触发条件核对（2026-12-28）。** “首个收盘日”指来源公开后的第一个收盘日。

| 条件部分 | 读数 | 首个收盘日 |
| --- | --- | --- |
| 上调：backlog 与 RPO 干净转收入 | 部分成立。Q3 收入高于指引，FY2026 指引上修；所读申报文件里没有找到总体转化率 | |
| 上调：Star IP 与 AI Super Agents 采用可量化 | 不成立。逾 100 个 engagement 只是计数，没有付费或收入数字；Star IP 没有单列 | |
| 上调：EV/sales 从约 14.8x 被消化 | 成立，为 12.2x，主要因为股价下跌；按 12 月 21 日收盘约为 14.1x | |
| 下调：backlog/RPO 转化低于指引 | 按收入对照指引，不成立 | |
| 下调：IP 增速放缓 | **按字面成立。** Q3 为 24%，Q2 超过 40%（含与 Intel 的重要协议），Q1 为 22% | 2026-10-27 |
| 下调：Hexagon/Physical AI 稀释 margin | **按本站对 10-Q 的解读，GAAP 口径成立；** 所读申报文件没有量化 non-GAAP 影响 | 2026-10-28 |
| 下调：约 41x P/E 下出现执行失误 | 成立一半。GAAP 营业利润率低于指引，non-GAAP 在区间内。业绩公布后首个收盘的 P/E 为 40.8x，估值部分当时成立；现为 33.3x | GAAP 一项为 2026-10-27 |

上调条件要求三部分都成立，未满足。下调条件只需一部分，按字面已满足。按现价重算的情景表不支持更低的立场，因此维持 neutral-watch、中确信。按 12 月 21 日收盘价 $322.41，同一张表比股价低 6.9%，所以这个结果取决于 12 月 22 日的下跌。

## 附录：来源与假设

- Cadence Q1 2026 10-Q：[SEC filing](https://www.sec.gov/Archives/edgar/data/813672/000081367226000047/cdns-20260331.htm)。
- Cadence Q1 2026 earnings release：[Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/813672/000081367226000044/cdns04272026ex9901.htm)。
- Cadence CFO commentary：[Exhibit 99.2](https://www.sec.gov/Archives/edgar/data/813672/000081367226000044/cfocommentary04272026ex9902.htm)。
- Cadence Q2 2026 earnings release（2026-07-27）：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cdns07272026ex9901.htm)。
- Cadence Q2 2026 CFO commentary：[8-K Exhibit 99.02](https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm)。
- Cadence Q3 2026 earnings release（2026-10-26）：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cdns10262026ex9901.htm)。
- Cadence Q3 2026 CFO commentary：[8-K Exhibit 99.02](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)。
- Cadence 2026Q3 10-Q（2026-10-28 提交）：[SEC filing](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm)。
- Cadence 2026Q2 10-Q（2026-07-29 提交）：[SEC filing](https://www.sec.gov/Archives/edgar/data/813672/000081367226000092/cdns-20260630.htm)。
- Cadence FY2025 10-K：[SEC filing](https://www.sec.gov/Archives/edgar/data/813672/000081367226000016/cdns-20251231.htm)；2025Q3 10-Q：[SEC filing](https://www.sec.gov/Archives/edgar/data/813672/000081367225000148/cdns-20250930.htm)；2025Q3 业绩稿（2025-10-27）：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367225000144/cdns10272025ex9901.htm)。
- Synopsys FY2026 Q4 业绩稿（2026-12-08）：[8-K Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/883241/000119312526491035/d165275dex991.htm)。
- 2026 年 10 月 27 日、12 月 21 日、22 日和 24 日收盘价：本站 `prices.json` 的更新记录。
- BIS 量子与半导体技术暂行最终规则（2026-12-15）：[Federal Register](https://www.govinfo.gov/content/pkg/FR-2026-12-15/pdf/2026-25447.pdf)；关联方规则暂停：[Federal Register](https://www.federalregister.gov/d/2026-22793)；S. 6088：[状态文件](https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s6088.xml)、[送签文本](https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm)。
- OpenAI《Introducing OpenAI Voyager》（2026 年 12 月）：[OpenAI](https://openai.com/index/voyager/)。
- OpenAI 与 Synopsys 关于 GPT-Synopsys 的公告（2026-09-30）：[Synopsys](https://investor.synopsys.com/news/news-details/2026/OpenAI-and-Synopsys-Announce-GPT-Synopsys-Frontier-Intelligence-to-Revolutionize-Chip-Design/default.aspx)；Synopsys 与 Amazon 的 IP 协议（2026-09-30）：[Synopsys](https://investor.synopsys.com/news/news-details/2026/Synopsys-and-Amazon-Announce-Strategic-Multi-year-IP-Agreement-for-Custom-Silicon-Collaboration-Also-Extends-to-Cloud-and-AI-Powered-Engineering/default.aspx)；Synopsys FY2026 10-K（2026-12-17 提交）：[SEC 文件](https://www.sec.gov/Archives/edgar/data/883241/000088324126000027/snps-20261031.htm)。
- Anthropic《Claude Opus 5.6 and Sonnet 5.6》（2026-12-21）：[Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)；Cadence Maestro 公告（2026-10-26）：[Cadence](https://cadence.com/en_US/home/company/newsroom/press-releases/pr/2026/cadence-introduces-maestro-a-domain-specialized-ai-model.html)；2026Q3 电话会第三方转写，只作背景：[roic.ai](https://www.roic.ai/quote/CDNS/transcripts/2026-year/3-quarter)。

- 2026-07-06 深度升级保留原先已核验事实基础，并补齐结构、表格、同行比较和 monitoring parity。
- 2026-07-07 v5 backfill 用情景假设、概率权重和已定价预期替代旧机械价格标尺；这些是预期校准框架，不构成投资建议、预测或目标价。
- 2026-07-28 chain-radar 监测更新：并入 Cadence Q2 2026 财报（2026-07-27）的 backlog/RPO、产品增长、指引和已过期 trigger wording（primary：8-K Exhibits 99.01/99.02）。不刷新 2026-07-02 估值快照、stance 或 conviction。
- 2026-10-27 Mode A 事实更新：并入 Cadence 2026Q3 财报（2026-10-26）的 backlog/RPO、产品增长、AI agent 采用计数、利润率与上修指引（primary：8-K Exhibits 99.01/99.02）。估值仍按 2026-07-30 基础；未重新裁定 stance 与 conviction。
- 2026-12-28 重新估值：价格锚点改为 2026-12-24，首次给出每股情景价值，Hexagon 读数按 GAAP 口径改为 breached，新增出口管制、外部 AI 模型和 Synopsys 与 Amazon 的 IP 协议。立场与确信度不变。System Design & Analysis 备考增速、剔除重组费的利润率和全部情景输入都是本站计算或假设。
