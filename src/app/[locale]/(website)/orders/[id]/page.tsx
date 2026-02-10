import { getSingleOrderServer } from "@/lib/apis/order";
import SingleOrderClient from "./_components/single-order-client";
import { notFound, redirect } from "next/navigation";

export default async function SingleOrderPage({params}: {params: Promise<{id: string}>}) {
  const { id } = await params
  const order = await getSingleOrderServer(id)
  if(!order){
    redirect(`/`)
  }
  return (
    <div className="container">
      <SingleOrderClient order={order} />
    </div>
  );
}
