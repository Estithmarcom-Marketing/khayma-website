"use client";

import { useEffect, useRef } from "react";
import Spinner from "@/components/spinner";

interface InfiniteScrollProps {
  hasMore: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
  threshold?: number;
  skeleton?: React.ReactNode;
}

export default function InfiniteScroll({
  hasMore,
  isLoading,
  onLoadMore,
  threshold = 0.1,
  skeleton,
}: InfiniteScrollProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          onLoadMore();
        }
      },
      {
        threshold,
      },
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, isLoading, onLoadMore, threshold]);

  if (!hasMore && !isLoading) return null;

  return (
    <div
      ref={sentinelRef}
      className="min-h-10 py-4 flex justify-center items-center"
    >
      {isLoading && (skeleton || <Spinner />)}
    </div>
  );
}
