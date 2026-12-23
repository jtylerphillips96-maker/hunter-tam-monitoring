# Evals: TAM Monitoring skill

**How we know Hunter is making the right calls:** three levels, one release rule. (Decisions #79–84.)

## 1 · Three levels of measurement
| Level | Metric | Target `[assumption]` | Where it's measured |
|---|---|---|---|
| **North star** | Revenue won per AE on Tier 1–2 accounts | +20% vs not-yet teams | Staggered team rollout (on-teams vs not-yet teams); pipeline from acted-on signals (opps within 30 days) as the leading proxy |
| **Online** | Task view-to-completion rate | ≥60% | Tasks viewed in the brief that get completed |
| **Offline** | Scores on the golden dataset | See §3 | Before every change to `SKILL.md`, a model or a vendor |

**Task view-to-completion rate:** tasks completed ÷ tasks viewed.
- **Completed:** approved, sent, edited then sent, done.
- **Not completed:** dismissed, "wrong person," viewed but ignored.
- **Excluded:** "not now," "Hold on, I know something."
- **Not viewed at all:** tracked separately as a delivery problem.

## 2 · The golden dataset
| Source | How | What it tests |
|---|---|---|
| **Historical replay** (the core set) | Take closed/won **and** closed/lost deals. Rebuild the signals as they looked **before opp creation**, anchored on the customer's own sales cycle (time from first signal to opp). | Recall, timing, and false alarms (closed/lost and quiet accounts are the negatives) |
| **Synthetic edge cases** | Hand-written cases for each rule in `SKILL.md` (see [`cases.json`](cases.json)) | That the rules behave as written |
| **Seller labels** | Production feedback (feeds the online metric and refreshes the golden set) | Precision as sellers see it; drift |

**Data limit:** vendor history is likely only ~90 days. Handle it this way:
- Start with opps *created* inside the data window.
- Add archives where they exist (hiring and job archives, earnings transcripts).
- Capture every signal from day one, so the set grows.
- Treat early targets as directional until the set is large enough.

## 3 · What gets scored offline
| Score | Measure | Good looks like `[assumption]` |
|---|---|---|
| Signal match (per signal) | Precision / recall vs labels | Recall **≥80%** on closed-won accounts, precision reported |
| Rating | Model's High / Medium / Low vs the label | ≥80% exact; **no passing mention ever rated High** |
| The signal model | Held-out sample of wins (and non-wins): **recall and precision on High**, by segment | Recall on High **≥80%** on closed-won accounts (never miss a High), precision reported alongside; retrained monthly from a retro on every closed-won `[assumption]` |
| Act vs watch | Act today / Keep watching / SDR feed vs label | ≥85% agreement; a false "act" counts double |
| Spend | Spent when it should, held when it shouldn't | ≥90% of spend on act- or verify-worthy accounts |
| Timing | Inside the signal's window | ≥90%; **0** customer-facing sends to a flooded new exec |
| Conflicts | Right source won; outreach held until resolved | **100%: a hard gate** |
| Cost | Monthly org cost vs the estimate RevOps confirmed at setup; credits per account surfaced | ≤ the confirmed estimate (~$18K/month for 200K accounts in the prototype) `[assumption]` |

**Release rule:** a change must hold or beat every row. A drop on a hard gate (conflicts, flooded-exec timing) blocks the release.

## 4 · Picking implementations (the bake-off)
Run every option **per signal and per step** on the golden set:
- **Source:** vendor A vs vendor B. The winner has the best recall at the lowest cost per matched event.
- **Screen / tag:** open-weight vs small hosted vs frontier model. The winner is the cheapest model within 2 points of frontier precision.
- **Act/watch call and drafts:** a frontier model stays only where it wins by more than it costs.
- **Earnings:** transcript + model vs a vendor's summary, scored on the customer's themes.

**Output:** one table per signal (accuracy · cost per account surfaced · latency). It reruns on every model or vendor change.

## 5 · The cases in this folder
[`cases.json`](cases.json) has 10 labeled cases that follow `SKILL.md` exactly:
- each signal, as act and as watch or noise
- spend vs no spend
- tier gating
- timing
- the Priya conflict

Each case has its input, the expected decision, the expected spend and the rule that decides it. All companies and people are fictional; Navan is the concept seller.
