import { flagEmoji } from '@/lib/format';
import { BUDGET_BY_COUNTRY } from './budget';
import { INDIAN_BY_COUNTRY } from './indian-guide';
import {
  ATLAS_MODULES,
  CONTINENTS,
  CONTINENT_BY_SLUG,
  EXTRAS_BY_COUNTRY,
  MASTER_COUNTRIES,
} from './master';
import { RISK_BY_COUNTRY } from './risk';
import { SAFETY_BY_COUNTRY } from './safety';
import { TOURISM_BY_COUNTRY } from './tourism';
import type { ContinentSlug, CountryRecord } from './types';
import { UNESCO_COUNT_BY_COUNTRY, UNESCO_SITES } from './unesco';

const DEFAULT_EXTRAS = {
  dish: 'Local cuisine',
  season: 'Research seasonal highlights',
  landmark: 'Discover local attractions',
};

const SITES_BY_COUNTRY = new Map<string, typeof UNESCO_SITES>();
for (const site of UNESCO_SITES) {
  const list = SITES_BY_COUNTRY.get(site.country) ?? [];
  list.push(site);
  SITES_BY_COUNTRY.set(site.country, list);
}

export const COUNTRIES: CountryRecord[] = MASTER_COUNTRIES.map((master) => {
  const safety = SAFETY_BY_COUNTRY.get(master.name) ?? null;
  const budget = BUDGET_BY_COUNTRY.get(master.name) ?? null;
  const tourism = TOURISM_BY_COUNTRY.get(master.name) ?? null;
  const risk = RISK_BY_COUNTRY.get(master.name) ?? null;
  const indianGuide = INDIAN_BY_COUNTRY.get(master.name) ?? null;
  const unescoCount = UNESCO_COUNT_BY_COUNTRY[master.name] ?? 0;
  const unescoSites = SITES_BY_COUNTRY.get(master.name) ?? [];
  const extras = EXTRAS_BY_COUNTRY[master.name] ?? DEFAULT_EXTRAS;

  const populatedModulesCount =
    1 +
    (safety ? 1 : 0) +
    (budget ? 1 : 0) +
    (tourism ? 1 : 0) +
    (risk ? 1 : 0) +
    (indianGuide ? 1 : 0) +
    (unescoCount > 0 ? 1 : 0);

  return {
    ...master,
    flag: flagEmoji(master.iso),
    safety,
    budget,
    tourism,
    risk,
    indianGuide,
    extras,
    unescoCount,
    unescoSites,
    populatedModulesCount,
  };
});

export const COUNTRY_BY_SLUG = new Map<string, CountryRecord>(
  COUNTRIES.map((c) => [c.slug, c])
);

export const COUNTRY_BY_NAME = new Map<string, CountryRecord>(
  COUNTRIES.map((c) => [c.name, c])
);

export function getCountriesByContinentSlug(slug: ContinentSlug): CountryRecord[] {
  return COUNTRIES.filter((c) => c.contSlug === slug).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

export function getDashboardData() {
  const withSafety = COUNTRIES.filter((c) => c.safety !== null).sort(
    (a, b) => b.safety!.score - a.safety!.score
  );
  const withBudget = COUNTRIES.filter((c) => c.budget !== null).sort(
    (a, b) => a.budget!.mid - b.budget!.mid
  );
  const withTourism = COUNTRIES.filter((c) => c.tourism !== null).sort(
    (a, b) => b.tourism!.visitors - a.tourism!.visitors
  );

  const avgDailyBudget = Math.round(
    withBudget.reduce((sum, c) => sum + c.budget!.mid, 0) / withBudget.length
  );

  const visaFreeForIndiaCount = COUNTRIES.filter(
    (c) => c.indianGuide && /Visa-Free/i.test(c.indianGuide.visa)
  ).length;

  const unescoStats = {
    total: UNESCO_SITES.length,
    cultural: UNESCO_SITES.filter((s) => s.category === 'Cultural').length,
    natural: UNESCO_SITES.filter((s) => s.category === 'Natural').length,
    mixed: UNESCO_SITES.filter((s) => s.category === 'Mixed').length,
    inDanger: UNESCO_SITES.filter((s) => s.status === 'In Danger').length,
  };

  return {
    totalCountries: COUNTRIES.length,
    continentsCount: CONTINENTS.length,
    safest: withSafety[0],
    mostVisited: withTourism[0],
    avgDailyBudget,
    visaFreeForIndiaCount,
    topSafest: withSafety.slice(0, 5),
    topAffordable: withBudget.slice(0, 5),
    topVisited: withTourism.slice(0, 5),
    unescoStats,
    modules: ATLAS_MODULES,
  };
}

export { ATLAS_MODULES, CONTINENTS, CONTINENT_BY_SLUG, UNESCO_SITES };
