export default function formatPrice(price: number): string {
  const truncated = Math.trunc(price * 100) / 100;
  return String(truncated);
}
