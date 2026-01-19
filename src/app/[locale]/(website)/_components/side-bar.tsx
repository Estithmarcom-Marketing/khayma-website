"use client"

import { useState } from "react"
import Link from "next/link"
import { Home, EyeOff, TicketCheck, BadgeInfo, Store } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
} from "@/components/ui/sidebar"

import { useLocale } from "@/hooks/use-locale"
import { LanguageSelector } from "@/components/language-selector"

export default function WebsiteSideBar() {
  const locale = useLocale()
  const [isOpen, setIsOpen] = useState(false)

  const profileNavigation = [
    {
      title: "الرئيسية",
      url: "/",
      icon: Home,
    },
    {
      title: "المتجر",
      url: "/shop",
      icon: Store,
    },
    {
      title: "سياسة الخصوصية",
      url: "/profile",
      icon: EyeOff,
    },
    {
      title: "شروط الاستخدام",
      url: "/",
      icon: TicketCheck,
    },
    {
      title: "المساعدة",
      url: "/",
      icon: BadgeInfo,
    },
  ]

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
          <div className="flex gap-4 py-4 px-2">
            <Avatar className="w-16 h-16">
              <AvatarFallback>
                <span className="text-[#707070] font-extrabold">G</span>
              </AvatarFallback>
            </Avatar>

            <div>
              <p className="font-bold">اهلا, زائر</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup>
            <SidebarGroupLabel>
              التنقل
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {profileNavigation.map((item) => (
                  <SidebarMenuItem
                    key={item.title}
                    onClick={() => setIsOpen(false)}
                  >
                    <SidebarMenuButton asChild>
                      <Link className="py-5 flex gap-2 items-center" href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <LanguageSelector width="full" />
          <Link className="block bg-(--main-color) text-center font-bold text-white rounded-sm py-2" href={`/login`}>تسجيل الدخول</Link>

        </SidebarContent>
      </Sidebar>
    </>
  )
}
