import { PaginationType } from "./pagination"

export interface ReviewType {
  id: number
  rating: number
  comment: string
  user: {
    id: number
    name: string
    image: string
  }
  created_at: string
  updated_at: string
}

export interface ReviewRes {
  reviews: ReviewType[]
  links: PaginationType
}

export type RatingKey = "1" | "2" | "3" | "4" | "5"

export interface RatingStatisticsType {
  totalReviews: number
  averageRating: number
  ratingDistribution: Record<RatingKey, number>
}