"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import useAxios from "@/hooks/use-axios"
import { toast } from "sonner"
import Spinner from "@/components/spinner"
import { getCities } from "@/lib/apis/city"
import { createAddress, deleteAddress, updateAddress } from "@/lib/apis/address"
import { RenderElementLocale } from "@/helper/render-element-locale"
import { AddressType } from "@/lib/types/address"
import { useEffect } from "react"
import { AddressFormData, addressSchema } from "@/lib/schemas/address.schema"

interface AddressDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: "create" | "edit"
  address?: AddressType
}

export default function AddressDialog({
  open,
  onOpenChange,
  mode,
  address,
}: AddressDialogProps) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const Axios = useAxios()
  const queryClient = useQueryClient()

  const { data: cities, isLoading: isLoadingCities } = useQuery({
    queryKey: ["cities"],
    queryFn: () => getCities(Axios),
    staleTime: 5 * 60 * 1000,
  })

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      name: "",
      value: "",
      city_id: 0,
    },
  })

  useEffect(() => {
    if (open && address) {
      reset({
        name: address.name || "",
        value: address.value || "",
        city_id: address.city.id || 0,
      })
    } else if (open && !address) {
      reset({
        name: "",
        value: "",
        city_id: 0,
      })
    }
  }, [open, address, reset])

  const saveAddressMutation = useMutation({
    mutationFn: async (values: AddressFormData) => {
      if (mode === "create") {
        return createAddress(Axios, values)
      } else {
        return updateAddress(Axios, address!.id, values)
      }
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"))
    },
    onSuccess: () => {
      toast.success(
        t(
          mode === "create" ? "address.createSuccess" : "address.updateSuccess",
        ),
      )
      queryClient.invalidateQueries({ queryKey: ["currentUser", "addresses"] })
      onOpenChange(false)
      reset()
    },
  })

  const deleteAddressMutation = useMutation({
    mutationFn: async (id: number) => deleteAddress(Axios, id),
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"))
    },
    onSuccess: () => {
      toast.success(t("address.deleteSuccess"))
      queryClient.invalidateQueries({ queryKey: ["currentUser", "addresses"] })
      onOpenChange(false)
      reset()
    },
  })

  const onSubmit = (values: AddressFormData) => {
    saveAddressMutation.mutate(values)
  }

  const handleDelete = () => {
    if (address?.id) {
      deleteAddressMutation.mutate(address.id)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={locale === "ar" ? "rtl" : "ltr"}
        className="sm:max-w-106.25"
      >
        <DialogHeader>
          <DialogTitle>
            {t(mode === "create" ? "address.create" : "address.edit")}
          </DialogTitle>
          <DialogDescription>
            {t(
              mode === "create"
                ? "address.createDescription"
                : "address.editDescription",
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-[#818181] mb-2 block">
              {t("address.name")}
            </label>
            <Input
              {...register("name")}
              placeholder={t("address.namePlaceholder")}
              className="w-full"
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">
                {t(errors.name.message as any)}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm text-[#818181] mb-2 block">
              {t("address.city")}
            </label>
            <Controller
              name="city_id"
              control={control}
              render={({ field }) => (
                <Select
                  dir={locale === "ar" ? "rtl" : "ltr"}
                  onValueChange={(value) => field.onChange(Number(value))}
                  value={field.value?.toString()}
                  disabled={isLoadingCities}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem disabled value="0">
                      {t("address.cityPlaceholder")}
                    </SelectItem>
                    {cities?.map((city: any) => (
                      <SelectItem key={city.id} value={city.id.toString()}>
                        {RenderElementLocale("name", locale, city)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.city_id && (
              <p className="text-xs text-red-500 mt-1">
                {t(errors.city_id.message as any)}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm text-[#818181] mb-2 block">
              {t("address.value")}
            </label>
            <Input
              {...register("value")}
              placeholder={t("address.valuePlaceholder")}
              className="w-full"
            />
            {errors.value && (
              <p className="text-xs text-red-500 mt-1">
                {t(errors.value.message as any)}
              </p>
            )}
          </div>

          <div className="flex gap-2 justify-end pt-4">
            {mode === "edit" && (
              <Button
                onClick={handleDelete}
                disabled={deleteAddressMutation.isPending}
                className="min-w-25 bg-white border hover:text-white border-red-600 hover:bg-red-600 text-red-600"
              >
                {deleteAddressMutation.isPending ? (
                  <Spinner />
                ) : (
                  t("address.delete")
                )}
              </Button>
            )}
            <Button
              onClick={handleSubmit(onSubmit)}
              disabled={saveAddressMutation.isPending}
              className="min-w-25"
            >
              {saveAddressMutation.isPending ? <Spinner /> : t("address.save")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}