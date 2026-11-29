"use client";

import SpecialBreadCrumb from "@/components/bread-crumb-component";
import Flag_AR from "@/components/flags/flag_ar";
import SpecialHeader from "@/components/special-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Home, Pen, Plus, User, Mail, Phone, MapPin } from "lucide-react";
import Skeleton from "react-loading-skeleton";
import { useState, useEffect } from "react";
import AddressDialog from "@/components/address-dialog";
import { getAddresses } from "@/lib/apis/address";
import ProfileImage from "./profile-image";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProfileFormValues, profileSchema } from "@/lib/schemas/profile.schema";
import { updateProfilePatch, updatePhoneOtp } from "@/lib/apis/authClient";
import { toast } from "sonner";
import { queryKeys } from "@/lib/queries/queryKeys";
import Spinner from "@/components/spinner";
import Link from "next/link";
import UpdatePhoneDialog from "./update-phone-dialog";

export default function AccountClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const queryClient = useQueryClient();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [isPhoneDialogOpen, setIsPhoneDialogOpen] = useState(false);

  const { data: user, isLoading: isLoadingUser } = useCurrentUser();

  const { data: addresses, isLoading: isLoadingAddresses } = useQuery({
    queryKey: ["currentUser", "addresses"],
    queryFn: () => getAddresses(Axios),
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!user,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    mode: "onChange",
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "" },
  });

  useEffect(() => {
    if (user) {
      reset({ name: user.name || "", email: user.email || "" });
    }
  }, [user, reset]);

  const mutation = useMutation({
    mutationFn: (values: ProfileFormValues) => updateProfilePatch(Axios, values),
    onSuccess: () => {
      toast.success(t("account.info.updated"));
      queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
    },
    onError: () => toast.error(t("error")),
  });

  const phoneOtpMutation = useMutation({
    mutationFn: () => updatePhoneOtp(Axios),
    onSuccess: () => setIsPhoneDialogOpen(true),
    onError: () => toast.error(t("error")),
  });

  const onSubmit = (values: ProfileFormValues) => mutation.mutate(values);
  const handleAddNewAddress = () => { setDialogMode("create"); setSelectedAddress(null); setIsDialogOpen(true); };
  const handleEditAddress = (address: any) => { setDialogMode("edit"); setSelectedAddress(address); setIsDialogOpen(true); };
  const handleEditPhone = () => phoneOtpMutation.mutate();

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("account.title")} />

      {isLoadingAddresses || isLoadingUser ? (
        <Skeleton className="w-full! h-100 rounded-2xl" />
      ) : !user ? (
        <div className="flex gap-2 items-center py-10">
          <p className="text-[#666]">{t("loginplease")}</p>
          <Link href={`/login?redirect=/account`} className="text-(--main-color) hover:underline font-semibold">
            {t("login.title")}
          </Link>
        </div>
      ) : (
        <div className="space-y-6">

          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-(--main-color)/10">
                <User size={15} className="text-(--main-color)" />
              </span>
              <h2 className="font-semibold text-gray-800 text-[15px]">
                {t("account.info.title")}
              </h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6">
              {/* Profile Image */}
              <div className="flex mb-8">
                <div className="relative">
                  <div className="rounded-full">
                    <ProfileImage currentImage={user?.image} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-1.5" htmlFor="phone">
                    <Phone size={12} className="text-(--main-color)" />
                    {t("account.info.phone")}
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Input
                        type="number"
                        inputMode="numeric"
                        disabled={true}
                        className="w-full bg-gray-50 border-gray-200 pe-20 text-gray-500 h-11 cursor-not-allowed"
                        placeholder={t("login.phonePlaceholder")}
                        value={user?.phone || ""}
                      />
                      <div className="absolute end-4 top-1/2 -translate-y-1/2">
                        <Flag_AR size={20} />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleEditPhone}
                      aria-label={locale === "ar" ? "تعديل رقم الهاتف" : "edit phone number"}
                      disabled={phoneOtpMutation.isPending}
                      className="px-4 h-11 min-w-[52px] rounded-sm flex justify-center items-center cursor-pointer transition-all duration-200 bg-(--main-color) hover:bg-(--main-hover-color) text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                    >
                      {phoneOtpMutation.isPending ? <Spinner /> : <Pen size={15} />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-1.5" htmlFor="name">
                    <User size={12} className="text-(--main-color)" />
                    {t("account.info.name")}
                  </label>
                  <Input
                    id="name"
                    type="text"
                    maxLength={30}
                    className="w-full bg-white border-gray-200 h-11 focus:ring-2 focus:ring-(--main-color)/20 focus:border-(--main-color) transition-all"
                    placeholder={t("account.info.name.placeholder")}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-0.5">{t(errors.name.message as any)}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 md:col-start-1">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-1.5" htmlFor="email">
                    <Mail size={12} className="text-(--main-color)" />
                    {t("account.info.email")}
                  </label>
                  <Input
                    id="email"
                    type="text"
                    className="w-full bg-white border-gray-200 h-11 focus:ring-2 focus:ring-(--main-color)/20 focus:border-(--main-color) transition-all"
                    placeholder={t("account.info.email.placeholder")}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-0.5">{t(errors.email.message as any)}</p>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-gray-100">
                <Button
                  className="h-11 px-8 bg-(--main-color) hover:bg-(--main-hover-color) active:scale-[0.98] transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  type="submit"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? <Spinner /> : t("account.info.button")}
                </Button>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-(--main-color)/10">
                <MapPin size={15} className="text-(--main-color)" />
              </span>
              <h2 className="font-semibold text-gray-800 text-[15px]">
                {t("account.addresses.title")}
              </h2>
            </div>

            <div className="p-6 space-y-3">
              {addresses?.map((el, index) => (
                <button
                  key={index}
                  onClick={() => handleEditAddress(el)}
                  className="group cursor-pointer w-full text-start bg-gray-50 hover:bg-(--main-color)/5 border border-gray-100 hover:border-(--main-color)/30 rounded-xl p-4 flex items-center gap-4 transition-all duration-200"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 group-hover:border-(--main-color)/40 flex items-center justify-center transition-colors duration-200 shadow-sm">
                    <Home size={17} className="text-gray-400 group-hover:text-(--main-color) transition-colors duration-200" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{el.name}</p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{el.value}</p>
                  </div>
                  <Pen size={14} className="text-gray-300 group-hover:text-(--main-color) flex-shrink-0 transition-colors duration-200" />
                </button>
              ))}

              <button
                onClick={handleAddNewAddress}
                className="group cursor-pointer w-full border-2 border-dashed border-gray-200 hover:border-(--main-color)/50 rounded-xl p-4 flex items-center gap-3 text-sm text-gray-400 hover:text-(--main-color) transition-all duration-200 hover:bg-(--main-color)/3"
              >
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-gray-300 group-hover:border-(--main-color)/50 flex items-center justify-center transition-colors duration-200">
                  <Plus size={16} />
                </div>
                <span className="font-semibold">{t("account.addresses.addNew")}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      <AddressDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        mode={dialogMode}
        address={selectedAddress}
      />
      <UpdatePhoneDialog
        open={isPhoneDialogOpen}
        onOpenChange={setIsPhoneDialogOpen}
        currentPhone={user?.phone || ""}
      />
    </>
  );
}