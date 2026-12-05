# Cadence Design Systems 深度研究报告 - AI 设计复杂度的 EDA/IP backlog 仪表盘

标的收录日期：2026-07-05
最近更新日期：2026-12-05
代码：NASDAQ: CDNS
免责声明：本报告仅用于信息与研究交流，不构成任何投资建议，请自行完成尽职调查。

---

## 执行摘要

> **框架角色：** Cadence Design Systems 是 AI 基建 EDA/IP 层的仪表盘。本报告的任务是验证链条信号，而不是把单一公司数据直接变成投资建议。

**一句话论点：**Cadence 用于检验 AI 设计复杂度是否转化为 EDA/IP 收入、积压订单、代理式设计的付费采用与现金流。Q3 营收 $1.633B（同比 +22%），backlog 增至 $8.2B，未来 12 个月预计从 RPO 确认 $4.2B，环比持平。

**2026-12-05 立场复核，锚定 2026-12-04 常规收盘：** ~~7 月裁定为中性观察／中确信度。~~ **谨慎／低确信度。** 2026-12-04 常规收盘 $292.62，对照 FY2026 指引中值为 12.73x EV/收入、34.84x non-GAAP P/E。至 2028 年底情景加权价 $322.74，折合年化 +4.8%，中性经营路径年化 +7.5%，均低于本稿 8% 研究门槛。Q3 GAAP 营业利润率比原指引下限低 1.3 个百分点，IP 增速由 Q2 超过 40% 放缓至 24%；营收超出指引、全年指引上修且 non-GAAP 利润率仍在区间内。价格下行缓解了估值压力，执行风险和预期回报仍支持谨慎。低确信度反映情景对退出倍数敏感、backlog 的转化率与 Hexagon D&E 对营业利润率的净贡献均未披露。



> **7 月 31 日历史裁定。** ~~7 月 30 日收盘 $332.82，对照当时 FY2026 指引为 14.8x EV/收入和 41.1x non-GAAP P/E。7 月立场由谨慎调整为中性观察。~~ 第 8 节记录 12 月估值和立场复核。

> **2026-10-27 事实更新（Mode A；2026Q3，截至 2026-09-30 的季度；2026-10-26 发布）：** revenue **$1.633B**（同比 +22%，2025 Q3 为 $1.339B），高于 $1.595-1.625B 的 Q3 指引上沿；GAAP 营业利润率 **26.2%**（2025 Q3 31.8%），non-GAAP 营业利润率 **44.1%**（2025 Q3 47.6%；2026 Q2 45.5%）；摊薄 EPS GAAP **$1.05**／non-GAAP **$2.11**。季度末 **backlog 为公司口径 record $8.2B**（Q2 $8.1B），**未来 12 个月 RPO 收入 $4.2B**（与 Q2 持平）。Core EDA／Semiconductor IP／System Design & Analysis 收入同比 **+20%／+24%／+30%**（产品结构 69%／15%／16%）。AI Super Agents 逾 100 个 active customer engagements，并发布 Maestro 领域模型组合；两者均未量化为收入。**FY2026 指引再上修**至 revenue **$6.387-6.417B**（约 +21%；前值 $6.26-6.34B）、non-GAAP EPS **$8.37-8.43**（前值 $8.05-8.15）、operating cash flow 约 $2.0B；Q4 指引 revenue $1.695-1.725B、non-GAAP EPS $2.19-2.25。Q3 回购 $400M，董事会 2026-10-23 另授权 $2.5B。来源：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cdns10262026ex9901.htm)、[CFO commentary Exhibit 99.02](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)。

| 指标 | 当前读数 |
| --- | --- |
| Report id | cadence-2026 |
| 链条层级 / 角色 | eda-ip / dashboard |
| 最新报告期 | 2026Q3，10 月 26 日发布、10 月 28 日申报 |
| 价格快照 | 2026-12-04 Nasdaq 常规收盘 $292.62 |
| 本次升级后 coverageTier | full |
| 立场 | ~~中性观察／中确信度~~ **谨慎／低确信度，12 月 5 日复核** |
| 估值用途 | 情景与风险容错率，不是目标价 |

## 1. 业务与链条角色

业务问题不是泛泛介绍公司，而是说明 Cadence Design Systems 在 AI 基建价值链里承担什么验证工作。原报告已经建立核心事实：它是 EDA/IP 层的仪表盘，因此只有当订单、收入结构、资产负债表和 monitoring 项能确认或证伪链条时，公司数据才有研究意义。

补齐 EDA/IP backlog 仪表盘：CDNS 验证 AI 复杂度是否进入 backlog、RPO、IP 和 agentic design flow

| 链条变量 | 当前事实基础 | 研究含义 |
| --- | --- | --- |
| Layer job | eda-ip / dashboard | 限定本报告能证明的问题 |
| 需求信号 | 补齐 EDA/IP backlog 仪表盘：CDNS 验证 AI 复杂度是否进入 backlog、RPO、IP 和 agentic design flow | 应确认真实 AI 基建拉动 |
| 财务锚点 | ~~Q1 2026 revenue $1.474B、non-GAAP operating margin 44.7%、non-GAAP EPS $1.96~~ ~~Q2 2026 revenue $1.584B、non-GAAP operating margin 45.5%、non-GAAP EPS $2.11~~ **Q3 2026 revenue $1.633B、non-GAAP operating margin 44.1%、non-GAAP EPS $2.11（2026-10-27 更新）** | 必须体现在收入、利润率、backlog 或现金流 |
| 估值锚点 | 2026-12-04 收盘 $292.62，EV $81.470B，FY2026 指引对应 12.73x EV/收入和 34.84x non-GAAP P/E | 决定失望容错率 |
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

## 3. 财务健康矩阵

财务部分把原报告 prose fact base 转为可复核 scorecard。评分是分析 shorthand，不是信用评级。

| 维度 | 当前证据 | 链条读法 | 评分 |
| --- | --- | --- | --- |
| 收入 / 需求 | ~~Q1 2026 revenue $1.474B、non-GAAP operating margin 44.7%、non-GAAP EPS $1.96~~ ~~Q2 2026 revenue $1.584B、non-GAAP operating margin 45.5%、non-GAAP EPS $2.11~~ **Q3 2026 revenue $1.633B、non-GAAP operating margin 44.1%、non-GAAP EPS $2.11（2026-10-27 更新）** | 确认链条信号是否进入报告数字 | A-/B+ |
| 利润率／盈利 | Q3 GAAP 营业利润率 26.2%（上年同期 31.8%），non-GAAP 44.1%（47.6%）。Q3 GAAP／non-GAAP 摊薄 EPS $1.05／$2.11 | GAAP 利润率低于指引，non-GAAP 仍在区间内 | B+ |
| 现金流／资产负债表 | 前九个月经营现金流扣资本开支为 $1.251B，季末净债务 $1.181B | 经营产生现金，收购消耗资本 | B |
| Backlog / bookings / RPO | ~~季度末 backlog $8.0B，next-12-month RPO revenue $4.0B；IP revenue 同比 +22%~~ ~~2026Q2：backlog $8.1B（record），next-12-month RPO revenue $4.2B；revenue $1.584B（同比 +24%）~~ **2026Q3：backlog $8.2B（record），next-12-month RPO revenue $4.2B（环比持平）；revenue $1.633B（同比 +22%）（2026-10-27 更新）** | 区分承诺需求和叙事需求 | B+ |
| 估值容错率 | 12 月 4 日收盘 $292.62，对应 FY2026 指引 non-GAAP P/E 34.84x，加权年化价格回报 +4.8% | 估值留给执行失误的余量有限 | 谨慎 |

| 资本及现金流口径 | 百万美元，股数另列 | 依据 |
| --- | ---: | --- |
| 期末普通股 | 274.379M 股 | 2026-09-30 季度 10-Q 封面及权益变动表 |
| 股权市值 | $80,288.783M | 12 月 4 日收盘 $292.62 × 274.379M 股 |
| 流动／非流动票据 | $498.809M／$1,984.433M | 9 月 30 日账面合计 $2,483.242M，票据面值 $2,500.000M |
| 循环信贷额度 | $150.000M | 9 月 30 日资产负债表，已提取余额 |
| 现金及等价物 | $1,452.020M | 9 月 30 日资产负债表 |
| 净债务／企业价值 | $1,181.222M／$81,470.005M | 票据加已提取循环信贷额度，扣现金得到净债务，再加股权市值 |
| 前九个月经营现金流／资本开支／FCF | $1,414.436M／$163.254M／$1,251.182M | FCF 为经营现金流扣除资本开支 |
| FY2026 指引经营现金流／资本开支／隐含 FCF | 约 $2,000M／$240M／$1,760M | 10 月 26 日 CFO 展望，折合股权 FCF 收益率约 2.19% |

股数与资产负债表最新核实至 9 月 30 日，股权市值采用该股数乘 12 月 4 日常规收盘价。净债务口径排除经营租赁和单列的股权投资。若按票据面值，净债务与 EV 各提高 $16.758M，EV 为 $81,486.763M。D&E 交割对价约含 $2.2B 现金和 320 万股，均已计入季末报表。10 月 23 日新增 $2.5B 回购授权为可用额度，本稿沿用申报股数。前九个月经营现金流加回了 $429.836M 股权激励，读 FCF 收益率时需同时关注稀释。[Q3 10-Q](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm) · [Q3 CFO 评论](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)

## 4. 管理层与口径校验

这一节检查管理层执行和数据口径，而不是添加未经验证的新预测。核心规则是把公司披露 actuals 与推导估值情景分开。

| 检查项 | 当前处理 | 为什么重要 |
| --- | --- | --- |
| 公司披露 actuals | 报告期和财务数字保留自原报告 | 避免发明新季度 |
| 市场数据 | 12 月 4 日已完成的常规收盘 $292.62，两家数据源一致 | 避免将盘后报价混入官方收盘 |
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
| 估值韧性 | $292.62 对应 12.73x EV/收入，比 7 月估值框架有更多执行余量 | 期末溢价仍要求 backlog 转化与付费采用 |

建设性情景不只是股价上涨，而是支持本公司的同一组数据也让整条链条 read-through 更紧。

## 6. 熊市逻辑

熊市逻辑是本报告链条信号可能误导、或已经被估值充分反映的最强版本。

| 熊市驱动 | 风险证据 | thesis-breaking signal |
| --- | --- | --- |
| 预期风险 | $292.62 高于加权期末值在 8% 年化门槛下对应的 $275.10 入场价 | 执行转弱可同时压低盈利与期末倍数 |
| 链条分化 | 相邻报告无法确认同一信号 | 瓶颈在其他 layer，或需求被提前拉动 |
| 执行风险 | guidance、backlog 或产能转化放缓 | 报告证据停止支持该角色 |
| 估值压缩 | Q3 GAAP 利润率低于指引，non-GAAP 仍在指引内 | 23x FY2028 EPS 的悲观情景价值为 $215.03 |

偏空读法不否认公司质量，而是追问质量是否已经被资本化，以及本报告是否过度外推了现有证据。

## 7. 关键不确定性与失效条件

| 不确定性 | 为什么重要 | 何时复核 |
| --- | --- | --- |
| Backlog／RPO 转化 | Backlog $8.2B、未来 12 个月预计确认 $4.2B RPO 收入。附注 3 披露的实绩覆盖范围更窄 | Q4 2026 财报（发行人尚未公告日期） |
| Agentic design workflow | AgentStack / ChipStack / ViraStack / InnoStack 从产品叙事转为可衡量采用 | AI design-flow product adoption |
| IP / HBM / SerDes 增长 | IP revenue 继续由 AI infrastructure、HBM、PCIe、SerDes 拉动 | IP and protocol demand update |
| Hexagon / Physical AI 整合 | Hexagon D&E 扩展 system simulation 而不稀释 margin | SDA and Hexagon integration update |
| 估值与执行容错率 | FY2026 指引 non-GAAP P/E 34.84x，加权年化回报 +4.8% | 后续已完成收盘、可核实财务输入及 Q4 指引兑现 |

失效条件：

- 牛市逻辑失效：下一次报告显示需求、转化或 peer confirmation 变弱。
- 熊市逻辑失效：基本面继续改善，同时估值由现金流、backlog 或订单证据支撑。
- 链条读法失效：本报告单独移动，但相邻 layer 没有确认。

## 8. 估值背景

> **7 月 30 日历史口径。** ~~在 $332.82 时 EV 约 $93.4B，对照 7 月版 FY2026 指引约为 14.8x EV/收入、41.1x non-GAAP P/E。~~ 7 月网格以 20%／50%／30% 分配定性情景，未给出期末每股估值。12 月 5 日更新按 12 月 4 日已完成的常规收盘 **$292.62** 重建网格。[Nasdaq](https://api.nasdaq.com/api/quote/CDNS/historical?assetclass=stocks&fromdate=2026-12-03&todate=2026-12-04) · [Yahoo Finance](https://query1.finance.yahoo.com/v8/finance/chart/CDNS?range=5d&interval=1d)

用 9 月 30 日资本结构估算股权市值 $80.289B、EV $81.470B。FY2026 收入指引 $6.387–6.417B，中值 $6.402B，对应 **12.73x** EV/收入。FY2026 non-GAAP 摊薄 EPS 指引 $8.37–8.43，中值 $8.40，对应 **34.84x** P/E。GAAP EPS 指引中值 $4.87，对应 **60.09x**，可用于观察调整项对倍数的影响。情景从发行人 non-GAAP EPS 指引出发，对收购费用和 GAAP 利润率低于指引保留风险折价。[Q3 CFO 评论](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)

| 情景 | 经营假设 | FY27／FY28 EPS 增速 | FY28 EPS | 期末 non-GAAP P/E | 2028 年末股价 | 年化价格回报 | 权重 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 牛市 | 收入指引较顺利兑现，代理式设计的付费采用可量化，整合成本减退 | +18%／+17% | $11.597 | 38x | $440.69 | +21.8% | 20% |
| 基准 | Backlog 支撑增长，IP 增速正常化，摊销与整合成本限制利润率上行 | +13%／+12% | $10.631 | 32x | $340.19 | +7.5% | 50% |
| 熊市 | Backlog 转化放缓，产品结构或收购开支压低利润率与倍数 | +6%／+5% | $9.349 | 23x | $215.03 | −13.8% | 30% |

FY28 EPS＝$8.40 ×（1＋FY27 增速）×（1＋FY28 增速）。期末股价＝FY28 EPS × 期末 P/E。2026-12-04 至 2028-12-31 相隔 758 天，按 365.25 天折合 2.075 年。网格为研究假设，未计股息。基准路径的 EPS 增速低于 FY2026 约 21% 的收入增长指引。乐观路径需要可量化采用、高增长及溢价倍数同时成立。悲观路径测试利润增速放慢与倍数收缩。当前业绩支持继续增长，因此基准权重最高。GAAP 利润率低于指引，付费采用及整合仍待验证，因此悲观权重高于乐观。

按未舍入数值计算，期末加权价为 **$322.74**（20% × $440.69 ＋ 50% × $340.19 ＋ 30% × $215.03），相对收盘累计 **+10.3%**、年化 **+4.8%**。从悲观向乐观移动 5 个百分点，得到 $334.03、年化 +6.6%。反向移动 5 个百分点，得到 $311.46、年化 +3.1%。8% 年化需要期末值 $343.30，以 32x 退出计对应 FY2028 EPS $10.73，基准路径为 $10.63。情景值固定时，加权价对应 8% 年化的入场价约 $275.10。8% 是本稿研究门槛，估值还须与经营证据一并判断。

## 9. 催化与监测

| 监测项 | 最新读数 | 触发器 | 下次检查 |
| --- | --- | --- | --- |
| Backlog／RPO 转化 | 9 月 30 日 backlog $8.2B，预计未来 12 个月确认 $4.2B RPO 收入。Q2 backlog 实际总体转化率仍待核实 | 7 月的 $8.1B backlog 和 $4.2B RPO 预期转为上修后指引要求的收入 | Q4 2026 财报（发行人尚未公告日期） |
| Agentic design workflow | ~~2026Q2：公司称 AI Super Agents 已出现 early traction 与初步客户结果，但未量化 agentic workflow 收入~~ **2026Q3（2026-10-26）：AI Super Agents 逾 100 个 active customer engagements，发布 Maestro 领域模型组合、多家客户部署进行中；engagement 是计数而非付费采用或收入，agentic workflow 收入仍未量化（读数：unclear，截至 2026-10-26）** | AgentStack / ChipStack / ViraStack / InnoStack 从产品叙事转为可衡量采用 | ~~AI design-flow product adoption~~ **Q4 2026 results（发行人尚未公布发布日）** |
| IP / HBM / SerDes 增长 | ~~Q1 IP business 同比 +22%，受 AI infrastructure、HPC、automotive 驱动~~ ~~2026Q2：Semiconductor IP 收入同比超过 +40%，公司归因于 Star IP、与 Intel 的重要协议及其他领先半导体客户 wins；未披露本季 HBM、PCIe 或 SerDes 拆分~~ **2026Q3（2026-10-26）：IP 收入同比 +24%，公司归因于 Star IP 在 interface、memory、foundation IP 的需求及与领先 hyperscaler、半导体公司和晶圆厂的合作；IP 占收入 15%；未披露 HBM、PCIe 或 SerDes 拆分（读数：unclear，截至 2026-10-26）** | IP revenue 继续由 AI infrastructure、HBM、PCIe、SerDes 拉动 | ~~IP and protocol demand update~~ ~~Q3 2026 results（2026-10）~~ **Q4 2026 results（发行人尚未公布发布日）** |
| Hexagon / Physical AI 整合 | ~~System Design and Analysis revenue 同比 +18%，Hexagon D&E 增加 structural / multibody dynamics~~ ~~2026Q2：System Design & Analysis 收入同比 +37%，公司归因于 PCB、advanced packaging 采用与 Hexagon D&E 整合；官方未单列 Hexagon margin 稀释~~ **2026Q3（2026-10-26）：SDA 收入同比 +30%，归因于 PCB 与 advanced packaging 方案、Millennium 平台采用及 physical SDA 组合（占收入 16%；新闻稿本季未提及 Hexagon）；合并口径 non-GAAP 营业利润率 44.1%（上年同期 47.6%），acquired intangibles 摊销占收入由 1.9% 升至 4.9%，但新闻稿与 CFO commentary 均未把利润率下行归因于 Hexagon D&E，也未单列其利润率（读数：unclear，截至 2026-10-26）** | Hexagon D&E 扩展 system simulation 而不稀释 margin | ~~SDA and Hexagon integration update~~ ~~Q3 2026 results（2026-10）~~ **Q4 2026 results（发行人尚未公布发布日）** |
| 估值与执行容错率 | Q3 GAAP 营业利润率 26.2%，低于原指引下限 27.5% 约 1.3 个百分点，non-GAAP 44.1% 位于原 43.5%–44.5% 区间。12 月 4 日收盘 $292.62 下，加权年化 +4.8%，低于 8% 研究门槛。Q4 公司指引为收入 $1.695–1.725B、GAAP 营业利润率 30%–31%。 | GAAP 利润率低于原指引下限，或加权年化回报低于 8% | 估值重算及指引更新 |

**2026-07-27 监测更新（不改变立场）：** Cadence 官方 Q2 2026 财报（8-K Exhibits 99.01/99.02，2026-07-27）显示：revenue $1,584.5M（同比 +24.2%，Q2 2025 为 $1,275.4M）、GAAP 营业利润率 28.4%、non-GAAP 营业利润率 45.5%、GAAP 摊薄 EPS $1.33、non-GAAP 摊薄 EPS $2.11。季度末 backlog 为公司口径 record $8.1B（环比 Q1 $8.0B 约持平），未来 12 个月预计从 remaining performance obligations 确认收入 $4.2B（Q1 为 $4.0B）。Core EDA / Semiconductor IP / System Design & Analysis 收入同比 +18% / 超过 +40% / +37%；IP 增长归因于 Star IP、与 Intel 的重要协议及其他领先半导体客户 wins，SDA 增长归因于 PCB、advanced packaging 与 Hexagon D&E 整合。管理层把 FY2026 指引上修至 revenue $6.26-6.34B、non-GAAP EPS $8.05-8.15、operating cash flow 约 $2B；Q3 收入指引 $1.595-1.625B。作为 semicap-eda-capex-commitment 读数，EDA/IP backlog 与 RPO 没有和下游 capex 上修背离，只降低而不消除 design-completion 风险。证据边界：backlog 环比约持平、公司未披露 gross backlog additions / burn、未量化 agentic workflow 收入，也未把 Q2 IP 增长拆分到 HBM、PCIe 或 SerDes。2026-07-02 估值快照使用当时 Q1 指引，本次不重算；谨慎 / 中确信留待单独的当前价格估值复核。

**Q3 backlog 与 RPO 明细（10 月 28 日提交）。** 10-Q 附注 3 显示，$8.2B 尚未履约金额包含 $0.9B 不可取消的承诺，客户仍须选定产品与数量。剔除这类承诺后，公司预计未来 12 个月确认余额的 58%，按披露的舍入值计算约 $4.23B，与业绩稿的 $4.2B 预期一致。Q3 实际确认 $104.3M 年初递延收入，上年同期为 $102.5M。该实际兑现口径覆盖范围较窄，Q2 backlog 的总体转化率及上修后全年指引是否兑现仍待核实。[Q3 2026 Form 10-Q 附注 3](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm)

**Hexagon D&E 整合（10 月 28 日提交）。** Cadence 表示收购扩大了 System Design & Analysis 产品组合。Q3 产品与维护成本中的并购无形资产摊销由 $15.8M 增至 $46.1M，同比增加 $30.3M。公司将该增量主要归因于 D&E 的有限寿命无形资产，将合并 GAAP 营业利润率下降归因于近期收购的增量费用超过增量收入、非营利捐赠增加及产品服务组合。申报未量化 D&E 对 GAAP 或 non-GAAP 营业利润率的净贡献，完整整合条件仍待核实。[Q3 Form 10-Q 管理层讨论](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm)

**Q3 执行容错监测（10 月 26 日业绩）。** GAAP 营业利润率为 26.2%，较 7 月 27 日给出的 27.5%–28.5% 指引下限低 1.3 个百分点。Non-GAAP 营业利润率为 44.1%，处于 43.5%–44.5% 的原指引区间。GAAP 利润率低于指引，触及执行触发条件中的利润率一项。Backlog 转化及各产品的 AI 采用仍待核实。[Q2 CFO commentary](https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm) · [Q3 CFO commentary](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)

未来 rerun 应由这些项目触发。只有当 monitoring update 改变链条 read-through 或估值容错率时，报告才需要实质更新。

## 10. 同行比较与结论

| Peer / benchmark | 研究书中的角色 | 与本报告如何对照 |
| --- | --- | --- |
| SNPS | EDA common constraint | 确认、反驳或限定同一链条问题 |
| TSM | advanced-node design pull | 确认、反驳或限定同一链条问题 |
| AVGO | custom silicon demand | 确认、反驳或限定同一链条问题 |
| MRVL | custom ASIC architecture check | 确认、反驳或限定同一链条问题 |

链条验证工作不变：Cadence Design Systems 是 EDA/IP 层的 backlog / execution 仪表盘，用来确认 AI design complexity 是否进入 design automation、IP、simulation、backlog、RPO 和 agentic design workflows。

**12 月 5 日裁定：谨慎／低确信度。** 2026-12-04 常规收盘 $292.62，对照 FY2026 指引中值为 12.73x EV/收入、34.84x non-GAAP P/E。至 2028 年底情景加权价 $322.74，折合年化 +4.8%，中性经营路径年化 +7.5%，均低于本稿 8% 研究门槛。Q3 GAAP 营业利润率比原指引下限低 1.3 个百分点，IP 增速由 Q2 超过 40% 放缓至 24%；营收超出指引、全年指引上修且 non-GAAP 利润率仍在区间内。价格下行缓解了估值压力，执行风险和预期回报仍支持谨慎。低确信度反映情景对退出倍数敏感、backlog 的转化率与 Hexagon D&E 对营业利润率的净贡献均未披露。

~~7 月判断预期差大体均衡，将立场调整为中性观察／中确信度。~~ Q3 IP 增速放缓满足 7 月降级文字的放缓一项。GAAP 营业利润率低于指引证实一项执行失误。申报显示 D&E 摊销影响显著，该业务对营业利润率的净影响仍未定。全年指引上修和 12 月价格降低抵消了部分风险，基准路径与加权回报均低于研究门槛。

**上调复核。** 上调至中性观察须见 Q4 实际收入和 GAAP 营业利润率达到公司指引下限，且按届时完成的常规收盘和最新可核实分母，重算后的加权年化回报达到 8%。继续核对 backlog 转化与代理式设计的付费采用。

**下调复核。** 若 Q4 收入与 GAAP 营业利润率同时低于各自公司指引下限，且更新的加权年化回报降至零或以下，复核是否下调至回避。单独披露摊销增量时，仍须核对 Hexagon D&E 对营业利润率的净贡献。

## 附录：来源与假设

- Cadence Q1 2026 10-Q：[SEC filing](https://www.sec.gov/Archives/edgar/data/813672/000081367226000047/cdns-20260331.htm)。
- Cadence Q1 2026 earnings release：[Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/813672/000081367226000044/cdns04272026ex9901.htm)。
- Cadence CFO commentary：[Exhibit 99.2](https://www.sec.gov/Archives/edgar/data/813672/000081367226000044/cfocommentary04272026ex9902.htm)。
- Cadence Q2 2026 earnings release（2026-07-27）：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cdns07272026ex9901.htm)。
- Cadence Q2 2026 CFO commentary：[8-K Exhibit 99.02](https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm)。
- Cadence Q3 2026 earnings release（2026-10-26）：[8-K Exhibit 99.01](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cdns10262026ex9901.htm)。
- Cadence Q3 2026 CFO commentary：[8-K Exhibit 99.02](https://www.sec.gov/Archives/edgar/data/813672/000081367226000116/cfocommentary10262026ex9902.htm)。
- 12 月估值证据：[Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/813672/000081367226000121/cdns-20260930.htm) · [Cadence SEC 申报清单，CIK 813672](https://data.sec.gov/submissions/CIK0000813672.json) · [Nasdaq 常规收盘](https://api.nasdaq.com/api/quote/CDNS/historical?assetclass=stocks&fromdate=2026-12-03&todate=2026-12-04) · [独立行情](https://query1.finance.yahoo.com/v8/finance/chart/CDNS?range=5d&interval=1d)。

- 2026-07-06 深度升级保留原先已核验事实基础，并补齐结构、表格、同行比较和 monitoring parity。
- 2026-07-07 v5 backfill 用情景假设、概率权重和已定价预期替代旧机械价格标尺；这些是预期校准框架，不构成投资建议、预测或目标价。
- 2026-07-28 chain-radar 监测更新：并入 Cadence Q2 2026 财报（2026-07-27）的 backlog/RPO、产品增长、指引和已过期 trigger wording（primary：8-K Exhibits 99.01/99.02）。不刷新 2026-07-02 估值快照、stance 或 conviction。
- 2026-10-27 Mode A 事实更新：并入 Cadence 2026Q3 财报（2026-10-26）的 backlog/RPO、产品增长、AI agent 采用计数、利润率与上修指引（primary：8-K Exhibits 99.01/99.02）。该次事实更新当时沿用 7 月历史估值。
