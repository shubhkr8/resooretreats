import type { BudgetBreakdown, BudgetEstimateInput } from '@/data/types';

export function calculateTripBudget({
  country,
  days,
  persons,
  tier,
}: BudgetEstimateInput): BudgetBreakdown {
  const safeDays = Math.max(1, Math.min(60, Math.floor(days) || 7));
  const safePersons = Math.max(1, Math.min(20, Math.floor(persons) || 2));
  const budget = country?.budget ?? null;

  const dailyPerPerson = budget ? budget[tier] || budget.mid || 80 : 80;
  const flightPerPerson = country ? 650 : 0;

  const flights = flightPerPerson * safePersons;
  const roomsNeeded = Math.ceil(safePersons / 2);
  const accommodation = budget
    ? budget.hotel * safeDays * roomsNeeded
    : dailyPerPerson * 0.4 * safeDays * roomsNeeded;
  const meals = dailyPerPerson * 0.3 * safeDays * safePersons;
  const activities = 25 * safeDays * safePersons;
  const transport = 15 * safeDays * safePersons;
  const insurance = 45 * safePersons;

  const total = Math.round(
    flights + accommodation + meals + activities + transport + insurance
  );

  return {
    dailyPerPerson,
    flights,
    accommodation,
    meals,
    activities,
    transport,
    insurance,
    total,
  };
}
