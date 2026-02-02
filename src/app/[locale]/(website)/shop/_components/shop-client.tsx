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
import { useMemo, useState } from "react";
import { ListFilter } from "lucide-react";
import Filters from "@/components/filters";
import dynamic from "next/dynamic";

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
import { getFavouriteItems } from "@/lib/apis/favourite";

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

  const sortType = useMemo(() => {
    if (sortBy === "min_price" && orderBy === "desc") return "highest";
    if (sortBy === "min_price" && orderBy === "asc") return "lowest";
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

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("sort_by");
    params.delete("order_by");

    if (value === "latest") {
    } else if (value === "oldest") {
      params.set("order_by", "asc");
    } else if (value === "highest") {
      params.set("sort_by", "min_price");
      params.set("order_by", "desc");
    } else if (value === "lowest") {
      params.set("sort_by", "min_price");
      params.set("order_by", "asc");
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(Axios),
    retry: false,
  });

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

  const { data: favourites } = useQuery({
    queryKey: ["currentUser", "favorites"],
    queryFn: () => getFavouriteItems(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const favoriteIds = useMemo(() => {
    if (!favourites) return new Set<number>();
    return new Set(favourites.map((fav) => fav.product.id));
  }, [favourites]);

  const products: ProductType[] | undefined = productsRes?.products;
  const paginationLinks: PaginationType | undefined = productsRes?.links;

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
            <DrawerHeader>
              <DrawerTitle>{t("filters.header")}</DrawerTitle>
              <DrawerDescription>{t("filters.description")}</DrawerDescription>
            </DrawerHeader>
            <div className="overflow-y-auto h-full">
              {!categories || !colors || !brands ? (
                <Skeleton className="w-full! h-full!" />
              ) : (
                <Filters
                  isDrawer
                  closeDrawer={setOpenDrawer}
                  categories={categories}
                  colors={colors}
                  brands={brands}
                />
              )}
            </div>
          </DrawerContent>
        </Drawer>
        <Select value={sortType} onValueChange={handleSortChange}>
          <SelectTrigger
            dir={locale === "ar" ? "rtl" : "ltr"}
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
            <Filters categories={categories} colors={colors} brands={brands} />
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
                    isFavorite={favoriteIds.has(product.id)}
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