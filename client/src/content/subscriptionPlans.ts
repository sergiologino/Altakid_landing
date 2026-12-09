export const subscriptionPlans = [
  { name: "Месячная подписка", period: "месяц", duration: "P1M", price: 200 },
  { name: "Годовая подписка", period: "год", duration: "P1Y", price: 2027 },
] as const;

const rubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export function formatSubscriptionPrice(price: number) {
  return rubles.format(price);
}
