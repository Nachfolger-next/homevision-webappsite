// Annual comparison. All percentages use room revenue as their common base.
export const example = {
  nights: 180, rate: 70, rent: 550, months: 12, annual: 600,
  platform: 12, management: 20, fixed: 1800, stay: 3, cleaning: 45,
  recovered: 40, supplies: 3, setup: 0
};
export type Scenario = typeof example;

export function compare(x: Scenario) {
  const valid = Object.values(x).every(v => Number.isFinite(v) && v >= 0 && v <= 1e7)
    && Number.isInteger(x.nights) && x.nights <= 365 && x.months <= 12
    && x.stay >= 1 && x.stay <= 365 && x.platform + x.management <= 100;
  if (!valid) return null;
  const cents = (v: number) => Math.round(v * 100);
  const long = cents(x.rent * x.months - x.annual);
  const margin = x.rate * (100 - x.platform - x.management) / 100
    - (x.cleaning - x.recovered + x.supplies) / x.stay;
  const row = (n: number) => {
    const short = cents(n * margin - x.fixed);
    return { n, short: short / 100, delta: (short - long) / 100 };
  };
  const current = row(x.nights);
  const first = Array.from({length: 366}, (_, i) => i).find(i => row(i).delta > 0);
  return { ...current, long: long / 100, first, margin,
    scenarios: [Math.max(0, x.nights - 30), x.nights, Math.min(365, x.nights + 30)]
      .filter((n,i,a) => a.indexOf(n) === i).map(row),
    payback: current.delta > 0 ? x.setup / current.delta : null };
}
