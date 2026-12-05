import type { Metadata } from 'next';
import { RankingsClient } from '@/components/atlas/RankingsClient';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { COUNTRIES } from '@/data';
import type { RankingMetric } from '@/data/types';

export const metadata: Metadata = {
  title: 'Global Rankings',
  description: 'Top 10 and bottom 10 global travel benchmarks across safety, affordability, and popularity.',
};

interface RankingsPageProps {
  searchParams: Promise<{ metric?: string }>;
}

const VALID_METRICS = new Set<RankingMetric>(['safety', 'affordability', 'popularity']);

export default async function RankingsPage({ searchParams }: RankingsPageProps) {
  const { metric } = await searchParams;
  const initialMetric: RankingMetric =
    metric && VALID_METRICS.has(metric as RankingMetric)
      ? (metric as RankingMetric)
      : 'safety';

  return (
    <div className="view-shell">
      <Breadcrumb items={[{ label: 'Rankings' }]} />

      <section className="hero">
        <p className="eyebrow">Rankings</p>
        <h1>
          Global <span>benchmarks</span>
        </h1>
        <p>Top 10 and bottom 10 across safety, affordability and popularity.</p>
      </section>

      <RankingsClient countries={COUNTRIES} initialMetric={initialMetric} />
    </div>
  );
}
