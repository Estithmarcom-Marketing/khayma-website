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
import { useMemo, useState, useEffect, useRef, useCallback } from "react";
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
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getColors } from "@/lib/apis/colors";
import { getCategories } from "@/lib/apis/categoryClient";
import Skeleton from "react-loading-skeleton";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { getFilteredProductsClient } from "@/lib/apis/productsClient";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import { getBrands } from "@/lib/apis/brand";
import { ProductType } from "@/lib/types/product";
import { useIsMobile } from "@/hooks/use-mobile";
import InfiniteScroll from "@/components/infinite-scroll";

export default function ShopClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const search = searchParams.get("search");
  const sortBy = searchParams.get("sort_by");
  const orderBy = searchParams.get("order_by");
  const isMobile = useIsMobile();

  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<number[]>(
    [],
  );
  const [selectedBrands, setSelectedBrands] = useState<number[]>([]);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [salesOnly, setSalesOnly] = useState(false);
  const [selectedColors, setSelectedColors] = useState<number[]>([]);

  const [allProducts, setAllProducts] = useState<ProductType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const priceRangeRef = useRef(priceRange);
  const selectedCategoriesRef = useRef(selectedCategories);
  const selectedSubcategoriesRef = useRef(selectedSubcategories);
  const selectedBrandsRef = useRef(selectedBrands);
  const ratingRef = useRef(rating);
  const salesOnlyRef = useRef(salesOnly);
  const selectedColorsRef = useRef(selectedColors);

  useEffect(() => {
    priceRangeRef.current = priceRange;
  }, [priceRange]);
  useEffect(() => {
    selectedCategoriesRef.current = selectedCategories;
  }, [selectedCategories]);
  useEffect(() => {
    selectedSubcategoriesRef.current = selectedSubcategories;
  }, [selectedSubcategories]);
  useEffect(() => {
    selectedBrandsRef.current = selectedBrands;
  }, [selectedBrands]);
  useEffect(() => {
    ratingRef.current = rating;
  }, [rating]);
  useEffect(() => {
    salesOnlyRef.current = salesOnly;
  }, [salesOnly]);
  useEffect(() => {
    selectedColorsRef.current = selectedColors;
  }, [selectedColors]);

  const prevSearchRef = useRef<string | null>(null);
  const isApplyingRef = useRef(false);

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
  ] as const;

  const baseFilterParams = useMemo(() => {
    const params = new URLSearchParams();
    searchParams.forEach((value, key) => {
      if (ALLOWED_PARAMS.includes(key as any)) {
        params.append(key, value);
      }
    });
    return params.toString() ? `?${params.toString()}` : null;
  }, [searchParams]);

  const buildPagedParams = useCallback(
    (page: number) => {
      const params = new URLSearchParams(
        baseFilterParams ? baseFilterParams.slice(1) : "",
      );
      if (page > 1) params.set("page", String(page));
      const str = params.toString();
      return str ? `?${str}` : null;
    },
    [baseFilterParams],
  );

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
    setAllProducts([]);
    setCurrentPage(1);
    setHasMore(true);
  }, [baseFilterParams]);

  useEffect(() => {
    if (isApplyingRef.current) {
      isApplyingRef.current = false;
      return;
    }

    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search");

    if (
      prevSearchRef.current !== null &&
      prevSearchRef.current !== searchParam
    ) {
      clearAllFilters();
      prevSearchRef.current = searchParam;
      return;
    }

    prevSearchRef.current = searchParam;

    const minPrice = params.get("min_price");
    const maxPrice = params.get("max_price");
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
      const brandIds = params
        .getAll("brands[]")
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
      const colorIds = params
        .getAll("colors[]")
        .map((v) => parseInt(v, 10))
        .filter((v) => !isNaN(v));
      setSelectedColors(colorIds);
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

    if (!categoriesParam) {
      setSelectedCategories([]);
      setSelectedSubcategories([]);
      return;
    }

    const allIds = params
      .getAll("categories[]")
      .map((v) => parseInt(v, 10))
      .filter((v) => !isNaN(v));

    const categoryIds: number[] = [];
    const subcategoryIds: number[] = [];

    allIds.forEach((id) => {
      const isTopLevel = categories.some((cat) => cat.id === id);
      if (isTopLevel) {
        categoryIds.push(id);
      } else {
        const parent = categories.find((cat) =>
          cat.children.some((sub) => sub.id === id),
        );
        if (parent) {
          subcategoryIds.push(id);
        }
      }
    });

    setSelectedCategories(categoryIds);
    setSelectedSubcategories(subcategoryIds);
  }, [categories, searchParams]);

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("sort_by");
    params.delete("order_by");
    params.delete("page");

    if (value === "oldest") {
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

  const { data: firstPageRes, isLoading: isLoadingFirst } = useQuery({
    queryKey: ["products", baseFilterParams, 1],
    queryFn: async () => getFilteredProductsClient(Axios, buildPagedParams(1)),
  });

  useEffect(() => {
    if (!firstPageRes) return;
    setAllProducts(firstPageRes.products ?? []);
    setHasMore(firstPageRes.meta.current_page < firstPageRes.meta.last_page);
    setCurrentPage(1);
  }, [firstPageRes]);

  const handleLoadMore = useCallback(async () => {
    if (isFetchingMore || !hasMore) return;

    const nextPage = currentPage + 1;
    setIsFetchingMore(true);

    try {
      const res = await queryClient.fetchQuery({
        queryKey: ["products", baseFilterParams, nextPage],
        queryFn: () =>
          getFilteredProductsClient(Axios, buildPagedParams(nextPage)),
      });

      if (res?.products?.length) {
        setAllProducts((prev) => [...prev, ...res.products]);
        setCurrentPage(nextPage);
        setHasMore(res.meta.current_page < res.meta.last_page);
      } else {
        setHasMore(false);
      }
    } catch {
      setHasMore(false);
    } finally {
      setIsFetchingMore(false);
    }
  }, [
    isFetchingMore,
    hasMore,
    currentPage,
    Axios,
    buildPagedParams,
    queryClient,
    baseFilterParams,
  ]);

  const clearAllFilters = () => {
    setPriceRange([0, 5000]);
    setSelectedCategories([]);
    setSelectedSubcategories([]);
    setSelectedBrands([]);
    setRating(0);
    setSalesOnly(false);
    setSelectedColors([]);

    const params = new URLSearchParams(searchParams.toString());
    params.delete("min_price");
    params.delete("max_price");
    params.delete("categories[]");
    params.delete("brands[]");
    params.delete("rating");
    params.delete("has_offer");
    params.delete("colors[]");
    params.delete("page");
    isApplyingRef.current = true;
    router.push(`${pathname}?${params.toString()}`);
  };

  const applyFilters = () => {
    const currentPriceRange = priceRangeRef.current;
    const currentCategories = selectedCategoriesRef.current;
    const currentSubcategories = selectedSubcategoriesRef.current;
    const currentBrands = selectedBrandsRef.current;
    const currentRating = ratingRef.current;
    const currentSalesOnly = salesOnlyRef.current;
    const currentColors = selectedColorsRef.current;

    const params = new URLSearchParams(window.location.search);

    params.delete("min_price");
    params.delete("max_price");
    params.delete("categories[]");
    params.delete("brands[]");
    params.delete("rating");
    params.delete("has_offer");
    params.delete("colors[]");
    params.delete("page");

    if (currentPriceRange[0] > 0)
      params.append("min_price", currentPriceRange[0].toString());
    if (currentPriceRange[1] < 5000)
      params.append("max_price", currentPriceRange[1].toString());

    const allCategoryIds = [...currentCategories, ...currentSubcategories];
    allCategoryIds.forEach((id) => {
      params.append("categories[]", id.toString());
    });

    currentBrands.forEach((id) => {
      params.append("brands[]", id.toString());
    });

    if (currentRating > 0) params.append("rating", currentRating.toString());
    if (currentSalesOnly) params.append("has_offer", "1");

    currentColors.forEach((id) => {
      params.append("colors[]", id.toString());
    });

    window.history.pushState({}, "", `?${params.toString()}`);
    window.scrollTo(0, 0);
  };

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

  const isInitialLoading = isLoadingFirst && allProducts.length === 0;

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("shop.title")} />
      {search && (
        <p className="text-[12px]">
          {t("search.resultsFor")}
          <span className="font-bold mb-5 inline-block text-(--main-color)">
            "{search}"
          </span>
        </p>
      )}
      <div className="flex flex-wrap gap-2 items-center justify-end">
        <Drawer open={openDrawer} onOpenChange={setOpenDrawer}>
          <DrawerTrigger className="text-[12px] text-[#666] sm:hidden group px-4 py-2 border cursor-pointer rounded-sm flex gap-2 items-center">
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
          {isInitialLoading ? (
            <div className="special-grid">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i}>
                  <SingleProductSkeleton />
                </div>
              ))}
            </div>
          ) : allProducts.length !== 0 ? (
            <>
              <div className="special-grid">
                {allProducts.map((product) => (
                  <SingleProduct
                    key={product.id}
                    product={product}
                    invalidate={["products", baseFilterParams, 1]}
                  />
                ))}
              </div>
              <InfiniteScroll
                hasMore={hasMore}
                isLoading={isFetchingMore}
                onLoadMore={handleLoadMore}
                threshold={0}
                rootMargin="400px"
                skeleton={
                  <div className="special-grid w-full">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i}>
                        <SingleProductSkeleton />
                      </div>
                    ))}
                  </div>
                }
              />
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
