---
name: smm-proposal
description: Write winning proposals for a social media marketing agency. Covers new-client pitches, full retainer proposals, RFP responses, one-off campaign proposals, renewals and upsells. Includes prospect audits, strategy, 3-tier pricing, case studies, and a print-ready PDF. Use when the user asks for a proposal, pitch, quote, SOW, scope, pricing or package for a social media, content, influencer or paid-social client, even if they just say "make a proposal for <brand>".
---

# Social Media Agency Proposal Skill

The goal is to **win the deal at a healthy margin**. Looking thorough is not the goal.
Prospects don't buy a list of services. They buy a believable path from where they are now to an outcome they care about.

## Files in this skill
| File | Use it for |
|---|---|
| `references/dosti-house-style.md` | **Dosti Digital Media house rules: offers, signature sections, v2 section order, lessons from past proposals. Read first.** |
| `references/intake.md` | Questions to ask (or infer) before writing. Covers the agency profile and the client brief. |
| `references/research.md` | The prospect audit: which connected tools to use, fallbacks, metric formulas and benchmarks |
| `references/structure.md` | Section-by-section blueprint, plus variants (pitch, full, RFP, campaign, renewal) |
| `references/pricing.md` | Packaging, pricing models, rate benchmarks (USD/INR/GBP/AED), add-ons, terms |
| `references/writing.md` | Voice, persuasion rules, banned phrases, KPI framing, case-study format |
| `references/qa.md` | Pre-send checklist. Run it every time. |
| `assets/agency-profile.json` | The agency's identity, services, rate card and case studies. **Load it first.** |
| `assets/template.html` | Branded, print-ready proposal template |
| `scripts/render_pdf.js` | HTML → PDF (A4, via the pre-installed Playwright/Chromium) |

## Workflow (follow in order)

1. **Load the agency profile.** Read `assets/agency-profile.json`. If fields still say `TODO`, ask the user once for the missing ones: name, logo/colours, services, rates, currency, case studies. Save the answers back into the file so you never ask twice.
2. **Intake.** Collect the client brief using `references/intake.md`. Ask only for what you can't find or infer. Bundle questions into **one** message (use AskUserQuestion when choices are discrete). If the user wants speed, proceed on stated assumptions and list them in the proposal's "Assumptions" block.
3. **Research the prospect** (`references/research.md`). Audit their social presence, website and 2–3 competitors. Every claim needs a number and a source/date. Never invent metrics. If data is unavailable, say "not publicly available" or ask the user.
4. **Diagnose → Strategy.** Write 3 sharp findings (problem → evidence → cost of inaction). Then give a strategy with 3–4 content pillars, a platform mix with roles, posting cadence and a 90-day roadmap. Tie every recommendation to a finding.
5. **Price** (`references/pricing.md`). Build three tiers with the middle tier as the anchor and recommended option. Check the margin: price ≥ cost of delivery hours ÷ (1 − target margin). Ad spend is always billed separately from the management fee.
6. **Write** (`references/structure.md` + `references/writing.md`). Pick the variant. Lead with the client's goal, not the agency. Keep the executive summary to one page.
7. **Build the document.** Copy `assets/template.html` (the Dosti v2 personal-branding proposal; adapt sections for shoot-first brand clients) to `/home/user/social-media-agency-proposals/proposals/<client-slug>/proposal.html`, fill it in, then render it:
   `node /home/user/social-media-agency-proposals/.claude/skills/smm-proposal/scripts/render_pdf.js /home/user/social-media-agency-proposals/proposals/<slug>/proposal.html`
   Screenshot pages 1–2 and look at them before delivering. If the user wants an editable or shareable version, also offer Google Docs/Drive, Notion, Canva (deck) or a Claude Doc.
8. **QA** with `references/qa.md`. Fix everything that fails.
9. **Deliver.** Send the PDF with SendUserFile and give a 5-line summary: recommended tier, price, top 3 hooks, open assumptions and suggested follow-up email. Offer a follow-up email and a 5-slide pitch-deck version.

## Non-negotiables
- No fabricated stats, testimonials, client logos, or guarantees of follower counts or virality. **Dosti policy: never include previous clients' results or case studies.**
- Promise **leading indicators and process**, not outcomes the agency doesn't control. Put outcome targets in a "Targets (not guarantees)" box.
- Always state: what's included, what's not, revision limits, approval SLA, ad-spend handling, minimum term, notice period, payment terms and proposal validity (default 30 days).
- Use one currency throughout. Show prices exclusive of tax, and name the tax (GST/VAT).
- Client name, brand handles and dates must be correct everywhere. Run a grep for the previous client's name.
- Keep proposals in `proposals/<client-slug>/` inside this repository. Commit and push them, and the PDF is kept in git as well.
