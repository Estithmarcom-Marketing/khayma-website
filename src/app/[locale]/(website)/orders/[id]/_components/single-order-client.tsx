"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import SpecialHeader from "@/components/special-header";
import { OrderItemType } from "@/lib/types/order";
import OrderTimeline from "@/components/order-time-line";
import Image from "next/image";
import image_placeholder from "@/assets/image_placeholder.jpg";
import {
  MapPin,
  Phone,
  CreditCard,
  Truck,
  ChevronsDown,
  ChevronsUp,
  Hash,
  BadgePercent,
  Calendar,
} from "lucide-react";
import CurrencySVG from "@/components/currencySVG";
import { RenderElementLocale } from "@/helper/render-element-locale";
import OrderActions from "@/components/order-actions";
import truncateText from "@/helper/truncate-text";
import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getSingleOrder } from "@/lib/apis/orderClient";
import { useParams } from "next/navigation";
import useAxios from "@/hooks/use-axios";

export default function SingleOrderClient({
  serverOrder,
}: {
  serverOrder: OrderItemType;
}) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { id } = useParams();
  const Axios = useAxios();
  const { t } = getTranslator(locale);
  const [showAllItems, setShowAllItems] = useState(false);

  const { data: order } = useQuery({
    queryKey: ["order", id],
    queryFn: () => getSingleOrder(Axios, id),
    initialData: serverOrder,
  });
  const displayedItems = showAllItems ? order.items : order.items.slice(0, 4);
  const hasMoreItems = order.items.length > 4;

  return (
    <div className="container mx-auto px-4 py-8">
      <SpecialBreadCrumb locale={locale} />
      <div className="flex justify-between gap-2 flex-col lg:flex-row mb-2">
        <SpecialHeader size="large" title={t("order.title")} />
        <OrderActions
          order={order}
          status={order.status}
          created={order.created_at}
          id={order.id}
          isCanceled={order.status === "canceled"}
        />
      </div>

      <div className="border rounded-lg p-6 mb-6 bg-white shadow-sm">
        <h2 className="text-xl font-bold mb-4">{t("orders.status.title")}</h2>
        <div className="mt-6">
          <OrderTimeline
            singleOrder={true}
            isRTL={isRTL}
            currentStatus={order.status}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold mb-4">
              {t("orders.summary.title")}
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-(--main-more-light-color)">
                  <tr className="border-b">
                    <th className="text-start py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.summary.product")}
                    </th>
                    <th className="text-center py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.summary.quantity")}
                    </th>
                    <th className="text-center py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.summary.price")}
                    </th>
                    <th className="text-start py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.summary.total")}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {displayedItems.map((item, index) => (
                    <tr key={index} className="border-b last:border-b-0">
                      <td className="py-4 px-2 min-w-60">
                        <div className="flex items-center gap-3">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden border shrink-0">
                            <Image
                              src={
                                item.product.images[0]?.url || image_placeholder
                              }
                              alt={
                                item.product.images[0]?.name || "Product image"
                              }
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm mb-1">
                              {truncateText(
                                RenderElementLocale(
                                  "name",
                                  locale,
                                  item.product,
                                ),
                                18,
                              )}
                            </h3>
                            <div className="gap-2 flex items-center text-center">
                              {item.color && (
                                <span
                                  className="font-medium inline-block w-4 h-4 rounded-full"
                                  aria-label={RenderElementLocale(
                                    "name",
                                    locale,
                                    item.color,
                                  )}
                                  style={{ backgroundColor: item.color.code }}
                                ></span>
                              )}
                              {item.color && item.size && (
                                <span className="text-gray-400 text-[12px]">
                                  |
                                </span>
                              )}
                              {item.size && (
                                <span className="text-gray-400 text-[12px]">
                                  {RenderElementLocale(
                                    "name",
                                    locale,
                                    item.size,
                                  )}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-2 text-center">
                        <span className="font-medium">{item.quantity}</span>
                      </td>

                      <td className="py-4 px-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className="font-medium">
                            {item.price.toLocaleString()}
                          </span>
                          <CurrencySVG color="black" size={18} />
                        </div>
                      </td>

                      <td className="py-4 px-2">
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-(--main-color) text-lg">
                            {item.total}
                          </span>
                          <CurrencySVG color="main" size={18} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {hasMoreItems && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => setShowAllItems(!showAllItems)}
                  className="text-[12px] hover:underline text-(--main-color) font-bold rounded-lg cursor-pointer"
                >
                  {showAllItems ? (
                    <div className="flex items-center gap-2">
                      <ChevronsUp size={18} />
                      <span>{t("orders.summary.show_less")}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <ChevronsDown size={18} />
                      <span>{t("orders.summary.show_all")}</span>
                    </div>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold mb-4">
              {t("orders.payment.breakdown_title")}
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">
                  {t("orders.payment.subtotal")}
                </span>
                <div className="flex items-center gap-1">
                  <span className="font-medium">{order.subtotal}</span>
                  <CurrencySVG color="black" size={20} />
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">
                  {t("orders.payment.shipping")}
                </span>
                <div className="flex items-center gap-1">
                  <span className="font-medium">{order.shipping}</span>
                  <CurrencySVG color="black" size={20} />
                </div>
              </div>

              {order.discount && order.discount !== "0.00" && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">{t("cart.discount")}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-green-700">{order.discount}</span>
                    <CurrencySVG color="green" size={20} />
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span className="text-gray-600">{t("orders.payment.tax")}</span>
                <div className="flex items-center gap-1">
                  <span className="font-medium">{order.tax}</span>
                  <CurrencySVG color="black" size={20} />
                </div>
              </div>

              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">
                    {t("orders.payment.total")}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-bold text-(--main-color)">
                      {order.total}
                    </span>
                    <CurrencySVG color="main" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold mb-4">
              {t("orders.payment.history_title")}
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-(--main-more-light-color)">
                  <tr className="border-b">
                    <th className="text-start py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.payment.history_gateway")}
                    </th>
                    <th className="text-center py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.payment.history_amount")}
                    </th>
                    <th className="text-end py-3 px-2 text-sm font-semibold text-gray-600 uppercase">
                      {t("orders.payment.history_status")}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {order.payment.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="py-8 text-center text-sm text-gray-400"
                      >
                        {isRTL ? "لا توجد مدفوعات" : "No payment records found"}
                      </td>
                    </tr>
                  ) : (
                    order.payment.map((payment, index) => (
                      <tr key={index} className="border-b last:border-b-0">
                        <td className="py-4 px-2">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-gray-400 shrink-0" />
                            <span className="text-sm font-medium">
                              {payment.gateway
                                ? payment.gateway
                                : isRTL
                                  ? "الدفع عند الاستلام"
                                  : "Cash on Delivery"}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-2 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <span className="font-medium">
                              {Number(payment.amount).toLocaleString()}
                            </span>
                            <CurrencySVG color="black" size={18} />
                          </div>
                        </td>

                        <td className="py-4 px-2 text-end">
                          {payment.status === "completed" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                              {t("orders.payment.completed")}
                            </span>
                          ) : payment.status === "failed" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" />
                              {t("orders.payment.failed")}
                            </span>
                          ) : (
                            payment.status === "pending" && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />
                                {t("orders.payment.pending")}
                              </span>
                            )
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Truck
                className="w-5 h-5"
                style={{ color: "var(--main-color)" }}
              />
              {t("orders.shipping.title")}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("orders.shipping.address")}
                  </p>
                  <p className="text-sm">{order.address_details}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("orders.shipping.phone")}
                  </p>
                  <p className="text-sm break-all">{order.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("orders.shipping.delivery_method")}
                  </p>
                  <p className="text-sm">
                    {RenderElementLocale("name", locale, order.delivery_method)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-6 bg-white shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-(--main-color)" />
              {t("orders.payment.info_title")}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("orders.payment.method")}
                  </p>
                  <p className="text-sm">
                    {RenderElementLocale("name", locale, order.payment_method)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <span className="text-gray-400">
                    <Hash className="w-5 h-5" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("orders.payment.order_id")}
                  </p>
                  <p className="text-sm font-mono break-all">{order.id}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <span className="text-gray-400">
                    <BadgePercent className="w-5 h-5" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("checkout.promoCode")}
                  </p>
                  <p className="text-sm font-mono break-all">
                    {order.promo_code
                      ? order.promo_code
                      : isRTL
                        ? "لا يوجد"
                        : "Not found"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <span className="text-gray-400">
                    <Calendar className="w-5 h-5" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {t("orders.payment.order_date")}
                  </p>
                  <p className="text-sm">
                    {new Date(order.created_at).toLocaleDateString(
                      isRTL ? "ar-EG" : "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </p>
                </div>
              </div>

              {order.delivered_at && (
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <span className="text-gray-400">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      {t("orders.payment.delivered_date")}
                    </p>
                    <p className="text-sm">
                      {new Date(order.delivered_at).toLocaleDateString(
                        isRTL ? "ar-EG" : "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-(--main-more-light-color) p-6 border rounded-md border-(--main-color)">
            <div className="mb-4">
              <h2 className="mb-2 text-xl font-bold">{t("orders.needhelp")}</h2>
              <p className="text-sm text-[#666]">{t("orders.needhelp.desc")}</p>
            </div>
            <Link
              className="text-white font-bold text-sm h-12 text-center bg-(--main-color) duration-300 hover:bg-(--main-hover-color) rounded-md w-full flex justify-center items-center"
              href={`/help`}
            >
              {t("sidebar.help")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
