import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CountryDirectoryClient } from '@/components/atlas/CountryDirectoryClient';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import {
  CONTINENTS,
  CONTINENT_BY_SLUG,
  getCountriesByContinentSlug,
} from '@/data';
import type { ContinentSlug } from '@/data/types';

interface ContinentPageProps {
  params: Promise<{ continent: string }>;
}

export function generateStaticParams() {
  return CONTINENTS.map((c) => ({ continent: c.slug }));
}

export async function generateMetadata({
  params,
}: ContinentPageProps): Promise<Metadata> {
  const { continent } = await params;
  const meta = CONTINENT_BY_SLUG.get(continent as ContinentSlug);
  if (!meta) return { title: 'Continent Not Found' };
  return {
    title: `${meta.name} Destinations`,
    description: meta.desc,
  };
}

export default async function ContinentCountriesPage({ params }: ContinentPageProps) {
  const { continent } = await params;
  const meta = CONTINENT_BY_SLUG.get(continent as ContinentSlug);
  if (!meta) {
    notFound();
  }

  const countries = getCountriesByContinentSlug(meta.slug);

  return (
    <div className="view-shell">
      <Breadcrumb
        items={[
          { label: 'World', href: '/' },
          { label: 'Explore', href: '/explore' },
          { label: meta.name },
        ]}
      />

      <section className="hero">
        <p className="eyebrow">Continent</p>
        <h1>{meta.name}</h1>
        <p>{meta.desc}</p>
      </section>

      <Link href="/explore" className="btn btn-outline back-btn">
        ← All continents
      </Link>

      <CountryDirectoryClient
        countries={countries}
        placeholder={`Filter ${countries.length} destinations in ${meta.name}…`}
      />
    </div>
  );
}
