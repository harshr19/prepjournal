import React from 'react';

export const SkeletonLine = ({ className = '' }) => (
  <div className={`animate-pulse bg-surface-secondary rounded ${className}`} />
);

export const StatCardSkeleton = () => (
  <div className="card p-5 flex items-center justify-between">
    <div className="flex-1">
      <SkeletonLine className="h-3 w-20 mb-3" />
      <SkeletonLine className="h-6 w-12" />
    </div>
    <SkeletonLine className="w-10 h-10 rounded-lg" />
  </div>
);

export const InterviewCardSkeleton = () => (
  <div className="card p-5">
    <div className="flex items-start justify-between mb-3">
      <div className="flex-1">
        <SkeletonLine className="h-4 w-32 mb-2" />
        <SkeletonLine className="h-3 w-24" />
      </div>
      <SkeletonLine className="h-6 w-16 rounded-full" />
    </div>
    <SkeletonLine className="h-3 w-full mb-1.5" />
    <SkeletonLine className="h-3 w-2/3" />
  </div>
);
