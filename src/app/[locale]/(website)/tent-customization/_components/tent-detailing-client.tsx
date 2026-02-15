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
import { useState, useRef, useEffect } from "react";
import { X, Upload } from "lucide-react";
import Image from "next/image";
import { requestTentDetailing } from "@/lib/apis/tent-detailing";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/spinner";
import truncateText from "@/helper/truncate-text";
import { toast } from "sonner";
import {
  TentDetailingFormData,
  tentDetailingSchema,
} from "@/lib/schemas/tent-detailing.schema";
import TentDetailingSkeleton from "./tent-detailling-skeleton";

export default function TentDetailingClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const code = process.env.NEXT_PUBLIC_CODE;
  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const Axios = useAxios();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<TentDetailingFormData>({
    resolver: zodResolver(tentDetailingSchema),
    defaultValues: {
      phone: user?.phone || "",
      user_name: "",
      description: "",
      size: "",
      images: [],
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        phone: user.phone || "",
        user_name: user.name || "",
      });
    }
  }, [user, reset]);

  const mutation = useMutation({
    mutationFn: (data: TentDetailingFormData) =>
      requestTentDetailing(Axios, data),
    onSuccess: () => {
      toast.success(t("tent-detailing.successful"));
      reset();
      setUploadedFiles([]);
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"));
    },
  });

  const onSubmit = (data: TentDetailingFormData) => {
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

  const handleFileChange = (files: FileList | null) => {
    if (!files) return;

    const newFiles = Array.from(files);
    const currentFiles = watch("images") || [];
    const totalFiles = [...currentFiles, ...newFiles];

    setUploadedFiles(totalFiles);
    setValue("images", totalFiles, { shouldValidate: true });
  };

  const removeFile = (index: number) => {
    const currentFiles = watch("images") || [];
    const newFiles = currentFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
    setValue("images", newFiles, { shouldValidate: true });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  if (isUserLoading) {
    return <TentDetailingSkeleton />;
  }

  return (
    <div>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("tent-detailing.title")} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col md:flex-row gap-x-2 gap-y-4">
          <div className="md:w-1/3">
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
                value={user?.phone}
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
          </div>

          <div className="md:w-1/3">
            <label
              className="text-[#818181] mb-2 block text-sm"
              htmlFor="user_name"
            >
              {t("account.info.name")}
            </label>
            <Input
              id="user_name"
              type="text"
              className="w-full bg-white"
              placeholder={t("account.info.name.placeholder")}
              {...register("user_name")}
            />
            {errors.user_name && (
              <p className="text-[11px] text-red-500 mt-1">
                {t(errors.user_name.message as any)}
              </p>
            )}
          </div>

          <div className="md:w-1/3">
            <label className="text-[#818181] mb-2 block text-sm" htmlFor="size">
              {t("tent-detailing.dimensions")}
            </label>
            <Input
              id="size"
              type="text"
              className="w-full bg-white"
              placeholder={t("tent-detailing.dimensionsPlaceholder")}
              {...register("size")}
            />
            {errors.size && (
              <p className="text-[11px] text-red-500 mt-1">
                {t(errors.size.message as any)}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <label
            className="text-[#818181] mb-2 block text-sm"
            htmlFor="description"
          >
            {t("tent-detailing.details")}
          </label>
          <textarea
            id="description"
            className="outline-none border resize-none focus:border-(--main-color) text-sm p-4 rounded-sm w-full"
            rows={8}
            placeholder={t("tent-detailing.detailsPlaceholder")}
            {...register("description")}
          />
          {errors.description && (
            <p className="text-[11px] text-red-500 mt-1">
              {t(errors.description.message as any)}
            </p>
          )}
        </div>

        <div className="mt-4">
          <label className="text-[#818181] mb-2 block text-sm">
            {t("tent-detailing.images")}
          </label>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragging
                ? "border-(--main-color) bg-(--main-more-light-color)"
                : "border-gray-300 hover:border-gray-400"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">
              {t("tent-detailing.uploadPlaceholder")}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {t("tent-detailing.uploadHint")}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files)}
            />
          </div>
          {errors.images && (
            <p className="text-[11px] text-red-500 mt-2">
              {t(errors.images.message as any)}
            </p>
          )}

          {uploadedFiles.length > 0 && (
            <div className="mt-4 flex gap-4">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="relative group">
                  <div className="relative w-40 h-40 border rounded-lg overflow-hidden">
                    <Image
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      fill
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                      className="absolute top-1 right-1 bg-red-600 cursor-pointer hover:bg-red-700 duration-300 text-white rounded-full p-1 opacity-0 group-hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-gray-600 truncate">
                    {truncateText(file.name, 20)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="h-12 disabled:cursor-not-allowed px-10!"
          >
            {mutation.isPending ? <Spinner /> : t("tent-detailing.submit")}
          </Button>
        </div>
      </form>
    </div>
  );
}
