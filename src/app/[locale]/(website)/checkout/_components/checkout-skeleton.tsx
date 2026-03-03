function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl bg-neutral-100 animate-pulse ${className}`} />
  );
}

export default function CheckoutSkeleton() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="h-4 w-28" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 flex flex-col gap-5">
          {[140, 200, 120, 120].map((h, i) => (
            <div
              key={i}
              className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <Skeleton className="w-8 h-8 rounded-lg" />
                <Skeleton className="h-3 w-32" />
              </div>
              <Skeleton className={`w-full rounded-xl`} />
            </div>
          ))}
        </div>
        <div className="lg:col-span-1 flex flex-col gap-3">
          <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm">
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
          <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm space-y-4">
            <Skeleton className="h-3 w-24" />
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex justify-between">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-24" />
                </div>
              ))}
              <div className="border-t pt-3 flex justify-between">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-28" />
              </div>
            </div>
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}