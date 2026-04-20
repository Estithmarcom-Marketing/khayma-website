"use client";

import { OrderItemType } from "@/lib/types/order";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import Link from "next/link";
import OrderTimeline from "../../../../../components/order-time-line";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { formatDate } from "@/helper/format-date";
import truncateText from "@/helper/truncate-text";
import Image from "next/image";
import image_placeholder from "@/assets/image_placeholder.jpg";
import CurrencySVG from "@/components/currencySVG";
import OrderActions from "@/components/order-actions";

interface OrderItemProps {
  order: OrderItemType;
}

export default function OrderItem({ order }: OrderItemProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const isRTL = locale === "ar";
  const isCanceled = order.status === "canceled";

  return (
    <div className="bg-white flex flex-col overflow-x-auto rounded-lg border border-gray-200">
      <Link
        href={`/orders/${order.id}`}
        className="block p-4 transition-colors duration-200 hover:bg-gray-50"
      >
        {/* Order Header */}
        <div className="flex justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-col md:flex-row gap-y-5 justify-between items-start pb-4">
              <div>
                <h3 className="flex gap-1 text-gray-500 flex-col md:flex-row text-lg mb-1">
                  <p>{t("orders.order_number")}:</p>{" "}
                  <p className="break-all">#{order.id}</p>
                </h3>
                <p className="text-sm font-bold">
                  {formatDate(order.created_at, locale)}
                </p>
              </div>
              <div className="md:text-right">
                <p className="text-sm text-gray-500 mb-1">
                  {t("orders.total")}
                </p>
                <p className="font-bold flex gap-1 items-end text-(--main-color) text-lg">
                  <span>{order.total}</span>{" "}
                  <CurrencySVG size={24} color="main" />
                </p>
              </div>
            </div>

            <div>
              <OrderTimeline singleOrder={false} currentStatus={order.status} isRTL={isRTL} />
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-600 mb-3">
                {t("orders.items")}: {order.items.length}{" "}
                {order.items.length === 1
                  ? t("orders.item")
                  : t("orders.items")}
              </p>
              <div className="flex gap-2 items-center flex-wrap">
                {order.items.slice(0, 3).map((item, index) => (
                  <div className="flex flex-col gap-2" key={index}>
                    <div className="w-32 h-32 overflow-hidden bg-gray-200 rounded-md relative">
                      <Image
                        fill
                        src={item.product?.images[0]?.url || image_placeholder}
                        alt={
                          item.product?.images[0]?.name || "image placeholder"
                        }
                      />
                    </div>
                    <div className="text-xs bg-gray-100 px-3 py-1.5 rounded-full">
                      {truncateText(
                        RenderElementLocale("name", locale, item.product),
                        10,
                      )}{" "}
                      x{item.quantity}
                    </div>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <div className="text-xs bg-gray-100 px-3 py-1.5 rounded-full text-gray-600">
                    +{order.items.length - 3} {t("orders.more")}
                  </div>
                )}
              </div>
            </div>

            {/* Delivery Info */}
            <div className="mt-4 pt-4 border-t">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="col-span-2 md:col-span-1">
                  <p className="text-gray-500 mb-1">
                    {t("orders.delivery_method")}
                  </p>
                  <p className="font-medium">
                    {RenderElementLocale("name", locale, order.delivery_method)}
                  </p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="text-gray-500 mb-1">
                    {t("orders.payment_method")}
                  </p>
                  <p className="font-medium">
                    {RenderElementLocale("name", locale, order.payment_method)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
      {!isCanceled && (
        <div className="p-6">
          <OrderActions order={order} status={order.status} created={order.created_at} isCanceled={isCanceled} id={order.id} />
        </div>
      )}
      {isCanceled && (
        <div className="m-6 p-4 flex-1 flex justify-center items-center bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 font-semibold text-center">
            {isRTL ? "تم إلغاء هذا الطلب" : "This order has been canceled"}
          </p>
        </div>
      )}
    </div>
  );
}
