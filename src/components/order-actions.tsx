import { useLocale } from "@/hooks/use-locale";
import { Button } from "./ui/button";
import { getTranslator } from "@/lib/i18n";
import { CreditCard, Delete, Download, Repeat } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { cancelOrder, getReceipt, makeReorder } from "@/lib/apis/orderClient";
import useAxios from "@/hooks/use-axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import Spinner from "./spinner";
import { queryKeys } from "@/lib/queries/queryKeys";
import { useRouter } from "next/navigation";
import RepayDialog from "./repay-dialog-component";

export default function OrderActions({
  id,
  isCanceled,
  created,
  status,
}: {
  created: string;
  id: string;
  isCanceled: boolean;
  status:
    | "all"
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "canceled";
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [reorderDialogOpen, setReorderDialogOpen] = useState(false);
  const [repayDialogOpen, setRepayDialogOpen] = useState(false);
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const router = useRouter();

  const isOlderThan72Hours = () => {
    const orderDate = new Date(created);
    const now = new Date();
    const hoursDifference =
      (now.getTime() - orderDate.getTime()) / (1000 * 60 * 60);
    return hoursDifference > 72;
  };

  const canCancelOrder =
    !isCanceled && !isOlderThan72Hours() && status === "pending";
  const canRepay = status === "pending";

  const downloadReceiptMutation = useMutation({
    mutationFn: (id: string) => getReceipt(Axios, id),
    onSuccess: (res) => {
      toast.success(t("orders.receipt.successfull"));
      const link = document.createElement("a");
      link.href = res.receipt;
      link.download = `receipt-${id}.pdf`;
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const reorderMutation = useMutation({
    mutationFn: (id: string) => makeReorder(Axios, id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart() });
      setReorderDialogOpen(false);
      router.push('/checkout')
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) => cancelOrder(Axios, id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.currentUser, "orders"],
      });
      await queryClient.invalidateQueries({ queryKey: ["order", id] });
      setCancelDialogOpen(false);
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  if (isCanceled) return;

  return (
    <>
      <div className="flex gap-2 flex-wrap">
        {/* Download receipt */}
        <Button
          disabled={downloadReceiptMutation.isPending}
          onClick={() => downloadReceiptMutation.mutate(id)}
          className="disabled:cursor-not-allowed font-bold"
        >
          {downloadReceiptMutation.isPending ? (
            <Spinner />
          ) : (
            <>
              <Download /> {t("orders.receipt")}
            </>
          )}
        </Button>

        {/* Reorder */}
        <Button
          onClick={() => setReorderDialogOpen(true)}
          className="bg-green-600 border-green-600 hover:bg-green-700 disabled:cursor-not-allowed font-bold"
        >
          <Repeat /> {t("orders.reorder")}
        </Button>

        {/* Cancel */}
        {canCancelOrder && (
          <Button
            onClick={() => setCancelDialogOpen(true)}
            className="bg-red-600 border-red-600 hover:bg-red-700 disabled:cursor-not-allowed font-bold"
          >
            <Delete /> {t("orders.cancel")}
          </Button>
        )}

        {/* Repay */}
        {canRepay && (
          <Button
            onClick={() => setRepayDialogOpen(true)}
            className="bg-primary border-primary hover:bg-primary disabled:cursor-not-allowed font-bold"
          >
            <CreditCard /> {t("orders.repay")}
          </Button>
        )}
      </div>

      {/* Cancel Order Dialog */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("orders.cancel_dialog.title")}</DialogTitle>
            <DialogDescription>
              {t("orders.cancel_dialog.description")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCancelDialogOpen(false)}
            >
              {t("orders.cancel_dialog.no")}
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700 disabled:cursor-not-allowed border-red-600"
              onClick={() => cancelMutation.mutate(id)}
              disabled={cancelMutation.isPending}
            >
              {cancelMutation.isPending ? (
                <Spinner />
              ) : (
                t("orders.cancel_dialog.yes")
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reorder Dialog */}
      <Dialog open={reorderDialogOpen} onOpenChange={setReorderDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("orders.reorder_dialog.title")}</DialogTitle>
            <DialogDescription>
              {t("orders.reorder_dialog.description")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setReorderDialogOpen(false)}
            >
              {t("orders.reorder_dialog.no")}
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 disabled:cursor-not-allowed border-green-600"
              onClick={() => reorderMutation.mutate(id)}
              disabled={reorderMutation.isPending}
            >
              {reorderMutation.isPending ? (
                <Spinner />
              ) : (
                t("orders.reorder_dialog.yes")
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Repay Dialog */}
      <RepayDialog
        id={id}
        open={repayDialogOpen}
        onOpenChange={setRepayDialogOpen}
      />
    </>
  );
}
