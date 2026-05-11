import { fetcher } from "../fetch-server";
import { ReviewType } from "../types/review";

export async function getHomeReviews(): Promise<ReviewType[]> {
  const res = await fetcher<any>("/home/reviews", {
    next: {
      revalidate: 60,
      tags: ["home-reviews"],
    },
  });
  return res.data.reviews;
}
