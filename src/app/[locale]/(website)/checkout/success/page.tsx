import { redirect } from "next/navigation";
import CheckoutSuccessClient from "./_components/checkout-status-client";

export default async function CheckoutSuccessPage({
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
      <CheckoutSuccessClient orderId={orderId} />
    </div>
  );
}