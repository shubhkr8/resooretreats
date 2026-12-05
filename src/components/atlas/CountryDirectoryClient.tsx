'use client';

import { useMemo, useState } from 'react';
import type { CountryRecord } from '@/data/types';
import { CountryCard } from './CountryCard';

type FilterMode = 'all' | 'visa-free' | 'high-safety' | 'budget-friendly' | 'unesco';

const FILTERS: Array<{ id: FilterMode; label: string }> = [
  { id: 'all', label: 'All destinations' },
  { id: 'visa-free', label: 'Visa-Free (India)' },
  { id: 'high-safety', label: 'Safety 80+' },
  { id: 'budget-friendly', label: 'Under $80/day' },
  { id: 'unesco', label: 'UNESCO Heritage' },
];

interface CountryDirectoryClientProps {
  countries: CountryRecord[];
  placeholder?: string;
  hideResultsWhenIdle?: boolean;
}

export function CountryDirectoryClient({
  countries,
  placeholder = 'Search by country, capital, or region…',
  hideResultsWhenIdle = false,
}: CountryDirectoryClientProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter((c) => {
      if (q) {
        const matchesText =
          c.name.toLowerCase().includes(q) ||
          c.cap.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          c.cont.toLowerCase().includes(q);
        if (!matchesText) return false;
      }

      if (filter === 'visa-free') {
        return Boolean(c.indianGuide && /Visa-Free/i.test(c.indianGuide.visa));
      }
      if (filter === 'high-safety') {
        return Boolean(c.safety && c.safety.score >= 80);
      }
      if (filter === 'budget-friendly') {
        return Boolean(c.budget && c.budget.mid <= 80);
      }
      if (filter === 'unesco') {
        return c.unescoCount > 0;
      }
      return true;
    });
  }, [countries, query, filter]);

  const isIdle = hideResultsWhenIdle && query.trim() === '' && filter === 'all';

  return (
    <div>
      <div className="atlas-toolbar">
        <div className="search-input-wrap">
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
          />
        </div>
        <div className="filter-chips" role="group" aria-label="Destination filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-chip${filter === f.id ? ' active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        {!isIdle ? (
          <span className="result-count">
            {filtered.length} {filtered.length === 1 ? 'country' : 'countries'}
          </span>
        ) : null}
      </div>

      {isIdle ? null : filtered.length > 0 ? (
        <div className="country-grid">
          {filtered.map((country) => (
            <CountryCard key={country.slug} country={country} />
          ))}
        </div>
      ) : (
        <div className="empty">No destinations match your search or filter.</div>
      )}
    </div>
  );
}
