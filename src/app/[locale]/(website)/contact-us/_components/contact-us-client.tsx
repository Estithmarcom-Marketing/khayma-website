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

export default function ContactUsClient() {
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
    </div>
  );
}
