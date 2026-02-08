import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function TentDetailingSkeleton() {
  return (
    <div className="mt-5">
      <div className="mb-4">
        <Skeleton width={200} height={20} />
      </div>

      <div className="mb-6">
        <Skeleton width={300} height={32} />
      </div>

      <div className="flex flex-col md:flex-row gap-x-2 gap-y-4">
        <div className="md:w-1/3">
          <Skeleton width={80} height={16} className="mb-2" />
          <Skeleton height={40} />
        </div>

        <div className="md:w-1/3">
          <Skeleton width={80} height={16} className="mb-2" />
          <Skeleton height={40} />
        </div>

        <div className="md:w-1/3">
          <Skeleton width={100} height={16} className="mb-2" />
          <Skeleton height={40} />
        </div>
      </div>

      <div className="mt-4">
        <Skeleton width={120} height={16} className="mb-2" />
        <Skeleton height={160} />
      </div>

      <div className="mt-4">
        <Skeleton width={100} height={16} className="mb-2" />
        <Skeleton height={200} />
      </div>

      <div className="mt-6">
        <Skeleton width={150} height={48} />
      </div>
    </div>
  );
}
