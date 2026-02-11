"use client";

import { Bell } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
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
          className="text-[#666] relative cursor-pointer flex items-center focus:outline-none"
          aria-label={locale === "ar" ? "الاشعارات" : "notifications"}
        >
          {unreadCount > 0 && (
            <span className="absolute -top-2 -start-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
              {displayCount}
            </span>
          )}
          <Bell size={18} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={locale === "ar" ? "start" : "end"}
        className="w-80 mt-4 p-0"
      >
        {allNotifications.length > 0 && (
          <h3 className="font-semibold rtl:text-end p-3 text-sm">
            {t("notifications") || "Notifications"}
          </h3>
        )}

        {allNotifications.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            <Bell size={48} className="mx-auto mb-2 opacity-20" />
            <p>{t("noNotifications") || "No notifications yet"}</p>
          </div>
        ) : (
          <div className="max-h-100 overflow-y-auto p-1">
            {allNotifications.map((notification, index) => (
              <div key={notification.id}>
                <Link
                  href={
                    notification.type === "order_placed"
                      ? `/orders/${notification.notifiable_id}`
                      : `/product-details/${notification.notifiable_id}`
                  }
                  onClick={handleNotificationClick}
                  className={`group relative p-3 block hover:bg-gray-50 transition-colors ${
                    !notification.is_read ? "bg-blue-50/50" : ""
                  }`}
                  dir={locale === "ar" ? "rtl" : "ltr"}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex justify-between flex-1 min-w-0">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-medium truncate">
                            {RenderElementLocale("title", locale, notification)}
                          </h4>
                          {!notification.is_read && (
                            <span className="w-2 h-2 bg-(--main-color) rounded-full shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-gray-600 mb-1 line-clamp-2">
                          {RenderElementLocale("body", locale, notification)}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400">
                        {formatDate(notification.created_at, locale)}
                      </span>
                    </div>
                  </div>
                </Link>
                {index < allNotifications.length - 1 && (
                  <DropdownMenuSeparator className="my-0" />
                )}
              </div>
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
