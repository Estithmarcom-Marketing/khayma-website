"use client";

import { OrderStatusType } from "@/lib/types/order";
import { Clock, Package, Truck, PackageCheck } from "lucide-react";

interface OrderTimelineProps {
  currentStatus: OrderStatusType;
  isRTL: boolean;
  singleOrder?: boolean;
}

export default function OrderTimeline({
  currentStatus,
  isRTL,
  singleOrder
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
      shipped: { en: "Shipped", ar: "تم الشحن" },
      delivered: { en: "Delivered", ar: "تم التسليم" },
    };
    return isRTL ? labels[status]?.ar : labels[status]?.en;
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, React.ElementType> = {
      pending: Clock,
      processing: Package,
      shipped: Truck,
      delivered: PackageCheck,
    };
    return icons[status];
  };

  if (isCanceled) {
    if(singleOrder){
      return (
      <div className="m-6 p-4 flex-1 flex justify-center items-center bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600 font-semibold text-center">
          {isRTL ? "تم إلغاء هذا الطلب" : "This order has been canceled"}
        </p>
      </div>
    );
    }
    return null
  }

  return (
    <div className="w-full h-full px-4 py-6">
      <div className="relative h-full">
        {/* Desktop horizontal line */}
        <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded-full hidden md:block" />

        <div
          className="absolute top-6 left-0 h-1 rounded-full transition-all duration-700 ease-in-out hidden md:block"
          style={{
            width: `${(currentStatusIndex / (statusSequence.length - 1)) * 100}%`,
            background: "var(--main-color)",
          }}
        />

        {/* Mobile vertical line - centered on circles */}
        <div className="absolute start-5.5 top-6 bottom-6 w-1 bg-gray-200 rounded-full md:hidden" />

        <div
          className="absolute top-6 w-1 rounded-full transition-all duration-700 ease-in-out md:hidden"
          style={{
            height: `calc(${(currentStatusIndex / (statusSequence.length - 1)) * 100}% - 1.5rem)`,
            background: "var(--main-color)",
          }}
        />

        <div className="relative h-full flex flex-col md:flex-row justify-between gap-8 md:gap-0">
          {statusSequence.map((status, index) => {
            const isCompleted = index <= currentStatusIndex;
            const isCurrent = index === currentStatusIndex;
            const Icon = getStatusIcon(status);

            return (
              <div
                key={status}
                className="flex md:flex-col items-center md:items-center gap-4 md:gap-2 relative flex-1"
              >
                <div className="flex items-center md:items-center gap-4 md:gap-2 md:flex-col">
                  <div
                    className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 shadow-lg shrink-0 ${
                      isCurrent ? "scale-110" : ""
                    }`}
                    style={{
                      borderColor: isCompleted
                        ? "var(--main-color)"
                        : "#d1d5db",
                      backgroundColor: isCompleted ? "white" : "#f9fafb",
                      boxShadow: isCompleted
                        ? `0 4px 12px color-mix(in srgb, var(--main-color) 30%, transparent)`
                        : "0 2px 4px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <Icon
                      className={`w-6 h-6 transition-all duration-500 ${
                        isCurrent ? "animate-pulse" : ""
                      }`}
                      style={{
                        color: isCompleted ? "var(--main-color)" : "#9ca3af",
                        opacity: isCompleted ? 1 : 0.5,
                      }}
                    />

                    {isCurrent && (
                      <span
                        className="absolute inline-flex h-full w-full rounded-full opacity-20 animate-ping"
                        style={{ backgroundColor: "var(--main-color)" }}
                      />
                    )}
                  </div>

                  <div className="flex-1 md:flex-none md:text-center">
                    <p
                      className={`text-sm font-medium transition-all duration-500 whitespace-nowrap ${
                        isCompleted ? "text-(--main-color)" : "text-gray-400"
                      }`}
                    >
                      {getStatusLabel(status)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
