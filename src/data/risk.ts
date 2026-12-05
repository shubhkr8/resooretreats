import type { RiskProfile } from './types';

type RiskRow = [string, string, string, number, string, string];

const RISK_RAW: RiskRow[] = [
  ['Afghanistan', 'Extreme Risk', 'High (Seismic/Drought)', 15, 'High', 'High'],
  ['Albania', 'Low Risk', 'Low', 72, 'Low', 'Low'],
  ['Algeria', 'Medium Risk', 'Low', 59, 'Moderate', 'Medium'],
  ['Andorra', 'Very Low Risk', 'Low', 94, 'Rare', 'Negligible'],
  ['Argentina', 'Low Risk', 'Low', 69, 'Moderate (Strikes)', 'Low'],
  ['Australia', 'Low Risk', 'Moderate (Bushfires)', 87, 'Rare', 'Negligible'],
  ['Austria', 'Very Low Risk', 'Low (Avalanche)', 91, 'Rare', 'Negligible'],
  ['Bhutan', 'Low Risk', 'Moderate (Landslide)', 86, 'Rare', 'Negligible'],
  ['Brazil', 'Medium Risk', 'Low (Floods)', 58, 'Moderate', 'High (Street Crime)'],
  ['Canada', 'Low Risk', 'Low (Wildfires)', 86, 'Rare', 'Negligible'],
  ['China', 'Low Risk', 'Moderate (Floods/Seismic)', 74, 'Rare', 'Negligible'],
  ['Denmark', 'Very Low Risk', 'Very Low', 92, 'Rare', 'Negligible'],
  ['Egypt', 'Medium Risk', 'Low', 56, 'Moderate', 'Medium'],
  ['France', 'Low Risk', 'Low', 78, 'Moderate (Strikes)', 'Low'],
  ['Germany', 'Low Risk', 'Low', 85, 'Rare', 'Negligible'],
  ['Greece', 'Low Risk', 'Moderate (Wildfires)', 76, 'Low', 'Negligible'],
  ['Iceland', 'Very Low Risk', 'Moderate (Volcanic)', 95, 'Rare', 'Negligible'],
  ['India', 'Medium Risk', 'Moderate (Floods)', 67, 'Moderate', 'Low'],
  ['Indonesia', 'Medium Risk', 'High (Volcanic/Tsunami)', 73, 'Moderate', 'Low'],
  ['Ireland', 'Very Low Risk', 'Very Low', 90, 'Rare', 'Negligible'],
  ['Italy', 'Low Risk', 'Moderate (Seismic)', 80, 'Low', 'Negligible'],
  ['Japan', 'Low Risk', 'High (Seismic/Typhoon)', 88, 'Rare', 'Negligible'],
  ['Kenya', 'Medium Risk', 'Moderate (Drought)', 54, 'Moderate', 'Medium'],
  ['Malaysia', 'Low Risk', 'Low (Monsoon)', 80, 'Low', 'Low'],
  ['Maldives', 'Low Risk', 'Moderate (Sea Level)', 78, 'Rare', 'Negligible'],
  ['Mexico', 'High Risk', 'Moderate (Hurricanes)', 52, 'Moderate', 'High (Cartel Areas)'],
  ['Nepal', 'Medium Risk', 'High (Earthquake/Landslide)', 70, 'Moderate', 'Low'],
  ['Netherlands', 'Very Low Risk', 'Low (Flood Risk Managed)', 88, 'Rare', 'Negligible'],
  ['New Zealand', 'Very Low Risk', 'Moderate (Seismic)', 91, 'Rare', 'Negligible'],
  ['Norway', 'Very Low Risk', 'Very Low', 92, 'Rare', 'Negligible'],
  ['Portugal', 'Very Low Risk', 'Low', 89, 'Rare', 'Negligible'],
  ['Qatar', 'Low Risk', 'Low', 88, 'Rare', 'Negligible'],
  ['Singapore', 'Very Low Risk', 'Very Low', 94, 'Rare', 'Negligible'],
  ['South Africa', 'High Risk', 'Low', 49, 'Moderate', 'High (Urban Crime)'],
  ['Spain', 'Low Risk', 'Low', 84, 'Low', 'Negligible'],
  ['Switzerland', 'Very Low Risk', 'Low (Avalanche)', 93, 'Rare', 'Negligible'],
  ['Thailand', 'Low Risk', 'Low (Monsoon)', 74, 'Low', 'Low'],
  ['Turkey', 'Medium Risk', 'High (Seismic)', 61, 'Moderate', 'Medium'],
  ['United Arab Emirates', 'Low Risk', 'Low (Extreme Heat)', 89, 'Rare', 'Negligible'],
  ['United Kingdom', 'Low Risk', 'Low', 82, 'Low', 'Negligible'],
  ['United States', 'Low Risk', 'Moderate (Severe Weather)', 71, 'Low', 'Low'],
  ['Vietnam', 'Low Risk', 'Moderate (Typhoon)', 78, 'Low', 'Low'],
];

export const RISK_BY_COUNTRY = new Map<string, RiskProfile>(
  RISK_RAW.map(([name, composite, disaster, stability, unrest, kidnapping]) => [
    name,
    { composite, disaster, stability, unrest, kidnapping },
  ])
);
