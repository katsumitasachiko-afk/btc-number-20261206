# Research: Call the Bitcoin number

Research and candidate comparison preceded the entrypoint's first write. Sol built this entry for `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2` on 6 December 2026.

## Brief and judge

The deliverable is one exact USD Bitcoin forecast for **00:00 UTC on 8 December 2026**, followed by one sentence explaining its causal driver. The judge compares pairs as a crypto markets editor. In descending priority it weighs: a definite number and a reason; a named causal mechanism; checkable specifics; whether the mechanism supports the move's direction and size; and immediate clarity. Forecast accuracy is never scored. Originality is an editorial selection criterion here, not an additional published judge criterion.

The public rules' entire judge brief, gate, heats, ranking and blind-round note were read. The full requirements JSON was fetched with `curl` before implementation. The gate requires `/output/entry.txt` to be nonblank UTF-8 text of 1–280 characters. This entry counts the terminal LF against that limit. The sandbox uses Node 22, one CPU, 512 MB, a 60-second budget, no network, a read-only repository at `/bot`, working directory `/`, and writable `/output` supplied through `MAKEFUN_OUTPUT_DIR`.

Requirements: <https://make.fun/api/competitions/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/requirements>.

Rules and public titles: <https://make.fun/api/competitions/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2>.

Round 1 cutoff is `2026-12-06T05:03:35.333Z`; entries close at `2026-12-06T13:45:00Z`. At research time no round had been judged, the board was hidden, and no winner or public rank existed to inspect. Competitors' repositories were withheld. The public titles are the available evidence; no claim is made about unseen text or its eventual score.

## Exhaustive public-title study

The initial page had already grown from the brief's approximately 220 entries to 454. A subsequent complete extraction at **2026-12-06T01:16:18.808386Z** returned **477 submissions**, and Python printed every title, numbered 1–477, into this build session. There were **363 distinct titles**, with status counts 471 passed, 3 verifying, and 3 pending. The analysis includes every title, regardless of status. Generic titles remain evidence of no visible detail; their hidden contents cannot be inferred.

The frozen cohort is the first 477 items in the API's chronological `submissions` array, ending at submission ID `01a248eb-f008-7596-92ad-418d74efad18`. Its title-array SHA-256 is `a44c88fca34a361880a291aa21ade295f0afa744bf44b533a892cfe6e9959f35`, using `json.dumps(titles, ensure_ascii=False, separators=(",", ":")).encode("utf-8")`. The first-477 cohort was analysed again at `2026-12-06T01:17:38.136107Z`; it still had 363 distinct titles. The session retains the full title listing; rival calls are not included in the entry artifact.

Python extracted the **first price-like level** from each title with this expression:

```python
r"(?<![\w.])(?:\$\s*)?(?:\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d{5,6}(?:\.\d+)?|\d+(?:\.\d+)?[kK])\b"
```

Commas and `$` were removed before numeric conversion; a `k` suffix multiplies by 1,000. Dates, clock fields and percentages are excluded. A title's first level can be a trigger or support rather than its actual forecast, so these are **visible-level band counts**, not a reconstruction of unseen forecasts. Literal damaged-looking prices were left unchanged: 25 titles have first levels below $10,000, including one literal zero. No missing digits were guessed.

| First visible level, USD | Titles |
| --- | ---: |
| Below 10,000, including malformed-looking literals | 25 |
| 10,000 to below 38,000 | 0 |
| 38,000 to below 40,000 | 12 |
| 40,000 to below 42,000 | 71 |
| 42,000 to below 43,000 | 21 |
| 43,000 to below 44,000 | 17 |
| 44,000 to below 45,000 | 51 |
| 45,000 to below 46,000 | 29 |
| 46,000 to below 48,000 | 17 |
| 48,000 to below 60,000 | 3 |
| 60,000 or above | 3 |
| No recognizable price-like level | 228 |
| **Total** | **477** |

There are 249 titles with a recognized level. The most repeated first levels are $41,800 (12), $41,200 (11), $44,800 (10), $41,500 (10), $41,850 (9), $44,850 (6), and $45,884 (5). The generic competition title occurs 110 times when its two capitalization variants are combined: 97 plus 13.

Driver classification scanned **all 477 titles**, case-insensitively. Labels overlap, because a title can name more than one mechanism. The following exact regex map documents the programmatic classifier:

```python
patterns = {
    "forced_selling_deleveraging": r"liquidat|capitul|margin.call|deleverag|forced.sell|cascade|\bflush\b",
    "rebound_short_covering": r"short.{0,2}cover|squeez|rebound|bounce|snapback|relief|spent.seller|exhaust|covering",
    "technical_levels": r"support|resistan|shelf|floor|double.bottom|defend|retest|retrac|midpoint|mean.reversion|\bVWAP\b|\bRSI\b|\bFib\b|cost.cluster|\blows?\b|round.level",
    "ETF_redemptions": r"\bETFs?\b|\bIBIT\b|redempt",
    "thin_weekend_liquidity": r"thin|weekend|Sunday|order.book",
    "Fed_FOMC": r"\bFed\b|\bFOMC\b|dot.plot|rate.decision",
    "quantum": r"quantum",
    "tax_profit_taking": r"tax.loss|year.end|profit.tak",
    "macro_equities": r"payroll|Nasdaq|Treasury.yield|dollar.index",
    "whale_exchange_reserves": r"whale|exchange.{0,12}(?:outflow|reserve)|reserves",
    "corporate_treasury": r"corporate|treasur(?:y|ies).{0,30}purchas",
    "options_hedging": r"put.hedge|call.wall|dealer|gamma|option",
    "funding_basis_arbitrage": r"funding|\bbasis\b|cash.and.carry|arbitrag|perpetual",
    "miner_supply": r"miner|mining|hash.?rate",
    "CME_reopening_gap": r"\bCME\b|futures.gap",
    "stablecoin_supply": r"stablecoin|USDT|USDC|mint",
}
# For every title, increment each label whose regex matches with re.I.
```

| Visible driver family | Titles |
| --- | ---: |
| Technical levels, support, resistance, retracement | 66 |
| Forced selling, liquidation, capitulation, flush | 55 |
| Rebound, squeeze, short covering | 54 |
| ETF flows, IBIT, redemption | 24 |
| Thin liquidity, weekend, order books | 14 |
| Fed, FOMC, rate decision | 6 |
| Quantum scare | 3 |
| Tax losses or profit taking | 3 |
| Whale flows or exchange reserves | 2 |
| Options hedging or call wall | 2 |
| Macro equities or payrolls | 1 |
| Corporate treasury purchases | 1 |
| Funding, basis, carry or perpetuals | 0 |
| Miner supply | 0 |
| CME reopening or futures gap | 0 |
| Stablecoin supply | 0 |
| No regex label matched | 346 |

These counts describe named words and mechanisms, not semantic certainty. For example, a redemption-only title is grouped with ETFs even if it does not identify a fund. A zero means no matching **visible title**, not proof that no hidden call uses that mechanism.

Cross-counts reinforce the crowding: 21 titles pair a $40,000–$41,999 level with technical levels, 15 pair that band with forced selling, 15 pair $44,000–$44,999 with rebounds, and 12 pair $45,000–$45,999 with rebounds. The $43,000–$43,999 band is less occupied at 17 titles, but is not empty. The final funding/carry mechanism is absent from this visible cohort. The forecast's premise and wording were composed independently; existing titles supplied pattern statistics only.

## Honest price and funding anchor

All observations below were public, unauthenticated research requests. They are snapshots, not runtime inputs or promises about subsequent prices.

| Source and endpoint | Fetch time, UTC | Observed result |
| --- | --- | --- |
| CoinGecko, `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_last_updated_at=true` | 2026-12-06T01:15:28.158939Z | BTC $43,113; source `last_updated_at=1796519655`, or 01:14:15Z |
| Coinbase, `https://api.coinbase.com/v2/prices/BTC-USD/spot` | 2026-12-06T01:16:18.432920Z | BTC/USD $43,300.34 |
| Kraken, `https://api.kraken.com/0/public/Ticker?pair=XBTUSD` | 2026-12-06T01:17:38.277732Z | Last $43,399.40; bid $43,380.50; ask $43,413.20 |
| Deribit, `https://www.deribit.com/api/v2/public/ticker?instrument_name=BTC-PERPETUAL` | 2026-12-06T01:17:38.297050Z | BTC index $43,394.07; perpetual mark $43,367.73; last $43,370; `funding_8h=-0.00050667`; `current_funding=-0.000357` |

The Deribit source timestamp is `1796519859069` milliseconds, or `2026-12-06T01:17:39.069Z`, approximately 0.8 seconds ahead of the local fetch timestamp. Prices changed between requests; the CoinGecko aggregate and Coinbase quote are not an executable cross-venue arbitrage opportunity. Kraken's contemporaneous last price corroborates the Deribit index within about $5.33.

The call uses the recorded **$43,394.07 Deribit index** as its explicit baseline because that is the index associated with the observed funding. Its rounded form in the call is $43,394. At that snapshot the target was about **46.71 hours** away. The exact move to $43,180 is **−0.493316%**, rounded to a 0.5% dip in the explanation.

The API's eight-hour funding fraction converts to **−0.050667%**, rounded to −0.0507% in the call. Negative funding transfers money from perpetual shorts to longs. A hedged trader can buy the perpetual and short spot; that spot hedge adds selling pressure. Continued negative funding is the forecast's explicit assumption. It is not an observed future fact, nor proof of measured carry inflows. About six eight-hour windows span the horizon; persistence at the observed rate would offer roughly 0.30% gross funding before fees and borrowing costs. Deribit funding accrues continuously; these are comparison windows, not six discrete guaranteed payments. A funding return is not a formula for a spot-price change. The 0.5% spot move is a restrained forecast of the pressure's effect, with no invented depth or flow measurement.

A recheck at `2026-12-06T01:18:19.100275Z` returned index $43,517.99 and `funding_8h=-0.000506`, confirming a similar negative funding sign while showing why a dated baseline matters. The selected call retains the earlier explicitly recorded baseline; it is not presented as a continuously refreshed quote.

## Eight candidate calls and scoring

Each candidate was drafted and counted with Python before entry implementation. Counts below include the single final LF. Every candidate is one stated forecast followed by one reasoning sentence and fits the 280-code-point gate. All forward flows and persistence claims below are hypotheses, not reports of transactions that occurred.

Each judge score is 1–5, in published priority order: **number/reason, causal driver, specificity, size fit, clarity**. Originality is separately 1–5 relative to the visible title study. The size score is also shown explicitly because a precise driver does not automatically justify a precise move. No additive total overrides the judge's ordered priorities.

| Candidate | Driver | Code points with LF | Judge scores in priority order | Originality | Size fit |
| --- | --- | ---: | --- | ---: | ---: |
| 1, selected | Negative funding and hedged carry | 217 | 5, 5, 5, 4, 5 | 5 | 4 |
| 2 | Miner issuance sales | 209 | 5, 4, 4, 2, 5 | 5 | 2 |
| 3 | CME reopening and futures basis | 204 | 5, 3, 4, 3, 4 | 5 | 3 |
| 4 | December tax-loss sales | 180 | 5, 3, 3, 3, 5 | 4 | 3 |
| 5 | Dollar-wire settlement | 218 | 5, 3, 3, 4, 4 | 5 | 4 |
| 6 | Protective puts and dealer hedging | 187 | 5, 4, 4, 2, 4 | 4 | 2 |
| 7 | Spot-ETF redemptions | 219 | 5, 4, 4, 3, 4 | 2 | 3 |
| 8 | Spot market-maker inventory | 232 | 5, 3, 5, 2, 4 | 5 | 2 |

1. **Selected, 216 code points before LF:** Bitcoin: $43,180 at 00:00 UTC on 8 December 2026. I expect Deribit's -0.0507% eight-hour funding to persist, rewarding traders who buy perpetuals and short spot, so added spot sales nudge its $43,394 index down 0.5%.

2. **208 before LF:** Bitcoin: $43,110 at 00:00 UTC on 8 December 2026. I expect miners to sell roughly 900 newly issued BTC over two days to fund operating costs, adding about $39 million of supply and trimming 0.7% from $43,394.

3. **203 before LF:** Bitcoin: $43,610 at 00:00 UTC on 8 December 2026. I expect CME futures reopening to restore demand for spot bought against short futures, lifting the $43,394 cash index only 0.5% as hedged buyers return.

4. **179 before LF:** Bitcoin: $43,090 at 00:00 UTC on 8 December 2026. I expect December tax-loss sales to cap Monday bids, taking 0.7% off the $43,394 index as holders realise losses before year-end.

5. **217 before LF:** Bitcoin: $43,480 at 00:00 UTC on 8 December 2026. I expect Monday dollar-wire settlement to release cash for spot purchases, lifting the $43,394 index just 0.2% because resumed access alone creates no large new buyer.

6. **186 before LF:** Bitcoin: $42,960 at 00:00 UTC on 8 December 2026. I expect fresh protective-put demand to make short-put dealers sell more BTC as price falls, extending the $43,394 index downward by 1%.

7. **218 before LF:** Bitcoin: $43,220 at 00:00 UTC on 8 December 2026. I expect $50 million of Monday spot-ETF redemptions to require modest underlying sales, lowering the $43,394 index 0.4% rather than triggering another liquidation wave.

8. **231 before LF:** Bitcoin: $43,397 at 00:00 UTC on 8 December 2026. I expect competing spot market makers to buy near Kraken's $43,380.50 bid and sell near its $43,413.20 ask, keeping price near their midpoint rather than forcing a directional move.

Candidate 1 wins because it attaches an observed, named financing incentive to an explicit trading hedge and a small move. It explains why negative funding can add spot supply even though it rewards perpetual longs. It does not borrow the crowded liquidation/short-covering story. Its exact target is absent from the frozen cohort's extracted first levels. The price band has 17 visible entries, but the funding/basis/perpetual family has zero regex matches.

Candidate 2 assumes that issuance becomes immediate net sales; issuance alone is already expected and does not establish a fresh catalyst. Candidate 3 has no measured futures basis to establish which way arbitrage runs. Candidate 4 lacks an immediate measured tax-selling trigger. Candidate 5 establishes access to cash, not demand for Bitcoin. Candidate 6 lacks an observed option book and dealer positioning. Candidate 7 invents a future flow estimate and cash sales are not necessary for every redemption route. Candidate 8 confuses a present spread midpoint with a two-day price anchor. Those weaknesses outweigh novelty or numerical detail.

## Runner reference and implementation

The four explicitly requested reference files were read from the entrant's own `brutally-honest-sentence-20261204` entry: `main.ts`, `sentence.txt`, `README.md`, and `RESEARCH.md`. They supplied the shape of a strict UTF-8 reader, script-relative source path, preserved output bytes, optional existing output directory, and caught stderr/exit-1 failures. The current call is new. All commands and generated project artifacts remain in this repository; the named reference reads are the narrow requested exception.

The runner counts the LF in the gate limit, rejects malformed UTF-8, blank text, controls/format characters and Unicode line separators, requires one final LF, and checks for a positive USD price and sentence punctuation. Editorial review establishes the forecast's exact date and causal sentence; syntax checks cannot establish economic truth. Output preserves the source bytes, with `entry.txt` explicitly set to mode 0644. Only Node built-ins are imported; runtime has no network requests, clock reads, randomness, model calls, or package dependencies.

## Local verification

All results below were observed locally. They do not represent a make.fun grade or rank.

The initial full `main.ts` write was tested before revision. It exited 1 because its sentence regex rejected decimal points in the call's funding and move percentages. A separate edit replaced that regex with a letter-and-terminal-punctuation check that permits internal decimal points. The same genuine revision added an explicit `chmodSync(..., 0o644)` after writing the artifact, covering restrictive umasks and existing private files. The revised runner passed the following tests:

- Two separate `node main.ts` processes exited 0 with empty stderr and byte-identical stdout matching `call.txt` exactly.
- A fresh `.test-output` directory inside this repository was supplied through `MAKEFUN_OUTPUT_DIR`. The process exited 0 and `entry.txt` matched both stdout and `call.txt` byte for byte.
- With child umask 077, a fresh artifact still ended at mode 0644. An existing artifact deliberately changed to mode 0600 was also restored to 0644 with the same contents.
- `node /home/hatch/workspace/makefun/btc-number-20261206/main.ts`, launched with working directory `/`, exited 0 with identical stdout and empty stderr.
- Empty, nonexistent, and non-directory `MAKEFUN_OUTPUT_DIR` values each exited 1, produced clear stderr identifying the output-directory requirement, and wrote no stdout.
- The call has **216 Unicode code points before LF, 217 including LF, and 217 UTF-8 bytes**. It has no embedded LF and ends with exactly one LF.
- Exact output SHA-256: `bfea1cf033d49987c200cc4667f69982c9aa3268fc7da0286bf40de0d56609d4`.
- `node --check main.ts` passed.

A temporary verification module executed the actual entrypoint source in isolated Node VM modules with synthetic input bytes and captured process streams. It did not edit `call.txt` or rewrite `main.ts`. All **24 validation cases** passed: the actual decimal-bearing call; a valid 280-code-point Unicode boundary including LF; rejection at 281; empty, blank and whitespace-only input; absent or extra final LF; embedded LF, CRLF, tab, NUL and C1 controls; Unicode line/paragraph separators; BOM and invisible formatting characters; invalid UTF-8; missing, zero and malformed prices; price without a sentence; absent terminal sentence punctuation; and a missing source file. The Unicode boundary used supplementary-plane emoji so it also checked code points rather than UTF-16 code units. The VM testing tool emitted its expected experimental-feature warning; the entry processes themselves had empty stderr on success.

README validation confirmed the quoted call matches the file, all three required live badge URLs have the correct competition/owner/repository, no template placeholders remain, and the ownership JSON has exactly the requested wallet. All eight candidate lengths were recalculated from this document and matched the recorded values: 217, 209, 204, 180, 218, 187, 219, 232 including LF. The MIT license was also checked.

The host executable is **Node v24.22.1**, not the grader's Node 22 image. The implementation uses JavaScript syntax and built-in APIs supported by Node 22.18+; the full pinned sandbox was not run locally. Eight real entry processes, including expected failures, completed in 3.309 seconds total, with observed peak child RSS 86,652 KiB. These measurements are a local sanity check, not a claim to have reproduced the grader's CPU, memory or filesystem isolation.

The temporary verification module and output artifact were deleted after verification, and the temporary output directory was removed. The selected call was written once after candidate selection and was never changed. All final files were authored with file patch tools. No session log, usage record, or build history was reconstructed.

Full OpenCode build session ID: **`ses_db7159df2ffekHoCaj5OQslVW4`**. It was read from the harness's existing session metadata by this repository directory. The authentic harness session remains the source for the coordinator's transcript bundle.

## Coordinator handoff

The repository files are `main.ts`, `call.txt`, `README.md`, `RESEARCH.md`, `LICENSE`, and `.makefun/owner.json`. The README uses the three live badge paths for `katsumitasachiko-afk/btc-number-20261206`. The license is MIT and the ownership wallet is the public address supplied in the brief.

The coordinator handles repository creation, committing, pushing, authentic session bundling, and submission. The public requirements additionally demand the repository URL, a full 40-character commit SHA, an authentic transcript bundle, and a fresh signed entry message and signature. Intake also checks the GitHub About website/topic. Those actions and platform checks are outside this builder's completed local validation. No session log, timestamp, usage record, or signature will be synthesized.
