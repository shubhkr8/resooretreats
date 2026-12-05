import type { CompassDirection, CompassNeighbor, CountryMaster } from '@/data/types';
import { flagEmoji } from './format';

const EARTH_RADIUS_KM = 6371;
const TO_RAD = Math.PI / 180;
const TO_DEG = 180 / Math.PI;

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const phi1 = lat1 * TO_RAD;
  const phi2 = lat2 * TO_RAD;
  const dPhi = (lat2 - lat1) * TO_RAD;
  const dLambda = (lon2 - lon1) * TO_RAD;

  const a =
    Math.sin(dPhi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLambda / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

export function bearingDeg(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const phi1 = lat1 * TO_RAD;
  const phi2 = lat2 * TO_RAD;
  const dLambda = (lon2 - lon1) * TO_RAD;

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);

  return (Math.atan2(y, x) * TO_DEG + 360) % 360;
}

export function dirFromBearing(bearing: number): CompassDirection {
  if (bearing >= 337.5 || bearing < 22.5) return 'N';
  if (bearing < 67.5) return 'NE';
  if (bearing < 112.5) return 'E';
  if (bearing < 157.5) return 'SE';
  if (bearing < 202.5) return 'S';
  if (bearing < 247.5) return 'SW';
  if (bearing < 292.5) return 'W';
  return 'NW';
}

const COMPASS_DIRECTIONS: CompassDirection[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

export function computeCompass(
  origin: CountryMaster,
  allCountries: CountryMaster[]
): Record<CompassDirection, CompassNeighbor | null> {
  const buckets: Record<CompassDirection, CompassNeighbor[]> = {
    N: [],
    NE: [],
    E: [],
    SE: [],
    S: [],
    SW: [],
    W: [],
    NW: [],
  };

  for (const candidate of allCountries) {
    if (candidate.slug === origin.slug) continue;
    const bearing = bearingDeg(origin.lat, origin.lon, candidate.lat, candidate.lon);
    const distanceKm = haversineKm(origin.lat, origin.lon, candidate.lat, candidate.lon);
    const direction = dirFromBearing(bearing);

    buckets[direction].push({
      direction,
      country: {
        slug: candidate.slug,
        name: candidate.name,
        iso: candidate.iso,
        flag: flagEmoji(candidate.iso),
      },
      distanceKm,
    });
  }

  const result = {} as Record<CompassDirection, CompassNeighbor | null>;
  for (const dir of COMPASS_DIRECTIONS) {
    const list = buckets[dir];
    if (list.length === 0) {
      result[dir] = null;
      continue;
    }
    let nearest = list[0];
    for (let i = 1; i < list.length; i += 1) {
      if (list[i].distanceKm < nearest.distanceKm) {
        nearest = list[i];
      }
    }
    result[dir] = nearest;
  }

  return result;
}
