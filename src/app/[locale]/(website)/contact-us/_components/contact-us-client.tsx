"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import useAxios from "@/hooks/use-axios";
import SpecialHeader from "@/components/special-header";
import { Input } from "@/components/ui/input";
import Flag_AR from "@/components/flags/flag_ar";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/spinner";
import { toast } from "sonner";
import {
  ContactUsFormData,
  contactUsSchema,
} from "@/lib/schemas/contact-us.schema";
import ContactUsSkeleton from "./contact-us-skeleton";
import { submitContactUs } from "@/lib/apis/contactUsClient";
import { SettingsType } from "@/lib/types/settings";
import Link from "next/link";

export default function ContactUsClient({
  settings,
}: {
  settings: SettingsType;
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const code = process.env.NEXT_PUBLIC_CODE;
  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const Axios = useAxios();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    resetField,
    setValue,
  } = useForm<ContactUsFormData>({
    resolver: zodResolver(contactUsSchema),
    defaultValues: {
      phone: "",
      name: "",
      message: "",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("phone", user.phone || "", { shouldValidate: false });
      setValue("name", user.name || "", { shouldValidate: false });
    }
  }, [user, setValue]);

  const mutation = useMutation({
    mutationFn: (data: ContactUsFormData) => submitContactUs(Axios, data),
    onSuccess: () => {
      toast.success(t("contact-us.successful"));
      resetField("message");
      if (!user) {
        resetField("phone");
        resetField("name");
      }
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.error || t("error"));
    },
  });

  const onSubmit = (data: ContactUsFormData) => {
    if (!user) {
      const payload = {
        ...data,
        phone: `${code}${data.phone}`,
      };
      mutation.mutate(payload);
    } else {
      mutation.mutate(data);
    }
  };

  if (isUserLoading) {
    return <ContactUsSkeleton />;
  }

  return (
    <div>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("contact-us.title")} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col md:flex-row gap-x-2 gap-y-4">
          {/* Phone */}
          <div className="md:w-1/2">
            <label
              className="text-[#818181] mb-2 block text-sm"
              htmlFor="phone"
            >
              {t("account.info.phone")}
            </label>
            <div className="relative">
              <Input
                type="number"
                id="phone"
                inputMode="numeric"
                disabled={!!user}
                className="w-full bg-white pe-20 text-[#666]"
                placeholder={t("login.phonePlaceholder")}
                {...register("phone")}
              />
              <div className="absolute end-4 top-1/2 -translate-y-1/2">
                <div className="flex gap-2 items-center">
                  {!user && (
                    <span className="font-bold text-sm text-[#666]">
                      +{code}
                    </span>
                  )}
                  <Flag_AR size={20} />
                </div>
              </div>
            </div>
            {errors.phone && (
              <p className="text-[11px] text-red-500 mt-1">
                {t(errors.phone.message as any)}
              </p>
            )}
          </div>

          {/* Name */}
          <div className="md:w-1/2">
            <label className="text-[#818181] mb-2 block text-sm" htmlFor="name">
              {t("account.info.name")}
            </label>
            <Input
              id="name"
              type="text"
              className="w-full bg-white"
              placeholder={t("account.info.name.placeholder")}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-[11px] text-red-500 mt-1">
                {t(errors.name.message as any)}
              </p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="mt-4">
          <label
            className="text-[#818181] mb-2 block text-sm"
            htmlFor="message"
          >
            {t("contact-us.message")}
          </label>
          <textarea
            id="message"
            className="outline-none border resize-none focus:border-(--main-color) text-sm p-4 rounded-sm w-full"
            rows={8}
            placeholder={t("contact-us.messagePlaceholder")}
            {...register("message")}
          />
          {errors.message && (
            <p className="text-[11px] text-red-500 mt-1">
              {t(errors.message.message as any)}
            </p>
          )}
        </div>

        <div className="mt-6">
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="h-12 disabled:cursor-not-allowed px-10!"
          >
            {mutation.isPending ? <Spinner /> : t("contact-us.submit")}
          </Button>
        </div>
      </form>
      {/* <div className="mt-10">
        <div className="flex flex-wrap gap-3">
          {settings.whatsapp && (
            <Link
              href={settings.whatsapp}
              target="_blank"
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.861L.054 23.25a.75.75 0 00.916.99l5.579-1.461A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.695 9.695 0 01-4.964-1.365l-.355-.212-3.683.965.982-3.59-.232-.369A9.718 9.718 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#25D366]">
                {t("contact-us.whatsapp")}
              </span>
            </Link>
          )}

          {settings.telegram && (
            <Link
              href={settings.telegram}
              target="_blank"
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[#229ED9]/30 bg-[#229ED9]/5 hover:bg-[#229ED9]/10 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#229ED9] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#229ED9]">
                {t("contact-us.telegram")}
              </span>
            </Link>
          )}

          {settings.snapchat && (
            <Link
              href={settings.snapchat}
              target="_blank"
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[#FFFC00]/40 bg-[#FFFC00]/5 hover:bg-[#FFFC00]/10 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#FFFC00] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#000">
                  <path d="M12.166.006C10.018-.028 5.69 1.04 4.08 5.813c-.405 1.17-.317 2.52-.29 3.018l-.005.063c-.029.005-.06.008-.095.008-.29 0-.67-.108-1.13-.322a.644.644 0 00-.27-.064.64.64 0 00-.415.148.61.61 0 00-.22.462c-.003.356.258.655.601.788.028.01 1.09.41 1.172 1.095.05.41-.19.89-.716 1.424-1.063 1.08-1.338 1.952-1.011 2.603.255.507.8.779 1.569.779.198 0 .41-.02.636-.063.577-.107 1.064-.1 1.3.014.182.086.372.347.556.601.458.636 1.087 1.507 2.214 1.97.424.173.776.257 1.076.257.19 0 .358-.03.508-.09.42-.163.694-.508.831-.69.154-.205.365-.312.62-.312.09 0 .18.013.265.036.342.093.667.139.965.139.3 0 .625-.046.966-.139a1.012 1.012 0 01.265-.036c.253 0 .464.107.617.31.138.184.414.53.835.693.15.06.318.09.508.09.3 0 .652-.084 1.076-.257 1.127-.463 1.756-1.334 2.214-1.97.184-.254.373-.515.555-.601.24-.114.726-.12 1.3-.014.227.043.44.063.638.063.77 0 1.314-.272 1.568-.78.327-.65.052-1.522-1.01-2.601-.527-.535-.767-1.015-.717-1.425.083-.686 1.145-1.085 1.172-1.095.343-.133.604-.432.601-.788a.61.61 0 00-.22-.462.64.64 0 00-.415-.148.644.644 0 00-.27.064c-.46.214-.84.322-1.13.322a.557.557 0 01-.104-.009l.001-.045c.027-.499.116-1.85-.29-3.02C18.344 1.077 14.18-.03 12.166.006z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#333]">
                {t("contact-us.snapchat")}
              </span>
            </Link>
          )}
        </div>
      </div> */}
    </div>
  );
}
