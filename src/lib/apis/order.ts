import { fetcher } from "../fetch-server";
import { OrderItemType } from "../types/order";

export async function getSingleOrderServer(
  id: string,
): Promise<OrderItemType | null> {
  try {
    const res = await fetcher<any>(`/orders/${id}`);
    return res.data?.order ?? null;
  } catch (error) {
    return null;
  }
}
