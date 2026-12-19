type EventRow = Record<string, string>;

const calendar = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
});

// CMS dates are calendar days at the venue, independent of the visitor's time zone.
export function newBedfordDate(now = new Date()) {
  const parts = Object.fromEntries(calendar.formatToParts(now).map(p => [p.type, p.value]));
  return [parts.year, parts.month, parts.day].join('-');
}

export function groupEvents(rows: EventRow[], now = new Date()) {
  const today = newBedfordDate(now);
  const upcoming: EventRow[] = [];
  const past: EventRow[] = [];

  for (const row of rows) {
    if (String(row.status).trim().toLowerCase() !== 'published') continue;
    const day = String(row.event_date ?? '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    const date = new Date(day + 'T00:00:00Z');
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) continue;

    const group = day < today ? past : upcoming;
    group.push({...row, event_date: day});
  }

  upcoming.sort((a, b) => a.event_date.localeCompare(b.event_date));
  past.sort((a, b) => b.event_date.localeCompare(a.event_date));
  return {today, upcoming, past, preview: upcoming.slice(0, 3)};
}
