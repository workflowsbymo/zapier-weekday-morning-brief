# Customer-Inquiry Workflow

A durable Zapier workflow that processes customer inquiries submitted through a Google Form.

## Status
- **Live:** enabled
- **Visibility:** private
- **Workflow ID:** `01a23c7a-2c9d-7adc-8e29-7dd4692b717c`
- **Source Zap ID:** `388401336`
- **Editor:** https://zapier.com/workflow/01a23c7a-2c9d-7adc-8e29-7dd4692b717c

## Trigger
- **New Google Forms response** (`GoogleFormsCLIAPI@1.1.1`)
- Form ID: `YOUR_GOOGLE_FORM_ID`

## Flow
1. **Format name** — title-cases the submitter's full name.
2. **Log to Google Sheets** — appends a row with Name, Email, Phone, Company, Inquiry type, Budget, Message.
   - Spreadsheet: `YOUR_GOOGLE_SHEET_ID`
3. **Wait 30 minutes**, then branch on **Budget**:

   | Budget | Email to customer | Internal alert (YOUR_EMAIL@example.com) |
   |---|---|---|
   | Above $500 | "Thanks for reaching out" | "New lead (above $500)" + full details |
   | Below $500 | "Thank you for your interest" (soft decline) | "New lead (below $500)" + full details |

## Apps / connections
- Google Forms (trigger)
- Google Sheets V2 (`2.17.3`)
- Gmail / Google Mail V2 (`2.14.1`)

## Dependencies
- `@zapier/zapier-sdk` `0.130.2`
- `zod` `4.6.7`
- `zapier-durable` runtime `0.18.2`

## Notes
This is a code snapshot for version control only. Editing `workflow.ts` here does **not** change the live Zap — update it in the Zapier editor (or re-import/publish via MCP) to deploy changes.
