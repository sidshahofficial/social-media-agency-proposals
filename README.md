# Social Media Agency Proposals

A proposal kit for writing social media marketing proposals: a Claude Code skill with playbooks, a branded HTML template and a PDF renderer.

## Layout

| Path | What it is |
|---|---|
| `.claude/skills/smm-proposal/SKILL.md` | The proposal workflow Claude follows: intake, research, strategy, pricing, writing, PDF, QA |
| `.claude/skills/smm-proposal/references/` | Playbooks: intake questions, prospect research, proposal structure, pricing, writing rules, pre-send checklist |
| `.claude/skills/smm-proposal/assets/template.html` | Print-ready A4 proposal template (sample content is a fictional client) |
| `.claude/skills/smm-proposal/assets/logo/` | Agency logo files |
| `.claude/skills/smm-proposal/scripts/render_pdf.js` | Renders a proposal HTML file to an A4 PDF with Playwright/Chromium |

## Render a proposal

```bash
node .claude/skills/smm-proposal/scripts/render_pdf.js proposals/<client>/proposal.html
```

Add `--shots` to also save page screenshots for a visual check.
