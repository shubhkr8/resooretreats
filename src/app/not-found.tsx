import Link from 'next/link';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export default function NotFound() {
  return (
    <div className="view-shell">
      <Breadcrumb items={[{ label: 'World', href: '/' }, { label: 'Not found' }]} />

      <div className="enquiry-success" style={{ marginTop: '36px' }}>
        <p className="eyebrow">404 · Uncharted Territory</p>
        <h2>Destination not found</h2>
        <p>
          We could not find that page in the Resoo World Atlas. Choose a continent or head
          back to the command center.
        </p>
        <div className="actions">
          <Link href="/" className="btn btn-gold">
            Go to Dashboard
          </Link>
          <Link href="/explore" className="btn btn-outline">
            Explore Continents
          </Link>
        </div>
      </div>
    </div>
  );
}
