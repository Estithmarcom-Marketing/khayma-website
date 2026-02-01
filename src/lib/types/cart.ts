import { imagesType } from "./product";
import { ProductVariationType } from "./product-variation";

export interface CartItemType {
  id: number;
  quantity: number;
  product_variation: ProductVariationType;
  product: {
    name_ar: string;
    name_en: string;
    slug_ar: string;
    slug_en: string;
    images: imagesType[];
  };
}
