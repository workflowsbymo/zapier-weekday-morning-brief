# Weekday Morning Brief

A durable Zapier workflow that emails Moses a daily brief every weekday morning.

## Status
- **Live:** enabled
- **Visibility:** private
- **Workflow ID:** `01a236a5-9bc5-7264-ab35-37bde104c601`
- **Editor:** https://zapier.com/workflow/01a236a5-9bc5-7264-ab35-37bde104c601

## Trigger
- **Schedule** (`ScheduleCLIAPI@1.7.0`), every day, weekends excluded.
- Stored as `6:00 AM` with `timezone_override: UTC` — i.e. 7:00 AM Africa/Lagos (WAT, UTC+1).

## Flow
1. **capture-today** — current date in `Africa/Lagos`.
2. **fetch-calendar** — Google Calendar events (primary calendar, now → +2 days).
3. **fetch-emails** — Gmail inbox from the last 24h, excluding Promotions/Social.
4. **send-brief** — composes and emails one plain-text brief to `mosesokoroafor96@gmail.com`:
   - **TODAY** — today's events
   - **COMING UP** — next events (up to 10)
   - **INBOX (last 24h)** — recent emails (up to 5)

## Apps / connections
- Google Calendar (`GoogleCalendarCLIAPI`)
- Gmail / Google Mail V2 (`GoogleMailV2CLIAPI`)

## Dependencies
- `@zapier/zapier-sdk` `0.130.1`
- `zod` `4.6.7`
- `zapier-durable` runtime `0.16.0`

## Notes
Code snapshot for version control only. Editing `workflow.ts` here does **not** change the live Zap — update it in the Zapier editor (or re-publish via MCP) to deploy changes.
