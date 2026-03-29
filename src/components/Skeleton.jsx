import React from "react";

export function SkeletonCard() {
  return (
    <div className="glass-card rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full shimmer-bg" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-32 rounded shimmer-bg" />
          <div className="h-3 w-24 rounded shimmer-bg" />
        </div>
      </div>
      <div className="border-t border-white/5 pt-3 space-y-2">
        <div className="h-3 w-full rounded shimmer-bg" />
        <div className="h-3 w-3/4 rounded shimmer-bg" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
