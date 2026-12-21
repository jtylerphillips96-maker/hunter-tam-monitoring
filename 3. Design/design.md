# Design: Hunter TAM Monitoring (concept prototype)

> **Concept prototype · mock data · not a shipped Salesforce product.** Navan is the concept seller and is not a Hunter customer. All prospects, people and numbers are fictional.

## Approach
- **SLDS only:** the `@salesforce-ux/design-system` CSS with SLDS blueprints and utility classes. No Figma and no custom component library. Custom CSS only where SLDS has no blueprint.
- **It should look like it belongs in Salesforce:** a Lightning app shell, a global header, app tabs and cards. A reviewer should read it as "Hunter inside Sales Cloud."
- **Scannable, never a wall of text:** one line per item, bold labels, receipts on one line with a "view" link.
- **A concept banner on every page:** an SLDS `info` alert at the top.

## Global shell
| Element | SLDS blueprint |
|---|---|
| Top bar with the Hunter app name | Global Header |
| Screen tabs: Setup · Signals · Morning brief · Team & cost | Global Navigation (app tabs) |
| Concept banner | Alert (`slds-theme_info`) |
| Persona switch on the brief (AE ↔ SDR) | Button Group |

## Screens and components
| # | Screen | Who | SLDS components |
|---|---|---|---|
| 1 | **Setup** (admin) | RevOps | Path (the 4 setup steps: Connect TAM → What Hunter inferred → Guardrails → Value + cost) · Card · Data Table (books and tiers) · Badge (tiers) · Checkbox Toggle (signals on/off) · Slider (thresholds) · Input (caps in credits) · Tile/metrics for the **retro analysis** ("signals before your last 20 wins") · Scoped Notification (value first, then cost estimate) · Button (Turn on monitoring) |
| 2 | **Signal: job changes** | RevOps / manager | Card · Dueling Picklist or Checkbox Group (which customers count, in priority order) · Data Table (relationship weights) · Radio Group (window) · Tile for **Priya example** with Badge "Strong" · Pill (functions) |
| 3 | **Signal: earnings calls** | RevOps | Card · Pill container (themes) · Badge (eval gate: "86% · live" `[mock]`) · **Transcript passage** in a Box with highlighted spans · Side-by-side Card: ✅ qualifies vs ❌ near miss · Badge (Strong/Weak) |
| 4 | **Signal: hiring surges** | RevOps | Card · Pill (functions) · Form Element inputs (freshness, 2× baseline, size floor) · Data Table (JD lines tagged ✅/❌) · small baseline chart (SLDS card + inline SVG bars) · Badge (Strong/Medium) |
| 5 | **Morning brief** (seller) | AE / SDR | Page Header (counts + "about 3 minutes") · Card per section: **Today's meetings · Approve · Focus today · Keep watching · Path to quota** · Tile per account · Badge (Tier, Strong/Medium, Confirmed) · Button (Send, Edit) · Button Icon menu (Not now, Dismiss, Wrong person, Hold on I know something, Dig deeper · price) · Expandable Section ("How we checked") · Progress Bar (quota) · **A vs B comparison** (Meridian vs Larkspur) as a 2-column Card |
| 6 | **Team & cost** (optional) | Manager, CRO, RevOps | Data Table (team rollup: fired, acted on, ignored, pipeline) · Tile/metrics (credits used vs ceiling, cost per AE vs $11 bar) · Progress Bar (budget burn) · Badge (Apollo push status) |

## Key interactions (mocked, client-side only)
- **Send** on an approval → a toast ("Sent to Alex Kim in Slack"), and the item leaves the Approve list.
- **Hold on, I know something** → a modal with a short text field; the action shows "Held · you added context."
- **How we checked** → expands the 5 conflict-resolution steps for Priya.
- **AE ↔ SDR switch** → the same brief, SDR version: AE-led flags, Tier 3–4 tasks, "don't touch today."
- **Promote** on Larkspur → moves it to Focus today, with a "You promoted this; Hunter will learn" note.
- **Dig deeper** → shows its credit price first; on confirm, a toast.

## Content rules
- Every signal shows: **source · date · description · Confirmed/Unconfirmed**.
- Numbers that are assumptions show `[assumption]` in the admin screens only, never in the seller brief.
- Labels in plain words: "Focus today," "Keep watching," "Approve," "Path to quota."
