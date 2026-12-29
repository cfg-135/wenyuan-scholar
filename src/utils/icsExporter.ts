export interface CalendarEventInput {
  uid: string;
  title: string;
  dateStr: string; // YYYY-MM-DD
  description: string;
  url?: string;
  location?: string;
}

function escapeICSText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatDateCompact(dateStr: string): string {
  return dateStr.replace(/-/g, '');
}

function nextDayCompact(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

function formatDTStamp(date: Date = new Date()): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

/**
 * 零外部依赖生成标准 RFC 5545 .ics 日历文本，支持导入 Apple Calendar / Google / Outlook / 华为日历
 */
export function generateICSContent(
  events: CalendarEventInput[],
  calendarName = '文源科技 · 学术与竞赛 DDL 日历'
): string {
  const dtstamp = formatDTStamp();
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WenYuan Tech//WenYuan Scholar Hub//ZH',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeICSText(calendarName)}`,
    'X-WR-TIMEZONE:Asia/Shanghai',
  ];

  for (const ev of events) {
    const startCompact = formatDateCompact(ev.dateStr);
    const endCompact = nextDayCompact(ev.dateStr);
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${ev.uid}@wenyuan-scholar.org`);
    lines.push(`DTSTAMP:${dtstamp}`);
    lines.push(`DTSTART;VALUE=DATE:${startCompact}`);
    lines.push(`DTEND;VALUE=DATE:${endCompact}`);
    lines.push(`SUMMARY:${escapeICSText(ev.title)}`);
    lines.push(`DESCRIPTION:${escapeICSText(ev.description)}`);
    if (ev.url) {
      lines.push(`URL:${ev.url}`);
    }
    if (ev.location) {
      lines.push(`LOCATION:${escapeICSText(ev.location)}`);
    }
    // 提前7天提醒
    lines.push('BEGIN:VALARM');
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${escapeICSText(`距离截止还有 7 天：${ev.title}`)}`);
    lines.push('TRIGGER:-P7D');
    lines.push('END:VALARM');
    // 提前1天提醒
    lines.push('BEGIN:VALARM');
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${escapeICSText(`明天即将截止：${ev.title}`)}`);
    lines.push('TRIGGER:-P1D');
    lines.push('END:VALARM');
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadICSFile(
  events: CalendarEventInput[],
  filename = 'wenyuan-scholar-ddl.ics',
  calendarName?: string
): void {
  const content = generateICSContent(events, calendarName);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.ics') ? filename : `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
