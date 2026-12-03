# My First Project

Version-controlled backups of my live Zapier automations. Each workflow lives under
`zapier/<name>/` with its source (`workflow.ts`) and a README describing the trigger,
flow, apps, and IDs.

> **Note:** these are snapshots for version control. Editing a `workflow.ts` here does
> **not** change the live Zap — update it in the Zapier editor (or re-publish via MCP)
> to deploy changes.

## Workflows

| Workflow | What it does | Trigger | Status |
|---|---|---|---|
| [Weekday Morning Brief](zapier/weekday-morning-brief/) | Emails a daily brief (today's calendar, what's coming up, last-24h inbox) | Schedule — weekdays, 7:00 AM WAT | 🟢 Live |
| [Customer-Inquiry Workflow](zapier/customer-inquiry-workflow/) | Logs form inquiries to a Sheet, then (after 30 min) sends budget-branched emails to the customer and an internal lead alert | New Google Forms response | 🟢 Live |

## Stack

- [Zapier durable workflows](https://zapier.com) (TypeScript, `@zapier/zapier-sdk`)
- Google Workspace: Calendar, Gmail, Sheets, Forms
