export function formatPrice(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rs. ${safeAmount.toLocaleString("en-PK")}`;
}
