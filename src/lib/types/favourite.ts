import { PaginationType } from "./pagination";
import { imagesType } from "./product";

export interface FavoriteType {
  id: number;
  product: {
    id: number;
    name_ar: string;
    name_en: string;
    description_ar: string;
    description_en: string;
    slug_ar: string;
    images: imagesType[]
    slug_en: string;
    is_published: boolean;
    rating: {
      average: number;
      count: number;
    };
  };
}

export interface FavoriteRes {
  favourites: FavoriteType[]
  links: PaginationType
  meta: {
    total: number
  }
}
