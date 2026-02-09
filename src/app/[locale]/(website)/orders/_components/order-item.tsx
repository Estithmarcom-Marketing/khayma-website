"use client";

import { OrderItemType } from "@/lib/types/order";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import Link from "next/link";
import OrderTimeline from "./order-time-line";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { formatDate } from "@/helper/format-date";

interface OrderItemProps {
  order: OrderItemType;
}

export default function OrderItem({ order }: OrderItemProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const isRTL = locale === "ar";

  return (
    <div
      className="block bg-white rounded-lg border border-gray-200 p-6 transition-colors duration-200 hover:bg-gray-50"
    >
      {/* Order Header */}
      <div className="flex justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-col md:flex-row gap-y-5 justify-between items-start mb-6">
            <div>
              <h3 className="font-bold flex gap-1 flex-col md:flex-row text-lg mb-1">
                <p>{t("orders.order_number")}:</p>{" "}
                <p className="break-all">#{order.id}</p>
              </h3>
              <p className="text-sm text-gray-500">
                {/* {new Date(order.created_at).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })} */}
                {formatDate(order.created_at, locale)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 mb-1">{t("orders.total")}</p>
              <p
                className="font-bold text-lg"
                style={{ color: "var(--main-color)" }}
              >
                {order.total} {t("currency")}
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <OrderTimeline currentStatus={order.status} isRTL={isRTL} />
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-gray-600 mb-3">
              {t("orders.items")}: {order.items.length}{" "}
              {order.items.length === 1 ? t("orders.item") : t("orders.items")}
            </p>
            <div className="flex gap-2 flex-wrap">
              {order.items.slice(0, 3).map((item, index) => (
                <div
                  key={index}
                  className="text-xs bg-gray-100 px-3 py-1.5 rounded-full"
                >
                  {RenderElementLocale("name", locale, item.product)} x
                  {item.quantity}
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

        <div className="block md:hidden">
          <OrderTimeline currentStatus={order.status} isRTL={isRTL} />
        </div>
      </div>
    </div>
  );
}
