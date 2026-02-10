"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import SpecialHeader from "@/components/special-header";
import { useState, useEffect, useCallback } from "react";
import { OrderItemType, OrderStatusType } from "@/lib/types/order";
import { queryKeys } from "@/lib/queries/queryKeys";
import OrderItem from "./order-item";
import InfiniteScroll from "@/components/infinite-scroll";
import OrderItemSkeleton from "./order-item-skeleton";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ListFilter } from "lucide-react";
import { getOrders } from "@/lib/apis/orderClient";

export default function MyOrdersClient() {
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const statusFromUrl =
    (searchParams.get("status") as OrderStatusType) || "all";
  const sortByFromUrl = searchParams.get("sort_by") || "newest";

  const [selected, setSelected] = useState<OrderStatusType>(statusFromUrl);
  const [sortBy, setSortBy] = useState<string>(sortByFromUrl);
  const [allOrders, setAllOrders] = useState<OrderItemType[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSelected(statusFromUrl);
  }, [statusFromUrl]);

  useEffect(() => {
    setSortBy(sortByFromUrl);
  }, [sortByFromUrl]);

  const { data: ordersRes, isLoading: isLoadingOrders } = useQuery({
    queryKey: [queryKeys.currentUser, "orders", selected, sortBy],
    queryFn: () => getOrders(Axios, selected === "all" ? "" : selected, sortBy),
  });

  useEffect(() => {
    if (ordersRes) {
      setAllOrders(ordersRes.orders ?? []);
      setHasMore(!!ordersRes.links?.next);
      setCurrentPage(1);
    }
  }, [ordersRes]);

  const handleLoadMore = useCallback(async () => {
    if (!hasMore || isLoadingMore) return;

    setIsLoadingMore(true);
    try {
      const newPage = currentPage + 1;

      const params = new URLSearchParams();
      if (selected !== "all") {
        params.set("status", selected);
      }
      if (sortBy === "oldest") {
        params.set("sort_by", "created_at");
        params.set("order_by", "asc");
      }
      params.set("page", newPage.toString());

      const url = `/orders/filter?${params.toString()}`;
      const response = await Axios.get(url);
      const newOrders = response.data.data.orders ?? [];

      setAllOrders((prev) => [...prev, ...newOrders]);
      setHasMore(!!response.data.data.links?.next);
      setCurrentPage(newPage);

      const urlParams = new URLSearchParams();
      if (selected !== "all") {
        urlParams.set("status", selected);
      }
      if (sortBy === "oldest") {
        urlParams.set("sort_by", sortBy);
      }
      urlParams.set("page", newPage.toString());

      router.replace(`?${urlParams.toString()}`, { scroll: false });
    } catch (error) {
      console.error("Failed to load more orders:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, isLoadingMore, Axios, currentPage, router, selected, sortBy]);

  const handleStatusChange = (value: OrderStatusType) => {
    setSelected(value);

    const params = new URLSearchParams();
    if (value !== "all") {
      params.set("status", value);
    }
    if (sortBy === "oldest") {
      params.set("sort_by", sortBy);
    }
    router.push(`?${params.toString()}`);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);

    const params = new URLSearchParams();
    if (selected !== "all") {
      params.set("status", selected);
    }
    if (value === "oldest") {
      params.set("sort_by", value);
    }
    router.push(`?${params.toString()}`);
  };

  const statusButtons: { value: OrderStatusType; label: string }[] = [
    { value: "all", label: t("orders.all") },
    { value: "pending", label: t("orders.pending") },
    { value: "processing", label: t("orders.processing") },
    { value: "shipped", label: t("orders.shipped") },
    { value: "delivered", label: t("orders.delivered") },
    { value: "canceled", label: t("orders.cancelfilter") },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("orders.title")} />

      <div className="flex flex-col md:flex-row gap-4 flex-wrap mb-4 items-center">
        <div className="flex gap-2 flex-wrap flex-1">
          {statusButtons.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => handleStatusChange(value)}
              className="text-[12px] font-bold rounded-full py-2 px-4 border cursor-pointer duration-300 transition-colors"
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

        <div className="flex justify-end w-full">
          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger
              dir={locale === "ar" ? "rtl" : "ltr"}
              className="w-60 truncate cursor-pointer text-[12px] bg-white shadow-none focus-visible:ring-0 outline:none text-[#666]"
            >
              <div className="flex gap-2 items-center">
                <ListFilter className="text-(--main-color)" />
                <div className="flex items-center gap-1">
                  <p>{t("shop.sortTitle")}:</p>
                  <SelectValue />
                </div>
              </div>
            </SelectTrigger>
            <SelectContent dir={locale === "ar" ? "rtl" : "ltr"}>
              <SelectItem
                className="text-[#666] cursor-pointer text-[12px]"
                value="newest"
              >
                {t("shop.sortLatest")}
              </SelectItem>
              <SelectItem
                className="text-[#666] cursor-pointer text-[12px]"
                value="oldest"
              >
                {t("shop.sortOldest")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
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
            hasMore={hasMore}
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
