import type { SafetyProfile } from './types';

type SafetyRow = [string, number, number, number, string, string];

const SAFETY_RAW: SafetyRow[] = [
  ['Afghanistan', 18, 3.45, 6.7, 'Level 4 - Do Not Travel', 'High'],
  ['Albania', 74, 1.74, 2.1, 'Level 1 - Normal Precautions', 'Low'],
  ['Algeria', 61, 2.15, 1.4, 'Level 2 - Exercise Increased Caution', 'Medium'],
  ['Andorra', 92, 1.2, 0.0, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Argentina', 72, 1.82, 4.6, 'Level 1 - Normal Precautions', 'Medium'],
  ['Australia', 88, 1.32, 0.9, 'Level 1 - Normal Precautions', 'Low'],
  ['Austria', 91, 1.25, 0.7, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Bhutan', 86, 1.41, 1.1, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Brazil', 58, 2.46, 20.4, 'Level 2 - Exercise Increased Caution', 'High'],
  ['Canada', 87, 1.35, 2.1, 'Level 1 - Normal Precautions', 'Low'],
  ['China', 78, 1.95, 0.5, 'Level 1 - Normal Precautions', 'Low'],
  ['Denmark', 92, 1.21, 0.8, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Egypt', 59, 2.37, 2.6, 'Level 2 - Exercise Increased Caution', 'Medium'],
  ['France', 79, 1.88, 1.2, 'Level 2 - Exercise Increased Caution', 'Low'],
  ['Germany', 85, 1.45, 0.8, 'Level 1 - Normal Precautions', 'Low'],
  ['Greece', 77, 1.81, 1.1, 'Level 1 - Normal Precautions', 'Low'],
  ['Iceland', 94, 1.11, 0.3, 'Level 1 - Normal Precautions', 'Very Low'],
  ['India', 68, 2.31, 2.9, 'Level 1 - Normal Precautions', 'Medium'],
  ['Indonesia', 76, 1.83, 0.4, 'Level 1 - Normal Precautions', 'Low'],
  ['Ireland', 91, 1.24, 0.7, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Italy', 82, 1.62, 0.5, 'Level 1 - Normal Precautions', 'Low'],
  ['Japan', 89, 1.33, 0.2, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Kenya', 56, 2.48, 4.9, 'Level 2 - Exercise Increased Caution', 'High'],
  ['Malaysia', 81, 1.58, 1.6, 'Level 1 - Normal Precautions', 'Low'],
  ['Maldives', 79, 1.85, 0.6, 'Level 1 - Normal Precautions', 'Low'],
  ['Mexico', 54, 2.6, 25.2, 'Level 2 - Exercise Increased Caution', 'High'],
  ['Nepal', 73, 1.98, 2.3, 'Level 1 - Normal Precautions', 'Low'],
  ['Netherlands', 87, 1.38, 0.6, 'Level 1 - Normal Precautions', 'Low'],
  ['New Zealand', 91, 1.26, 0.7, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Norway', 89, 1.31, 0.6, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Portugal', 89, 1.3, 0.8, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Qatar', 88, 1.39, 0.4, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Singapore', 93, 1.19, 0.1, 'Level 1 - Normal Precautions', 'Very Low'],
  ['South Africa', 51, 2.72, 41.9, 'Level 2 - Exercise Increased Caution', 'High'],
  ['Spain', 84, 1.55, 0.6, 'Level 1 - Normal Precautions', 'Low'],
  ['Switzerland', 90, 1.27, 0.5, 'Level 1 - Normal Precautions', 'Very Low'],
  ['Thailand', 75, 1.92, 2.6, 'Level 1 - Normal Precautions', 'Medium'],
  ['Turkey', 62, 2.41, 2.7, 'Level 2 - Exercise Increased Caution', 'Medium'],
  ['United Arab Emirates', 87, 1.42, 0.5, 'Level 1 - Normal Precautions', 'Very Low'],
  ['United Kingdom', 82, 1.66, 1.0, 'Level 1 - Normal Precautions', 'Low'],
  ['United States', 71, 2.45, 6.4, 'Level 1 - Normal Precautions', 'Medium'],
  ['Vietnam', 79, 1.78, 1.5, 'Level 1 - Normal Precautions', 'Low'],
];

export const SAFETY_BY_COUNTRY = new Map<string, SafetyProfile>(
  SAFETY_RAW.map(([name, score, gpi, homicide, advisory, crime]) => [
    name,
    { score, gpi, homicide, advisory, crime },
  ])
);
