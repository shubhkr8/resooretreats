'use client';

import { useEffect, useState } from 'react';
import { formatLocalTime, formatTimeInZone, getTimeDiff, type TimeDiffResult } from '@/lib/time';

interface LiveClocksProps {
  capital: string;
  timezone: string;
}

interface ClockSnapshot {
  countryTime: string;
  userTime: string;
  diff: TimeDiffResult;
}

export function LiveClocks({ capital, timezone }: LiveClocksProps) {
  const [snapshot, setSnapshot] = useState<ClockSnapshot | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setSnapshot({
        countryTime: formatTimeInZone(timezone, now),
        userTime: formatLocalTime(now),
        diff: getTimeDiff(timezone, now),
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [timezone]);

  const diffKind = snapshot?.diff.kind ?? 'same';
  const diffLabel =
    diffKind === 'ahead' ? '↑ Ahead' : diffKind === 'behind' ? '↓ Behind' : '≡ Same';

  return (
    <>
      <div className="panel">
        <div className="panel-label">🕐 Local time · {capital}</div>
        <div className="clock">{snapshot ? snapshot.countryTime : '--:--:--'}</div>
        <div className="clock-sub">{timezone}</div>
      </div>

      <div className="panel">
        <div className="panel-label">🌍 Time difference</div>
        <div className="clock" style={{ fontSize: '1.5rem' }}>
          {snapshot ? snapshot.diff.text : 'Calculating…'}
        </div>
        <div className={`diff-badge ${diffKind}`}>{snapshot ? diffLabel : 'Syncing'}</div>
        <div className="clock-sub" style={{ marginTop: '8px' }}>
          Your local: <strong>{snapshot ? snapshot.userTime : '--:--:--'}</strong>
        </div>
      </div>
    </>
  );
}
