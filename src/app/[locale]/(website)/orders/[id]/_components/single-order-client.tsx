"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import SpecialHeader from "@/components/special-header";
import { useState } from "react";
import { OrderItemType, OrderStatusType } from "@/lib/types/order";
import { queryKeys } from "@/lib/queries/queryKeys";
import { PaginationType } from "@/lib/types/pagination";
import riyalSvg from "@/assets/currency/Saudi_Riyal_Symbol.svg";
import Image from "next/image";
import CurrencySVG from "@/components/currencySVG";
import OrderTimeline from "@/components/order-time-line";

export default function SingleOrderClient({ order }: { order: OrderItemType }) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [selected, setSelected] = useState<OrderStatusType>("all");
  const { t } = getTranslator(locale);
  const queryClient = useQueryClient();
  const Axios = useAxios();

  return (
    <div className="container mx-auto px-4 py-8">
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("orders.title")} />
      <div className="border rounded-md p-4">
        <h2 className="font-bold">Order Status</h2>
        <div className="mt-4 flex">
          <OrderTimeline isRTL={isRTL} currentStatus={order.status} />
        </div>
      </div>
    </div>
  );
}
