// Single source of truth for plan prices. Yearly = 10% off monthly, applied
// consistently to every paid plan (see toggle_save i18n key for the badge copy).
export const PRICES = {
  pro: { monthly: 9, yearly: 8.1 },
  team: { monthly: 29, yearly: 26.1 },
};

export function formatPrice(amount) {
  return `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}
