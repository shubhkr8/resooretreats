import type { Metadata } from 'next';
import Link from 'next/link';
import { CountryDirectoryClient } from '@/components/atlas/CountryDirectoryClient';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { CONTINENTS, COUNTRIES, getCountriesByContinentSlug } from '@/data';

export const metadata: Metadata = {
  title: 'Explore Continents',
  description: 'Browse 84 sovereign destinations across 6 continents or search globally.',
};

export default function ExplorePage() {
  return (
    <div className="view-shell">
      <Breadcrumb items={[{ label: 'World', href: '/' }, { label: 'Explore' }]} />

      <section className="hero">
        <p className="eyebrow">Explore</p>
        <h1>
          Choose a <span>continent</span>
        </h1>
        <p>
          Open a continent to browse its countries, or search and filter across all{' '}
          {COUNTRIES.length} sovereign destinations below.
        </p>
      </section>

      <CountryDirectoryClient
        countries={COUNTRIES}
        placeholder="Quick jump — search any country, capital, or region…"
        hideResultsWhenIdle
      />

      <div className="continent-grid">
        {CONTINENTS.map((continent) => {
          const list = getCountriesByContinentSlug(continent.slug);
          const topThree = list.slice(0, 3);
          return (
            <Link
              key={continent.slug}
              href={`/explore/${continent.slug}`}
              className={`continent-card ${continent.gradientClass}`}
            >
              <div>
                <div className="continent-icon" aria-hidden="true">
                  {continent.icon}
                </div>
                <h2>{continent.name}</h2>
                <p>{continent.desc}</p>
              </div>
              <div className="continent-meta">
                <span className="count">{list.length} destinations</span>
                <div className="flags" aria-hidden="true">
                  {topThree.map((c) => (
                    <span key={c.slug}>{c.flag}</span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
