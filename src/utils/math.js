export function costPerWear(price, timesWorn) {
  return price / Math.max(timesWorn, 1);
}

export function money(n) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(n);
}
