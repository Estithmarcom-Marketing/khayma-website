"use client"

import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"
import { ChevronDown, SlidersHorizontal, X } from "lucide-react"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { ColorType } from "@/lib/types/color"
import { CategoryType } from "@/lib/types/category"
import { RenderElementLocale } from "@/helper/render-element-locale"
import { BrandType } from "@/lib/types/brand"
import { useSearchParams } from "next/navigation"

interface FiltersProps {
  isDrawer?: boolean
  colors: ColorType[]
  categories: CategoryType[]
  brands: BrandType[]
  closeDrawer?: any
}

export default function Filters({
  isDrawer = false,
  colors,
  categories,
  brands,
  closeDrawer
}: FiltersProps) {
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [selectedCategories, setSelectedCategories] = useState<number[]>([])
  const [selectedSubcategories, setSelectedSubcategories] = useState<number[]>(
    [],
  )
  const [selectedBrands, setSelectedBrands] = useState<number[]>([])
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [salesOnly, setSalesOnly] = useState(false)
  const [selectedColors, setSelectedColors] = useState<number[]>([])
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const searchParams = useSearchParams()
  
  // Track previous search term to detect changes
  const prevSearchRef = useRef<string | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return

    const params = new URLSearchParams(window.location.search)
    const searchParam = params.get("search")

    // Reset filters if search term has changed
    if (prevSearchRef.current !== null && prevSearchRef.current !== searchParam) {
      clearAllFilters()
      prevSearchRef.current = searchParam
      return
    }

    // Update the ref with current search term
    prevSearchRef.current = searchParam

    const minPrice = params.get("min_price")
    const maxPrice = params.get("max_price")
    const categoriesParam = params.get("categories[]")
    const brandsParam = params.get("brands[]")
    const ratingParam = params.get("rating")
    const salesOnlyParam = params.get("has_offer")
    const colorsParam = params.get("colors[]")

    if (minPrice || maxPrice) {
      setPriceRange([
        minPrice ? parseInt(minPrice) : 0,
        maxPrice ? parseInt(maxPrice) : 5000,
      ])
    }

    if (brandsParam) {
      const brandValues = params.getAll("brands[]")
      const brandIds = brandValues
        .map((v) => parseInt(v, 10))
        .filter((v) => !isNaN(v))

      setSelectedBrands(brandIds)
    }

    if (ratingParam) {
      setRating(parseInt(ratingParam))
    }

    if (salesOnlyParam === "true" || salesOnlyParam === "1") {
      setSalesOnly(true)
    }

    if (colorsParam) {
      const colorValues = params.getAll("colors[]")
      const colorIds = colorValues
        .map((v) => parseInt(v, 10))
        .filter((v) => !isNaN(v))

      setSelectedColors(colorIds)
    }

    if (categoriesParam) {
      const categoryValues = params.getAll("categories[]")

      if (categoryValues.length > 0) {
        const allIds: number[] = []

        categoryValues.forEach((val) => {
          const num = parseInt(val, 10)
          if (!isNaN(num)) {
            allIds.push(num)
          }
        })

        const categoryIds: number[] = []
        const subcategoryIds: number[] = []

        allIds.forEach((id) => {
          const isCategory = categories.some((cat) => cat.id === id)
          if (isCategory) {
            categoryIds.push(id)
          } else {
            const parent = categories.find((cat) =>
              cat.children.some((sub) => sub.id === id),
            )
            if (parent) {
              subcategoryIds.push(id)
            }
          }
        })

        setSelectedCategories(categoryIds)
        setSelectedSubcategories(subcategoryIds)
      }
    }
  }, [categories, searchParams])

  const handleCategoryToggle = (categoryId: number) => {
    const category = categories.find((cat) => cat.id === categoryId)
    if (!category) return

    const subcategoryIds = category.children.map((sub) => sub.id)

    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories((prev) => prev.filter((id) => id !== categoryId))
      setSelectedSubcategories((prev) =>
        prev.filter((id) => !subcategoryIds.includes(id)),
      )
    } else {
      setSelectedCategories((prev) => [...prev, categoryId])
      setSelectedSubcategories((prev) => {
        const newSubcategories = subcategoryIds.filter(
          (id) => !prev.includes(id),
        )
        return [...prev, ...newSubcategories]
      })
    }
  }

  const handleSubcategoryToggle = (
    subcategoryId: number,
    categoryId: number,
  ) => {
    const category = categories.find((cat) => cat.id === categoryId)
    if (!category) return

    const subcategoryIds = category.children.map((sub) => sub.id)

    if (selectedSubcategories.includes(subcategoryId)) {
      setSelectedSubcategories((prev) =>
        prev.filter((id) => id !== subcategoryId),
      )
      setSelectedCategories((prev) => prev.filter((id) => id !== categoryId))
    } else {
      setSelectedSubcategories((prev) => [...prev, subcategoryId])

      const allSubcategoriesSelected = subcategoryIds.every(
        (id) => id === subcategoryId || selectedSubcategories.includes(id),
      )
      if (
        allSubcategoriesSelected &&
        !selectedCategories.includes(categoryId)
      ) {
        setSelectedCategories((prev) => [...prev, categoryId])
      }
    }
  }

  const handleBrandToggle = (brandId: number) => {
    setSelectedBrands((prev) =>
      prev.includes(brandId)
        ? prev.filter((id) => id !== brandId)
        : [...prev, brandId],
    )
  }

  const handleColorToggle = (colorId: number) => {
    setSelectedColors((prev) =>
      prev.includes(colorId)
        ? prev.filter((c) => c !== colorId)
        : [...prev, colorId],
    )
  }

  const clearAllFilters = () => {
    setPriceRange([0, 5000])
    setSelectedCategories([])
    setSelectedSubcategories([])
    setSelectedBrands([])
    setRating(0)
    setSalesOnly(false)
    setSelectedColors([])
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (priceRange[0] > 0 || priceRange[1] < 5000) count++
    if (selectedCategories.length > 0) count++
    if (selectedBrands.length > 0) count++
    if (rating > 0) count++
    if (salesOnly) count++
    if (selectedColors.length > 0) count++
    return count
  }

  const applyFilters = () => {
    if (typeof window === "undefined") return

    const params = new URLSearchParams(window.location.search)
    
    const searchParam = params.get("search")
    
    const newParams = new URLSearchParams()
    
    if (searchParam) {
      newParams.append("search", searchParam)
    }

    // Add filter params
    if (priceRange[0] > 0) newParams.append("min_price", priceRange[0].toString())
    if (priceRange[1] < 5000) newParams.append("max_price", priceRange[1].toString())

    const allCategories = [...selectedCategories, ...selectedSubcategories]
    if (allCategories.length > 0) {
      allCategories.forEach((id) => {
        newParams.append("categories[]", id.toString())
      })
    }

    if (selectedBrands.length > 0) {
      selectedBrands.forEach((id) => {
        newParams.append("brands[]", id.toString())
      })
    }

    if (rating > 0) {
      newParams.append("rating", rating.toString())
    }

    if (salesOnly) {
      newParams.append("has_offer", "1")
    }

    if (selectedColors.length > 0) {
      selectedColors.forEach((id) => {
        newParams.append("colors[]", id.toString())
      })
    }

    const queryString = newParams.toString()
    console.log(`?${queryString}`)

    window.history.pushState({}, "", `?${queryString}`)
    if (isDrawer) {
      closeDrawer(false)
    }
    window.scrollTo(0, 0)
  }

  const activeFiltersCount = getActiveFiltersCount()

  return (
    <div
      className={`${isDrawer ? "w-full" : "w-72"} pb-5 rounded-sm shadow-sm`}
    >
      {/* Header */}
      <div>
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-gray-700" />
            <h2 className="text-base font-semibold text-gray-900">
              {t("filters.title")}
            </h2>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-medium bg-(--main-light-color) text-(--main-color) rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-gray-600 cursor-pointer hover:text-gray-900 font-medium flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              {t("filters.clear")}
            </button>
          )}
        </div>

        <div className="p-4 space-y-6">
          {/* Price Range */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-gray-900">
              {t("filters.priceRange")}
            </h3>
            <div className="pt-2">
              <Slider
                dir={locale === "ar" ? "rtl" : "ltr"}
                min={0}
                max={5000}
                step={50}
                value={priceRange}
                onValueChange={setPriceRange}
                className="w-full"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="text-[12px] text-gray-900">
                  {priceRange[0]} {t("currency")}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[12px] text-gray-900">
                  {priceRange[1]} {t("currency")}
                </span>
              </div>
            </div>
          </div>

          {categories.length > 0 && (
            <div className="border-t pt-6">
              {/* Categories */}
              <Collapsible defaultOpen className="group/collapsible">
                <CollapsibleTrigger className="flex items-center justify-between w-full font-semibold text-sm cursor-pointer hover:bg-gray-50 p-2 rounded-sm transition-colors">
                  <span>{t("filters.categories")}</span>
                  <ChevronDown className="h-4 w-4 text-gray-600 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-3 space-y-2">
                  {categories.map((category) => {
                    const hasSubcategories =
                      category.children && category.children.length > 0

                    return hasSubcategories ? (
                      <Collapsible
                        key={category.id}
                        className="group/subcollapsible"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 p-1 rounded hover:bg-gray-50 transition-colors">
                            <Checkbox
                              id={`category-${category.id}`}
                              checked={selectedCategories.includes(category.id)}
                              onCheckedChange={() =>
                                handleCategoryToggle(category.id)
                              }
                            />
                            <CollapsibleTrigger className="flex items-center flex-1 justify-between text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                              <label className="cursor-pointer">
                                {RenderElementLocale("name", locale, category)}
                              </label>
                              <ChevronDown className="h-3.5 w-3.5 text-gray-500 transition-transform duration-200 group-data-[state=open]/subcollapsible:rotate-180" />
                            </CollapsibleTrigger>
                          </div>
                          <CollapsibleContent className="ms-6 space-y-1.5 border-s-2 border-gray-100 ps-3">
                            {category.children.map((sub) => (
                              <div
                                key={sub.id}
                                className="flex items-center gap-2 p-1 rounded hover:bg-gray-50 transition-colors"
                              >
                                <Checkbox
                                  id={`subcategory-${sub.id}`}
                                  checked={selectedSubcategories.includes(
                                    sub.id,
                                  )}
                                  onCheckedChange={() =>
                                    handleSubcategoryToggle(sub.id, category.id)
                                  }
                                />
                                <label
                                  htmlFor={`subcategory-${sub.id}`}
                                  className="text-[12px] flex-1 text-gray-600 hover:text-gray-900 cursor-pointer"
                                >
                                  {RenderElementLocale("name", locale, sub)}
                                </label>
                              </div>
                            ))}
                          </CollapsibleContent>
                        </div>
                      </Collapsible>
                    ) : (
                      <div
                        key={category.id}
                        className="flex items-center gap-2 p-1 rounded hover:bg-gray-50 transition-colors"
                      >
                        <Checkbox
                          id={`category-${category.id}`}
                          checked={selectedCategories.includes(category.id)}
                          onCheckedChange={() =>
                            handleCategoryToggle(category.id)
                          }
                        />
                        <label
                          htmlFor={`category-${category.id}`}
                          className="text-sm text-gray-700 hover:text-gray-900 cursor-pointer flex-1"
                        >
                          {RenderElementLocale("name", locale, category)}
                        </label>
                      </div>
                    )
                  })}
                </CollapsibleContent>
              </Collapsible>
            </div>
          )}

          {brands.length > 0 && (
            <div className="border-t pt-6">
              {/* Brands */}
              <Collapsible defaultOpen className="group/collapsible">
                <CollapsibleTrigger className="flex items-center justify-between w-full font-semibold text-sm cursor-pointer hover:bg-gray-50 p-2 rounded-sm transition-colors">
                  <span>{t("filters.brands")}</span>
                  <ChevronDown className="h-4 w-4 text-gray-600 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-3 space-y-2">
                  {brands.map((brand) => (
                    <div
                      key={brand.id}
                      className="flex items-center gap-2 p-1 rounded hover:bg-gray-50 transition-colors"
                    >
                      <Checkbox
                        id={`brand-${brand.id}`}
                        checked={selectedBrands.includes(brand.id)}
                        onCheckedChange={() => handleBrandToggle(brand.id)}
                      />
                      <label
                        htmlFor={`brand-${brand.id}`}
                        className="text-sm text-gray-700 hover:text-gray-900 cursor-pointer flex-1"
                      >
                        {RenderElementLocale("name", locale, brand)}
                      </label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </div>
          )}

          <div className="border-t pt-6">
            {/* Rating */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-gray-900">
                {t("filters.minimumRating")}
              </h3>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(rating === star ? 0 : star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="focus:outline-none cursor-pointer"
                  >
                    <svg
                      className={`w-6 h-6 transition-colors ${
                        star <= (hoveredRating || rating)
                          ? "fill-yellow-500 text-yellow-500"
                          : "fill-gray-200 text-gray-200 hover:fill-gray-300"
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-xs text-gray-600">
                  {rating}{" "}
                  {rating > 1
                    ? t("filters.starsAndAbovePlural")
                    : t("filters.starsAndAbove")}
                </p>
              )}
            </div>
          </div>

          {colors.length > 0 && (
            <div className="border-t pt-6">
              {/* Colors */}
              <div className="space-y-3">
                <h3 className="font-semibold text-sm text-gray-900">
                  {t("filters.colors")}
                </h3>
                <div className="flex gap-4 flex-wrap">
                  {colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => handleColorToggle(color.id)}
                      className={`w-8 h-8 cursor-pointer rounded-full border-2 ${
                        selectedColors.includes(color.id)
                          ? "border-gray-900 ring-2 ring-gray-400 ring-offset-2"
                          : "border-gray-200"
                      }`}
                      style={{ backgroundColor: color.code }}
                      title={RenderElementLocale("name", locale, color)}
                      aria-label={RenderElementLocale("name", locale, color)}
                    >
                      {selectedColors.includes(color.id) && (
                        <svg
                          className="w-4 h-4 text-white mx-auto drop-shadow-lg"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="border-t pt-6">
            {/* Sales Only */}
            <div className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 transition-colors">
              <Checkbox
                id="sales-only"
                checked={salesOnly}
                onCheckedChange={(checked) => setSalesOnly(checked as boolean)}
              />
              <label
                htmlFor="sales-only"
                className="text-sm font-medium text-gray-700 cursor-pointer flex-1"
              >
                {t("filters.salesOnly")}
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="px-6">
        <Button
          onClick={applyFilters}
          className="w-full h-11 font-semibold shadow-sm"
          size="lg"
        >
          {t("filters.applyFilters")}
        </Button>
      </div>
    </div>
  )
}