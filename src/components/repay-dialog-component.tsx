"use client";

import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import Spinner from "./spinner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RePayFormData, rePaySchema } from "@/lib/schemas/repay.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRepay } from "@/lib/apis/orderClient";
import useAxios from "@/hooks/use-axios";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { getPaymentsMethods } from "@/lib/apis/checkout";
import { PaymentMethodsType } from "@/lib/types/checkout";
import { useEffect } from "react";
import PaymentMethodSelector from "./select-payment-component";
import { useRouter } from "next/navigation";

interface RepayDialogProps {
  id: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function RepayDialog({
  id,
  open,
  onOpenChange,
}: RepayDialogProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data: paymentMethods, isLoading: isLoadingPaymentMethods } = useQuery<
    PaymentMethodsType[]
  >({
    queryKey: ["paymentMethods"],
    queryFn: () => getPaymentsMethods(Axios),
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: open,
  });

  const { watch, setValue, handleSubmit } = useForm<RePayFormData>({
    resolver: zodResolver(rePaySchema),
    defaultValues: {
      payment_method_id: 0,
      gateway: "",
    },
  });

  const selectedPaymentMethodId = watch("payment_method_id");
  const selectedGateway = watch("gateway");

  useEffect(() => {
    if (
      paymentMethods &&
      paymentMethods.length > 0 &&
      selectedPaymentMethodId === 0
    ) {
      setValue("payment_method_id", paymentMethods[0].id);
    }
  }, [paymentMethods, selectedPaymentMethodId, setValue]);

  const repayMutation = useMutation({
    mutationFn: (values: RePayFormData) => makeRepay(Axios, values, id),
    onSuccess: async (res: any) => {
      toast.success(t("orders.repay.successful"));
      await queryClient.invalidateQueries({ queryKey: ["order", id] });
      router.replace(
        res.data.data.redirect_url ?? `/orders/${res.data.data.order.id}`,
      );
      onOpenChange(false);
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"));
    },
  });

  const onSubmit = (data: RePayFormData) => {
    repayMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("orders.repay_dialog.title")}</DialogTitle>
          <DialogDescription>
            {t("orders.repay_dialog.description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="py-2">
            {isLoadingPaymentMethods ? (
              <div className="flex justify-center py-6">
                <Spinner size={24} />
              </div>
            ) : (
              <PaymentMethodSelector
                paymentMethods={paymentMethods ?? []}
                selectedPaymentMethodId={selectedPaymentMethodId}
                selectedGateway={selectedGateway}
                onPaymentMethodChange={(id) =>
                  setValue("payment_method_id", id)
                }
                onGatewayChange={(gateway) => setValue("gateway", gateway)}
              />
            )}
          </div>

          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("orders.repay_dialog.no")}
            </Button>
            <Button
              type="submit"
              disabled={repayMutation.isPending || isLoadingPaymentMethods}
              className="bg-primary border-primary hover:bg-primary disabled:cursor-not-allowed font-bold"
            >
              {repayMutation.isPending ? (
                <Spinner />
              ) : (
                t("orders.repay_dialog.yes")
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
