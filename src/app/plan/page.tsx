import type { Metadata } from 'next';
import { EnquiryPlanner } from '@/components/enquiry/EnquiryPlanner';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { COUNTRIES, COUNTRY_BY_SLUG } from '@/data';

export const metadata: Metadata = {
  title: 'Plan Your Trip',
  description: 'Custom trip enquiry and live budget estimator with a Resoo travel designer.',
};

interface PlanPageProps {
  searchParams: Promise<{ country?: string }>;
}

export default async function PlanPage({ searchParams }: PlanPageProps) {
  const { country } = await searchParams;
  const initialSlug = country && COUNTRY_BY_SLUG.has(country) ? country : '';

  return (
    <div className="view-shell">
      <Breadcrumb items={[{ label: 'World', href: '/' }, { label: 'Plan a trip' }]} />

      <section className="hero">
        <p className="eyebrow">Plan your escape</p>
        <h1>
          Tell us about your <span>dream trip</span>
        </h1>
        <p>
          Share a few details and a Resoo travel designer will craft a personalised itinerary
          within 24 hours.
        </p>
      </section>

      <EnquiryPlanner countries={COUNTRIES} initialCountrySlug={initialSlug} />
    </div>
  );
}
