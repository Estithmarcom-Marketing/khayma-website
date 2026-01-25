"use client"

import { useState, useCallback, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { Search, Star } from "lucide-react";
import Link from "next/link";
import { debounce } from "lodash";
import { getFilteredProductsClient } from "@/lib/apis/productsClient";
import { ProductType } from "@/lib/types/product";
import { RenderElementLocale } from "@/helper/render-element-locale";

export default function SearchInput() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filteredProducts, setFilteredProducts] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const searchProducts = async (query: string) => {
    try {
      if (!query.trim()) {
        setFilteredProducts([]);
      } else {
        const results = await getFilteredProductsClient(`?search=${encodeURIComponent(query)}`);
        setFilteredProducts(results);
      }
    } catch (error) {
      console.error("Search error:", error);
      setFilteredProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = useCallback(
    debounce((query: string) => searchProducts(query), 500),
    []
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsLoading(true);
    const value = e.target.value;
    setSearchQuery(value);
    setShowDropdown(true);
    
    if (value.trim()) {
      debouncedSearch(value);
    } else {
      setFilteredProducts([]);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={12}
            className={index < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
          />
        ))}
        <span className="text-xs text-gray-600 ms-1">{rating}</span>
      </div>
    );
  };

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
        href={`/shop?q=${encodeURIComponent(searchQuery)}`}
        onClick={() => setShowDropdown(false)}
      >
        <Search className="text-white" size={18} />
      </Link>

      {/* Dropdown */}
      {showDropdown && searchQuery.trim() && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-50">
          {isLoading ? (
            <div className="p-4 text-center">
              <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-current border-e-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
              <p className="mt-2 text-sm text-gray-600">{t("search.searching") || "Searching..."}</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="py-2">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowDropdown(false)}
                >
                  {/* <Image
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  /> */}
                  <div className="flex-1">
                    <h3 className="font-medium text-sm text-gray-900">{RenderElementLocale("name", locale, product)}</h3>
                    {/* {renderStars(product.rating)} */}
                    {/* <p className="text-sm font-semibold text-gray-900 mt-1">${product.price}</p> */}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm font-medium text-gray-900">{t("search.noResults") || "No products found"}</p>
              <p className="mt-1 text-xs text-gray-500">{t("search.tryAgain") || "Try searching for something else"}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}