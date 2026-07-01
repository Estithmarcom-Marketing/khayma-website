"use client";

import { Bell, ShoppingBag, RefreshCw, PackageCheck, DollarSign } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NotificationItemType,
  NotificationRes,
} from "@/lib/types/notification";
import { formatDate } from "@/helper/format-date";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queries/queryKeys";
import { markAllRead } from "@/lib/apis/notificationsClient";
import useAxios from "@/hooks/use-axios";
import { useState, useEffect, useCallback } from "react";
import { RenderElementLocale } from "@/helper/render-element-locale";
import InfiniteScroll from "@/components/infinite-scroll";
import Link from "next/link";

type NotificationType = NotificationItemType["type"];

const typeConfig: Record<
  NotificationType,
  { icon: React.ReactNode; bg: string; color: string }
> = {
  order_placed: {
    icon: <ShoppingBag size={14} />,
    bg: "bg-violet-100",
    color: "text-violet-600",
  },
  order_status_updated: {
    icon: <RefreshCw size={14} />,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  product_back_in_stock: {
    icon: <PackageCheck size={14} />,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },
  order_paid: {
    icon: <DollarSign size={14} />,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },
  product_reminder_placed: {
    icon: <Bell size={14} />,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
};

function NotificationIcon({ type }: { type: NotificationType }) {
  const cfg = typeConfig[type] ?? {
    icon: <Bell size={14} />,
    bg: "bg-neutral-100",
    color: "text-neutral-500",
  };
  return (
    <div
      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg} ${cfg.color}`}
    >
      {cfg.icon}
    </div>
  );
}

function NotificationRow({
  notification,
  locale,
  onClick,
  isLast,
}: {
  notification: NotificationItemType;
  locale: "ar" | "en";
  onClick: () => void;
  isLast: boolean;
}) {
  const href =
    notification.type === "order_placed" ||
    notification.type === "order_status_updated" ||
    notification.type === "order_paid"
      ? `/orders/${notification.notifiable_id}`
      : `/product-details/${notification.notifiable_id}`;

  return (
    <>
      <Link
        href={href}
        onClick={onClick}
        dir={locale === "ar" ? "rtl" : "ltr"}
        className={`flex items-start gap-3 px-4 py-3 transition-all duration-150 hover:bg-neutral-50 group ${
          !notification.is_read ? "bg-[var(--main-more-light-color)]" : ""
        }`}
      >
        <NotificationIcon type={notification.type} />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold text-neutral-800 truncate leading-snug">
              {RenderElementLocale("title", locale, notification)}
            </h4>
            {!notification.is_read && (
              <span
                className="w-2 h-2 rounded-full shrink-0 mt-1"
                style={{ background: "var(--main-color)" }}
              />
            )}
          </div>
          <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2 leading-relaxed">
            {RenderElementLocale("body", locale, notification)}
          </p>
          <span className="text-[10px] text-neutral-400 mt-1 block">
            {formatDate(notification.created_at, locale)}
          </span>
        </div>
      </Link>

      {!isLast && <div className="mx-4 border-b border-neutral-100" />}
    </>
  );
}

export default function NotificationMenu({
  notificationsData,
}: {
  notificationsData: NotificationRes | undefined;
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const queryClient = useQueryClient();
  const Axios = useAxios();

  const [allNotifications, setAllNotifications] = useState<
    NotificationItemType[]
  >([]);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (notificationsData) {
      setAllNotifications(notificationsData.notifications ?? []);
      setNextPageUrl(notificationsData.links?.next ?? null);
    }
  }, [notificationsData]);

  const unreadCount = allNotifications.filter((n) => !n.is_read).length;
  const displayCount = unreadCount >= 6 ? "6+" : unreadCount;

  const handleOpenChange = async (open: boolean) => {
    setIsOpen(open);
    if (!open && unreadCount > 0) {
      await markAllRead(Axios);
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
    }
  };

  const handleNotificationClick = async () => {
    if (unreadCount > 0) {
      await markAllRead(Axios);
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
    }
    setIsOpen(false);
  };

  const handleLoadMore = useCallback(async () => {
    if (!nextPageUrl || isLoading) return;
    setIsLoading(true);
    try {
      const response = await Axios.get(nextPageUrl);
      const newNotifications = response.data.data.notifications ?? [];
      setAllNotifications((prev) => [...prev, ...newNotifications]);
      setNextPageUrl(response.data.data.links?.next ?? null);
    } catch (error) {
      console.error("Failed to load more notifications:", error);
    } finally {
      setIsLoading(false);
    }
  }, [nextPageUrl, isLoading, Axios]);

  return (
    <DropdownMenu open={isOpen} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <button
          className="relative cursor-pointer flex items-center text-neutral-500 hover:text-neutral-800 transition-colors duration-200 focus:outline-none"
          aria-label={locale === "ar" ? "الاشعارات" : "notifications"}
        >
          {unreadCount > 0 && (
            <span
              className="absolute -top-2 -start-2 text-[9px] font-bold min-w-[18px] h-[18px] flex justify-center items-center rounded-full text-white shadow-sm"
              style={{ background: "var(--main-color)" }}
            >
              {displayCount}
            </span>
          )}
          <Bell size={18} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={locale === "ar" ? "start" : "end"}
        className="w-84 mt-3 p-0 rounded-2xl border border-neutral-100 shadow-xl shadow-black/5 overflow-hidden"
      >
        <div className="px-4 pt-4 pb-3 border-b border-neutral-100">
          <div dir={locale === "ar" ? "rtl" : "ltr"} className="gap-2 flex justify-between items-center">
            <h3 className="text-sm font-bold text-neutral-800">
              {t("notifications") || "Notifications"}
            </h3>
            {unreadCount > 0 && (
              <span
                className="text-[10px] font-bold min-w-4 min-h-4 px-1.5 rounded-full flex justify-center items-center text-white leading-none"
                style={{ background: "var(--main-color)" }}
              >
                {unreadCount}
              </span>
            )}
          </div>
        </div>

        {/* Empty state */}
        {allNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 flex items-center justify-center mb-3">
              <Bell size={22} className="text-neutral-300" />
            </div>
            <p className="text-sm font-medium text-neutral-500">
              {t("noNotifications") || "No notifications yet"}
            </p>
          </div>
        ) : (
          /* List */
          <div className="max-h-[420px] overflow-y-auto p-2">
            {allNotifications.map((notification, index) => (
              <NotificationRow
                key={notification.id}
                notification={notification}
                locale={locale}
                onClick={handleNotificationClick}
                isLast={index === allNotifications.length - 1}
              />
            ))}

            <InfiniteScroll
              hasMore={!!nextPageUrl}
              isLoading={isLoading}
              onLoadMore={handleLoadMore}
            />
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
