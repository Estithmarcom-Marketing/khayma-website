export interface subCategoryType {
  id: number
  name_ar: string
  name_en: string
  slug_ar: string
  slug_en: string
  description_ar: string
  description_en: string
  image: string
  created_at: string
  updated_at: string
}

export interface CategoryType {
  id: number
  name_ar: string
  name_en: string
  slug_ar: string
  slug_en: string
  description_ar: string
  description_en: string
  image: string
  children: subCategoryType[]
  created_at: string
  updated_at: string
}