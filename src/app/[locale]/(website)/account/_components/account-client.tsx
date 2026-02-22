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
import { Home, Pen, Plus } from "lucide-react";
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
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user, reset]);

  const mutation = useMutation({
    mutationFn: (values: ProfileFormValues) =>
      updateProfilePatch(Axios, values),
    onSuccess: () => {
      toast.success(t("account.info.updated"));
      queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const phoneOtpMutation = useMutation({
    mutationFn: () => updatePhoneOtp(Axios),
    onSuccess: () => {
      setIsPhoneDialogOpen(true);
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const onSubmit = (values: ProfileFormValues) => {
    mutation.mutate(values);
  };

  const handleAddNewAddress = () => {
    setDialogMode("create");
    setSelectedAddress(null);
    setIsDialogOpen(true);
  };

  const handleEditAddress = (address: any) => {
    setDialogMode("edit");
    setSelectedAddress(address);
    setIsDialogOpen(true);
  };

  const handleEditPhone = () => {
    phoneOtpMutation.mutate();
  };

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("account.title")} />

      {isLoadingAddresses || isLoadingUser ? (
        <Skeleton className="w-full! h-100" />
      ) : !user ? (
        <div className="flex gap-2 items-center">
          <p className="text-[#666]">{t("loginplease")}</p>
          <Link
            href={`/login?redirect=/account`}
            className="text-(--main-color) hover:underline"
          >
            {t("login.title")}
          </Link>
        </div>
      ) : (
        <>
          <section className="bg-[#F8F8F8] py-8 px-4 rounded-md">
            <h2 className="text-[#818181] font-bold mb-10">
              {t("account.info.title")}
            </h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Profile Image */}
              <div className="mb-10">
                <ProfileImage currentImage={user?.image} />
              </div>

              <div className="flex flex-col md:flex-row gap-x-2 gap-y-4">
                <div className="md:w-1/2">
                  <label
                    className="text-[#818181] mb-2 block text-sm"
                    htmlFor="phone"
                  >
                    {t("account.info.phone")}
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Input
                        type="number"
                        inputMode="numeric"
                        disabled={true}
                        className="w-full bg-white pe-20 text-[#666]"
                        placeholder={t("login.phonePlaceholder")}
                        value={user?.phone || ""}
                      />
                      <div className="absolute end-4 top-1/2 -translate-y-1/2">
                        <div className="flex gap-2 items-center">
                          <Flag_AR size={20} />
                        </div>
                      </div>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={handleEditPhone}
                        disabled={phoneOtpMutation.isPending}
                        className="px-4 h-full rounded-sm cursor-pointer duration-300 hover:bg-(--main-hover-color) bg-(--main-color) text-white disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {phoneOtpMutation.isPending ? (
                          <Spinner />
                        ) : (
                          <Pen size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <label
                    className="text-[#818181] mb-2 block text-sm"
                    htmlFor="name"
                  >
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
                    <p className="text-red-500 text-xs mt-1">
                      {t(errors.name.message as any)}
                    </p>
                  )}
                </div>
              </div>
              <div className="md:w-1/2 mt-4">
                <label
                  className="text-[#818181] mb-2 block text-sm"
                  htmlFor="email"
                >
                  {t("account.info.email")}
                </label>
                <Input
                  id="email"
                  type="text"
                  className="w-full bg-white"
                  placeholder={t("account.info.email.placeholder")}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {t(errors.email.message as any)}
                  </p>
                )}
              </div>
              <Button
                className="mt-10 h-12 disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? <Spinner /> : t("account.info.button")}
              </Button>
            </form>
          </section>

          <section className="bg-[#F8F8F8] mt-10 py-10 px-6 rounded-md">
            <h2 className="text-[#818181] font-bold mb-10">
              {t("account.addresses.title")}
            </h2>
            <div className="items-center text-[#666] gap-4">
              {addresses?.map((el, index) => (
                <button
                  className="bg-white w-full cursor-pointer border border-white text-start p-4 flex items-center gap-6 rounded-md hover:border-gray-300 transition-colors"
                  key={index}
                  onClick={() => handleEditAddress(el)}
                >
                  <div className="p-3 border border-[#666] rounded-full">
                    <Home size={25} />
                  </div>
                  <div>
                    <p className="text-[12px]">{el.name}</p>
                    <p className="text-[#B1B1B1] text-sm">{el.value}</p>
                  </div>
                </button>
              ))}
              <button
                className="cursor-pointer w-full h-21.25 border border-dashed border-black mt-4 text-start p-4 flex items-center gap-2 text-sm rounded-md hover:bg-gray-50 transition-colors"
                onClick={handleAddNewAddress}
              >
                <Plus />
                <p className="font-bold">{t("account.addresses.addNew")}</p>
              </button>
            </div>
          </section>
        </>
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
