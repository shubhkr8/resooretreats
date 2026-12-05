export interface TimeDiffResult {
  text: string;
  kind: 'ahead' | 'behind' | 'same';
}

export function getTzOffsetMin(tz: string, now: Date = new Date()): number {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'shortOffset',
    }).formatToParts(now);

    const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
    const match = tzPart.match(/GMT([+-]?)(\d+)(?::(\d+))?/);
    if (!match) return 0;

    const sign = match[1] === '-' ? -1 : 1;
    const hours = parseInt(match[2], 10) || 0;
    const mins = parseInt(match[3] || '0', 10) || 0;
    return sign * (hours * 60 + mins);
  } catch {
    return 0;
  }
}

export function formatTimeInZone(tz: string, now: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);
  } catch {
    return '--:--:--';
  }
}

export function formatLocalTime(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
}

export function getUserCityLabel(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'local';
    return tz.split('/').pop()?.replace(/_/g, ' ') || 'local';
  } catch {
    return 'local';
  }
}

export function getTimeDiff(tz: string, now: Date = new Date()): TimeDiffResult {
  const userOffset = -now.getTimezoneOffset();
  const countryOffset = getTzOffsetMin(tz, now);
  const diff = countryOffset - userOffset;

  if (diff === 0) {
    return { text: 'Same time as you', kind: 'same' };
  }

  const absMinutes = Math.abs(diff);
  const hours = Math.floor(absMinutes / 60);
  const minutes = absMinutes % 60;
  const sign = diff > 0 ? '+' : '−';

  return {
    text: `${sign}${hours}h${minutes ? ` ${minutes}m` : ''}`,
    kind: diff > 0 ? 'ahead' : 'behind',
  };
}
