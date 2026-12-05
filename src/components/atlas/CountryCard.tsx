import Link from 'next/link';
import type { CountryRecord } from '@/data/types';

export function CountryCard({ country }: { country: CountryRecord }) {
  const visaLabel = country.indianGuide
    ? country.indianGuide.visa.split('(')[0].trim()
    : null;

  return (
    <Link href={`/country/${country.slug}`} className="country-card">
      <div className="country-head">
        <div className="country-flag" aria-hidden="true">
          {country.flag}
        </div>
        <div>
          <h3>{country.name}</h3>
          <p>
            {country.cap} · {country.region}
          </p>
        </div>
      </div>
      <p className="country-intro">{country.intro}</p>
      <div className="country-badges">
        {country.safety ? (
          <span className="mini-badge safety">Safety {country.safety.score}/100</span>
        ) : (
          <span className="mini-badge pending">Safety — no data</span>
        )}
        {country.budget ? (
          <span className="mini-badge budget">${country.budget.mid}/day</span>
        ) : null}
        {country.unescoCount > 0 ? (
          <span className="mini-badge">{country.unescoCount} UNESCO</span>
        ) : null}
        {visaLabel ? <span className="mini-badge">{visaLabel}</span> : null}
      </div>
    </Link>
  );
}
