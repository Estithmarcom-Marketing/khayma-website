"use client";

import { OrderStatusType } from "@/lib/types/order";
import { CheckCircle2 } from "lucide-react";

interface OrderTimelineProps {
  currentStatus: OrderStatusType;
  isRTL: boolean;
}

export default function OrderTimeline({
  currentStatus,
  isRTL,
}: OrderTimelineProps) {
  const statusSequence = ["pending", "processing", "shipped", "delivered"];

  const getCurrentStatusIndex = () => {
    if (currentStatus === "canceled") return -1;
    return statusSequence.indexOf(currentStatus);
  };

  const currentStatusIndex = getCurrentStatusIndex();
  const isCanceled = currentStatus === "canceled";

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      pending: { en: "Pending", ar: "معلق" },
      processing: { en: "Processing", ar: "قيد المعالجة" },
      shipped: { en: "Shipped", ar: "تم التخليص" },
      delivered: { en: "Delivered", ar: "تم التسليم" },
    };
    return isRTL ? labels[status]?.ar : labels[status]?.en;
  };

  if (isCanceled) {
    return
  }

  return (
    <div className="h-full flex-1 md:mb-6">
      <div
        className="flex h-full flex-col gap-y-2 md:flex-row md:items-center justify-between"
      >
        {statusSequence.map((status, index) => {
          const isCompleted = index <= currentStatusIndex;
          const isCurrent = index === currentStatusIndex;
          const opacity = isCompleted ? 100 : 0;

          return (
            <div key={status} className="flex flex-col md:flex-row gap-2 items-center flex-1">
              <div className="flex flex-col items-center relative">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                    isCurrent ? "animate-pulse" : ""
                  }`}
                  style={{
                    borderColor: isCompleted
                      ? `rgba(var(--main-color-rgb, 239, 68, 68), ${opacity / 100})`
                      : "#d1d5db",
                    backgroundColor: isCompleted
                      ? `rgba(var(--main-color-rgb, 239, 68, 68), ${opacity / 100})`
                      : "white",
                  }}
                >
                  {isCompleted && (
                    <CheckCircle2
                      className="w-5 h-5 text-white transition-opacity duration-500"
                      style={{ opacity: opacity / 100 }}
                    />
                  )}
                </div>
                <p
                  className={`text-xs mt-2 whitespace-nowrap transition-all duration-500 ${
                    isCompleted ? "font-semibold text-(--main-color)" : "text-gray-400"
                  }`}
                >
                  {getStatusLabel(status)}
                </p>
              </div>

              {index < statusSequence.length - 1 && (
                <div
                  className="flex-1 w-0.5 md:h-0.5 mx-2 transition-all duration-500"
                  style={{
                    backgroundColor:
                      index < currentStatusIndex
                        ? `rgba(var(--main-color-rgb, 239, 68, 68), 1)`
                        : "#d1d5db",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
