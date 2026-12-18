export const KCAL_PER_GRAM = { p: 4, c: 4, f: 9 };

export function macrosToKcal({ p = 0, c = 0, f = 0 }) {
  return Math.round(Number(p) * KCAL_PER_GRAM.p + Number(c) * KCAL_PER_GRAM.c + Number(f) * KCAL_PER_GRAM.f);
}

export function sumItems(items) {
  return items.reduce(
    (total, item) => ({
      kcal: total.kcal + Number(item.kcal),
      p: total.p + Number(item.p),
      c: total.c + Number(item.c),
      f: total.f + Number(item.f),
    }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  );
}

// One decimal is enough for saved totals (avoids 536.49999999).
export function roundTotals(totals) {
  const round = (value) => Math.round(Number(value) * 10) / 10;
  return { kcal: Math.round(totals.kcal), p: round(totals.p), c: round(totals.c), f: round(totals.f) };
}

export function macroSplit({ p, c, f }) {
  const energy = {
    p: p * KCAL_PER_GRAM.p,
    c: c * KCAL_PER_GRAM.c,
    f: f * KCAL_PER_GRAM.f,
  };
  const total = energy.p + energy.c + energy.f;
  if (total === 0) return { p: 0, c: 0, f: 0 };
  return {
    p: Math.round((energy.p / total) * 100),
    c: Math.round((energy.c / total) * 100),
    f: Math.round((energy.f / total) * 100),
  };
}

export function percentOf(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
