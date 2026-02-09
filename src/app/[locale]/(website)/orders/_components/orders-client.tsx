"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import SpecialHeader from "@/components/special-header";
import { useState, useEffect, useCallback } from "react";
import { OrderItemType, OrderStatusType } from "@/lib/types/order";
import { getOrders } from "@/lib/apis/order";
import { queryKeys } from "@/lib/queries/queryKeys";
import OrderItem from "./order-item";
import InfiniteScroll from "@/components/infinite-scroll";
import OrderItemSkeleton from "./order-item-skeleton";

export default function MyOrdersClient() {
  const locale = useLocale();
  const [selected, setSelected] = useState<OrderStatusType>("all");
  const { t } = getTranslator(locale);
  const queryClient = useQueryClient();
  const Axios = useAxios();

  const [allOrders, setAllOrders] = useState<OrderItemType[]>([]);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const { data: ordersRes, isLoading: isLoadingOrders } = useQuery({
    queryKey: [queryKeys.currentUser, "orders", selected],
    queryFn: () => getOrders(Axios, selected === "all" ? "" : selected),
  });

  useEffect(() => {
    if (ordersRes) {
      setAllOrders(ordersRes.orders ?? []);
      setNextPageUrl(ordersRes.links?.next ?? null);
    }
  }, [ordersRes]);

  const handleLoadMore = useCallback(async () => {
    if (!nextPageUrl || isLoadingMore) return;

    setIsLoadingMore(true);
    try {
      const response = await Axios.get(nextPageUrl);
      const newOrders = response.data.data.orders ?? [];

      setAllOrders((prev) => [...prev, ...newOrders]);
      setNextPageUrl(response.data.data.links?.next ?? null);
    } catch (error) {
      console.error("Failed to load more orders:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [nextPageUrl, isLoadingMore, Axios]);

  const statusButtons: { value: OrderStatusType; label: string }[] = [
    { value: "all", label: t("orders.all") },
    { value: "pending", label: t("orders.pending") },
    { value: "processing", label: t("orders.processing") },
    { value: "shipped", label: t("orders.shipped") },
    { value: "delivered", label: t("orders.delivered") },
    { value: "canceled", label: t("orders.cancel") },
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
              backgroundColor:
                selected === value ? "var(--main-color)" : "transparent",
              borderColor: "var(--main-color)",
              color: selected === value ? "white" : "var(--main-color)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {isLoadingOrders ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <OrderItemSkeleton key={i} />
          ))}
        </div>
      ) : allOrders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{t("orders.no_orders")}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {allOrders.map((order) => (
              <OrderItem key={order.id} order={order} />
            ))}
          </div>

          <InfiniteScroll
            hasMore={!!nextPageUrl}
            isLoading={isLoadingMore}
            onLoadMore={handleLoadMore}
            skeleton={
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 w-full">
                {[1, 2].map((i) => (
                  <OrderItemSkeleton key={i} />
                ))}
              </div>
            }
          />
        </>
      )}
    </div>
  );
}
