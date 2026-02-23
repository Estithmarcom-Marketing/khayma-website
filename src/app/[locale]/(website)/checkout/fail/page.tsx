import { redirect } from "next/navigation";
import CheckoutFailClient from "./_components/checkout-status-client";

export default async function CheckoutFailPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;

  if (!orderId) {
    redirect("/");
  }

  return (
    <div className="container">
      <CheckoutFailClient orderId={orderId} />
    </div>
  );
}