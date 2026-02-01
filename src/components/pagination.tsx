"use client"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { PaginationType } from "@/lib/types/pagination"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"

interface PaginationProps {
  links: PaginationType
  currentPage?: number
}

export default function Pagination({ links, currentPage = 1 }: PaginationProps) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const getPageFromUrl = (url: string | null): number | null => {
    if (!url) return null
    const urlObj = new URL(url)
    const page = urlObj.searchParams.get("page")
    return page ? parseInt(page) : 1
  }

  const createPageUrl = (page: number): string => {
    const params = new URLSearchParams(searchParams.toString())
    if (page === 1) {
      params.delete("page")
    } else {
      params.set("page", page.toString())
    }
    return `${pathname}?${params.toString()}`
  }

  const firstPage = getPageFromUrl(links.first) ?? 1
  const lastPage = getPageFromUrl(links.last) ?? 1
  const nextPage = getPageFromUrl(links.next)
  const prevPage = getPageFromUrl(links.prev)

  const generatePageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = []
    const delta = 2

    if (lastPage <= 7) {
      for (let i = firstPage; i <= lastPage; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)

      if (currentPage > delta + 2) {
        pages.push("...")
      }

      const start = Math.max(2, currentPage - delta)
      const end = Math.min(lastPage - 1, currentPage + delta)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (currentPage < lastPage - delta - 1) {
        pages.push("...")
      }

      if (lastPage > 1) {
        pages.push(lastPage)
      }
    }

    return pages
  }

  const pageNumbers = generatePageNumbers()

  return (
    <div className="flex items-center justify-end gap-1 mt-8 flex-wrap">
      {/* Previous Button */}
      {prevPage ? (
        <Link
          href={createPageUrl(prevPage)}
          className="flex items-center justify-center w-9 h-9 rounded border border-gray-300 hover:bg-gray-100 transition-colors text-gray-700"
          aria-label={t("pagination.previous") || "Previous"}
        >
          {locale === "ar" ? (
            <ChevronRight size={16} />
          ) : (
            <ChevronLeft size={16} />
          )}
        </Link>
      ) : (
        <span className="flex items-center justify-center w-9 h-9 rounded border border-gray-200 text-gray-400 cursor-not-allowed">
          {locale === "ar" ? (
            <ChevronRight size={16} />
          ) : (
            <ChevronLeft size={16} />
          )}
        </span>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="flex items-center justify-center w-9 h-9 text-gray-500"
            >
              ...
            </span>
          )
        }

        const pageNum = page as number
        const isActive = pageNum === currentPage

        return (
          <Link
            key={pageNum}
            href={createPageUrl(pageNum)}
            className={`flex items-center justify-center w-9 h-9 rounded border text-sm transition-colors ${
              isActive
                ? "bg-(--main-color) text-white border-(--main-color)"
                : "border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            {pageNum}
          </Link>
        )
      })}

      {/* Next Button */}
      {nextPage ? (
        <Link
          href={createPageUrl(nextPage)}
          className="flex items-center justify-center w-9 h-9 rounded border border-gray-300 hover:bg-gray-100 transition-colors text-gray-700"
          aria-label={t("pagination.next") || "Next"}
        >
          {locale === "ar" ? (
            <ChevronLeft size={16} />
          ) : (
            <ChevronRight size={16} />
          )}
        </Link>
      ) : (
        <span className="flex items-center justify-center w-9 h-9 rounded border border-gray-200 text-gray-400 cursor-not-allowed">
          {locale === "ar" ? (
            <ChevronLeft size={16} />
          ) : (
            <ChevronRight size={16} />
          )}
        </span>
      )}
    </div>
  )
}