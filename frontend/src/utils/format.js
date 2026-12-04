export function formatNumber(value, maxDecimals = 1) {
  const number = Number(value) || 0;
  return number.toLocaleString("en-US", { maximumFractionDigits: maxDecimals });
}

export function formatKcal(value) {
  return `${formatNumber(Math.round(Number(value) || 0), 0)} kcal`;
}

export function formatGrams(value) {
  return `${formatNumber(value, 1)}g`;
}

export function formatPercent(value) {
  return `${Math.round(Number(value) || 0)}%`;
}

export function formatPrice(value, currency = "$") {
  return `${currency}${formatNumber(value, 2)}`;
}

export function formatPhone(digits) {
  const clean = String(digits).replace(/\D/g, "");
  return [clean.slice(0, 3), clean.slice(3, 6), clean.slice(6)].filter(Boolean).join(" ");
}

export function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (minutes === 0) return `${rest}s`;
  return rest === 0 ? `${minutes}m` : `${minutes}m ${rest}s`;
}
