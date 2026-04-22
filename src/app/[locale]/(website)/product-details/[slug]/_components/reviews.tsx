import SpecialHeader from "@/components/special-header";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/helper/format-date";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  RatingStatisticsType,
  ReviewType,
  RatingKey,
} from "@/lib/types/review";
import { Star, User } from "lucide-react";
import { useState } from "react";
import MakeReviewDialog from "./make-review-dialog";
import Link from "next/link";
import RenderStars from "@/helper/render-stars";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { PaginationType } from "@/lib/types/pagination";
import LoadMoreButton from "@/components/load-more-button";

type ReviewsProps = {
  productId: number;
  productSlug: string;
  ratingStatistics: RatingStatisticsType | undefined;
  reviewsData: ReviewType[] | undefined;
  pagination: PaginationType | undefined;
  onLoadMoreReviews: (url: string) => Promise<void>;
};

export default function Reviews({
  productId,
  productSlug,
  ratingStatistics,
  reviewsData,
  pagination,
  onLoadMoreReviews,
}: ReviewsProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: user } = useCurrentUser();

  const isLoading = ratingStatistics === undefined;

  return (
    <div>
      <div className="flex justify-between gap-x-5 mb-4 flex-wrap">
        <SpecialHeader size="large" title={t("reviews.title")} />
        {!isLoading &&
          (user ? (
            <Button onClick={() => setIsDialogOpen(true)}>
              {t("reviews.makeReview")}
            </Button>
          ) : (
            <Link
              className="cursor-pointer h-fit rounded-md py-2 px-4 flex justify-between items-center text-sm bg-(--main-color) text-white border border-(--main-color) hover:bg-(--main-hover-color)"
              href={`/login?redirect=/product-details/${productSlug}`}
            >
              {t("reviews.makeReview")}
            </Link>
          ))}
      </div>

      <MakeReviewDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        productId={productId}
      />
      <div className="flex flex-col lg:flex-row items-center gap-4">
        {isLoading ? (
          <>
            <div className="bg-gray-50 w-full lg:w-auto flex flex-col gap-4 rounded-lg py-10 px-30">
              <Skeleton className="h-16 w-24 mx-auto" />
              <Skeleton className="h-5 w-32 mx-auto" />
              <Skeleton className="h-4 w-24 mx-auto" />
            </div>
            <div className="flex-1 w-full">
              <ul className="flex flex-col gap-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <li
                    key={i}
                    className="flex gap-5 items-center justify-between"
                  >
                    <Skeleton className="h-4 w-15" />
                    <Skeleton className="flex-1 h-3 rounded-full" />
                    <Skeleton className="h-4 w-8" />
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <>
            <div className="bg-gray-50 w-full lg:w-auto flex flex-col gap-4 hover:bg-gray-100 rounded-lg py-10 md:px-30">
              <h6 className="font-bold text-center text-5xl sm:text-6xl">
                {ratingStatistics.averageRating.toFixed(1)}
              </h6>
              <ul className="flex gap-2 justify-center items-center">
                {RenderStars(ratingStatistics.averageRating, "large")}
              </ul>
              <p className="text-sm text-center text-[#666]">
                ({ratingStatistics.totalReviews}) {t("reviews.reviewsCount")}
              </p>
            </div>
            <div className="flex-1 w-full">
              <ul className="flex flex-col gap-6">
                {(["5", "4", "3", "2", "1"] as RatingKey[]).map((rating) => {
                  const percentage =
                    ratingStatistics.ratingDistribution[rating];

                  return (
                    <li
                      key={rating}
                      className="flex gap-5 items-center justify-between"
                    >
                      <p className="text-sm text-[#333] font-bold w-3">
                        {rating}
                        {/* {" "}
                        {rating === "1"
                          ? t("reviews.star")
                          : t("reviews.stars")} */}
                      </p>
                      <div className="flex-1 overflow-hidden relative rounded-full h-3 bg-gray-200">
                        <div
                          style={{ width: `${percentage}%` }}
                          className="absolute h-full bg-orange-500 transition-all duration-300"
                        ></div>
                      </div>
                      <span className="text-[#666] text-sm w-12 text-end">
                        {percentage}%
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </div>

      {/* Reviews List */}
      <div className="mt-12">
        {reviewsData === undefined ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-6 border border-gray-200"
              >
                <div className="flex items-start gap-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : reviewsData.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>{t("reviews.noReviews")}</p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {reviewsData.map((review, idx) => (
                <div
                  key={review.id}
                  className={`bg-white py-5 mb-0 ${idx === reviewsData.length - 1 ? "" : "border-b"}`}
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div>
                        {review.user.image ? (
                          <Avatar className="w-12 h-12">
                            <AvatarImage
                              src={review.user.image}
                              alt={review.user.name}
                            />
                          </Avatar>
                        ) : review.user.name ? (
                          <div className="h-12 w-12 rounded-full bg-(--main-light-color) flex items-center justify-center text-(--main-color) font-semibold text-lg">
                            {(() => {
                              const names = review.user.name.trim().split(" ");

                              const firstInitial = names[0]?.[0] || "";
                              const secondInitial = names[1]?.[0] || "";

                              return (
                                firstInitial + secondInitial
                              ).toUpperCase();
                            })()}
                          </div>
                        ) : (
                          <div className="h-12 w-12 rounded-full bg-(--main-light-color) flex items-center justify-center text-(--main-color) font-semibold text-lg">
                            <User />
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col-reverse sm:flex-row justify-between flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-[#333]">
                              {review.user.name ?? t("noName")}
                            </h4>
                          </div>

                          <div className="sm:flex-col flex-wrap sm:items-end flex justify-between">
                            <p className="text-[12px] text-[#666]">
                              {formatDate(review.created_at, locale)}
                            </p>
                            {review.updated_at &&
                              review.updated_at !== review.created_at && (
                                <p className="text-[12px] text-(--main-color) font-bold">
                                  {t("reviews.edited")}
                                </p>
                              )}
                          </div>
                        </div>

                        <div className="flex gap-1 mb-3">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={
                                i < review.rating
                                  ? "fill-yellow-500 text-yellow-500"
                                  : "fill-gray-200 text-gray-200"
                              }
                            />
                          ))}
                        </div>

                        <p className="text-[#666] text-sm leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {pagination && (
              <LoadMoreButton
                nextPageUrl={pagination.next}
                onLoadMore={onLoadMoreReviews}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
