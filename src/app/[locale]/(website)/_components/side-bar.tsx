"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { useLocale } from "@/hooks/use-locale";
import { LanguageSelector } from "@/components/language-selector";
import { getTranslator } from "@/lib/i18n";
import { NavigationType } from "@/lib/types/navigation";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { LogOut, Package, User } from "lucide-react";
import Image from "next/image";
import { SettingsType } from "@/lib/types/settings";

export default function WebsiteSideBar({
  navigation,
  handleLogout,
  settings,
}: {
  navigation: NavigationType[];
  handleLogout: any;
  settings: SettingsType;
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const [isOpen, setIsOpen] = useState(false);

  const { data: user } = useCurrentUser();

  return (
    <>
      <SidebarTrigger onClick={() => setIsOpen(true)} />

      <Sidebar
        forceMobile
        open={isOpen}
        onOpenChange={setIsOpen}
        side={locale === "en" ? "left" : "right"}
        className="border-e"
      >
        <SidebarHeader>
          <div
            className="sidebarLogoDisplay justify-between relative w-full h-20 items-center"
          >
            <Image
              src={settings.image}
              alt="alkimah logo"
              fill
              className="object-contain"
            />
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup>
            <SidebarContent>
              <div className="flex gap-4 py-4 px-2">
                {user?.image ? (
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={user?.image as any} alt={user?.name} />
                  </Avatar>
                ) : (
                  <div className="h-12 w-12 rounded-full bg-(--main-light-color) flex items-center justify-center text-(--main-color) font-semibold text-lg">
                    {(() => {
                      if (!user?.name) return "G";

                      const parts = user.name.trim().split(" ");

                      const first = parts[0]?.[0]?.toUpperCase() ?? "";
                      const second = parts[1]?.[0]?.toUpperCase() ?? "";

                      return first + second || "G";
                    })()}
                  </div>
                )}

                <div>
                  <h1 className="font-bold">
                    {t("sidebar.greeting")}{" "}
                    <span>{user ? user.name : t("sidebar.guest")}</span>
                  </h1>
                  {user && <p className="text-sm text-[#666]">+{user.phone}</p>}
                </div>
              </div>
            </SidebarContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>{t("sidebar.navigation")}</SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {navigation.map((item) => (
                  <SidebarMenuItem
                    key={item.title}
                    onClick={() => setIsOpen(false)}
                  >
                    <SidebarMenuButton asChild>
                      <Link
                        className="py-5 flex gap-2 items-center"
                        href={item.url}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>

            {user && (
              <div>
                <SidebarGroupLabel className="mt-4">
                  {t("sidebar.personal")}
                </SidebarGroupLabel>

                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem onClick={() => setIsOpen(false)}>
                      <SidebarMenuButton asChild>
                        <Link
                          className="py-5 flex gap-2 items-center"
                          href={`/account`}
                        >
                          <User />
                          <span>{t("myAccount")}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem onClick={() => setIsOpen(false)}>
                      <SidebarMenuButton asChild>
                        <Link
                          className="py-5 flex gap-2 items-center"
                          href={`/orders`}
                        >
                          <Package />
                          <span>{t("myOrders")}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem
                      onClick={() => {
                        setIsOpen(false);
                        handleLogout();
                      }}
                    >
                      <SidebarMenuButton asChild>
                        <button className="py-5 text-red-500 hover:text-red-500! flex gap-2 items-center cursor-pointer">
                          <LogOut
                            className={`${locale === "en" ? "rotate-180" : ""}`}
                          />
                          <span>{t("logout")}</span>
                        </button>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </div>
            )}
          </SidebarGroup>
          <LanguageSelector width="full" />
          {!user && (
            <Link
              className="block bg-(--main-color) text-center font-bold text-white rounded-sm py-2"
              href="/login"
              onClick={() => setIsOpen(false)}
            >
              {t("sidebar.login")}
            </Link>
          )}
        </SidebarContent>
      </Sidebar>
    </>
  );
}
