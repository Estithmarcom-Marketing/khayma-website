"use client";

import logoImg from "@/assets/alkhimah-logo-1.png";
import PaymentMethods from "@/components/payment-methods";
import { useLocale } from "@/hooks/use-locale";
import { useIsMobile } from "@/hooks/use-mobile";
import { getTranslator } from "@/lib/i18n";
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

export default function Footer() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const year = new Date().getFullYear();
  const isMobile = useIsMobile();

  const [openSections, setOpenSections] = useState<{
    [key: string]: boolean;
  }>({
    about: false,
    shop: false,
    links: false,
    contact: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="bg-[#F6F6F6]">
      <div className="container">
        <ul className="flex flex-wrap border-b text-sm md:text-base py-10 gap-x-5 gap-y-5 flex-col lg:flex-row justify-between">
          {/* Logo & Description */}
          <li className="w-full md:max-w-90 space-y-5 lg:w-auto">
            <Image src={logoImg} alt={t("footer.logoAlt")} width={200} />

            {isMobile ? (
              <div>
                <button
                  onClick={() => toggleSection("about")}
                  className="font-bold cursor-pointer mb-2 flex justify-between items-center w-full"
                >
                  {locale === "ar" ? "من نحن" : "Who We Are"}
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      openSections.about ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.about && (
                  <div className="space-y-5 mt-2">
                    <p className="text-[#666] text-[14px]">
                      {t("footer.desc")}
                    </p>

                    <ul className="flex gap-2">
                      <li>
                        <Link
                          className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                          href="/"
                          aria-label={locale === "ar" ? "فيسبوك" : "facebook"}
                        >
                          <Facebook size={14} />
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                          href="/"
                          aria-label={locale === "ar" ? "اكس" : "X"}
                        >
                          <Twitter size={14} />
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                          href="/"
                          aria-label={
                            locale === "ar" ? "انستجرام" : "instagram"
                          }
                        >
                          <Instagram size={14} />
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                          href="/"
                          aria-label={locale === "ar" ? "لينكد ان" : "linkedin"}
                        >
                          <Linkedin size={14} />
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <>
                <p className="text-[#666] text-[14px]">{t("footer.desc")}</p>

                <ul className="flex gap-2">
                  <li>
                    <Link
                      className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                      href="/"
                      aria-label={locale === "ar" ? "فيسبوك" : "facebook"}
                    >
                      <Facebook size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                      href="/"
                      aria-label={locale === "ar" ? "اكس" : "X"}
                    >
                      <Twitter size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                      href="/"
                      aria-label={locale === "ar" ? "انستجرام" : "instagram"}
                    >
                      <Instagram size={14} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                      href="/"
                      aria-label={locale === "ar" ? "لينكد ان" : "linkedin"}
                    >
                      <Linkedin size={14} />
                    </Link>
                  </li>
                </ul>
              </>
            )}
          </li>

          {/* Shop */}
          <li className="w-full lg:w-auto">
            {isMobile ? (
              <div>
                <button
                  onClick={() => toggleSection("shop")}
                  className="font-bold cursor-pointer mb-2 flex justify-between items-center w-full"
                >
                  {t("footer.shop")}
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      openSections.shop ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.shop && (
                  <ul className="space-y-2 mt-2">
                    <li>
                      <Link
                        className="text-[#666] hover:underline"
                        href="/account"
                      >
                        {t("footer.account")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="text-[#666] hover:underline"
                        href="/orders"
                      >
                        {t("footer.orders")}
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <div>
                <p className="font-bold mb-2">{t("footer.shop")}</p>
                <ul className="space-y-2">
                  <li>
                    <Link
                      className="text-[#666] hover:underline"
                      href="/account"
                    >
                      {t("footer.account")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="text-[#666] hover:underline"
                      href="/orders"
                    >
                      {t("footer.orders")}
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </li>

          {/* Important Links */}
          <li className="w-full lg:w-auto">
            {isMobile ? (
              <div>
                <button
                  onClick={() => toggleSection("links")}
                  className="font-bold cursor-pointer mb-2 flex justify-between items-center w-full"
                >
                  {t("footer.links")}
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      openSections.links ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.links && (
                  <ul className="space-y-2 mt-2">
                    <li>
                      <Link
                        className="text-[#666] hover:underline"
                        href="/privacy-policy"
                      >
                        {t("footer.privacy")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="text-[#666] hover:underline"
                        href="/return-policy"
                      >
                        {t("footer.returnPolicy")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="text-[#666] hover:underline"
                        href="/return-policy"
                      >
                        {t("sidebar.terms")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="text-[#666] hover:underline"
                        href="/return-policy"
                      >
                        {t("sidebar.help")}
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <div>
                <p className="font-bold mb-2">{t("footer.links")}</p>
                <ul className="space-y-2">
                  <li>
                    <Link
                      className="text-[#666] hover:underline"
                      href="/privacy-policy"
                    >
                      {t("footer.privacy")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="text-[#666] hover:underline"
                      href="/return-policy"
                    >
                      {t("footer.returnPolicy")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="text-[#666] hover:underline"
                      href="/return-policy"
                    >
                      {t("sidebar.terms")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="text-[#666] hover:underline"
                      href="/return-policy"
                    >
                      {t("sidebar.help")}
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </li>

          {/* Contact */}
          <li className="w-full lg:w-auto">
            {isMobile ? (
              <div>
                <button
                  onClick={() => toggleSection("contact")}
                  className="font-bold cursor-pointer mb-2 flex justify-between items-center w-full"
                >
                  {t("footer.contact")}
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      openSections.contact ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.contact && (
                  <ul className="space-y-2 mt-2">
                    <li>
                      <Link
                        className="text-[#666] hover:underline flex gap-2 items-center"
                        href="/"
                      >
                        <Phone size={18} />
                        <span>{t("footer.phone")}</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="text-[#666] hover:underline flex gap-2 items-center"
                        href="mailto:info@alkhima"
                      >
                        <Mail size={18} />
                        <span>{t("footer.email")}</span>
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <div>
                <p className="font-bold mb-2">{t("footer.contact")}</p>
                <ul className="space-y-2">
                  <li>
                    <Link
                      className="text-[#666] hover:underline flex gap-2 items-center"
                      href="/"
                    >
                      <Phone size={18} />
                      <span>{t("footer.phone")}</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="text-[#666] hover:underline flex gap-2 items-center"
                      href="mailto:info@alkhima"
                    >
                      <Mail size={18} />
                      <span>{t("footer.email")}</span>
                    </Link>
                  </li>
                </ul>
              </div>
            )}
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
