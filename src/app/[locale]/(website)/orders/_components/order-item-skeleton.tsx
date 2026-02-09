"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function OrderItemSkeleton() {
  return (
    <div className="block bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-col md:flex-row gap-y-5 justify-between items-start mb-6">
            <div>
              <div className="flex gap-2 mb-2">
                <Skeleton width={128} height={24} />
                <Skeleton width={96} height={24} />
              </div>
              <Skeleton width={160} height={16} />
            </div>
            <div className="text-right">
              <div className="mb-2">
                <Skeleton width={64} height={16} />
              </div>
              <Skeleton width={96} height={24} />
            </div>
          </div>

          <div className="hidden md:block mb-6">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center flex-1">
                  <Skeleton circle width={32} height={32} />
                  {i < 5 && (
                    <div className="flex-1 mx-2">
                      <Skeleton height={4} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="mb-3">
              <Skeleton width={128} height={16} />
            </div>

            <div className="flex gap-2 items-center flex-wrap">
              {[1, 2, 3, 4].map((i) => (
                <div className="flex flex-col gap-2" key={i}>
                  <Skeleton width={128} height={128} borderRadius={6} />
                  <Skeleton width={96} height={24} borderRadius={9999} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="col-span-2 md:col-span-1">
                <div className="mb-2">
                  <Skeleton width={112} height={16} />
                </div>
                <Skeleton width={144} height={20} />
              </div>
              <div className="col-span-2 md:col-span-1">
                <div className="mb-2">
                  <Skeleton width={112} height={16} />
                </div>
                <Skeleton width={144} height={20} />
              </div>
            </div>
          </div>
        </div>

        <div className="block md:hidden">
          <div className="flex flex-col gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} circle width={32} height={32} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
