"use client"

import logoImg from "@/assets/alkhimah-logo-1.png"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Twitter,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import mastercard from "@/assets/paying/mastercard.svg"
import tabby from "@/assets/paying/tabby.svg"
import tamara from "@/assets/paying/tamara.svg"
import visa from "@/assets/paying/visa.svg"
import applepay from "@/assets/paying/applepay.svg"
import mada from "@/assets/paying/mada.svg"

export default function Footer() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const year = new Date().getFullYear()

  return (
    <div className="bg-[#F6F6F6]">
      <div className="container">
        <ul className="flex flex-wrap border-b py-10 gap-x-5 gap-y-10 flex-col lg:flex-row justify-between">
          {/* Logo & Description */}
          <li className="max-w-90 space-y-5">
            <Image src={logoImg} alt={t("footer.logoAlt")} width={200} />
            <p className="text-[#666] text-[14px]">{t("footer.desc")}</p>

            <ul className="flex gap-2">
              <li>
                <Link
                  className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                  href="/"
                >
                  <Facebook size={14} />
                </Link>
              </li>
              <li>
                <Link
                  className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                  href="/"
                >
                  <Twitter size={14} />
                </Link>
              </li>
              <li>
                <Link
                  className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                  href="/"
                >
                  <Instagram size={14} />
                </Link>
              </li>
              <li>
                <Link
                  className="p-1 border duration-300 hover:bg-black hover:text-white border-black rounded-full block"
                  href="/"
                >
                  <Linkedin size={14} />
                </Link>
              </li>
            </ul>
          </li>

          {/* Shop */}
          <li>
            <p className="font-bold mb-2">{t("footer.shop")}</p>
            <ul className="space-y-2">
              <li>
                <Link className="text-[#666] hover:underline" href="/account">
                  {t("footer.account")}
                </Link>
              </li>
              <li>
                <Link className="text-[#666] hover:underline" href="/">
                  {t("footer.orders")}
                </Link>
              </li>
            </ul>
          </li>

          {/* Important Links */}
          <li>
            <p className="font-bold mb-2">{t("footer.links")}</p>
            <ul className="space-y-2">
              <li>
                <Link className="text-[#666] hover:underline" href="/">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link className="text-[#666] hover:underline" href="/">
                  {t("footer.returnPolicy")}
                </Link>
              </li>
              <li>
                <Link className="text-[#666] hover:underline" href="/">
                  {t("footer.taxNumber")}
                </Link>
              </li>
            </ul>
          </li>

          {/* Contact */}
          <li>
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
          </li>
        </ul>

        {/* Bottom */}
        <div className="py-5 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-[12px]">
            {t("footer.rights")}{" "}
            <span className="font-bold text-(--main-color)">© {year}</span>
          </p>

          <ul className="flex gap-1 flex-wrap">
            <Image
              src={mastercard}
              alt="Mastercard"
              width={30}
              height={30}
              style={{ height: "auto" }}
            />
            <Image
              src={tabby}
              alt="Tabby"
              width={30}
              height={30}
              style={{ height: "auto" }}
            />
            <Image
              src={tamara}
              alt="Tamara"
              width={30}
              height={30}
              style={{ height: "auto" }}
            />
            <Image
              src={mada}
              alt="Mada"
              width={30}
              height={30}
              style={{ height: "auto" }}
            />
            <Image
              src={visa}
              alt="Visa"
              width={30}
              height={30}
              style={{ height: "auto" }}
            />
            <Image
              src={applepay}
              alt="Apple Pay"
              width={30}
              height={30}
              style={{ height: "auto" }}
            />
          </ul>
        </div>
      </div>
    </div>
  )
}
