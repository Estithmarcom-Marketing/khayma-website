export default function formatPrice(price: number | undefined): string {
  if (price === undefined) return "0";
  const truncated = Math.trunc(price * 100) / 100;
  return String(truncated);
}
