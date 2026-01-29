import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import useAxios from "@/hooks/use-axios"
import { useLocale } from "@/hooks/use-locale"
import { makeReview } from "@/lib/apis/reviewsClient"
import { getTranslator } from "@/lib/i18n"
import { ReviewFormValues, reviewSchema } from "@/lib/schemas/review.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Star } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

type MakeReviewDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  productId: number
}

export default function MakeReviewDialog({
  open,
  onOpenChange,
  productId,
}: MakeReviewDialogProps) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const [hoveredStar, setHoveredStar] = useState<number>(0)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      product_id: productId,
      rating: 0,
      comment: "",
    },
  })
  const Axios = useAxios()
  const queryClient = useQueryClient()
  const makeReviewMuation = useMutation({
    mutationFn: (values: ReviewFormValues) => makeReview(Axios, values),
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"))
    },
    onSuccess: () => {
      toast.success(t("reviews.dialog.success"))
      queryClient.invalidateQueries({queryKey: ["rating-statistics", productId]})
      queryClient.invalidateQueries({queryKey: ["reviews", productId]})
    }
  })

  const handleFormSubmit = async (values: ReviewFormValues) => {
    await makeReviewMuation.mutateAsync(values)
    reset()
    onOpenChange(false)
  }

  const rating = watch("rating")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-125">
        <DialogHeader>
          <DialogTitle>{t("reviews.makeReview")}</DialogTitle>
          <DialogDescription>
            {t("reviews.dialog.description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm mb-2 block font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t("reviews.dialog.rating")}
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setValue("rating", star, { shouldValidate: true })}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="cursor-pointer"
                >
                  <Star
                    size={22}
                    className={
                      star <= (hoveredStar || rating)
                        ? "fill-yellow-500 text-yellow-500"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>
            {errors.rating && (
              <p className="text-[12px] font-medium text-destructive">
                {t(errors.rating.message as any)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="comment"
              className="text-sm font-medium mb-2 block leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {t("reviews.dialog.comment")}
            </label>
            <textarea
              id="comment"
              placeholder={t("reviews.dialog.commentPlaceholder")}
              className="flex min-h-30 focus:border-(--main-color) duration-300 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-none"
              {...register("comment")}
            />
            {errors.comment && (
              <p className="text-[12px] font-medium text-destructive">
                {t(errors.comment.message as any)}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("reviews.dialog.cancel")}
            </Button>
            <Button type="submit" disabled={makeReviewMuation.isPending}>
              {makeReviewMuation.isPending
                ? t("reviews.dialog.submitting")
                : t("reviews.dialog.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}