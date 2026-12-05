'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { UnescoSite } from '@/data/types';

type UnescoFilter = 'All' | 'Cultural' | 'Natural' | 'Mixed' | 'In Danger';

const CATEGORIES: UnescoFilter[] = ['All', 'Cultural', 'Natural', 'Mixed', 'In Danger'];

export function UnescoClient({ sites }: { sites: UnescoSite[] }) {
  const [activeFilter, setActiveFilter] = useState<UnescoFilter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sites.filter((site) => {
      if (activeFilter === 'In Danger' && site.status !== 'In Danger') return false;
      if (
        activeFilter !== 'All' &&
        activeFilter !== 'In Danger' &&
        site.category !== activeFilter
      ) {
        return false;
      }
      if (q) {
        return (
          site.name.toLowerCase().includes(q) ||
          site.country.toLowerCase().includes(q) ||
          site.region.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [sites, activeFilter, query]);

  return (
    <div>
      <div className="atlas-toolbar">
        <div className="search-input-wrap">
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search UNESCO site, country, or region…"
            aria-label="Search UNESCO sites"
          />
        </div>
        <div className="filter-chips" role="tablist" aria-label="UNESCO site filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat}
              className={`filter-chip${activeFilter === cat ? ' active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="result-count">
          {filtered.length} {filtered.length === 1 ? 'site' : 'sites'}
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="unesco-grid">
          {filtered.map((site) => (
            <article key={`${site.name}-${site.year}`} className="unesco-card">
              <div>
                <h3>{site.name}</h3>
                <div className="unesco-location">
                  {site.countrySlug ? (
                    <Link
                      href={`/country/${site.countrySlug}`}
                      className="unesco-country-link"
                    >
                      {site.country}
                    </Link>
                  ) : (
                    <span>{site.country}</span>
                  )}{' '}
                  · {site.region}
                </div>
              </div>
              <div className="meta">
                <span className="tag year">{site.year}</span>
                <span className="tag">{site.category}</span>
                {site.status === 'In Danger' ? (
                  <span className="tag danger">In Danger</span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">No UNESCO sites match your filter.</div>
      )}
    </div>
  );
}
