import type { TourismProfile } from './types';

type TourismRow = [string, number, number, number, string, number];

const TOURISM_RAW: TourismRow[] = [
  ['Afghanistan', 0.05, 0.02, 0.002, 'Pakistan', 0.05],
  ['Albania', 10.1, 4.2, 0.175, 'Italy', 0.35],
  ['Algeria', 2.5, 0.4, 0.005, 'France', 0.35],
  ['Andorra', 3.4, 1.8, 0.5, 'Spain', 0.12],
  ['Argentina', 7.3, 5.4, 0.018, 'Brazil', 0.85],
  ['Australia', 7.2, 31.0, 0.028, 'New Zealand', 0.95],
  ['Austria', 30.9, 23.5, 0.062, 'Germany', 0.178],
  ['Bhutan', 0.1, 0.2, 0.078, 'India', 1.2],
  ['Brazil', 5.9, 6.9, 0.025, 'Argentina', 0.627],
  ['Canada', 18.7, 24.0, 0.021, 'United States', 0.45],
  ['China', 35.5, 33.0, 0.015, 'Hong Kong', 1.2],
  ['Denmark', 12.0, 9.5, 0.031, 'Germany', 0.14],
  ['Egypt', 14.9, 13.2, 0.077, 'Germany', 0.274],
  ['France', 100.0, 68.6, 0.075, 'United Kingdom', 0.075],
  ['Germany', 34.8, 37.4, 0.032, 'Netherlands', 0.22],
  ['Greece', 32.7, 21.6, 0.185, 'Germany', 0.176],
  ['Iceland', 2.2, 3.1, 0.084, 'United States', 0.298],
  ['India', 9.2, 28.1, 0.058, 'Bangladesh', 0.435],
  ['Indonesia', 11.7, 14.0, 0.041, 'Malaysia', 0.983],
  ['Ireland', 10.4, 7.5, 0.032, 'Great Britain', 0.22],
  ['Italy', 57.3, 51.7, 0.091, 'Germany', 0.134],
  ['Japan', 25.1, 38.6, 0.02, 'South Korea', 5.5],
  ['Kenya', 1.8, 2.7, 0.052, 'United States', 0.315],
  ['Malaysia', 20.1, 15.2, 0.068, 'Singapore', 1.0],
  ['Maldives', 1.9, 4.5, 0.28, 'India', 0.121],
  ['Mexico', 42.2, 30.8, 0.085, 'United States', 0.1],
  ['Nepal', 1.0, 0.8, 0.067, 'India', 0.65],
  ['Netherlands', 20.3, 19.8, 0.039, 'Germany', 0.27],
  ['New Zealand', 3.0, 6.8, 0.031, 'Australia', 1.1],
  ['Norway', 5.8, 6.2, 0.022, 'Germany', 0.18],
  ['Portugal', 24.6, 27.1, 0.158, 'Spain', 0.189],
  ['Qatar', 4.1, 9.2, 0.05, 'Saudi Arabia', 0.584],
  ['Singapore', 13.6, 20.5, 0.045, 'Indonesia', 1.15],
  ['South Africa', 8.5, 6.5, 0.037, 'Zimbabwe', 0.489],
  ['Spain', 85.2, 92.0, 0.116, 'United Kingdom', 0.187],
  ['Switzerland', 11.8, 18.4, 0.026, 'Germany', 0.152],
  ['Thailand', 28.2, 33.2, 0.115, 'Malaysia', 1.51],
  ['Turkey', 55.2, 49.5, 0.048, 'Russia', 0.104],
  ['United Arab Emirates', 28.1, 41.5, 0.09, 'India', 0.194],
  ['United Kingdom', 37.2, 74.0, 0.038, 'United States', 0.25],
  ['United States', 66.5, 175.9, 0.029, 'Canada', 0.302],
  ['Vietnam', 12.6, 11.8, 0.065, 'South Korea', 2.44],
];

export const TOURISM_BY_COUNTRY = new Map<string, TourismProfile>(
  TOURISM_RAW.map(([name, visitors, receipts, gdpPct, source, yoy]) => [
    name,
    { visitors, receipts, gdpPct, source, yoy },
  ])
);
