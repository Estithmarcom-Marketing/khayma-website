import { BrandType } from "./brand";
import { CategoryType } from "./category";
import { MetaType, PaginationType } from "./pagination";
import { ProductVariationType } from "./product-variation";

export interface imagesType {
  name: string;
  url: string;
}

export interface ProductType {
  id: number;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  created_at: string;
  updated_at: string;
  brand: BrandType;
  category: CategoryType;
  is_published: boolean;
  meta_title_ar: string;
  meta_title_en: string;
  meta_description_ar: string;
  meta_description_en: string;
  slug_ar: string;
  slug_en: string;
  images: imagesType[];
  is_favourite: boolean;
  is_in_cart: boolean;
  rating: {
    average: number;
    count: number;
  };
  price: number;
  offer: number;
  variations: ProductVariationType[];
}

export interface ProductRes {
  products: ProductType[];
  links: PaginationType;
  meta: MetaType;
}

export interface ProductSiteMap {
  id: number
  slug_en: string
  slug_ar: string
  meta_title_en: string
  meta_title_ar: string
  meta_description_en: string
  meta_description_ar: string
}
