"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import Spinner from "./spinner";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";

interface LoadMoreButtonProps {
  nextPageUrl: string | null;
  onLoadMore: (url: string) => Promise<void>;
}

export default function LoadMoreButton({
  nextPageUrl,
  onLoadMore,
}: LoadMoreButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const locale = useLocale()
  const { t } = getTranslator(locale)

  if (!nextPageUrl) return null;

  const handleLoadMore = async () => {
    setIsLoading(true);
    try {
      await onLoadMore(nextPageUrl);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className=" py-3 border-t">
      <Button
        onClick={handleLoadMore}
        disabled={isLoading}
        className="w-full h-12"
        size="sm"
      >
        {isLoading ? (
          <>
            <Spinner />
          </>
        ) : (
          t("loadMore")
        )}
      </Button>
    </div>
  );
}
