# CoreWeave (CRWV) Deep Research Report

Coverage date: 2026-06-30
Last updated: 2026-12-28
Ticker: NASDAQ: CRWV
Disclaimer: This report is for informational and research purposes only. It does not constitute investment advice. Please conduct your own due diligence. All prices and market caps are point-in-time snapshots; financial figures are per company disclosure unless noted otherwise.

> **Background & framing note:** CoreWeave is an AI "neocloud" — it builds and rents NVIDIA-GPU compute to AI labs and hyperscalers. It IPO'd in March 2025. This report is **initial coverage**, and unlike the rest of this center's AI-infrastructure book it is written **bear-led, as a risk anchor**: every other report here (NVIDIA, Broadcom, Corning, GE Vernova, Bloom, SanDisk, Vertiv) is implicitly long "hyperscaler AI capex stays high." CoreWeave is where that premise is stress-tested. The central question is deliberately skeptical: **is CoreWeave's growth durable economic demand for AI compute, or a leverage-and-circularity-fueled pull-forward that breaks when capex normalizes, GPUs de-rate, or an anchor customer self-builds?** The default posture is doubt; the burden of proof is on the bull.

---

## Executive Summary

> **2026-12-28 revaluation (price as of 2026-12-24, financials as of 2026-09-30). This block supersedes the 2026-07-30 valuation.**
>
> CRWV closed at **$57.05** on December 24, 22.8% below the $73.90 close of July 30. Counting both share classes, the shares sold since September 30 and the pre-funded warrants, there are about 617.5M common-equivalent shares, worth about $35.2B. Net financial debt is about $40.4B after the December offering, or about $59.1B with operating lease liabilities. Discounted to today, the three scenarios give about $119 a share (bull), $71 (base) and $27 (bear). Weighted 20/40/40, that is about **$63**, some 10% above the price. **The valuation now points the other way from the stance:** a weighted value above the price does not, on its own, support a bearish view. **The stance stays bearish-avoid with medium conviction** because this report changes a stance only when a pre-set trigger is met and the valuation agrees. The upgrade trigger is not met, and a 0.25-turn lower multiple removes the gap; see Section 10.
>
> **The result is very sensitive to the multiple.** The base case holds the 6.7x EV/EBITDA that today's price implies on diluted shares and estimated year-end 2026 net debt, the same way the exit value is built. If all three multiples are 0.25 turns lower, the weighted value equals the price. If they are 0.8 turns lower, because growth slows, it is about $44, or 22% below the price. In the bear case, which has a 40% weight, the shares lose about half their value.
>
> - **Operations improved.** Q3 revenue rose 42.2% from Q2 while company-defined backlog rose 27.4%. The two largest customers fell from 62% to 54% of revenue. GAAP operating income turned positive and covered 0.24x of net interest. [Q3 release](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/coreweave3q26earningspress.htm), [Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)
> - **Debt and share count grew too.** Debt principal was $47.5B at September 30, against $35.6B at June 30. Liquidity fell from $15.55B to $9.84B in the quarter, before the December offering. Common-equivalent shares are up 11.4% since September 30, and another 50M warrants are exercisable at $95. [Prospectus supplement](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077548/coreweave-finalprosupp.htm)
> - **The NVIDIA backstop matters less than this report assumed.** The CFO said on December 10 that the $6.3B interruptible contract was "fully interrupted in early 2026" and that "CoreWeave does not rely on NVIDIA credit support". This is the company's statement. The Q3 10-Q does not mention the contract, and we found no statement on whether it is still legally in force. [Company Q&A](https://s205.q4cdn.com/133937190/files/doc_presentations/2026/Dec/10/Financing-Strategy-Q-A-Interview_Dec-10-2026.pdf)
> - **The company says parent-level funding for the existing backlog is covered through 2027.** That relies on more than $10.5B of customer prepayments and deposits expected in the three months after the November 10 call, and on further asset-backed borrowing. [Company release, December 7](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx)
>
> **Correction to the July 2026 valuation (2026-12-28).** The July market caps of $27.2B and $33.1B used about 448M shares and left out the Class B shares. The Q2 10-Q counts 458.9M Class A and 92.7M Class B shares at July 31, or 551.5M in total. On that count the July 30 market cap was about $40.8B, not $33.1B, and EV about $73.7B, not $66.0B. [Q2 10-Q cover](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)
>
> Assumptions, arithmetic and sensitivities are in Section 8.1. The monitoring readings are in Section 7, and the stance triggers in Section 10.

> **2026-12-11 · CoreWeave signs a $4.347B delayed-draw term facility**
>
> A CoreWeave subsidiary entered into DDTL 4.5 on December 11. The $4.347B facility is available for draws through September 30, 2027 and matures December 11, 2032. SOFR loans bear daily compounded SOFR plus 300 basis points. The December 14 release estimates a 7.4% implied yield using then-current one-month SOFR and original issue discount. The facility finances capital spending required for a customer contract. Its size and pricing are documented. Draws and coverage under the 24-month debt-service stress test remain open. Check actual draws and the timing of contract cash flows, interest, leases and purchase payments. <del>The 2026-07-30 valuation remains a historical snapshot. The published stance and conviction are unchanged.</del> **(Superseded by the 2026-12-28 revaluation above.)** [Primary filing 1](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000496/crwv-20261211.htm) [Primary filing 2](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000496/ex991ddtl45.htm)

> **2026-12-09 · CoreWeave closed its equity and warrant offering** CoreWeave’s December 9 Form 8-K confirms the offering closed on December 9 with about US$2.9604 billion in net proceeds after underwriting discounts and estimated expenses. The offering comprised 7 million Class A shares, 43 million pre-funded warrants and 50 million detachable warrants. Each share or pre-funded warrant was sold with a detachable warrant at US$60 per package. The detachable warrants carry a US$95 exercise price. The filing confirms a financing inflow. <del>Future warrant exercise proceeds and the terms, availability and escrow release of the separate proposed delayed-draw facility of up to about US$4.3 billion remain unverified.</del> (The facility was signed on December 11; see the entry above. Draws and warrant exercise proceeds are still open.) The 24-month stress reading stays unclear. Verify loan closing and unrestricted cash, and reconcile debt service, leases and purchase commitments against contracted cash receipts on the original stress basis. <del>The report retains its published historical valuation basis. The published stance and conviction are unchanged.</del> **(Superseded by the 2026-12-28 revaluation above.)** [Primary filing](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000490/crwv-20261207.htm) · [Second filing](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077540/coreweave-prelimprosupp.htm)

> **2026-12-07 · CoreWeave files preliminary equity terms and discloses a planned term loan** The December 7 preliminary prospectus supplement describes an offering of 7M Class A shares and 43M pre-funded warrants, each paired with a detachable warrant. The 50M packages at $60 imply about $3.0B gross, with about $2.9604B of expected net proceeds before any exercise proceeds. It also describes a proposed delayed-draw term loan of up to approximately $4.3B, subject to definitive documentation. The filing discloses post-September short-duration capacity contracts of roughly three to six months at about $40M per MW of annualized revenue. The filing identifies potential funding and contract terms. <del>It leaves settlement, immediately available cash, escrow release and loan pricing open.</del> (The offering closed on December 9 and the loan was priced on December 11; see the entries above.) Annualized revenue per MW does not establish comparable GPU rental prices or utilization, and the financing terms cannot settle the 24-month stress test. Check the definitive prospectus, equity settlement, committed loan terms and availability, and comparable GPU pricing and utilization. <del>The report retains its published historical valuation basis. The published stance and conviction are unchanged.</del> **(Superseded by the 2026-12-28 revaluation above.)** [Primary filing 1](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077540/coreweave-prelimprosupp.htm)

**One-line thesis (2026-12-28):** CoreWeave's demand evidence got stronger in 2026: **$132.5B of company-defined backlog**, a 62% adjusted EBITDA margin, and higher prices for older GPUs, by the company's account. The equity is still a thin layer. It sits below **$47.5B of debt principal** and **$18.7B of operating lease liabilities**, and delivering the backlog takes **$37–39B of capex in 2026** and about as much again in 2027. If prepayments arrive and asset-backed lending stays open, the shares can be worth well above today's price. In the bear case more than half of today's share price is lost. At $57.05 the weighted value is about 10% above the price, and a quarter-turn lower exit multiple removes that gap.

**Historical, June 2026 version, superseded:**

<del>**One-line thesis (the falsification question):** CoreWeave is the cleanest test of whether the AI buildout is real economic demand or financed momentum — it pairs a colossal **$99.4B company-defined revenue backlog** and 56%-margin adjusted EBITDA with a **widening GAAP net loss (−$740M in Q1 2026)**, ~**$24.9B of debt** plus ~**$10.1B of operating lease liabilities**, **$31-35B of 2026 capex**, customer concentration (Microsoft historically >60% of revenue; CNBC cited 62% for 2024), and a supplier, **NVIDIA**, that is simultaneously its chip vendor, a shareholder, and a **$6.3B "buyer of last resort."** If that combination is durable demand, it removes a bear overhang for the whole AI chain; if it is circular and leverage-driven, CoreWeave cracks first.</del>

> **2026-07-31 valuation re-anchor.** CRWV closed at **$60.82** on **2026-07-29** (the then-last completed session; old low, superseded by the re-adjudication below), **-29.7%** from the old $86.46 anchor dated 2026-07-06. This is part of the verified July 2026 chain-wide AI-infrastructure repricing — checked for corporate actions and confirmed a real price move. Recomputed at the new price: <del>market cap about **$27.2B**, enterprise value about **$60.1B**, P/S (TTM) about **4.4x**, EV/Sales (TTM) about **9.7x**</del> (corrected 2026-12-28 for the omitted Class B shares: about $33.5B, $66.4B, 5.4x and 10.7x). The dated price, market-cap and multiple figures below are **superseded as levels**; read them as of their labels.
>
> The scenario grid's relative verdicts and probability weights were written against the old price and are **not re-weighted here** — the drawdown changed what is being paid, not the execution questions the grid is about. Stance and conviction are unchanged and raised under Q1 of the review questions doc. Note the capital structure: on ~$35.1B of total debt the enterprise value is far above market cap, so the EV multiple fell much less than the share price. CoreWeave reports Q2 2026 on 2026-08-11.

> **2026-07-31 stance re-adjudication at the 2026-07-30 close — supersedes the "not re-weighted / stance unchanged" language in the old note above.** Owner ruling on Q1 of the review-questions doc (2026-07-31): a published stance and its rationale must hold at the current price — the assessment is re-derived at the latest completed close rather than held open for future evidence. CRWV closed at **$73.90** on **2026-07-30**, +21.5% off the old 2026-07-29 low of $60.82 and **-14.5%** from the old $86.46 anchor. Recomputed on the report's own frames: <del>market cap about **$33.1B**; on the unchanged ~$32.9B net debt, enterprise value about **$66.0B**, P/S (TTM) about **5.4x**, EV/Sales (TTM) about **10.7x**</del> (corrected 2026-12-28 for the omitted Class B shares: about $40.8B, $73.7B, 6.5x and 11.8x). The equity fell ~30% and rebounded ~22%, but the enterprise value — the number the bear case is actually about — moved a fraction of that <del>(about -8% from the anchor at the trough, about -8% now: $71.6B -> $66.0B)</del> (corrected 2026-12-28 on 551.5M shares: about -18% at the July 29 trough and about -9% on July 30, $80.6B -> $73.7B). The bearish-avoid case was never "the stock is expensive"; it is that a leveraged structure needs backlog conversion, GPU residual value and the refinancing window to hold together simultaneously. That case is EV-anchored and survives at the current price. **Stance stays bearish-avoid (medium conviction), re-derived at the current price.** Grid weights (20/30/50) retained; this discharges the scenario-grid-reweight-pending monitoring item ahead of the 2026-08-11 print.
>
> **2026-12-28 note on this July entry.** It is historical. Its net obligations of about $32.9B were the March 31 balance sheet. On the June 30 balance sheet, published two weeks later, net obligations were already about $46.6B, which puts the July 30 EV near $87B. On today's basis EV including operating leases is about $94B, so EV has risen while the share price fell. The 20/30/50 weights are replaced in Section 8.1.

> **2026-08-13 radar update: Q2 2026 results and the Q2 10-Q. Monitoring only — no valuation has been recomputed and neither stance nor conviction is re-adjudicated here.** CoreWeave reported Q2 2026 on **2026-08-11** and filed its Form 10-Q on **2026-08-12** for the period ended 2026-06-30. Revenue was **$2,575M** against $2,078M in Q1 2026 and $1,212M a year earlier (**+112%** year over year), with the 10-Q attributing about **93%** of the increase to expansion within the existing customer base. Operating loss was **-$49M** (a year earlier, +$19M), net loss **-$626M**, interest expense net **$640M**, and adjusted EBITDA **$1,510M** at a **59%** margin. Company-defined revenue backlog was approximately **$104B** at 2026-06-30, excluding more than **$25B** of net new customer commitments added in early Q3; unsatisfied **RPO was $103.7B**, of which **41%** is expected to be recognized over the initial 24 months to 2028-06-30, 39% in months 25-48 and the remainder in months 49-78. Total indebtedness was **$35.6B** with **$10.0B** undrawn, against operating lease liabilities of **$16.3B** and cash of $5,524M. Active power grew by nearly **500MW** to **1.5GW** and contracted power to about **3.7GW**.
>
> **The single most consequential change is customer concentration.** The 10-Q discloses top-three customers at **36%, 26% and 10%** of Q2 2026 revenue, against a single top customer at **71%** a year earlier. Readings, each graded strictly against that item's own published trigger: `revenue-quality-circularity` is **within** — the top two sum to 62%, below the trigger's roughly two-thirds threshold, and no NVIDIA contracted capacity backstop is restated in this filing; `real-demand-vs-financing` is **unclear** — the backlog-to-quarterly-revenue ratio narrowed from about 47x to about 40x, but recognized revenue still materially lags backlog; the NVIDIA backstop is not restated in this filing, so the current evidence cannot establish that the trigger is safely within; `solvency-gpu-life-stress` is **unclear**, because the filing discloses principal by calendar year rather than over a 24-month window and gives no GPU useful-life sensitivity or residual-value assumption, so that item's stress cannot be computed from the disclosed inputs; `self-build-pricing-crack` is **unclear**, because its first clause is decisively negative (commitments expanded) while GPU rental ASPs and utilization are undisclosed, leaving the disjunction undetermined.
>
> **What this does not do.** It does not re-derive the bearish-avoid stance, which remains anchored to the **2026-07-30 close of $73.90** with the historical price/date boundary set out above. (2026-12-28: the stance is now re-derived at $57.05.) It does record that the Q2 print supersedes the TTM denominators underneath the published **~5.4x P/S (TTM)** and **~10.7x EV/Sales (TTM)** figures, and that the **~$24.9B debt / ~$32.9B net obligation stack** frame is superseded by **$35.6B** of total indebtedness plus **$16.3B** of operating lease liabilities. <del>Those figures are deliberately **not** recomputed here and are filed as a proposal in the run receipt for adjudication.</del> (Recomputed on 2026-12-28; see Section 8.1.) One financing point avoids a double count: the release's **$3.1 billion term loan** highlight is the **DDTL 5.0** Facility entered in May 2026, not the $2.6B **DDTL 5.5** Facility dated 2026-08-07; the 10-Q adds that **$1.2B** has since been drawn under DDTL 5.5. Sources: [CoreWeave Q2 2026 results, 8-K Exhibit 99.1 (2026-08-11)](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000362/coreweave2q26earningspress.htm); [CoreWeave Form 10-Q for the quarter ended 2026-06-30 (filed 2026-08-12)](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm).

> **2026-11-11 radar update: Q3 2026 results (8-K Item 2.02 and Ex 99.1, dated 2026-11-10). Monitoring only: no valuation input or output is recomputed, and the published stance, conviction and 2026-07-30 price anchor are unchanged.** Revenue was **$3,661M** against $2,575M in Q2 2026 (+$1,086M, +42.2% QoQ) and $1,365M a year earlier (**+168.2%** YoY). Operating income was **$207M** (6% margin), interest expense, net **$846M** (Q2: $640M), net loss **-$709M**, adjusted EBITDA **$2,256M** (62%) and adjusted operating income **$379M** (10%). Company-defined revenue backlog was about **$132.5B** at 2026-09-30 against about $104B in June, about **36.2x** quarterly revenue against about 40.4x in Q2 (derived). Balance-sheet debt carrying amounts total **$46,873M** (recourse $9,183M current and $32,417M non-current; non-recourse $1,389M and $3,884M; derived, and not fully comparable with the Q2 10-Q principal basis of $35.6B), operating lease liabilities **$18,697M**, finance lease liabilities $649M and cash and equivalents **$4,122M**. Q3 operating cash flow was $1,975M against $9,441M of cash purchases of property and equipment, including capitalized internal-use software. Guidance: FY2026 revenue **$13.0-13.3B**, adjusted operating income $1.275-1.375B, capex **$37-39B** (was $35-39B), Q4 interest expense $1.05-1.15B, more than 1.85GW of active power at year-end and a $20-21B annualized run-rate revenue exiting 2026.
>
> **Monitoring readings, each against its own trigger.** `real-demand-vs-financing` stays **unclear**: the backlog-to-quarterly-revenue ratio narrowed, but that ratio alone does not measure backlog conversion and the supplier-backstop / single-customer clause awaits the 10-Q. `solvency-gpu-life-stress` stays **unclear**: GAAP and adjusted operating income cover net interest only about 0.24x and 0.45x (derived), but the three-year GPU-life stress still cannot be computed without a maturity table or useful-life sensitivity. `self-build-pricing-crack` stays **unclear**: the release identifies expanded relationships, including OpenAI, and reports no top-customer commitment cuts, but GPU rental ASP and utilization are undisclosed. (2026-12-28: this reading is now **within**; see Section 7.) `revenue-quality-circularity` is **not updated**, because the Q3 10-Q with the concentration table had not been filed at capture.
>
> **Boundary.** The larger debt and lease stack and the raised guidance change inputs that only a separate full re-adjudication could weigh; this note records facts only. EDGAR accepted the 8-K at 21:05:53 UTC on 2026-11-10, after the regular U.S. close. The cited release gives the date but does not specify its distribution time. <del>The earnings call was not reviewed.</del> (2026-12-28: the company's own transcript has since been read and is cited below.) Sources: [8-K Item 2.02](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/crwv-20261110.htm), [Ex 99.1 Q3 2026 release](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/coreweave3q26earningspress.htm).

> **2026-11-17 Q3 10-Q factual update (evidence dated 2026-11-12):** Note 2 of the Q3 10-Q filed November 12, 2026: for the three months ended September 30, 2026 Customer A represented 24% of revenue and Customer B 30%, with every other customer below 10%; 24%+30%=54% for the top two, below the original roughly two-thirds threshold. Nine-month A/B shares are 33%/26%, not quarterly figures. The filing explicitly warns that A-D labels may represent different customers from prior periods. Do not identify A/B as Microsoft, OpenAI or NVIDIA, or track an identical customer by letter. On this item's conjunctive trigger the concentration leg is decisively not met, so reading=within; this does not establish cancellation of NVIDIA's backstop or close circular-financing risk or other unknown legs. Note 2 of the same 10-Q reports $132.3B of unsatisfied RPO at September 30, 2026: 36% expected over the initial 24 months ending September 30, 2028, 38% in months 25-48 and the balance in months 49-86. RPO is not company-defined revenue backlog. During the quarter, $1.9B of beginning-of-period deferred revenue was reclassified to customer liabilities within other current liabilities as contracts became cancellable; that is not proof of an actual refund, cancelled order or recognized revenue. The revenue-concentration table and Note 14 related-party disclosures do not resolve the share of bookings that is supplier-backstopped/single-customer required by the original trigger. real-demand-vs-financing remains unclear; a narrowing backlog-to-quarterly-revenue ratio alone does not establish improved conversion. This supersedes the November 11 record's pending status for Q3 10-Q concentration/RPO. Other monitoring items retain their evidence dates; the maturity structure and GPU-life stress model are not rebuilt in this unit. <del>Valuation remains on the published July 30, 2026 historical basis, with current capital and financial denominators awaiting Mode B. The published stance and conviction are unchanged.</del> **(Superseded by the 2026-12-28 revaluation above.)** [Q3 10-Q, Notes 2 and 14](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)

> **2026-11-28 monitoring update — debt and lease maturities (evidence dated 2026-11-12).** At September 30, CoreWeave's Q3 10-Q Note 10 lists $47.505 billion of scheduled debt principal, including $2.433 billion for the rest of 2026, $10.974 billion for 2027 and $5.479 billion for all of 2028. The first two buckets sum to $13.407 billion of principal through December 2027. Note 8 lists undiscounted operating/finance lease payments of $580/$17 million for the rest of 2026 and $2,375/$361 million for 2027, or $3.333 billion combined through December 2027. It also discloses $47.4 billion in estimated undiscounted payments across certain leases that had yet to commence, with starts in 2026–2029 and terms of seven to seventeen years. That last figure spans the lease terms. The annual tables leave the split of 2028 through September unresolved. The original 24-month test also needs interest, the timing of purchase obligations, cash available under signed contracts and recovery assumptions for a three-year GPU life. The stress reading remains **unclear**. <del>The report retains its historical valuation basis. The published stance and conviction are unchanged.</del> **(Superseded by the 2026-12-28 revaluation above.)** [Q3 Form 10-Q, Notes 8 and 10](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)

**Historical verdict context from the 2026-06-29 snapshot — retained for audit, with every price and balance-sheet figure in this paragraph superseded by the dated updates above:** **High-risk / bear-leaning (avoid-to-watch); the chain's risk anchor.** This is not a "high-quality, high-expectations" name like the rest of the book — it was framed as a high-operating-and-financial-leverage bet whose equity (~$52B market cap) sat above ~$22.9B of financial net debt before operating leases, or ~$32.9B including operating lease liabilities (obligation-adjusted EV ~**$85B**). At that snapshot the stock was ~**~~$96~~**, down ~**47%** from its 2025 highs and barely above the **$87** NVIDIA paid in January 2026. The bull case was real but narrow; the bear case was the base case. <del>The current stance remains the 2026-07-31 bearish-avoid / medium-conviction adjudication, and the 2026-08-13 monitoring update does not recompute it.</del> (2026-12-28: the current stance is the bearish-avoid / medium-conviction re-adjudication at the top of this report.)

**Old market read (2026-06-29 close snapshot, superseded by the 2026-07-31 re-adjudication):** CRWV ~**~~$96~~** (down ~47% from 2025 peaks near ~$180). On ~**540M** shares, market cap ~**$52B**. The Q1 2026 8-K shows **$24.9B debt**, **$0.24B finance lease liabilities**, **$10.05B operating lease liabilities**, and **$2.24B cash**: financial net debt is ~**$22.9B** before operating leases, while the net obligation stack is ~**$32.9B** including operating lease liabilities. That implies EV of ~**$74.9B** before operating leases, or ~**$85B** on an obligation-adjusted basis; gross debt+lease obligations are ~**41%** of that adjusted value. Financial source: [CoreWeave Q1 2026 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001769628/000176962826000220/coreweave1q26earningspress.htm); quote references: [Yahoo Finance CRWV](https://finance.yahoo.com/quote/CRWV/), [StockAnalysis CRWV](https://stockanalysis.com/stocks/crwv/).

**Key data (2026-12-28; price as of 2026-12-24, balance sheet as of 2026-09-30 unless noted):**

| Metric | Value |
|--------|-------|
| Price | $57.05 (2026-12-24 close; −22.8% from 2026-07-30) |
| Common-equivalent shares / market cap | 617.5M / $35.2B |
| Diluted shares / equity value | 680.7M (treasury-stock method, including options, RSUs and older warrants) / $38.8B |
| Debt principal | $47.505B (carrying value $46.873B) |
| Lease liabilities | Operating $18.697B; finance $0.649B |
| Cash and securities | $4.122B cash, $0.062B marketable securities, $2.282B restricted cash |
| Net financial debt | $43.97B reported; about $40.4B after the December offering and the at-the-market sales, not counting restricted cash |
| Net obligations including operating leases | about $59.1B |
| Enterprise value, common-equivalent shares | about $75.6B; about $94.3B with operating leases |
| Q3 2026 revenue / adjusted EBITDA | $3,661M (+168.2% Y/Y) / $2,256M (62%) |
| Q3 2026 operating income / net loss | +$207M / −$709M |
| Q3 2026 net interest expense | $846M; Q4 guidance $1.05–1.15B |
| Backlog / RPO | $132.5B company-defined / $132.3B, with 36% of RPO due as revenue by September 30, 2028 |
| Two largest customers | 54% of Q3 revenue (30% and 24%, unnamed) |
| 2026 guidance | Revenue $13.0–13.3B; capex $37–39B; year-end annualized run-rate revenue (ARR) $20–21B |
| TTM revenue / multiples | $9.886B; P/S about 3.6x; EV with operating leases / TTM revenue about 9.5x; EV before operating leases / annualized Q3 adjusted EBITDA about 8.4x |

Sources: [Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm), [Q3 release](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/coreweave3q26earningspress.htm), [December 7 prospectus supplement](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077548/coreweave-finalprosupp.htm), [December 9 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000490/crwv-20261207.htm). Totals and multiples are this report's calculations.

**Key data, historical (June 2026 snapshot, superseded):**

| Metric | Value |
|--------|-------|
| Price (2026-06-29 close) | ~ ~~$96~~ (down ~47% from 2025 peak ~$180) |
| Market cap / EV | ~$52B / ~$74.9B EV before operating leases; ~$85B obligation-adjusted EV (~540M shares) |
| Net debt / obligations | ~$22.9B financial net debt before operating leases; ~$32.9B net obligation stack incl. operating leases; gross debt+lease obligations ~$35.1B |
| Q1 2026 revenue | $2.1B (+112% Y/Y, +32% Q/Q) |
| Q1 2026 GAAP net loss | −$740M (widened from −$315M) |
| Q1 2026 adj EBITDA | $1.2B (~56% margin) |
| Revenue backlog | $99.4B company-defined revenue backlog (RPO plus other committed-contract amounts); 36% in <24mo, 75% in <4yr |
| FY2026 guidance | revenue $12-13B; exit ARR $18-19B; **capex $31-35B** |
| TTM revenue / net loss | $6.23B / −$1.59B |
| Customer concentration | Microsoft historically >60% of revenue (CNBC cited 62% for 2024); management says concentration is improving |
| Anchor contracts | OpenAI reported up to ~$22.4B; Meta $21B new Q1 commitment; + Anthropic and enterprise customers |
| NVIDIA ties (circularity) | supplier + shareholder ($2B at $87, Jan 2026) + **$6.3B capacity backstop** through Apr-2032 |
| Debt cost | Q1 2026 interest expense, net **$536M** (~$2.1B annualized); current debt $7.55B; GPU-collateralized DDTLs (SOFR+2.25-4.0%) |
| GPU depreciation | 6-yr useful life (raised from 4-yr, Jan 2023) — contested |
| CEO | Michael Intrator (co-founder) |

---

## 1. Business Overview

*Undated figures below are the June 2026 snapshot (Q1 2026 data) and are historical. The entries dated 2026-12-28 in this section are current.*

CoreWeave operates a **specialized GPU cloud**: it procures NVIDIA accelerators (H100/H200/GB200-class), houses them in leased and partner data centers, and rents the compute under multi-year contracts to AI labs (OpenAI, Anthropic), hyperscalers (Microsoft), and enterprises. The model is **capital-in-advance**: CoreWeave buys/finances GPUs and builds capacity *ahead* of, and against, signed customer contracts.

- **Revenue:** Q1 2026 $2.1B (+112% Y/Y); TTM $6.23B. Growth is extraordinary, but it is **bought** — every dollar of capacity requires GPUs, power, and data-center space funded largely by debt.
- **Revenue backlog (not pure RPO):** $99.4B — the headline bull number. CoreWeave defines revenue backlog as RPO plus other amounts expected under committed customer contracts, subject to delivery and service availability. Only **36% is scheduled to convert within 24 months**, and recognized revenue ($2.1B/qtr) is a fraction of it; the backlog leads cash by years and depends on customers honoring multi-year commitments.
- **Profitability:** adjusted EBITDA $1.2B (56% margin) looks software-like — but it sits *above* the enormous depreciation (GPUs), Q1 interest expense ($536M), and stock comp that drive a **−$740M GAAP net loss**. The gap between adjusted EBITDA and GAAP loss is the whole debate.
- **Capex:** guided **$31-35B for 2026** — roughly **3x** expected revenue. This is the defining feature: CoreWeave consumes far more cash than it generates, and the gap is funded by debt and equity.
- **2026-12-28 update (through Q3 2026):** Q3 revenue was $3,661M, TTM revenue is $9.886B, and company-defined backlog is $132.5B, about 36x quarterly revenue against 48x in Q1. The adjusted EBITDA margin rose from 56% in Q1 to 62%. Capex guidance for 2026 is $37–39B, about 2.9x guided revenue. On November 10 the CFO said that if the company delivered only the committed backlog, 2027 capex would "remain in line with our 2026 CapEx investment" ([company transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf)).

---

## 2. Industry & Competitive Position

### 2.1 The neocloud model: real demand, financed supply

Neoclouds (CoreWeave, Nebius, Crusoe, Lambda) exist because AI labs needed NVIDIA capacity faster than hyperscalers could provision it, and NVIDIA wanted distribution outside the big three clouds. The demand is real — CoreWeave has signed OpenAI, Anthropic, Meta, Microsoft and enterprise customers. But the *supply* is financed: GPUs are bought with GPU-collateralized debt, housed in leased space, and underwritten by the customer contracts themselves. The model works while capital is available and contracts hold; it is fragile to either breaking.

### 2.2 The circularity map (why revenue quality is the crux)

The single most important structural feature is that CoreWeave's largest backers and customers overlap:

| Counterparty | Role(s) to CoreWeave | Circularity concern |
|--------------|----------------------|---------------------|
| **NVIDIA** | GPU **supplier** + **shareholder** ($2B at $87, Jan 2026) + <del>**$6.3B capacity backstop** (buyer of last resort to Apr-2032)</del> (2026-12-28: the CFO says this contract was fully interrupted in early 2026) | NVIDIA helps fund and de-risk the off-take of its own chips |
| **Microsoft** | Historically >60% of revenue (CNBC cited 62% for 2024); also a hyperscale **competitor** building its own capacity | Demand concentrated in a customer that can self-build |
| **OpenAI** | ~$22.4B contracted; also NVIDIA-ecosystem, also diversifying (Stargate/Oracle/Broadcom) | Anchor customer is itself cash-burning and building alternatives |
| **Jane Street** (added 2026-12-28) | **Customer** (about $6.0B committed, announced April 2026) + **shareholder** (bought 9.17M shares at $109.00, about $1.0B, on April 15) + **buyer of the December 2026 offering** from the underwriters | A customer funds the company it buys compute from. Calling this circular is this report's reading; the filings do not say so |

NVIDIA being supplier, shareholder, *and* backstop is the textbook circularity flag: it can flatter both CoreWeave's "demand" and NVIDIA's own reported demand. Management argues concentration is falling, and Q1 2026 commentary cited a broader base of billion-dollar customers — but a meaningful part of the diversification is *toward* OpenAI, itself a financed, loss-making counterparty.

**2026-12-28 update.** The supplier-backstop part of this map is weaker than in June. The CFO told the company's December 10 Q&A that "CoreWeave does not rely on NVIDIA credit support" ([company Q&A](https://s205.q4cdn.com/133937190/files/doc_presentations/2026/Dec/10/Financing-Strategy-Q-A-Interview_Dec-10-2026.pdf)). NVIDIA is still the main chip supplier and a shareholder; it bought about 23M shares at $87.20 in January. A link this report had missed is Jane Street. It committed about $6.0B to CoreWeave's cloud ([Q3 10-Q, risk factors](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)), bought about $1.0B of shares at $109.00 in April ([8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000167/crwv-20260415.htm)), and bought the securities sold in December ([company release](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx)).

### 2.3 The self-build threat

CoreWeave's anchors are also the parties most able to bypass it. **Microsoft** (historically >60% of revenue) is explicitly pursuing AI self-sufficiency — building in-house models (MAI-1, seven models unveiled at Build 2026) and its own Azure capacity. **OpenAI** is diversifying via Stargate (Oracle/SoftBank), custom silicon (Broadcom), and owned compute. And CoreWeave's own attempt to vertically integrate data-center capacity — the **$9B Core Scientific acquisition — was rejected by Core Scientific shareholders in October 2025**, leaving CoreWeave still dependent on leased/partner capacity. Neoclouds risk being a *bridge* that customers cross and then dismantle.

**2026-12-28 update.** We found no public announcement of a large customer cutting its commitment through December 28. The Q3 10-Q does show $1.9B of deferred revenue moved to customer liabilities because contracts became cancellable. That is a right to cancel, not a cancellation, and the filing does not name the customer.

---

## 3. Financial Health

*Undated figures below are the June 2026 snapshot (Q1 2026 data) and are historical. The entries dated 2026-12-28 in this section are current.*

### 3.1 P&L: hyper-growth, widening losses

| Metric (June 2026 snapshot) | Q1 2026 | Q1 2025 | Change |
|--------|---------|---------|--------|
| Revenue | $2,100M | ~$990M | +112% |
| Adj EBITDA | $1,200M | — | ~56% margin |
| GAAP net loss | −$740M | −$315M | loss widened ~2.3x |
| TTM revenue | $6.23B | — | — |
| TTM net loss | −$1.59B | — | — |
| 2026 capex (guided) | $31–35B | — | ~3x revenue |

Revenue is doubling, and adjusted EBITDA margin (56%) is genuinely high — but the **GAAP loss is widening**, because the costs that adjusted EBITDA excludes (GPU depreciation, Q1 2026 interest expense of $536M, SBC) are exactly the costs that define this business. This is the core tension: the metric the bulls cite (adj EBITDA) excludes the metrics the bears cite (D&A, interest).

**2026-12-28 update: three quarters side by side**

| Metric | Q1 2026 | Q2 2026 | Q3 2026 |
|--------|---------|---------|---------|
| Revenue | $2,078M | $2,575M | $3,661M |
| Adjusted EBITDA (margin) | $1,157M (56%) | $1,510M (59%) | $2,256M (62%) |
| GAAP operating income | −$144M | −$49M | +$207M |
| Net interest expense | $536M | $640M | $846M |
| Operating income / net interest | −0.27x | −0.08x | 0.24x |
| Net loss | −$740M | −$626M | −$709M |
| Backlog / quarterly revenue | 47.8x | 40.4x | 36.2x |

The trend improved, but operating income still covers only about a quarter of net interest, and the net loss widened again in Q3. On November 10 the CFO said he expects adjusted net income to turn positive in the first half of 2028 and for full-year 2028 ([company transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf)). That is management's expectation on a non-GAAP measure.

### 3.2 Capital structure & GPU residual risk (the solvency question)

- **Financial debt + finance leases were ~$25.1B at Q1 2026** ($24.9B debt plus $0.24B finance lease liabilities), with another **$10.05B of operating lease liabilities** tied to leased infrastructure. Much of the financial debt is **GPU-collateralized DDTLs** (SOFR+2.25–4.0%; ~5.9% fixed on the latest) routed through **SPVs that pledge GPUs *and* customer service contracts** as collateral. Current debt alone was **$7.55B** at March 31, 2026.
- **Interest expense, net was $536M in Q1 2026**, annualizing to roughly **$2.1B** before any further debt growth — a heavy fixed charge against a GAAP-loss-making P&L.
- **GPU depreciation: 6-year useful life** (raised from 4 years in Jan 2023). Bears (notably Michael Burry) argue this understates true economic depreciation given a ~1–2-year generational cadence (Hopper→Blackwell→Rubin), flattering both earnings and the value of the GPU collateral. Bulls cite a **"value cascade"** — A100s still fully booked; expired H100s rebooked at ~95% of original price — as evidence residual value holds. This is unresolved and central: if the 6-year life is too generous, both reported profitability and collateral coverage are overstated.
- **The structural knot:** the debt is collateralized by the *same* customer contracts that drive revenue. If a key contract weakens, revenue **and** debt collateral are impaired together — the failure modes are correlated, not independent.
- **2026-12-28 update, balance sheet:** At September 30 the company had $47.505B of debt principal, $18.697B of operating lease liabilities, and $47.4B of undiscounted payments on leases that had not started. Liquidity was $9,837M: $4,122M of cash, $62M of securities and $5,653M of undrawn secured commitments. It was $15,553M at June 30. The company says cash, securities and available borrowings cover obligations due within one year. Material weaknesses in internal control still existed at quarter-end. [Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)
- **2026-12-28 update, cost of money:** DDTL 4.5 ($4.347B, December 11) is rated A- / Baa1 / A (low), is non-recourse, and pays SOFR + 300 basis points. The comparable investment-grade facility in March, DDTL 4.0, paid SOFR + 225. DDTL 5.0 and 5.5, signed in between and not described as investment grade, pay SOFR + 450 and + 550. The weighted average cost of debt was 7.9% at the end of Q3. [Company release](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000496/ex991ddtl45.htm), [Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)
- **2026-12-28 update, capital raised since July 30 that this report had not recorded:** $4.2B of 2.875% convertible notes due 2033, convertible at $97.85, with $566.2M spent on capped calls ([8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000432/crwv-20260917.htm)); and an at-the-market program of up to 35M shares ([8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000429/crwv-20260917.htm)), of which 13.1M were sold after September 30 for about $650M ([prospectus supplement](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077548/coreweave-finalprosupp.htm), [company release](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx)).
- **2026-12-28 update, GPU residual value:** The company says prices for its Ampere and Hopper GPUs (the A100 and H100 generations) rose 30% to 50% from Q2 to Q3 and stand above the original contract prices. It says more than 130,000 GPUs come off contract in 2027 and about 170,000 in 2028, and that renewing them at current prices would add nearly $10B of annualized revenue ([company transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf)). These are examples and averages the company chose to publish. It does not publish utilization, and the figures do not prove a six-year life.

### 3.3 Backlog vs cash: the conversion gap

Company-defined revenue backlog of **$99.4B** is the bull's anchor, but the relevant question is conversion: only ~36% is scheduled within 24 months, recognized revenue is ~$2.1B/quarter, and converting the rest requires **~$31-35B of 2026 capex** (and more beyond) — funded by yet more debt and equity. The backlog is a promise that consumes enormous cash to fulfill; it is not cash.

**2026-12-28 update.** RPO due as revenue within 24 months rose from about $42.5B at June 30 to about $47.6B at September 30, but its share fell from 41% to 36% because new contracts run longer. Revenue has now grown faster than backlog for two quarters. It has not caught up with it.

---

## 4. Management & Governance

**CEO Michael Intrator** co-founded CoreWeave (pivoting from crypto mining to GPU cloud) and led it through a rapid IPO and hyper-scaling. Observations — weighted for a risk-anchor lens:

- **Execution & access to capital:** management has been extraordinarily effective at *raising and deploying capital* — signing the largest AI labs and arranging tens of billions in GPU-backed debt at improving rates. That is a genuine skill, and a risk: the franchise is built on continuous access to financing.
- **Related-party governance:** the NVIDIA relationship (supplier + shareholder + backstop) and large concentrated contracts require careful arm's-length scrutiny; investors should read related-party and contract footnotes closely.
- **Disclosure quality:** the reliance on **adjusted EBITDA** as the headline, alongside a widening GAAP loss and a 6-year GPU life, means the burden is on investors to look through to GAAP, cash, and collateral coverage.
- **Capital-allocation stakes:** committing **$31-35B of 2026 capex** against $12-13B of revenue is an aggressive, largely irreversible bet on demand staying ahead of capacity.
- **2026-12-28 update:** Capex guidance is now $37–39B against $13.0–13.3B of revenue. The December offering sold 7M shares and 43M pre-funded warrants at $60 each, each with a warrant struck at $95. It raised about $2.96B net and added 50M common-equivalent shares. The company says it does not intend to issue more parent-level unsecured debt through 2027 at current yields. Directors and officers agreed to a 60-day lock-up from December 7. The B grade is unchanged.

**Management grade: B (exceptional capital-raising and customer-acquisition execution; but the governance/related-party complexity and the leverage-forward strategy raise the risk profile rather than lower it — this is not a conservatively-run balance sheet).**

---

## 5. Bull Case

*Undated figures below are the June 2026 snapshot (Q1 2026 data) and are historical. The entries dated 2026-12-28 in this section are current.*

**Core thesis (steel-manned — "what must be true"):** AI compute demand is real, durable and supply-constrained; CoreWeave's <del>$99.4B</del> $132.5B (2026-12-28) company-defined revenue backlog from large AI and enterprise customers is contracted cash flow that comfortably services its debt and lease obligations, and GPU residual value holds — so the leverage is prudent, not fragile.

1. **Backlog is contracted and blue-chip.** <del>$99.4B</del> $132.5B (2026-12-28) from OpenAI, Meta, Microsoft, Anthropic and enterprise customers — demand visibility no traditional infrastructure firm has.
2. **Unit economics are real.** <del>56%</del> 62% (Q3 2026) adjusted EBITDA margin; GPUs rent at high utilization; the "value cascade" keeps older chips earning (H100 rebooked at ~95%).
3. **Debt is contract-backed and de-risking.** Lenders require creditworthy customer contracts to cover repayment; DDTL spreads have tightened (SOFR+4.0%→+2.25%/~5.9%), and "GPU debt has gone investment-grade."
4. **NVIDIA is aligned.** Equity ($2B at $87), supply priority, <del>and the $6.3B backstop are a powerful vote of confidence and a genuine downside cushion on unsold capacity.</del> are a vote of confidence. (2026-12-28: the company says the backstop contract was fully interrupted in early 2026, so it should no longer be counted as a cushion.)
5. **First-mover scale & speed.** CoreWeave deploys NVIDIA capacity faster than hyperscalers can self-provision; that operational edge is the moat.

**2026-12-28 update to the bull case.** Backlog is now $132.5B, the adjusted EBITDA margin is 62%, and new four- and five-year contracts are moving to $20–25M per megawatt a year, according to the CEO ([company transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf)). The CFO expects EBITDA less interest, before the benefit of prepayments, to more than double in 2027. Our base case gives about 2.2x, so it already includes that outcome. The strongest new argument is customer funding: more than $10.5B of prepayments and deposits expected within three months of the November call. If all of it reduced debt at unchanged multiples, the weighted value would be about $76. If today's implied multiple is also restated for that cash, it is about $57, roughly today's price.

## 6. Bear Case

*Undated figures below are the June 2026 snapshot (Q1 2026 data) and are historical. The entries dated 2026-12-28 in this section are current.*

**Core thesis (the base case in the June 2026 version):** CoreWeave is a highly-levered, customer-concentrated, circularly-financed bet whose growth is bought with <del>~$25B of financial debt, ~$10B of operating lease liabilities and $31-35B/yr of capex</del> $47.5B of debt principal, $18.7B of operating lease liabilities and $37–39B of 2026 capex (2026-12-28), whose anchor customers can self-build, and whose GPU collateral may de-rate faster than the books assume.

1. **Demand may be financed, not purely economic.** Capex ~3x revenue, revenue backlog converting slowly, <del>and a supplier ($6.3B NVIDIA backstop) acting as buyer of last resort — a chunk of "demand" is supplier-funded off-take of NVIDIA's own chips.</del> and Jane Street is both a customer and a shareholder. (2026-12-28: the NVIDIA backstop was the original evidence for this point. The CFO says that contract was fully interrupted in early 2026, so the point no longer rests on it.)
2. **Revenue quality is impaired by concentration + circularity.** Microsoft historically >60%; NVIDIA is supplier+shareholder+backstop; diversification is *toward* OpenAI, itself loss-making and financed.
3. **The balance sheet is the real story.** Net obligation stack is <del>~$32.9B including operating leases (~39% of obligation-adjusted EV), Q1 2026 interest annualizes to ~$2.1B, current debt was $7.55B</del> about $59.1B including operating leases (about 63% of EV on that basis), Q4 2026 interest guidance annualizes to about $4.4B, $13.4B of principal falls due by the end of 2027 (2026-12-28), and GPU-collateralized debt uses collateral and revenue streams that can fail together. This is a **solvency-sensitive** structure, not just a growth stock.
4. **GPU residual value is an accounting choice.** A 6-year depreciation life against a ~1-2-year generational cadence flatters earnings and collateral; if it normalizes, profitability and coverage deteriorate.
5. **Self-build hollows the anchors.** Microsoft (MAI models, Azure) and OpenAI (Stargate/Oracle/Broadcom) are building around CoreWeave; the failed Core Scientific deal leaves it lease-dependent. Neocloud pricing/utilization can crack first.

**2026-12-28 update to the bear case.** Net obligations including operating leases are about $59.1B, against $32.9B in the June version. Q4 interest guidance annualizes to about $4.4B. Common-equivalent shares rose 11.4% in under three months. The spread on investment-grade project loans widened from 225 to 300 basis points between March and December. Concentration and the supplier backstop, two of the original points, are weaker than they were. Leverage and dilution are now the main bear points.

---

## 7. Key Uncertainties

Framed as the **four kill-criteria** — the observable that would confirm the bear (and, by extension, flash a warning for the whole AI-infra book):

1. **Real demand vs financing (Pillar 1).** If recognized revenue keeps lagging company-defined revenue backlog and a material share of bookings is supplier-backstopped/single-customer, demand is financing-shaped. *Watch:* recognized-revenue-to-revenue-backlog conversion; the NVIDIA backstop drawdown.
2. **Revenue quality / circularity (Pillar 2).** If top-2 customers stay >~2/3 of revenue and NVIDIA remains a contracted demand backstop, revenue quality is impaired. *Watch:* customer concentration %, related-party disclosures.
3. **Solvency under GPU-life stress (Pillar 3).** If 24-month debt-service + lease/purchase commitments exceed contracted+liquid cash under a "GPU life = 3 years" stress, the structure is fragile. *Watch:* maturities, interest coverage, depreciation policy, liquidity runway.
4. **Self-build / pricing crack (Pillar 4).** If a top customer publicly cuts commitment or GPU rental ASPs fall with slipping utilization, pricing power breaks. *Watch:* Microsoft/OpenAI capacity commentary, rental ASP & utilization.

**Readings on 2026-12-28, each against its own trigger:**

| Item | Reading | Why |
|------|---------|-----|
| 1. Real demand vs financing | **unclear** | Backlog / quarterly revenue narrowed from 47.8x to 40.4x to 36.2x, but revenue still trails far behind. The company says it does not rely on NVIDIA credit support, but we found no figure for the share of bookings that is supplier-backed or comes from a single customer |
| 2. Revenue quality / circularity | **within** | The top two customers are 54% of revenue, below about two-thirds. That alone fails the trigger, which needs both parts. The company also says the NVIDIA contract was fully interrupted; we found no statement on whether it is still in force |
| 3. Solvency under GPU-life stress | **unclear** | The sign depends on inputs the filings do not give, including which commitments fall in the 24 months; see the table below |
| 4. Self-build / pricing crack | **within** (was unclear) | No public cut by a large customer found. The company reports prices rising, not falling: about 25% across products in July ([investor presentation](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000429/crwv2026convertpresentat.htm)) and 30–50% for older GPUs in Q3. Utilization is not disclosed, but this part needs prices and utilization to fall together. The price data are the company's own selection |

**24-month stress estimate, October 2026 to September 2028, assuming a three-year GPU life (no renewal revenue, no refinancing against residual value). $B:**

| | Amount | Basis |
|---|--------|-------|
| Obligations | 42.2 | Debt principal 17.5 (three-quarters of 2028), interest 8.8 (Q4 guidance midpoint held flat), finance leases 0.4, payables and accrued purchases 7.4, construction commitments 2.1, other purchase commitments about 4.0, customer liabilities 1.9 |
| Coverage | 43.3 | RPO of 47.6 at a 62% margin, less an assumed 4.5 of revenue already paid for (twice current deferred revenue of 2.27), gives 25.0; cash and securities after the December offering 7.8; expected prepayments 10.5 |
| Difference | +1.1 | Operating lease cost is already in the margin |
| Without the expected prepayments | −9.4 | Prepayments are early payment for contracted compute. The part that covers revenue inside this window is already in the RPO line, and the filings do not give the split |
| Also counting leases not yet started (cumulative, with prepayments) | −2.8 | Assumes 3.9 falls in the window |
| Also counting the capex needed to deliver the contracts, less undrawn loans (cumulative, with prepayments) | −32.1 | Capex 39.3 (through December 2027 only, excluding the 6.1 of commitments above), undrawn commitments 10.0 including DDTL 4.5 |

Two smaller commitments are not in the table: about $1.0B still to be funded for data center entities the company does not consolidate, and $0.2–0.8B of equipment at leased sites. With them the first difference (+1.1) becomes about −0.1 to −0.7. Every line of the estimate is then negative; the reading stays unclear because the timing and scope of the inputs are not disclosed, not because the result is balanced. The lease row uses the $47.4B of leases not yet started; it leaves out leases whose rent depends on construction costs, including one site capped at $16.9B over sixteen years. The filing does not give the timing of every commitment, and the table assumes that the 2.1 and 4.0 all fall in the window ([Q3 10-Q, Notes 3, 5 and 8, and MD&A, Contractual Obligations](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)).

Most inputs other than principal, payables, commitments and RPO are this report's assumptions. The table does not show the trigger is met. It shows that CoreWeave can deliver its contracts only if it keeps getting new asset-backed loans.

**Thesis-breaking (either direction):** a single anchor-customer renegotiation, a debt-covenant or refinancing stumble, or a step-down in GPU residual value would each independently validate the bear; conversely, sustained diversification with self-funding cash flow would refute it and de-risk the whole book.

---

## 8. Valuation Context

> The following is valuation "context," not a price target or a buy/sell recommendation. For a solvency-sensitive, loss-making name, **the balance sheet matters more than the multiple.**

### 8.1 Revaluation, 2026-12-28

**What the old method gives at the new price.** The July frame (447.9M shares, $32.9B of net obligations, $6.23B of TTM revenue) at $57.05 gives a market cap of $25.6B, EV of $58.5B, P/S of 4.1x and EV/sales of 9.4x. All three inputs are out of date, and the share count was wrong. The old scenario grid had weights but no per-share values. The model below is new, not an update of an older one. With the old 20/30/50 weights it gives **$58.62, 2.8% above the price**.

**Method.** Value at the end of 2027 is year-end annualized revenue × adjusted EBITDA margin × EV/EBITDA, less net financial debt, divided by diluted shares and discounted one year at 15%. The bull case also counts the 50M warrants struck at $95 on the treasury-stock method, which brings diluted shares to about 697M. Adjusted EBITDA is after operating lease cost, so operating lease liabilities are not deducted again. No cash is added on top of the multiple. Net financial debt at the end of 2027 is the year-end 2026 estimate plus 2027 capex and net interest, less 2027 EBITDA, taken as the average of the opening and closing run-rates at each scenario's margin (about $16.0B in the base case). Changes in working capital, prepayments and taxes are left out.

| Assumption | Bull | Base | Bear |
|------------|------|------|------|
| Annualized revenue, end of 2027 | $36B | $31B | $27B |
| Adjusted EBITDA margin | 65% | 62% | 58% |
| EV / EBITDA | 7.3x | 6.7x | 5.8x |
| 2027 capex | $42B | $38B | $32B |
| 2027 net interest | $5.7B | $5.5B | $5.7B |
| EBITDA run-rate / EV, end of 2027 | $23.4B / $170.8B | $19.2B / $128.8B | $15.7B / $90.8B |
| Net financial debt, end of 2027 | $75.1B | $73.3B | $69.7B |
| Equity value, end of 2027 | $95.7B | $55.4B | $21.1B |
| Per share, end of 2027 | $137.3 | $81.4 | $31.0 |
| **Per share, discounted to today** | **$119.4 (+109%)** | **$70.8 (+24%)** | **$27.0 (−53%)** |
| Weight, old → new | 20% → 20% | 30% → 40% | 50% → 40% |

**Weighted value: $63.00, 10.4% above $57.05.**

**Where the assumptions come from.**
- *Starting point (company figures).* $20.5B is the midpoint of the company's guidance for annualized revenue at the end of 2026. Net financial debt of $40.4B becomes about $45.8B at year-end 2026, after an estimated $5.4B Q4 cash shortfall: $7.4B of capex left in the guidance midpoint (we estimate $30.6B for the first nine months from the change in property and equipment plus depreciation) and $1.1B of interest, less about $3.0B of EBITDA.
- *2027 revenue (research assumption).* The company's target is [more than $30B of annualized revenue at the end of 2027, more than 75% of it already contracted in May before any renewals](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q1/CoreWeave-Inc-CRWV-US-Q1-2026-Earnings-Call-7-May-2026-5_00-PM-ET.pdf), and on November 10 the CFO said it could "meaningfully exceed" that target ([company transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf)). Our base case of $31B gives almost no credit for exceeding it, and our bear case of $27B assumes the target is missed. We stay close to the target because scheduled contract revenue does not appear to reach it alone: RPO due within 24 months, less estimated Q4 revenue, averages about $24B a year. That is an average over the period, not a year-end rate. The rest has to come from renewals, which the CEO put at "approaching $4 billion of incremental annualized revenue" for 2027, and from new contracts delivered on time. Each extra $1B of base-case revenue adds about $2.3 to the weighted value; $2B more in all three scenarios gives about $74.
- *Margin (research assumption).* The base case holds the Q3 level.
- *Multiple (research assumption).* The base case keeps the multiple that today's price implies, measured the way the exit value is built: $38.8B of diluted equity plus an estimated $45.8B of net financial debt at year-end 2026, over year-end 2026 annualized revenue at a 62% margin. That is about 6.7x. It is 6.4x on common-equivalent shares, and 5.95x on September 30 net debt adjusted for the offering, but neither matches the exit calculation. The bull case is 0.6 turns higher and the bear case 0.9 turns lower. Growth should be slower by the end of 2027, so a lower multiple is plausible. We have no peer comparison to size that, so the table below shows the effect. Because the base case holds today's multiple, its 24% upside comes from the assumed growth in 2027, not from evidence that today's multiple is too low.
- *2027 capex (research assumption).* The base case holds the 2026 guidance midpoint. The CFO described 2027 capex the same way for a year spent only on the existing backlog. A year of new contracts would cost more.
- *2027 net interest (research assumption).* Four times the Q4 guidance midpoint is $4.4B, and debt grows during the year.
- *Discount rate (research assumption).* 15%. The company's non-convertible senior unsecured notes carry effective rates of 9–10% ([Q3 10-Q, Note 10](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)), so 15% asks about five to six points more for equity. That premium is a judgment; the table below shows 20%.

**Why ten points moved from bear to base.** All of the evidence is newer than the July valuation: revenue grew faster than backlog in Q3 (November 10); the top two customers fell from 62% to 54% (November 12); operating income turned positive (November 10); and a non-recourse, investment-grade loan closed (December 14). The shift is no larger because common-equivalent shares rose 11.4%, liquidity fell from $15.55B to $9.84B in one quarter, and the loan spread widened.

**Sensitivity of the weighted value (price $57.05):**

| Change | Weighted value |
|--------|----------------|
| EV/EBITDA +0.5x / −0.5x in all scenarios | $74.7 / $51.3 |
| EV/EBITDA −0.25x | about equal to the price |
| EV/EBITDA −0.3x (base 6.4x, the multiple on common-equivalent shares) | $56.0 |
| EV/EBITDA −0.8x (base 5.9x) | $44.3 |
| Bear multiple alone at 5.0x | $56.6 |
| Year-end 2027 annualized revenue +$2B / −$2B in all scenarios | $73.7 / $52.3 |
| Base-case annualized revenue alone at $33B | $67.6 |
| EBITDA margin +3 points / −3 points | $71.4 / $54.6 |
| Restricted cash of $2.3B counted against debt | $65.9 |
| $1.9B of customer liabilities counted as debt | $60.6 |
| All $10.5B of expected prepayments used to cut debt, multiples unchanged | $76.2 |
| Same, with today's implied multiple also restated (all multiples about 0.8x lower) | $56.9 |
| 2027 capex $5B lower | $69.3 |
| Discount rate 20% | $60.4 |
| Base weight held at 40% | Bull 14% / bear 46% would equal the price |

The bear case falls from $27 to $17 if its multiple is 0.5x lower, and to $7 if it is 1.0x lower, so equity could lose most of its value without any default. The bull value is more than four times the bear value. This spread, and a weighted value above the price, are why conviction is not higher.

**What the model leaves out.** Prepayments are not counted as debt reduction, because the company has to deliver compute for them later; the last table shows the effect if they were. Payables and accrued purchases ($7.4B) are assumed to roll over. Construction in progress of $9.3B, already paid for or accrued, works the other way. DDTL 4.5 is not in debt or cash because draws have not been disclosed. Convertible notes are treated as debt in every scenario. In the bull case the year-end price is above the conversion prices of the 2031 notes ($107.80), the 2032 notes ($119.60) and the 2033 notes ($97.85), but their capped calls run to $215.60, $230.00 and $199.70 ([December 2025 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962825000105/crwv-20251208.htm), [Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm)). New stock compensation in 2027 is not modeled.

### 8.2 Historical valuation, June–July 2026 (superseded by 8.1)

- **The market has already de-rated it.** At ~ ~~$96~~ the stock is down ~47% from 2025 peaks and barely above NVIDIA's $87 January entry — the bear case is **partly priced in**, which cuts both ways (less froth, but the risks are now consensus).
- **EV/revenue ~6x (2026E) / obligation-adjusted EV/revenue ~6.8x:** EV is ~$74.9B before operating leases, or ~$85B including operating lease liabilities, on $12-13B 2026E revenue. Not extreme *if* growth and solvency hold — but the multiple is the wrong lens.
- **Adjusted vs GAAP:** EV/adj-EBITDA ~15x before operating leases, or ~17x on obligation-adjusted EV (using ~$5B annualized adj EBITDA), can look reasonable; but GAAP is loss-making (−$1.59B TTM) and Q1 interest ($536M) plus GPU depreciation are real cash/collateral facts that adjusted EBITDA omits.
- **Reading it:** CoreWeave is priced as an option on AI-capex *continuing* — equity (~$52B) is the thin slice above ~$22.9B of financial net debt before operating leases, or ~$32.9B including operating lease liabilities. If demand and refinancing hold, the equity compounds; if either wobbles, the leverage works violently in reverse. This is a **levered call on the AI buildout**, appropriate only as a small, high-risk, deliberately-sized position — and most useful here as the book's **risk thermometer**, not a core long.

**Scenario grid (historical, July 2026; superseded by Section 8.1):**

| Scenario | Driver assumptions (capacity contracts / leverage / GPU residual / refinancing) | Valuation implication (rich / fair / cheap vs today) | Subjective probability weight |
|----------|----------------------------------------------------------------------------------|------------------------------------------------------|-------------------------------|
| Bull | The $99.4B company-defined revenue backlog keeps converting into revenue; Microsoft concentration falls as OpenAI / Meta and other customers diversify the customer mix; 6-year GPU depreciation and residual-value assumptions survive utilization evidence; refinancing cost remains manageable and 2026 capex is funded without destructive dilution | The Jul 6, 2026 price of (old caliber) $86.46 would look cheap to fair because equity is a levered call on supply-constrained AI buildout | 20% |
| Base | Demand is visible, but revenue conversion lags backlog; GAAP losses, interest, and lease obligations keep weighing on FCF; concentration does not fall much; capital markets stay open but on tighter terms | Today's price broadly reflects risk consensus but is not cheap: the equity layer swings above debt / lease obligations and returns depend mostly on the refinancing window | 30% |
| Bear | AI capex digests or anchor customers self-build / diversify; rental ASPs and utilization fall; GPU residual values and 6-year depreciation are questioned; refinancing cost rises, and NVIDIA backstops plus single-customer exposure are treated as circular demand | Today's price would still look rich: the thin equity layer above about $22.9B of financial net debt and about $32.9B including leases is squeezed by demand, collateral, and capital markets at the same time | 50% |

**What's priced in & the expectation gap (historical, July 2026; superseded by Section 8.1):** At the $86.46 close in `prices.json` on Jul 6, 2026, the market has already removed some froth, but still needs three things to hold together: capacity contracts are real, GPU collateral remains financeable, and customer concentration declines. Our base case is not "the stock goes sideways"; it is muddle-through, with visible demand but GAAP losses, interest, leases, and refinancing absorbing much of the value before common equity. The 20% bull / 30% base / 50% bear grid gives a negative expectation gap and supports keeping bearish-avoid rather than treating the drawdown itself as margin of safety.

---

## 9. Catalysts & Monitoring Checklist

**Near-term (0-6 months):**
- <del>Q2 2026 results (~Aug 2026): recognized revenue vs revenue backlog, **customer concentration**, interest expense, net loss, liquidity.</del> (Published August 11.)
- Any debt issuance/refinancing and its **rate** (the cost-of-capital is the lifeline).
- Anchor-customer commentary (Microsoft self-build, OpenAI diversification).
- **Added 2026-12-28:** Q4 2026 results. The company has not announced a date. Check year-end annualized revenue against $20–21B, capex against $37–39B, and Q4 interest against $1.05–1.15B.
- **Added 2026-12-28:** whether the more than $10.5B of prepayments and deposits arrives in the three months after November 10, and how much of DDTL 4.5 is drawn.
- **Added 2026-12-28:** the 60-day lock-up on the company, directors and officers from the December 7 prospectus supplement ends in early February 2027. The lock-up has exceptions, including share sales to cover taxes and a private placement of shares to OpenAI. The supplement gives no terms for such a placement, and we found no announcement of one.

**Medium-term (6-18 months):**
- Revenue-backlog-to-revenue conversion and capex funding mix (debt vs equity).
- GPU depreciation policy and any residual-value/utilization disclosure.
- Concentration trend as OpenAI/Meta ramp; <del>NVIDIA backstop usage.</del> (2026-12-28: the company says that contract was fully interrupted in early 2026.)

**Long-term (18+ months):**
- Whether neoclouds remain essential or are bypassed by hyperscaler self-build.
- The GPU credit cycle — does "GPU-backed debt" survive a demand air-pocket?
- Path (if any) to GAAP profitability and self-funding.

**Metrics to monitor continuously:** recognized-revenue/revenue-backlog conversion, customer concentration, net debt and lease obligations, maturities, interest coverage, GPU depreciation/residual, rental ASP & utilization, capex vs operating cash flow, refinancing rate.

---

## 10. Conclusion

**2026-12-28 conclusion.** The two sides have both moved since June. Demand evidence is better: backlog of $132.5B, a 62% adjusted EBITDA margin, lower concentration and, by the company's account, rising prices for old GPUs and no reliance on NVIDIA credit support. The financing burden is larger: $47.5B of debt principal, $18.7B of operating lease liabilities, 11.4% more common-equivalent shares since September 30, and another year of roughly $38B of capex. At $57.05 our weighted value is $63, about 10% higher, so the scenarios no longer show a negative gap. The gap is small next to the range from $27 to $119. It disappears if the exit multiple is a quarter turn lower, or if the expected prepayments are counted both in debt and in today's implied multiple. At 0.8 turns lower the weighted value is $44.

The stance stays **bearish-avoid, medium conviction**. The upgrade trigger is not met. The downgrade trigger is met on its literal wording in one part and disputed in another; the stance is unchanged in this update. The valuation and the stance point in opposite directions. The upgrade side has a supportive valuation but no met trigger. The downgrade side has one literally met part but a valuation above the price. Neither side has both, so the stance does not move.

- **Upgrade (all parts needed): not met.** Revenue grew faster than backlog for two quarters but has not caught up with it. Concentration fell, from 62% to 54%. Interest coverage improved, but liquidity fell in the quarter. Company examples of renewals support longer GPU lives without proving six years. Funding was not free of material dilution: common-equivalent shares rose 11.4%.
- **Downgrade (any part is enough): one part holds on its literal wording.** Recognized revenue still lags backlog: backlog is 36.2 times quarterly revenue. That was also true when the trigger was written, and the gap has narrowed for two quarters, so it does not show a new deterioration. The top two customers are still 54% of revenue; the trigger gives no threshold for "high", and the share is falling. The company reports GPU prices rising. Interest coverage improved. Funding does not rest *only* on costlier debt, an NVIDIA backstop or highly dilutive equity, because the company also closed an investment-grade loan and expects large prepayments. Of the parts not met, dilution and wider loan spreads come closest.

**Historical conclusion, June–July 2026 (figures superseded by the paragraphs above):**

CoreWeave is the most important *negative-space* read in this center's AI-infrastructure book. Its $99.4B company-defined revenue backlog and 56% adjusted-EBITDA margin are the bull's evidence that AI-compute demand is vast and contracted; its widening GAAP loss, ~$25B of financial debt, ~$10B of operating lease liabilities, $31-35B of annual capex, historically >60% Microsoft concentration, and the NVIDIA supplier-shareholder-backstop triangle are the bear's evidence that the growth is bought and circular. Both readings cannot be fully true, which is exactly why it is the chain's risk anchor.

CoreWeave's chain-validation job is to be this book's risk anchor: it compresses real AI-compute demand, customer concentration, supplier circularity, GPU collateral, lease obligations, and the refinancing window into one balance sheet. If it passes, the AI-infra long book loses one major bear overhang; if it fails, the crack should appear here first.

<del>The expectation gap is negative: at $86.46 (Jul 6, 2026 close), the market acknowledges risk but still requires backlog conversion, GPU residual value, and the refinancing window to hold together; our 20% bull / 30% muddle / 50% bear grid puts more weight on correlated customer / collateral / capital-market failure modes.</del> (Superseded by the 2026-12-28 conclusion above.)

The current stance is **bearish-avoid, medium conviction**. Medium conviction is not because the demand evidence is weak — <del>the $99.4B company-defined revenue backlog is strong evidence — but because the equity layer is thin and the customer, collateral, supplier-backstop, and refinancing failure modes are highly correlated.</del> the $132.5B backlog is strong evidence — but because the evidence conflicts. The weighted value is about 10% above the price, which goes against the stance. A quarter-turn lower multiple erases that gap, and the customer, collateral and refinancing failure modes are highly correlated (updated 2026-12-28). It remains useful as a dashboard, but not as a core long.

Upgrade trigger: recognized revenue catches up to backlog for consecutive quarters, customer concentration falls materially, interest coverage and liquidity improve, GPU residual value / utilization supports 6-year depreciation, and refinancing or capex funding is completed at a cost that does not materially dilute shareholders. Downgrade trigger: recognized revenue keeps lagging backlog, Microsoft or top-2 customer concentration stays high, GPU rental ASP / utilization weakens, interest coverage deteriorates, or refinancing can only rely on more expensive debt, NVIDIA backstops, or highly dilutive equity.

---

## Appendix: Sources & Assumptions

**Primary sources:**
- [CoreWeave Q1 2026 results 8-K / press release (SEC)](https://www.sec.gov/Archives/edgar/data/0001769628/000176962826000220/coreweave1q26earningspress.htm) — quarter ended March 31, 2026, reported May 7, 2026 (revenue, net loss, adj EBITDA, revenue backlog definition, balance sheet debt/cash/leases, Q1 interest)
- [CoreWeave Q1 2026 earnings (CNBC)](https://www.cnbc.com/2026/05/07/coreweave-crwv-q1-earnings-report-2026.html) — FY2026 revenue guidance, $31-35B capex guide, revenue backlog, 2024 Microsoft concentration, capital-market context
- [NVIDIA $6.3B capacity backstop (Motley Fool)](https://www.fool.com/investing/2025/10/05/coreweave-nvidia-6-3-billion-backstop-explained/) — buyer of last resort for unsold capacity to Apr-2032; signed 2023, disclosed Sept 2025
- [CoreWeave–OpenAI expansion to up to $22.4B (CoreWeave IR)](https://investors.coreweave.com/news/news-details/2025/CoreWeave-Expands-Agreement-with-OpenAI-by-up-to-6-5B/default.aspx)
- [Core Scientific $9B acquisition rejected (Investor's Business Daily / reporting)](https://www.investors.com/news/technology/coreweave-stock-core-scientific-shareholders-vote-merger/) — CoreWeave terminated the proposed deal after Core Scientific shareholders rejected it, Oct 2025
- GPU depreciation debate: [CNBC](https://www.cnbc.com/2025/11/14/ai-gpu-depreciation-coreweave-nvidia-michael-burry.html); debt structure: [Forbes "GPU Debt Has Gone Investment Grade"](https://www.forbes.com/sites/daraabasiita/2026/06/09/gpu-debt-has-gone-investment-grade-heres-who-holds-the-risk/)
- Quote/valuation references: [Yahoo Finance CRWV](https://finance.yahoo.com/quote/CRWV/), [StockAnalysis CRWV](https://stockanalysis.com/stocks/crwv/)
- **Added 2026-12-28:** [Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm) (debt, leases, customers, RPO, liquidity, internal control); [Q3 2026 release](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/coreweave3q26earningspress.htm) (results and guidance); [Q2 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm) (July 31 share count, June 30 liquidity); [December 7 prospectus supplement](https://www.sec.gov/Archives/edgar/data/1769628/000162828026077548/coreweave-finalprosupp.htm) (share count, warrants, at-the-market sales); [December 9 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000490/crwv-20261207.htm) (offering closed); [DDTL 4.5 release](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000496/ex991ddtl45.htm); [September 17 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000429/crwv-20260917.htm) and [investor presentation](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000429/crwv2026convertpresentat.htm); [convertible notes 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000432/crwv-20260917.htm)
- **Added 2026-12-28, company statements:** [Q3 earnings call transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf) (November 10); [financing release](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx) (December 7); [financing strategy Q&A with the CFO](https://s205.q4cdn.com/133937190/files/doc_presentations/2026/Dec/10/Financing-Strategy-Q-A-Interview_Dec-10-2026.pdf) (December 10); [Q1 earnings call transcript](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q1/CoreWeave-Inc-CRWV-US-Q1-2026-Earnings-Call-7-May-2026-5_00-PM-ET.pdf) (May 7; 2027 revenue target)
- **Added 2026-12-28, further filings:** [Jane Street share purchase 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000167/crwv-20260415.htm) (April 15, 2026); [2031 convertible notes 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962825000105/crwv-20251208.htm) (December 2025); [Q1](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000220/coreweave1q26earningspress.htm) and [Q2](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000362/coreweave2q26earningspress.htm) 2026 releases (quarterly comparison)

**Key assumptions & basis:**
- **2026-12-28 basis:** price $57.05 is the 2026-12-24 close. Common-equivalent shares of 617.5M = 464.1M Class A + 90.3M Class B at September 30 + 13.1M sold since + 7M new shares + 43M pre-funded warrants. Net financial debt of $40.4B = $47.505B principal + $0.649B finance leases − $4.122B cash − $0.062B securities − $2.960B offering proceeds − $0.650B at-the-market proceeds. Restricted cash is not deducted. The scenario inputs and weights in Section 8.1 are research assumptions.
- The bullets below are the June 2026 basis and are historical where the figures differ.
- Price ~ ~~$96~~ = 2026-06-29 close (down ~47% from 2025 peaks near ~$180; NVIDIA invested $2B at $87 in Jan 2026). Market cap ~$52B on ~540M shares (share count approximate — verify against the latest 10-Q; multiple share classes). Actual quoted price may differ intraday.
- Financial debt + finance leases were ~$25.1B at Q1 2026 = $7.547B current debt + $17.312B non-current debt + $0.238B finance lease liabilities. Cash was $2.244B, so financial net debt was ~$22.9B before operating leases. Operating lease liabilities were ~$10.05B, so the net obligation stack including operating leases was ~$32.9B; EV was ~$74.9B before operating leases and ~$85B obligation-adjusted.
- Q1 2026 (quarter ended Mar 31, 2026, reported May 7): revenue $2.078B (+112%), GAAP net loss −$740M, adj EBITDA $1.157B (56%), revenue backlog $99.4B, interest expense net $536M, balance sheet debt/cash/lease figures above — per the May 7 8-K. FY2026 revenue guide $12-13B and capex guide $31-35B are per company/CNBC reporting. "Adjusted EBITDA" excludes depreciation, interest, stock comp and other items; the GAAP loss is the conservative caliber.
- Customer/contract figures (Microsoft historical >60%; OpenAI reported up to ~$22.4B; Meta $21B new Q1 commitment; NVIDIA $6.3B backstop, $2B equity) are per company disclosures and press; contract values are multi-year ceilings/commitments, not booked revenue.
- Debt detail (DDTL SOFR+2.25-4.0%; SPV/GPU collateral) and the 6-year GPU depreciation life are per reporting/filings; recompute coverage and maturities against the latest 10-Q.
- This report is **initial coverage** and **bear-led by design** (the portfolio's risk anchor). <del>Refresh price, revenue-backlog conversion, concentration, debt/interest, and GPU-residual disclosures at the next quarterly result.</del> (Refreshed 2026-12-28 with Q3 2026 results; next at Q4 2026 results.)
