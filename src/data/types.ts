export type ContinentName =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania';

export type ContinentSlug =
  | 'africa'
  | 'asia'
  | 'europe'
  | 'north-america'
  | 'south-america'
  | 'oceania';

export interface ContinentMeta {
  name: ContinentName;
  slug: ContinentSlug;
  icon: string;
  desc: string;
  gradientClass: ContinentSlug;
}

export interface CountryMaster {
  slug: string;
  name: string;
  iso: string;
  iso3: string;
  cont: ContinentName;
  contSlug: ContinentSlug;
  region: string;
  cap: string;
  pop: number;
  cur: string;
  lat: number;
  lon: number;
  tz: string;
  intro: string;
}

export interface SafetyProfile {
  score: number;
  gpi: number;
  homicide: number;
  advisory: string;
  crime: string;
}

export interface BudgetProfile {
  backpacker: number;
  mid: number;
  luxury: number;
  hotel: number;
  meal: number;
}

export interface TourismProfile {
  visitors: number;
  receipts: number;
  gdpPct: number;
  source: string;
  yoy: number;
}

export interface RiskProfile {
  composite: string;
  disaster: string;
  stability: number;
  unrest: string;
  kidnapping: string;
}

export interface IndianGuideProfile {
  visa: string;
  direct: string;
  duration: string;
  veg: string;
  mission: string;
}

export interface CountryExtras {
  dish: string;
  season: string;
  landmark: string;
}

export type UnescoCategory = 'Cultural' | 'Natural' | 'Mixed';
export type UnescoStatus = 'Inscribed' | 'In Danger';

export interface UnescoSite {
  name: string;
  country: string;
  countrySlug: string | null;
  region: string;
  year: number;
  category: UnescoCategory;
  status: UnescoStatus;
}

export type ModuleStatus = 'ready' | 'pending' | 'computed';

export interface AtlasModule {
  n: number;
  name: string;
  status: ModuleStatus;
}

export interface CountryRecord extends CountryMaster {
  flag: string;
  safety: SafetyProfile | null;
  budget: BudgetProfile | null;
  tourism: TourismProfile | null;
  risk: RiskProfile | null;
  indianGuide: IndianGuideProfile | null;
  extras: CountryExtras;
  unescoCount: number;
  unescoSites: UnescoSite[];
  populatedModulesCount: number;
}

export type CompassDirection = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';

export interface CompassNeighbor {
  direction: CompassDirection;
  country: {
    slug: string;
    name: string;
    iso: string;
    flag: string;
  };
  distanceKm: number;
}

export type TravelStyle = 'backpacker' | 'mid' | 'luxury';

export interface BudgetEstimateInput {
  country: CountryRecord | null;
  days: number;
  persons: number;
  tier: TravelStyle;
}

export interface BudgetBreakdown {
  dailyPerPerson: number;
  flights: number;
  accommodation: number;
  meals: number;
  activities: number;
  transport: number;
  insurance: number;
  total: number;
}

export type RankingMetric = 'safety' | 'affordability' | 'popularity';
