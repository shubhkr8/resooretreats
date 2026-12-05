import type { IndianGuideProfile } from './types';

type IndianRow = [string, string, string, string, string, string];

const INDIAN_RAW: IndianRow[] = [
  ['Afghanistan', 'Visa Required', 'No', '—', 'Low', 'Kabul'],
  ['Albania', 'eVisa', 'No', '—', 'Moderate', 'Tirana'],
  ['Algeria', 'Visa Required', 'No', '—', 'Low', 'Algiers'],
  ['Andorra', 'Schengen Visa Required', 'No', '—', 'Moderate', 'Andorra la Vella'],
  ['Argentina', 'Consular Visa / AVE (with US)', 'No', '22 hrs', 'Low', 'Buenos Aires'],
  ['Australia', 'Visitor Visa (Subclass 600)', 'Yes', '11.5 hrs', 'High', 'Canberra'],
  ['Austria', 'Schengen Visa Required', 'Yes', '7.5 hrs', 'Moderate', 'Vienna'],
  ['Bhutan', 'Visa-Free (Permit on Arrival)', 'Yes', '2.5 hrs', 'Very High', 'Thimphu'],
  ['Brazil', 'eVisa / Consular Visa', 'No', '20 hrs', 'Low', 'Brasília'],
  ['Canada', 'Visitor Visa Required', 'Yes', '14 hrs', 'Very High', 'Ottawa'],
  ['China', 'Tourist Visa (L) Required', 'Yes', '6 hrs', 'Low', 'Beijing'],
  ['Denmark', 'Schengen Visa Required', 'No', '9 hrs', 'Moderate', 'Copenhagen'],
  ['Egypt', 'eVisa / VoA Eligible', 'Yes', '5.5 hrs', 'Moderate', 'Cairo'],
  ['France', 'Schengen Visa Required', 'Yes', '8.5 hrs', 'Moderate', 'Paris'],
  ['Germany', 'Schengen Visa Required', 'Yes', '8 hrs', 'Moderate', 'Berlin'],
  ['Greece', 'Schengen Visa Required', 'No', '8 hrs', 'Moderate', 'Athens'],
  ['Iceland', 'Schengen Visa Required', 'No', '11 hrs', 'Low', 'Reykjavik'],
  ['India', 'N/A (Home Country)', '—', '—', 'Very High', '—'],
  ['Indonesia', 'Visa on Arrival / eVisa', 'Yes', '6 hrs', 'High', 'Jakarta'],
  ['Ireland', 'Irish Short Stay Visa', 'No', '9.5 hrs', 'Moderate', 'Dublin'],
  ['Italy', 'Schengen Visa Required', 'Yes', '8 hrs', 'Moderate', 'Rome'],
  ['Japan', 'eVisa (Single Entry 90D)', 'Yes', '7.5 hrs', 'Moderate', 'Tokyo'],
  ['Kenya', 'Electronic Travel Auth (eTA)', 'Yes', '5.5 hrs', 'High', 'Nairobi'],
  ['Malaysia', 'Visa-Free (30 Days)', 'Yes', '4.5 hrs', 'Very High', 'Kuala Lumpur'],
  ['Maldives', 'Visa-Free / VoA (30 Days)', 'Yes', '2.5 hrs', 'High', 'Malé'],
  ['Mexico', 'Visa-Free (with US/Schengen)', 'No', '19 hrs', 'Moderate', 'Mexico City'],
  ['Nepal', 'Visa-Free (Freedom of Movement)', 'Yes', '1.5 hrs', 'Very High', 'Kathmandu'],
  ['Netherlands', 'Schengen Visa Required', 'Yes', '8.5 hrs', 'High', 'The Hague'],
  ['New Zealand', 'Visitor Visa Required', 'No', '14 hrs', 'Moderate', 'Wellington'],
  ['Norway', 'Schengen Visa Required', 'No', '9.5 hrs', 'Moderate', 'Oslo'],
  ['Portugal', 'Schengen Visa Required', 'Yes', '8.5 hrs', 'Moderate', 'Lisbon'],
  ['Qatar', 'Visa on Arrival (30 Days)', 'Yes', '4 hrs', 'High', 'Doha'],
  ['Singapore', 'eVisa Required', 'Yes', '5 hrs', 'Very High', 'Singapore'],
  ['South Africa', 'eVisa Available', 'No', '10 hrs', 'High', 'Pretoria'],
  ['Spain', 'Schengen Visa Required', 'No', '9 hrs', 'Moderate', 'Madrid'],
  ['Switzerland', 'Schengen Visa Required', 'Yes', '8 hrs', 'High', 'Bern'],
  ['Thailand', 'Visa-Free (60 Days)', 'Yes', '4 hrs', 'High', 'Bangkok'],
  ['Turkey', 'eVisa (with US/Schengen/UK)', 'Yes', '6.5 hrs', 'Moderate', 'Ankara'],
  ['United Arab Emirates', 'eVisa / VoA (with US Visa)', 'Yes', '3.5 hrs', 'Very High', 'Abu Dhabi'],
  ['United Kingdom', 'Standard Visitor Visa Required', 'Yes', '8.5 hrs', 'High', 'London'],
  ['United States', 'B1/B2 Visa Required', 'Yes', '14.5 hrs', 'High', 'Washington, D.C.'],
  ['Vietnam', 'eVisa (90 Days)', 'Yes', '4.5 hrs', 'Moderate', 'Hanoi'],
];

export const INDIAN_BY_COUNTRY = new Map<string, IndianGuideProfile>(
  INDIAN_RAW.map(([name, visa, direct, duration, veg, mission]) => [
    name,
    { visa, direct, duration, veg, mission },
  ])
);
