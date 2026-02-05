"use client";

import { Bell, Check, X } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type?: "order" | "promotion" | "system";
}

export default function NotificationMenu() {
  const locale = useLocale();
  const { t } = getTranslator(locale);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: t("orderShipped") || "Order Shipped",
      message: t("orderShippedMessage") || "Your order #12345 has been shipped",
      time: "2h ago",
      read: false,
      type: "order",
    },
    {
      id: "2",
      title: t("newPromotion") || "New Promotion",
      message: t("promotionMessage") || "Get 20% off on all tents this week!",
      time: "1d ago",
      read: false,
      type: "promotion",
    },
    {
      id: "3",
      title: t("orderDelivered") || "Order Delivered",
      message:
        t("orderDeliveredMessage") || "Your order #12344 has been delivered",
      time: "3d ago",
      read: true,
      type: "order",
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="text-[#666] relative cursor-pointer flex items-center focus:outline-none"
          aria-label={locale === "ar" ? "الاشعارات" : "notifications"}
        >
          {unreadCount > 0 && (
            <span className="absolute -top-2 -end-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
              {unreadCount}
            </span>
          )}
          <Bell size={18} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={locale === "ar" ? "start" : "end"}
        className="w-80 mt-4 p-0"
      >
        {notifications.length > 0 && (
          <h3 className="font-semibold rtl:text-end p-3 text-sm">
            {t("notifications") || "Notifications"}
          </h3>
        )}

        {notifications.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            <Bell size={48} className="mx-auto mb-2 opacity-20" />
            <p>{t("noNotifications") || "No notifications yet"}</p>
          </div>
        ) : (
          <div className="max-h-100 overflow-y-auto p-1">
            {notifications.map((notification, index) => (
              <div key={notification.id}>
                <div
                  className={`group relative p-3 hover:bg-gray-50 transition-colors ${
                    !notification.read ? "bg-blue-50/50" : ""
                  }`}
                  dir={locale === "ar" ? "rtl" : "ltr"}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium truncate">
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-blue-600 rounded-full shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mb-1 line-clamp-2">
                        {notification.message}
                      </p>
                      <span className="text-xs text-gray-400">
                        {notification.time}
                      </span>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!notification.read && (
                        <button
                          onClick={() => handleMarkAsRead(notification.id)}
                          className="p-1 hover:bg-gray-200 rounded"
                          title={t("markAsRead") || "Mark as read"}
                        >
                          <Check size={14} className="text-green-600" />
                        </button>
                      )}
                      <button
                        onClick={() =>
                          handleDeleteNotification(notification.id)
                        }
                        className="p-1 hover:bg-gray-200 rounded"
                        title={t("delete") || "Delete"}
                      >
                        <X size={14} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
                {index < notifications.length - 1 && (
                  <DropdownMenuSeparator className="my-0" />
                )}
              </div>
            ))}
          </div>
        )}

        {notifications.length > 0 && (
          <>
            <DropdownMenuSeparator className="my-0" />
            <div className="p-2">
              <button className="w-full text-center text-xs text-blue-600 hover:underline py-2">
                {t("viewAllNotifications") || "View all notifications"}
              </button>
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
