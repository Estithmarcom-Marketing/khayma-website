"use client";

import PaymentMethods from "@/components/payment-methods";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { useLocale } from "@/hooks/use-locale";
import { useIsMobile } from "@/hooks/use-mobile";
import { getTranslator } from "@/lib/i18n";
import { SettingsType } from "@/lib/types/settings";
import { StaticPagesType } from "@/lib/types/static-pages";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function FooterSection({
  title,
  sectionKey,
  isMobile,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  sectionKey: string;
  isMobile: boolean;
  isOpen: boolean;
  onToggle: (key: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      {isMobile ? (
        <button
          onClick={() => onToggle(sectionKey)}
          className="font-bold cursor-pointer mb-2 flex justify-between items-center w-full"
        >
          {title}
          <ChevronDown
            size={18}
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      ) : (
        <p className="font-bold mb-2">{title}</p>
      )}
      {(!isMobile || isOpen) && <div className="mt-2">{children}</div>}
    </div>
  );
}

const SOCIAL_LINKS = [
  { key: "facebook", Icon: Facebook, labelAr: "فيسبوك", labelEn: "facebook" },
  { key: "x", Icon: Twitter, labelAr: "اكس", labelEn: "X" },
  {
    key: "instagram",
    Icon: Instagram,
    labelAr: "انستجرام",
    labelEn: "instagram",
  },
  { key: "linkedin", Icon: Linkedin, labelAr: "لينكد ان", labelEn: "linkedin" },
] as const;

export default function Footer({
  staticPages,
  settings,
}: {
  staticPages: StaticPagesType[];
  settings: SettingsType;
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const year = new Date().getFullYear();
  const isMobile = useIsMobile();

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    about: false,
    shop: false,
    links: false,
    contact: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="bg-[#F6F6F6]">
      <div className="container">
        <ul className="flex flex-wrap border-b text-sm md:text-base py-10 gap-x-5 gap-y-5 flex-col lg:flex-row justify-between">
          {/* Logo & About */}
          <li className="w-full md:max-w-90 space-y-5 lg:w-auto">
            <Link href={`/`}>
              <div className="relative w-50 h-22">
                <Image src={settings.image} alt={t("footer.logoAlt")} fill className="object-contain" />
              </div>
            </Link>
            <FooterSection
              title={locale === "ar" ? "من نحن" : "Who We Are"}
              sectionKey="about"
              isMobile={isMobile}
              isOpen={openSections.about}
              onToggle={toggleSection}
            >
              <div className="space-y-5">
                <p className="text-[#666] text-[14px]">{t("footer.desc")}</p>
                <ul className="flex gap-2">
                  {SOCIAL_LINKS.map(({ key, Icon, labelAr, labelEn }) =>
                    settings[key] ? (
                      <li key={key}>
                        <Link
                          className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                          href={settings[key] as string}
                          aria-label={locale === "ar" ? labelAr : labelEn}
                        >
                          <Icon size={14} />
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            </FooterSection>
          </li>

          {/* Shop */}
          <li className="w-full lg:w-auto">
            <FooterSection
              title={t("footer.shop")}
              sectionKey="shop"
              isMobile={isMobile}
              isOpen={openSections.shop}
              onToggle={toggleSection}
            >
              <ul className="space-y-2">
                <li>
                  <Link className="text-[#666] hover:underline" href="/account">
                    {t("footer.account")}
                  </Link>
                </li>
                <li>
                  <Link className="text-[#666] hover:underline" href="/orders">
                    {t("footer.orders")}
                  </Link>
                </li>
              </ul>
            </FooterSection>
          </li>

          {/* Important Links */}
          <li className="w-full lg:w-auto">
            <FooterSection
              title={t("footer.links")}
              sectionKey="links"
              isMobile={isMobile}
              isOpen={openSections.links}
              onToggle={toggleSection}
            >
              <ul className="space-y-2">
                {staticPages.map((page) => (
                  <li key={page.id}>
                    <Link
                      className="text-[#666] hover:underline"
                      href={`/pages/${RenderElementLocale("slug", locale, page)}`}
                    >
                      {RenderElementLocale("title", locale, page)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    className="text-[#666] hover:underline"
                    href="/contact-us"
                  >
                    {t("contact-us.title")}
                  </Link>
                </li>
              </ul>
            </FooterSection>
          </li>

          {/* Contact */}
          <li className="w-full lg:w-auto">
            <FooterSection
              title={t("footer.contact")}
              sectionKey="contact"
              isMobile={isMobile}
              isOpen={openSections.contact}
              onToggle={toggleSection}
            >
              <ul className="space-y-2">
                <li>
                  <Link
                    className="text-[#666] hover:underline flex gap-2 items-center"
                    href={`tel:${settings.phone}`}
                  >
                    <Phone size={18} />
                    <span>{settings.phone}</span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-[#666] hover:underline flex gap-2 items-center"
                    href={`mailto:${settings.email}`}
                  >
                    <Mail size={18} />
                    <span>{t("footer.email")}</span>
                  </Link>
                </li>
              </ul>
            </FooterSection>
          </li>
        </ul>

        {/* Bottom */}
        <div className="py-5 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-[12px]">
            {t("footer.rights")}{" "}
            <span className="font-bold text-(--main-color)">© {year}</span>
          </p>
          <PaymentMethods />
        </div>
      </div>
    </div>
  );
}
