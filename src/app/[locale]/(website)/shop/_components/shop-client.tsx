"use client";
import SingleProduct from "@/components/single-product";
import SpecialHeader from "@/components/special-header";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMemo, useState, useEffect, useRef } from "react";
import { ListFilter } from "lucide-react";
import Filters from "@/components/filters";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import useAxios from "@/hooks/use-axios";
import { useQuery } from "@tanstack/react-query";
import { getColors } from "@/lib/apis/colors";
import { getCategories } from "@/lib/apis/categoryClient";
import Skeleton from "react-loading-skeleton";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { getFilteredProductsClient } from "@/lib/apis/productsClient";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import { getBrands } from "@/lib/apis/brand";
import { ProductType } from "@/lib/types/product";
import { PaginationType } from "@/lib/types/pagination";
import Pagination from "@/components/pagination";
import { useIsMobile } from "@/hooks/use-mobile";

export default function ShopClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const Axios = useAxios();
  const search = searchParams.get("search");
  const sortBy = searchParams.get("sort_by");
  const orderBy = searchParams.get("order_by");
  const currentPage = parseInt(searchParams.get("page") || "1");
  const isMobile = useIsMobile();

  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<number[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<number[]>([]);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [salesOnly, setSalesOnly] = useState(false);
  const [selectedColors, setSelectedColors] = useState<number[]>([]);

  const prevSearchRef = useRef<string | null>(null);

  const sortType = useMemo(() => {
    if (sortBy === "price" && orderBy === "desc") return "highest";
    if (sortBy === "price" && orderBy === "asc") return "lowest";
    if (orderBy === "asc" && !sortBy) return "oldest";
    return "latest";
  }, [sortBy, orderBy]);

  const ALLOWED_PARAMS = [
    "min_price",
    "max_price",
    "categories[]",
    "brands[]",
    "rating",
    "has_offer",
    "colors[]",
    "search",
    "order_by",
    "sort_by",
    "page",
  ] as const;

  const filterParams = useMemo(() => {
    const params = new URLSearchParams();

    searchParams.forEach((value, key) => {
      if (ALLOWED_PARAMS.includes(key as any)) {
        params.append(key, value);
      }
    });

    return params.toString() ? `?${params.toString()}` : null;
  }, [searchParams]);

  const sortOptions = [
    { value: "latest", label: t("shop.sortLatest") },
    { value: "oldest", label: t("shop.sortOldest") },
    { value: "highest", label: t("shop.sortHighestPrice") },
    { value: "lowest", label: t("shop.sortLowestPrice") },
  ];

  useEffect(() => {
    if (!isMobile && openDrawer) {
      setOpenDrawer(false);
    }
  }, [isMobile, openDrawer]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search");

    if (prevSearchRef.current !== null && prevSearchRef.current !== searchParam) {
      clearAllFilters();
      prevSearchRef.current = searchParam;
      return;
    }

    prevSearchRef.current = searchParam;

    const minPrice = params.get("min_price");
    const maxPrice = params.get("max_price");
    const categoriesParam = params.get("categories[]");
    const brandsParam = params.get("brands[]");
    const ratingParam = params.get("rating");
    const salesOnlyParam = params.get("has_offer");
    const colorsParam = params.get("colors[]");

    if (minPrice || maxPrice) {
      setPriceRange([
        minPrice ? parseInt(minPrice) : 0,
        maxPrice ? parseInt(maxPrice) : 5000,
      ]);
    }

    if (brandsParam) {
      const brandValues = params.getAll("brands[]");
      const brandIds = brandValues
        .map((v) => parseInt(v, 10))
        .filter((v) => !isNaN(v));

      setSelectedBrands(brandIds);
    }

    if (ratingParam) {
      setRating(parseInt(ratingParam));
    }

    if (salesOnlyParam === "true" || salesOnlyParam === "1") {
      setSalesOnly(true);
    }

    if (colorsParam) {
      const colorValues = params.getAll("colors[]");
      const colorIds = colorValues
        .map((v) => parseInt(v, 10))
        .filter((v) => !isNaN(v));

      setSelectedColors(colorIds);
    }

    if (categoriesParam) {
      const categoryValues = params.getAll("categories[]");

      if (categoryValues.length > 0) {
        const allIds: number[] = [];

        categoryValues.forEach((val) => {
          const num = parseInt(val, 10);
          if (!isNaN(num)) {
            allIds.push(num);
          }
        });

        setSelectedCategories(allIds);
        setSelectedSubcategories(allIds);
      }
    }
  }, [searchParams]);

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(Axios),
    retry: false,
  });

  useEffect(() => {
    if (!categories) return;

    const params = new URLSearchParams(window.location.search);
    const categoriesParam = params.get("categories[]");

    if (categoriesParam) {
      const categoryValues = params.getAll("categories[]");
      const allIds = categoryValues
        .map((v) => parseInt(v, 10))
        .filter((v) => !isNaN(v));

      const categoryIds: number[] = [];
      const subcategoryIds: number[] = [];

      allIds.forEach((id) => {
        const isCategory = categories.some((cat) => cat.id === id);
        if (isCategory) {
          categoryIds.push(id);
        } else {
          const parent = categories.find((cat) =>
            cat.children.some((sub) => sub.id === id)
          );
          if (parent) {
            subcategoryIds.push(id);
          }
        }
      });

      setSelectedCategories(categoryIds);
      setSelectedSubcategories(subcategoryIds);
    }
  }, [categories]);

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("sort_by");
    params.delete("order_by");

    if (value === "latest") {
    } else if (value === "oldest") {
      params.set("order_by", "asc");
    } else if (value === "highest") {
      params.set("sort_by", "price");
      params.set("order_by", "desc");
    } else if (value === "lowest") {
      params.set("sort_by", "price");
      params.set("order_by", "asc");
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  const { data: colors } = useQuery({
    queryKey: ["colors"],
    queryFn: () => getColors(Axios),
    retry: false,
  });

  const { data: brands } = useQuery({
    queryKey: ["brands"],
    queryFn: () => getBrands(Axios),
    retry: false,
  });

  const { data: productsRes, isLoading: isLoadingProducts } = useQuery({
    queryKey: ["products", filterParams],
    queryFn: async () => getFilteredProductsClient(Axios, filterParams),
  });

  const clearAllFilters = () => {
    setPriceRange([0, 5000]);
    setSelectedCategories([]);
    setSelectedSubcategories([]);
    setSelectedBrands([]);
    setRating(0);
    setSalesOnly(false);
    setSelectedColors([]);
  };

  const applyFilters = () => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search");
    const newParams = new URLSearchParams();

    if (searchParam) {
      newParams.append("search", searchParam);
    }

    if (priceRange[0] > 0) newParams.append("min_price", priceRange[0].toString());
    if (priceRange[1] < 5000) newParams.append("max_price", priceRange[1].toString());

    const allCategories = [...selectedCategories, ...selectedSubcategories];
    if (allCategories.length > 0) {
      allCategories.forEach((id) => {
        newParams.append("categories[]", id.toString());
      });
    }

    if (selectedBrands.length > 0) {
      selectedBrands.forEach((id) => {
        newParams.append("brands[]", id.toString());
      });
    }

    if (rating > 0) {
      newParams.append("rating", rating.toString());
    }

    if (salesOnly) {
      newParams.append("has_offer", "1");
    }

    if (selectedColors.length > 0) {
      selectedColors.forEach((id) => {
        newParams.append("colors[]", id.toString());
      });
    }

    const queryString = newParams.toString();
    window.history.pushState({}, "", `?${queryString}`);
    window.scrollTo(0, 0);
  };

  const products: ProductType[] | undefined = productsRes?.products;
  const paginationLinks: PaginationType | undefined = productsRes?.links;

  const filterProps = {
    colors: colors || [],
    categories: categories || [],
    brands: brands || [],
    priceRange,
    setPriceRange,
    selectedCategories,
    setSelectedCategories,
    selectedSubcategories,
    setSelectedSubcategories,
    selectedBrands,
    setSelectedBrands,
    rating,
    setRating,
    hoveredRating,
    setHoveredRating,
    salesOnly,
    setSalesOnly,
    selectedColors,
    setSelectedColors,
    clearAllFilters,
    applyFilters,
  };

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("shop.title")} />
      {search && (
        <p className="text-[12px]">
          {t("search.resultsFor")}
          <span className="font-bold text-(--main-color)">"{search}"</span>
        </p>
      )}
      <div className="flex flex-wrap gap-2 items-center justify-end">
        <Drawer open={openDrawer} onOpenChange={setOpenDrawer}>
          <DrawerTrigger className="text-[12px] text-[#666] sm:hidden group px-4 py-2 border cursor-pointer hover:bg-black hover:text-white duration-300 rounded-sm flex gap-2 items-center">
            <ListFilter size={14} />
            <span>{t("filters.title")}</span>
          </DrawerTrigger>
          <DrawerContent className="h-[90vh]">
            <DrawerHeader className="sr-only">
              <DrawerTitle>{t("filters.header")}</DrawerTitle>
              <DrawerDescription>{t("filters.description")}</DrawerDescription>
            </DrawerHeader>
            <div className="overflow-y-auto h-full">
              {!categories || !colors || !brands ? (
                <Skeleton className="w-full! h-full!" />
              ) : (
                <Filters
                  {...filterProps}
                  isDrawer
                  closeDrawer={() => setOpenDrawer(false)}
                />
              )}
            </div>
          </DrawerContent>
        </Drawer>
        <Select value={sortType} onValueChange={handleSortChange}>
          <SelectTrigger
            dir={locale === "ar" ? "rtl" : "ltr"}
            aria-label={locale === "ar" ? "ترتيب حسب" : "sort by"}
            className="w-60 truncate cursor-pointer text-[12px] bg-white shadow-none focus-visible:ring-0 outline:none text-[#666]"
          >
            <div className="flex gap-2 items-center">
              <ListFilter className="text-(--main-color)" />
              <div className="flex items-center gap-1">
                <p>{t("shop.sortTitle")}:</p>
                <SelectValue />
              </div>
            </div>
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="text-[#666] cursor-pointer text-[12px]"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex mt-5 gap-6">
        <div className="hidden sm:block">
          {!categories || !colors || !brands ? (
            <Skeleton className="w-72! h-full!" />
          ) : (
            <Filters {...filterProps} />
          )}
        </div>
        <div className="flex-1">
          {isLoadingProducts ? (
            <div className="special-grid">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i}>
                  <SingleProductSkeleton />
                </div>
              ))}
            </div>
          ) : products?.length !== 0 ? (
            <>
              <div className="special-grid">
                {products?.map((product) => (
                  <SingleProduct
                    key={product.id}
                    product={product}
                    invalidate={["products", filterParams]}
                  />
                ))}
              </div>
              {paginationLinks && (
                <Pagination links={paginationLinks} currentPage={currentPage} />
              )}
            </>
          ) : (
            <p className="text-center mt-10 text-[#666] text-sm">
              {t("shop.noProducts")}
            </p>
          )}
        </div>
      </div>
    </>
  );
}