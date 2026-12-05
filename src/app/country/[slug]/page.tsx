import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CompassGrid } from '@/components/atlas/CompassGrid';
import { LiveClocks } from '@/components/atlas/LiveClocks';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ATLAS_MODULES, COUNTRIES, COUNTRY_BY_SLUG } from '@/data';
import type { ModuleStatus } from '@/data/types';
import { formatPopulation } from '@/lib/format';
import { computeCompass } from '@/lib/geo';

interface CountryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CountryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const country = COUNTRY_BY_SLUG.get(slug);
  if (!country) return { title: 'Country Not Found' };
  return {
    title: `${country.name} Travel Intelligence`,
    description: `${country.intro} Capital: ${country.cap}. Explore safety, daily travel budgets, tourism stats, risk, and UNESCO sites.`,
  };
}

function PendingCard({
  title,
  icon,
  moduleNum,
}: {
  title: string;
  icon: string;
  moduleNum: string;
}) {
  return (
    <section className="data-card">
      <h2>
        <span className="title">
          <span aria-hidden="true">{icon}</span> {title}
        </span>
        <span className="src-badge pending">Module {moduleNum} · Pending</span>
      </h2>
      <p className="empty-note">
        This module exists but has no rows for this country in the current extract.
      </p>
    </section>
  );
}

export default async function CountryDetailPage({ params }: CountryPageProps) {
  const { slug } = await params;
  const country = COUNTRY_BY_SLUG.get(slug);
  if (!country) {
    notFound();
  }

  const compass = computeCompass(country, COUNTRIES);
  const { safety, budget, tourism, risk, indianGuide, extras, unescoCount, unescoSites } =
    country;

  const resolveModuleStatus = (name: string, fallback: ModuleStatus): ModuleStatus => {
    if (name === 'TRAVEL_PROFILE') return 'ready';
    if (name === 'TRAVEL_SAFETY') return safety ? 'ready' : 'pending';
    if (name === 'TRAVEL_BUDGET') return budget ? 'ready' : 'pending';
    if (name === 'TOURISM_STATISTICS') return tourism ? 'ready' : 'pending';
    if (name === 'TRAVEL_RISK') return risk ? 'ready' : 'pending';
    if (name === 'INDIAN_TRAVELLER_GUIDE') return indianGuide ? 'ready' : 'pending';
    if (name === 'TRAVEL_RANKING') return 'computed';
    return fallback;
  };

  return (
    <div className="view-shell">
      <Breadcrumb
        items={[
          { label: 'World', href: '/' },
          { label: 'Explore', href: '/explore' },
          { label: country.cont, href: `/explore/${country.contSlug}` },
          { label: country.name },
        ]}
      />

      <Link href={`/explore/${country.contSlug}`} className="btn btn-outline back-btn">
        ← Back to {country.cont}
      </Link>

      <section className="detail-hero">
        <div className="detail-flag" aria-hidden="true">
          {country.flag}
        </div>
        <div>
          <div className="sub">
            {country.cont} · {country.region}
          </div>
          <h1>{country.name}</h1>
          <p>{country.intro}</p>
        </div>
      </section>

      <div className="live-grid">
        <LiveClocks capital={country.cap} timezone={country.tz} />

        <div className="panel">
          <div className="panel-label">📊 Quick facts</div>
          <div className="stat-row">
            <span className="k">ISO</span>
            <span className="v">
              {country.iso} / {country.iso3}
            </span>
          </div>
          <div className="stat-row">
            <span className="k">Capital</span>
            <span className="v">{country.cap}</span>
          </div>
          <div className="stat-row">
            <span className="k">Population</span>
            <span className="v">{formatPopulation(country.pop)}</span>
          </div>
          <div className="stat-row">
            <span className="k">Currency</span>
            <span className="v">{country.cur}</span>
          </div>
        </div>
      </div>

      <CompassGrid
        countryName={country.name}
        countryFlag={country.flag}
        compass={compass}
      />

      <div className="data-grid">
        <section className="data-card">
          <h2>
            <span className="title">
              <span aria-hidden="true">🧾</span> Country Profile
            </span>
            <span className="src-badge">Module 01 · Ready</span>
          </h2>
          <div className="stat-row">
            <span className="k">ISO</span>
            <span className="v">
              {country.iso} / {country.iso3}
            </span>
          </div>
          <div className="stat-row">
            <span className="k">Continent</span>
            <span className="v">{country.cont}</span>
          </div>
          <div className="stat-row">
            <span className="k">Region</span>
            <span className="v">{country.region}</span>
          </div>
          <div className="stat-row">
            <span className="k">Capital</span>
            <span className="v">{country.cap}</span>
          </div>
          <div className="stat-row">
            <span className="k">Population</span>
            <span className="v">{formatPopulation(country.pop)}</span>
          </div>
          <div className="stat-row">
            <span className="k">Currency</span>
            <span className="v">{country.cur}</span>
          </div>
        </section>

        {safety ? (
          <section className="data-card">
            <h2>
              <span className="title">
                <span aria-hidden="true">🛡️</span> Travel Safety
              </span>
              <span className="src-badge">Module 02 · Ready</span>
            </h2>
            <div className="stat-row">
              <span className="k">Safety score</span>
              <span className="v">{safety.score}/100</span>
            </div>
            <div className="progress-bar" aria-label={`Safety score ${safety.score} of 100`}>
              <i style={{ width: `${safety.score}%` }} />
            </div>
            <div className="progress-legend">
              <span>Low</span>
              <span>Very safe</span>
            </div>
            <div className="stat-row">
              <span className="k">Global Peace Index</span>
              <span className="v">{safety.gpi}</span>
            </div>
            <div className="stat-row">
              <span className="k">Homicide rate</span>
              <span className="v">{safety.homicide} / 100k</span>
            </div>
            <div className="stat-row">
              <span className="k">Advisory</span>
              <span className="v">{safety.advisory}</span>
            </div>
            <div className="stat-row">
              <span className="k">Violent crime</span>
              <span className="v">{safety.crime}</span>
            </div>
          </section>
        ) : (
          <PendingCard title="Travel Safety" icon="🛡️" moduleNum="02" />
        )}

        {budget ? (
          <section className="data-card">
            <h2>
              <span className="title">
                <span aria-hidden="true">💰</span> Travel Budget
              </span>
              <span className="src-badge">Module 04 · Ready</span>
            </h2>
            <div className="stat-row">
              <span className="k">Backpacker daily</span>
              <span className="v">${budget.backpacker}</span>
            </div>
            <div className="stat-row">
              <span className="k">Mid-range daily</span>
              <span className="v">${budget.mid}</span>
            </div>
            <div className="stat-row">
              <span className="k">Luxury daily</span>
              <span className="v">${budget.luxury}</span>
            </div>
            <div className="stat-row">
              <span className="k">Hotel night</span>
              <span className="v">${budget.hotel}</span>
            </div>
            <div className="stat-row">
              <span className="k">Meal cost</span>
              <span className="v">${budget.meal}</span>
            </div>
          </section>
        ) : (
          <PendingCard title="Travel Budget" icon="💰" moduleNum="04" />
        )}

        {tourism ? (
          <section className="data-card">
            <h2>
              <span className="title">
                <span aria-hidden="true">✈️</span> Tourism Statistics
              </span>
              <span className="src-badge">Module 14 · Ready</span>
            </h2>
            <div className="stat-row">
              <span className="k">Inbound visitors</span>
              <span className="v">{tourism.visitors}M</span>
            </div>
            <div className="stat-row">
              <span className="k">Receipts</span>
              <span className="v">${tourism.receipts}B</span>
            </div>
            <div className="stat-row">
              <span className="k">Tourism % GDP</span>
              <span className="v">{(tourism.gdpPct * 100).toFixed(1)}%</span>
            </div>
            <div className="stat-row">
              <span className="k">Top source</span>
              <span className="v">{tourism.source}</span>
            </div>
            <div className="stat-row">
              <span className="k">YoY growth</span>
              <span className="v">+{(tourism.yoy * 100).toFixed(1)}%</span>
            </div>
          </section>
        ) : (
          <PendingCard title="Tourism Statistics" icon="✈️" moduleNum="14" />
        )}

        {risk ? (
          <section className="data-card">
            <h2>
              <span className="title">
                <span aria-hidden="true">⚠️</span> Travel Risk
              </span>
              <span className="src-badge">Module 19 · Ready</span>
            </h2>
            <div className="stat-row">
              <span className="k">Composite risk</span>
              <span className="v">{risk.composite}</span>
            </div>
            <div className="stat-row">
              <span className="k">Natural disaster</span>
              <span className="v">{risk.disaster}</span>
            </div>
            <div className="stat-row">
              <span className="k">Political stability</span>
              <span className="v">{risk.stability}/100</span>
            </div>
            <div className="stat-row">
              <span className="k">Civil unrest</span>
              <span className="v">{risk.unrest}</span>
            </div>
            <div className="stat-row">
              <span className="k">Kidnapping</span>
              <span className="v">{risk.kidnapping}</span>
            </div>
          </section>
        ) : (
          <PendingCard title="Travel Risk" icon="⚠️" moduleNum="19" />
        )}

        {indianGuide ? (
          <section className="data-card">
            <h2>
              <span className="title">
                <span aria-hidden="true">🇮🇳</span> Indian Traveller Guide
              </span>
              <span className="src-badge">Module 20 · Ready</span>
            </h2>
            <div className="stat-row">
              <span className="k">Visa policy</span>
              <span className="v">{indianGuide.visa}</span>
            </div>
            <div className="stat-row">
              <span className="k">Direct flights</span>
              <span className="v">{indianGuide.direct}</span>
            </div>
            <div className="stat-row">
              <span className="k">Flight duration</span>
              <span className="v">{indianGuide.duration}</span>
            </div>
            <div className="stat-row">
              <span className="k">Veg food</span>
              <span className="v">{indianGuide.veg}</span>
            </div>
            <div className="stat-row">
              <span className="k">Mission</span>
              <span className="v">{indianGuide.mission}</span>
            </div>
          </section>
        ) : (
          <PendingCard title="Indian Traveller Guide" icon="🇮🇳" moduleNum="20" />
        )}

        <section className="data-card full">
          <h2>
            <span className="title">
              <span aria-hidden="true">🏛️</span> UNESCO World Heritage
            </span>
            <span className="src-badge">UNESCO Dataset</span>
          </h2>
          <div className="stat-row">
            <span className="k">Total sites (source)</span>
            <span className="v">{unescoCount}</span>
          </div>
          {unescoSites.length > 0 ? (
            <ul className="unesco-list">
              {unescoSites.map((site) => (
                <li key={site.name}>
                  <span>{site.name}</span>
                  <span className="cat">
                    {site.category} · {site.year}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-note" style={{ marginTop: '12px' }}>
              {unescoCount > 0
                ? `${unescoCount} sites registered, none in the current extract.`
                : 'No UNESCO sites registered.'}
            </p>
          )}
        </section>

        <section className="data-card full">
          <h2>
            <span className="title">
              <span aria-hidden="true">🌟</span> Signature experiences
            </span>
            <span className="src-badge">Curated</span>
          </h2>
          <div className="stat-row">
            <span className="k">Iconic landmark</span>
            <span className="v">{extras.landmark}</span>
          </div>
          <div className="stat-row">
            <span className="k">Best season</span>
            <span className="v">{extras.season}</span>
          </div>
          <div className="stat-row">
            <span className="k">Signature dish</span>
            <span className="v">{extras.dish}</span>
          </div>
        </section>
      </div>

      <section className="plan-cta">
        <div>
          <h2>Ready to plan your {country.name} escape?</h2>
          <p>
            Get a personalised itinerary from a Resoo travel designer — flights, stays and
            experiences tailored to you.
          </p>
        </div>
        <Link href={`/plan?country=${country.slug}`} className="btn btn-gold">
          Start planning →
        </Link>
      </section>

      <section className="data-card full" style={{ marginTop: '14px' }}>
        <h2>
          <span className="title">
            <span aria-hidden="true">📚</span> Atlas coverage for {country.name}
          </span>
          <span className="src-badge">{country.populatedModulesCount} of 22 modules</span>
        </h2>
        <div className="coverage-grid">
          {ATLAS_MODULES.map((m) => {
            const st = resolveModuleStatus(m.name, m.status);
            return (
              <div key={m.n} className="cov-item">
                <span className="name">{m.name}</span>
                <span className={`st ${st}`}>
                  {st === 'computed' ? 'Computed' : st === 'ready' ? 'Ready' : 'Pending'}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
