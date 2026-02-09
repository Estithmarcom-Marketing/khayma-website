"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import SpecialHeader from "@/components/special-header";
import { useState } from "react";
import { OrderItemType, OrderStatusType } from "@/lib/types/order";
import { getOrders } from "@/lib/apis/order";
import { queryKeys } from "@/lib/queries/queryKeys";
import { PaginationType } from "@/lib/types/pagination";
import OrderItem from "./order-item";

export default function MyOrdersClient() {
  const locale = useLocale();
  const [selected, setSelected] = useState<OrderStatusType>("all")
  const { t } = getTranslator(locale);
  const queryClient = useQueryClient();
  const Axios = useAxios();

  const {data: ordersRes, isLoading: isLoadingOrders} = useQuery({
    queryKey: [queryKeys.currentUser, "orders", selected],
    queryFn: () => getOrders(Axios),
  })

  const orders: OrderItemType[] = ordersRes?.orders ?? []
  const pagination: PaginationType | undefined = ordersRes?.links

  const statusButtons: { value: OrderStatusType; label: string }[] = [
    { value: "all", label: "All" },
    { value: "pending", label: "Pending" },
    { value: "processing", label: "Processing" },
    { value: "shipped", label: "Shipped" },
    { value: "delivered", label: "Delivered" },
    { value: "canceled", label: "Canceled" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("orders.title")} />
      
      <div className="flex gap-2 flex-wrap mb-8">
        {statusButtons.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setSelected(value)}
            className="text-sm font-bold rounded-full py-2 px-4 border cursor-pointer duration-300 transition-colors"
            style={{
              backgroundColor: selected === value ? "var(--main-color)" : "transparent",
              borderColor: "var(--main-color)",
              color: selected === value ? "white" : "var(--main-color)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {isLoadingOrders ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: "var(--main-color)" }}></div>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{t("orders.no_orders")}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
        </div>
      )}

    </div>
  );
}