import Link from 'next/link';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { getDashboardData } from '@/data';
import type { CountryRecord } from '@/data/types';

export default function DashboardPage() {
  const data = getDashboardData();

  const renderMiniBoard = (
    title: string,
    items: CountryRecord[],
    formatVal: (c: CountryRecord) => string
  ) => (
    <div className="mini-rank">
      <h3>{title}</h3>
      {items.map((country, idx) => (
        <Link
          key={country.slug}
          href={`/country/${country.slug}`}
          className="mini-rank-row"
        >
          <span className={`pos${idx === 0 ? ' gold' : ''}`}>{idx + 1}</span>
          <span className="flag" aria-hidden="true">
            {country.flag}
          </span>
          <span className="name">{country.name}</span>
          <span className="val">{formatVal(country)}</span>
        </Link>
      ))}
    </div>
  );

  return (
    <div className="view-shell">
      <Breadcrumb items={[{ label: 'Dashboard' }]} />

      <section className="hero">
        <p className="eyebrow">World Atlas · Executive Command Center</p>
        <h1>
          Global Travel <span>Intelligence</span>
        </h1>
        <p>
          Live rollups from every populated World Atlas module — profiles, safety, budgets,
          tourism and risk — plus UNESCO World Heritage data.
        </p>
      </section>

      <div className="kpi-grid">
        <div className="kpi">
          <p className="kpi-label">Sovereign nations</p>
          <p className="kpi-value">{data.totalCountries}</p>
          <p className="kpi-sub">{data.continentsCount} continents</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Continents tracked</p>
          <p className="kpi-value">{data.continentsCount}</p>
          <p className="kpi-sub">fully populated</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Safest destination</p>
          <p className="kpi-value">{data.safest.name}</p>
          <p className="kpi-sub">{data.safest.safety?.score}/100 safety</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Avg daily budget</p>
          <p className="kpi-value">${data.avgDailyBudget}</p>
          <p className="kpi-sub">mid-range, all nations</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Most visited</p>
          <p className="kpi-value">{data.mostVisited.name}</p>
          <p className="kpi-sub">{data.mostVisited.tourism?.visitors}M visitors</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Visa-free for India</p>
          <p className="kpi-value">{data.visaFreeForIndiaCount}</p>
          <p className="kpi-sub">destinations</p>
        </div>
      </div>

      <div className="sec-head">
        <div>
          <h2>Global leaderboards</h2>
          <p>Top 5 previews from the ranking modules.</p>
        </div>
        <Link href="/rankings" className="link">
          View full rankings →
        </Link>
      </div>

      <div className="mini-rank-grid">
        {renderMiniBoard('🛡️ Safest', data.topSafest, (c) => `${c.safety!.score}/100`)}
        {renderMiniBoard(
          '💰 Most affordable',
          data.topAffordable,
          (c) => `$${c.budget!.mid}/day`
        )}
        {renderMiniBoard(
          '✈️ Most visited',
          data.topVisited,
          (c) => `${c.tourism!.visitors}M`
        )}
      </div>

      <div className="sec-head">
        <div>
          <h2>UNESCO World Heritage</h2>
          <p>Sites catalogued in the UNESCO dataset.</p>
        </div>
        <Link href="/unesco" className="link">
          Browse all sites →
        </Link>
      </div>

      <div className="kpi-grid kpi-grid-4">
        <div className="kpi">
          <p className="kpi-label">Total sites</p>
          <p className="kpi-value">{data.unescoStats.total}</p>
          <p className="kpi-sub">in extract</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Cultural</p>
          <p className="kpi-value">{data.unescoStats.cultural}</p>
          <p className="kpi-sub">heritage</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Natural</p>
          <p className="kpi-value">{data.unescoStats.natural}</p>
          <p className="kpi-sub">heritage</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">In danger</p>
          <p className="kpi-value">{data.unescoStats.inDanger}</p>
          <p className="kpi-sub">flagged</p>
        </div>
      </div>

      <div className="sec-head">
        <div>
          <h2>Atlas data modules</h2>
          <p>All 22 TRAVEL GLOBE modules and their current data status.</p>
        </div>
      </div>

      <div className="module-grid">
        {data.modules.map((m) => (
          <div key={m.n} className="module-card">
            <span className="num">MODULE {String(m.n).padStart(2, '0')}</span>
            <span className="name">{m.name}</span>
            <span className={`status ${m.status}`}>
              {m.status === 'computed'
                ? 'Computed'
                : m.status === 'ready'
                  ? 'Ready'
                  : 'Pending'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
