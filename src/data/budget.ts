import type { BudgetProfile } from './types';

type BudgetRow = [string, number, number, number, number, number];

const BUDGET_RAW: BudgetRow[] = [
  ['Afghanistan', 22, 55, 140, 35, 12],
  ['Albania', 32, 75, 190, 48, 20],
  ['Algeria', 28, 65, 160, 42, 16],
  ['Andorra', 65, 150, 380, 110, 45],
  ['Argentina', 30, 70, 180, 45, 18],
  ['Australia', 80, 190, 480, 140, 55],
  ['Austria', 75, 175, 430, 130, 50],
  ['Bhutan', 120, 250, 650, 150, 60],
  ['Brazil', 35, 85, 220, 55, 24],
  ['Canada', 75, 180, 460, 135, 52],
  ['China', 35, 85, 220, 55, 22],
  ['Denmark', 85, 210, 520, 160, 65],
  ['Egypt', 24, 55, 140, 35, 14],
  ['France', 75, 185, 480, 140, 55],
  ['Germany', 70, 170, 420, 125, 48],
  ['Greece', 50, 125, 320, 85, 35],
  ['Iceland', 110, 280, 680, 210, 85],
  ['India', 18, 45, 130, 28, 10],
  ['Indonesia', 22, 52, 145, 32, 12],
  ['Ireland', 80, 195, 490, 150, 58],
  ['Italy', 70, 175, 440, 130, 50],
  ['Japan', 55, 125, 350, 85, 32],
  ['Kenya', 38, 95, 260, 65, 25],
  ['Malaysia', 25, 60, 160, 38, 15],
  ['Maldives', 70, 220, 850, 180, 65],
  ['Mexico', 32, 78, 200, 50, 20],
  ['Nepal', 18, 42, 120, 25, 10],
  ['Netherlands', 80, 190, 480, 145, 55],
  ['New Zealand', 82, 195, 490, 145, 55],
  ['Norway', 95, 230, 580, 175, 72],
  ['Portugal', 45, 110, 290, 75, 30],
  ['Qatar', 75, 180, 490, 130, 52],
  ['Singapore', 65, 165, 450, 130, 45],
  ['South Africa', 35, 85, 230, 58, 24],
  ['Spain', 55, 135, 340, 95, 38],
  ['Switzerland', 115, 290, 720, 220, 90],
  ['Thailand', 25, 62, 165, 38, 14],
  ['Turkey', 30, 72, 190, 45, 18],
  ['United Arab Emirates', 75, 185, 510, 140, 55],
  ['United Kingdom', 82, 205, 510, 155, 60],
  ['United States', 85, 215, 540, 165, 62],
  ['Vietnam', 20, 48, 135, 30, 11],
];

export const BUDGET_BY_COUNTRY = new Map<string, BudgetProfile>(
  BUDGET_RAW.map(([name, backpacker, mid, luxury, hotel, meal]) => [
    name,
    { backpacker, mid, luxury, hotel, meal },
  ])
);
