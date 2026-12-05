import type { Metadata } from 'next';
import { UnescoClient } from '@/components/atlas/UnescoClient';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { UNESCO_SITES } from '@/data';

export const metadata: Metadata = {
  title: 'UNESCO World Heritage',
  description: 'Browse Cultural, Natural, Mixed, and In Danger World Heritage Sites from the UNESCO extract.',
};

export default function UnescoPage() {
  return (
    <div className="view-shell">
      <Breadcrumb items={[{ label: 'UNESCO' }]} />

      <section className="hero">
        <p className="eyebrow">UNESCO World Heritage</p>
        <h1>
          Sites worth <span>travelling for</span>
        </h1>
        <p>World Heritage Sites catalogued in the UNESCO dataset.</p>
      </section>

      <UnescoClient sites={UNESCO_SITES} />
    </div>
  );
}
