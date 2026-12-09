export const subscriptionPlans = [
  { name: "Месячная подписка", period: "месяц", duration: "P1M", price: 200 },
  { name: "Годовая подписка", period: "год", duration: "P1Y", price: 2027 },
] as const;

export const FAMILY_ACCOUNT_DESCRIPTION = "Количество детей и взрослых на одном аккаунте не ограничено.";

const rubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export function formatSubscriptionPrice(price: number) {
  return rubles.format(price);
}
