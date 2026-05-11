import { AxiosInstance } from "axios";
import { RatingStatisticsType, ReviewRes, ReviewType } from "../types/review";
import { ReviewFormValues } from "../schemas/review.schema";

export async function getReviews(axiosInstance: AxiosInstance, id: number): Promise<ReviewRes>{
  const res =  await axiosInstance.get(`/reviews/products/${id}`);
  return res.data.data
}

export async function getRatingStatistics(axiosInstance: AxiosInstance, id: number): Promise<RatingStatisticsType>{
  const res =  await axiosInstance.get(`/reviews/statistics/${id}`);
  return res.data.data.statistics
}

export async function makeReview(axiosInstance: AxiosInstance, values: ReviewFormValues): Promise<void>{
  const res =  await axiosInstance.post(`/reviews`, values);
  return res.data.data.statistics
}

export async function getHomeReviewsClient(
  axiosInstance: AxiosInstance,
): Promise<ReviewType[]> {
  const res = await axiosInstance.get(`/home/reviews`);
  return res.data.data.reviews;
}