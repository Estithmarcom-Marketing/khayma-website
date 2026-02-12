"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { Search, Star } from "lucide-react";
import Link from "next/link";
import { debounce } from "lodash";
import { getFilteredProductsClient } from "@/lib/apis/productsClient";
import { RenderElementLocale } from "@/helper/render-element-locale";
import Image from "next/image";
import image_placeholder from "@/assets/image_placeholder.jpg";
import useAxios from "@/hooks/use-axios";
import { useQuery } from "@tanstack/react-query";
import CurrencySVG from "@/components/currencySVG";
import truncateText from "@/helper/truncate-text";

export default function SearchInput({
  setSticky,
}: {
  setSticky: (arg: boolean) => void;
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const Axios = useAxios();

  useEffect(() => {
    setSticky(showDropdown);
  }, [showDropdown, setSticky]);

  const { data: searchProductsRes } = useQuery({
    queryKey: ["products", debouncedQuery],
    queryFn: () =>
      getFilteredProductsClient(
        Axios,
        `?search=${encodeURIComponent(debouncedQuery)}`,
      ),
    enabled: !!debouncedQuery.trim(),
  });

  useEffect(() => {
    setLoading(false);
  }, [searchProductsRes]);

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      setDebouncedQuery(query);
    }, 500),
    [],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoading(true);
    const value = e.target.value;
    setSearchQuery(value);
    setShowDropdown(true);

    if (value.trim()) {
      debouncedSearch(value);
    } else {
      setDebouncedQuery("");
    }
  };

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProducts = searchProductsRes?.products || [];
  const displayedProducts = filteredProducts.slice(0, 3);
  const hasMoreResults = filteredProducts.length > 3;

  return (
    <div className="relative" ref={dropdownRef}>
      <Input
        className="rounded-full h-10 focus-visible:border-border pe-14"
        placeholder={t("search.placeholder")}
        value={searchQuery}
        onChange={handleInputChange}
        onFocus={() => setShowDropdown(true)}
      />
      <Link
        className="py-2 h-full flex justify-center items-center px-5 bg-(--main-color) w-fit rounded-e-full border-s-transparent duration-300 hover:bg-(--main-hover-color) absolute end-0 top-0 border"
        href={`${searchQuery.trim() ? `/shop?search=${encodeURIComponent(searchQuery)}` : `/shop`}`}
        aria-label={locale === "ar" ? "بحث" : "search"}
        onClick={() => setShowDropdown(false)}
      >
        <Search className="text-white" size={18} />
      </Link>

      {/* Dropdown */}
      {showDropdown && searchQuery.trim() && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          {loading ? (
            <div className="p-4 text-center">
              <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-current border-e-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
              <p className="mt-2 text-sm text-gray-600">
                {t("search.searching") || "Searching..."}
              </p>
            </div>
          ) : displayedProducts.length > 0 ? (
            <div className="">
              {displayedProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/product-details/${RenderElementLocale("slug", locale, product)}`}
                  className={`block w-full ${displayedProducts.length - 1 === index ? "" : "border-b"} gap-3 p-3 hover:bg-gray-50 transition-colors`}
                  onClick={() => setShowDropdown(false)}
                >
                  <div className="flex gap-3 justify-between">
                    <div className="flex items-center gap-3">
                      <Image
                        src={product.images?.[0]?.url || image_placeholder}
                        alt={product.images?.[0]?.name || "no image"}
                        width={140}
                        height={140}
                        className="object-cover aspect-square rounded hidden md:block"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">
                          {RenderElementLocale("name", locale, product)}
                        </h3>
                        <p className="mt-2 text-[12px] text-[#666]">
                          {truncateText(
                            RenderElementLocale("description", locale, product),
                            50,
                          )}
                        </p>
                        <div className="hidden sm:flex gap-2 mt-2">
                          <h6 className="text-[12px]">
                            {t("product.colors")}:
                          </h6>
                          <ul className="flex flex-wrap gap-1">
                            {Array.from(
                              new Map(
                                product.variations.map((v) => [
                                  v.color.id,
                                  v.color,
                                ]),
                              ).values(),
                            ).map((color, index) => (
                              <li
                                aria-label={RenderElementLocale(
                                  "name",
                                  locale,
                                  color,
                                )}
                                style={{
                                  backgroundColor: color.code,
                                }}
                                className="w-4 h-4 rounded-full"
                                key={index}
                              ></li>
                            ))}
                          </ul>
                        </div>

                        <div className="hidden sm:flex gap-2 mt-2">
                          <h6 className="text-[12px]">{t("product.sizes")}:</h6>
                          <ul className="flex flex-wrap gap-1">
                            {Array.from(
                              new Map(
                                product.variations.map((v) => [
                                  v.size.id,
                                  v.size,
                                ]),
                              ).values(),
                            ).map((size, index) => (
                              <li
                                className="text-[10px] text-[#666] border px-2 py-0.5 rounded-md"
                                key={index}
                              >
                                {RenderElementLocale("name", locale, size)}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex items-end gap-2">
                          <p className="text-sm text-(--main-color) flex gap-1 items-end font-semibold mt-1">
                            <span>{product.price - (product.offer || 0)}</span>{" "}
                            <CurrencySVG size={20} color="main" />
                          </p>
                          {product.offer && (
                            <del className="text-[11px] flex gap-1 items-center text-[#666] font-semibold mt-1">
                              <span>{product.price}</span>{" "}
                              <CurrencySVG size={12} color="black" />
                            </del>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex h-fit items-center gap-1">
                      <p className="text-sm text-[#666]">
                        {product.rating.average}
                      </p>
                      <Star
                        size={12}
                        className={`fill-yellow-500 text-yellow-500`}
                      />
                    </div>
                  </div>
                </Link>
              ))}
              {hasMoreResults && (
                <Link
                  href={`/shop?search=${encodeURIComponent(searchQuery)}`}
                  className="block w-full p-3 text-center text-sm font-medium text-(--main-color) hover:bg-gray-50 transition-colors border-t"
                  onClick={() => setShowDropdown(false)}
                >
                  {t("buttons.showall") ||
                    `Show all ${filteredProducts.length} results`}
                </Link>
              )}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm font-medium text-gray-900">
                {t("search.noResults") || "No products found"}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {t("search.tryAgain") || "Try searching for something else"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
