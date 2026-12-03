import { defineDurable } from '@zapier/zapier-durable';
import { createZapierSdk } from '@zapier/zapier-sdk';
import { z } from 'zod';

const sdk = createZapierSdk();

const GCAL_APP = 'GoogleCalendarCLIAPI';
const GCAL_CONN = 'gcal';
const GMAIL_APP = 'GoogleMailV2CLIAPI';
const GMAIL_CONN = 'gmail';
const SELF_EMAIL = 'mosesokoroafor96@gmail.com';
const TIME_ZONE = 'Africa/Lagos';

const InputSchema = z.object({}).loose();

function dateKey(ev: any): string {
  const dt = ev?.start?.dateTime ?? ev?.start?.date ?? '';
  return typeof dt === 'string' ? dt.slice(0, 10) : '';
}

function eventLabel(ev: any): string {
  const title = ev?.summary ?? '(no title)';
  const datePretty = ev?.start?.date_pretty ?? '';
  const startT = ev?.start?.time_pretty ?? '';
  const endT = ev?.end?.time_pretty ?? '';
  const timePart = startT ? (endT ? startT + '–' + endT : startT) : 'all day';
  return (datePretty ? datePretty + ', ' : '') + timePart + ' — ' + title;
}

function emailLabel(m: any): string {
  const subj = m?.subject ?? '(no subject)';
  const from = m?.from_email ?? m?.from?.email ?? m?.from ?? 'unknown sender';
  return subj + ' — ' + from;
}

export default defineDurable({
  name: 'weekday-morning-brief',
  inputSchema: InputSchema,
  run: async (ctx: any) => {
    const today: string = await ctx.step('capture-today', async () =>
      new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date()),
    );

    const eventsPage: any = await ctx.step('fetch-calendar', async () =>
      sdk.runAction({
        appKey: GCAL_APP,
        actionType: 'search',
        actionKey: 'event_v2',
        connection: GCAL_CONN,
        inputs: {
          calendarid: 'primary',
          start_time: '+2 days',
          end_time: 'now',
          ordering: 'startTime',
          expand_recurring: true,
        },
      }),
    );

    const emailsPage: any = await ctx.step('fetch-emails', async () =>
      sdk.runAction({
        appKey: GMAIL_APP,
        actionType: 'search',
        actionKey: 'message',
        connection: GMAIL_CONN,
        inputs: {
          query: 'in:inbox newer_than:1d -category:promotions -category:social',
        },
      }),
    );

    const events: any[] = Array.isArray(eventsPage?.data) ? eventsPage.data : [];
    const emails: any[] = Array.isArray(emailsPage?.data) ? emailsPage.data : [];

    const todayEvents = events.filter((e: any) => dateKey(e) === today);
    const upcomingEvents = events.filter((e: any) => dateKey(e) !== today);

    const lines: string[] = [];
    lines.push('Good morning, Moses.');
    lines.push('');
    lines.push('TODAY');
    if (todayEvents.length) {
      for (const e of todayEvents) lines.push('- ' + eventLabel(e));
    } else {
      lines.push('Nothing on your calendar — a clear day.');
    }
    lines.push('');
    lines.push('COMING UP');
    if (upcomingEvents.length) {
      for (const e of upcomingEvents.slice(0, 10)) lines.push('- ' + eventLabel(e));
    } else {
      lines.push('Nothing scheduled in the next couple of days.');
    }
    lines.push('');
    lines.push('INBOX (last 24h)');
    if (emails.length) {
      lines.push(emails.length + ' recent email(s):');
      for (const m of emails.slice(0, 5)) lines.push('- ' + emailLabel(m));
    } else {
      lines.push('All clear — no new emails in the last day.');
    }
    lines.push('');
    lines.push('— Sent by your Zapier morning brief.');

    const body = lines.join('\n');
    const subject = '☀️ Morning brief — ' + today;

    const sent: any = await ctx.step('send-brief', async () =>
      sdk.runAction({
        appKey: GMAIL_APP,
        actionType: 'write',
        actionKey: 'message',
        connection: GMAIL_CONN,
        inputs: {
          to: SELF_EMAIL,
          subject: subject,
          body: body,
          body_type: 'plain',
        },
      }),
    );

    return {
      today,
      todayCount: todayEvents.length,
      upcomingCount: upcomingEvents.length,
      emailCount: emails.length,
      sentId: sent?.data?.[0]?.id ?? null,
    };
  },
});
