import { Star, StarHalf } from "lucide-react";

export default function RenderStars(rating: number, size: "small" | "large") {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const stars = [];

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <li key={`full-${i}`}>
        <Star size={size === "large" ? 18 : 12} className="fill-yellow-500 text-yellow-500" />
      </li>,
    );
  }

  if (hasHalfStar) {
    stars.push(
      <li key="half">
        <StarHalf size={size === "large" ? 18 : 12} className={`fill-yellow-500 text-yellow-500`} />
      </li>,
    );
  }

  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <li key={`empty-${i}`}>
        <Star size={size === "large" ? 18 : 12} className="text-yellow-500" />
      </li>,
    );
  }

  return stars;
}
