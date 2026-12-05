'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { CountryRecord, RankingMetric } from '@/data/types';

interface RankingsClientProps {
  countries: CountryRecord[];
  initialMetric?: RankingMetric;
}

const METRIC_TABS: Array<{ id: RankingMetric; label: string }> = [
  { id: 'safety', label: 'Safety' },
  { id: 'affordability', label: 'Affordability' },
  { id: 'popularity', label: 'Popularity' },
];

export function RankingsClient({
  countries,
  initialMetric = 'safety',
}: RankingsClientProps) {
  const [metric, setMetric] = useState<RankingMetric>(initialMetric);

  const { title, cols, topTen, bottomTen } = useMemo(() => {
    if (metric === 'safety') {
      const sorted = countries
        .filter((c) => c.safety !== null)
        .sort((a, b) => b.safety!.score - a.safety!.score);
      return {
        title: '🛡️ Safety',
        cols: ['Country', 'Safety score', 'GPI'],
        topTen: sorted.slice(0, 10),
        bottomTen: sorted.slice(-10).reverse(),
      };
    }

    if (metric === 'affordability') {
      const sorted = countries
        .filter((c) => c.budget !== null)
        .sort((a, b) => a.budget!.mid - b.budget!.mid);
      return {
        title: '💰 Affordability',
        cols: ['Country', 'Mid daily', 'Backpacker'],
        topTen: sorted.slice(0, 10),
        bottomTen: sorted.slice(-10).reverse(),
      };
    }

    const sorted = countries
      .filter((c) => c.tourism !== null)
      .sort((a, b) => b.tourism!.visitors - a.tourism!.visitors);
    return {
      title: '✈️ Popularity',
      cols: ['Country', 'Visitors', 'Receipts'],
      topTen: sorted.slice(0, 10),
      bottomTen: sorted.slice(-10).reverse(),
    };
  }, [countries, metric]);

  const renderPrimary = (c: CountryRecord) => {
    if (metric === 'safety') return `${c.safety!.score}/100`;
    if (metric === 'affordability') return `$${c.budget!.mid}/day`;
    return `${c.tourism!.visitors}M`;
  };

  const renderSecondary = (c: CountryRecord) => {
    if (metric === 'safety') return `GPI ${c.safety!.gpi}`;
    if (metric === 'affordability') return `$${c.budget!.backpacker}`;
    return `$${c.tourism!.receipts}B`;
  };

  const renderTable = (rows: CountryRecord[], subtitle: string, badge: string) => (
    <div className="rank-table">
      <h2>
        {title} — {subtitle} <span>{badge}</span>
      </h2>
      <table>
        <thead>
          <tr>
            {cols.map((col, idx) => (
              <th key={col} className={idx > 0 ? 'num' : undefined}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.slug}>
              <td>
                <Link href={`/country/${c.slug}`} className="rank-link">
                  <span className="rank-flag" aria-hidden="true">
                    {c.flag}
                  </span>
                  <span>{c.name}</span>
                </Link>
              </td>
              <td className="num">{renderPrimary(c)}</td>
              <td className="num" style={{ color: 'var(--muted)', fontWeight: 600 }}>
                {renderSecondary(c)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <div className="tab-bar" role="tablist" aria-label="Ranking metrics">
        {METRIC_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={metric === tab.id}
            className={`tab${metric === tab.id ? ' active' : ''}`}
            onClick={() => setMetric(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rank-cols">
        {renderTable(topTen, 'Top 10', 'Best')}
        {renderTable(bottomTen, 'Bottom 10', 'Lowest')}
      </div>
    </div>
  );
}
