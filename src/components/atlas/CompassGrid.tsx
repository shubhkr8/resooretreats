import Link from 'next/link';
import type { CompassDirection, CompassNeighbor } from '@/data/types';

interface CompassGridProps {
  countryName: string;
  countryFlag: string;
  compass: Record<CompassDirection, CompassNeighbor | null>;
}

const COMPASS_LAYOUT: Array<CompassDirection | 'CENTER'> = [
  'NW',
  'N',
  'NE',
  'W',
  'CENTER',
  'E',
  'SW',
  'S',
  'SE',
];

export function CompassGrid({ countryName, countryFlag, compass }: CompassGridProps) {
  return (
    <section className="panel compass-panel" aria-label={`Geodesic compass from ${countryName}`}>
      <div className="panel-label">🧭 Compass — nearest country in each direction</div>
      <p style={{ fontSize: '0.8rem', color: 'var(--muted)', margin: 0 }}>
        Great-circle distances from the centre of {countryName}. Click any neighbour to jump directly.
      </p>
      <div className="compass-wrap">
        {COMPASS_LAYOUT.map((slot) => {
          if (slot === 'CENTER') {
            return (
              <div key="CENTER" className="compass-center">
                <div className="cflag" aria-hidden="true">
                  {countryFlag}
                </div>
                <div className="cname">{countryName}</div>
                <div className="cnote">You are here</div>
              </div>
            );
          }

          const neighbor = compass[slot];
          if (!neighbor) {
            return (
              <div key={slot} className="compass-cell">
                <span className="dir-label">{slot}</span>
                <div className="cname" style={{ opacity: 0.5 }}>
                  Open ocean
                </div>
              </div>
            );
          }

          const distLabel =
            neighbor.distanceKm > 5000
              ? `~${Math.round(neighbor.distanceKm / 1000)}k km`
              : `${Math.round(neighbor.distanceKm)} km`;

          return (
            <Link
              key={slot}
              href={`/country/${neighbor.country.slug}`}
              className="compass-cell"
              title={`Explore ${neighbor.country.name} (${distLabel} ${slot})`}
            >
              <span className="dir-label">{slot}</span>
              <div className="cflag" aria-hidden="true">
                {neighbor.country.flag}
              </div>
              <div className="cname">{neighbor.country.name}</div>
              <div className="cdist">{distLabel}</div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
