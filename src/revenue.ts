export type Assumptions = { visitors: number; current: number; improved: number; value: number };

export const defaults: Assumptions = { visitors: 1000, current: 2, improved: 4, value: 10000 };
export const limits: Assumptions = {
  visitors: 10000000,
  current: 100,
  improved: 100,
  value: 100000000,
};

export function normalize(input: Assumptions) {
  const clamp = (key: keyof Assumptions) =>
    Number.isFinite(input[key]) ? Math.min(limits[key], Math.max(0, input[key])) : 0;
  const current = clamp("current");
  return {
    visitors: Math.round(clamp("visitors")),
    value: clamp("value"),
    current,
    improved: Math.max(current, clamp("improved")),
  };
}

export function calculate(input: Assumptions) {
  const { visitors, current, improved, value } = normalize(input);
  const currentEnquiries = (visitors * current) / 100;
  const projected = (visitors * improved) / 100;
  const additional = (visitors * (improved - current)) / 100;
  const monthly = additional * value;
  return { currentEnquiries, projected, additional, monthly, annual: monthly * 12 };
}

export const money = (value: number) =>
  `KSh ${new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(value)}`;
export const count = (value: number) =>
  new Intl.NumberFormat("en-KE", { maximumFractionDigits: 2 }).format(value);
export const disclaimer =
  "Illustrative projection based on the assumptions entered. Actual business results will vary.";

export function carryUrl(input: Assumptions) {
  const { visitors, current, improved, value } = normalize(input);
  return `/contact?${new URLSearchParams({ visitors: `${visitors}`, current: `${current}`, improved: `${improved}`, value: `${value}` })}`;
}

export function readAssumptions(params: URLSearchParams): Assumptions | null {
  const entries = Object.keys(defaults).map((key) => [key, params.get(key)]);
  if (entries.some(([, value]) => !value?.trim() || !Number.isFinite(Number(value)))) return null;
  return normalize(
    Object.fromEntries(entries.map(([key, value]) => [key, Number(value)])) as Assumptions,
  );
}

export function scenarioText(input: Assumptions) {
  const normalized = normalize(input);
  const result = calculate(normalized);
  return [
    "REVENUE CALCULATOR SCENARIO",
    `Monthly visitors: ${count(normalized.visitors)}`,
    `Conversion rate: ${count(normalized.current)}% current / ${count(normalized.improved)}% assumed`,
    `Average transaction value: ${money(normalized.value)}`,
    `Monthly enquiries: ${count(result.currentEnquiries)} current / ${count(result.projected)} projected / ${count(result.additional)} additional`,
    `Estimated upside: ${money(result.monthly)} monthly / ${money(result.annual)} annually`,
    disclaimer,
  ].join("\n");
}
