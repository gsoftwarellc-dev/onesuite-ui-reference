import { SkeletonStats, SkeletonChart, SkeletonTable } from './SkeletonLoader';

export function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      {/* Stats Cards Skeleton */}
      <SkeletonStats />

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonChart />
        <SkeletonChart />
      </div>

      {/* Table Skeleton */}
      <SkeletonTable />
    </div>
  );
}