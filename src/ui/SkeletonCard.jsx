import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="bg-white border border-brand-border/60 rounded-2xl overflow-hidden shadow-premium p-4 animate-pulse">
      {/* Image Skeleton */}
      <div className="relative w-full h-64 bg-slate-100 rounded-xl overflow-hidden shimmer-bg mb-4"></div>
      
      {/* Info Skeletons */}
      <div className="space-y-3 px-1">
        <div className="flex justify-between items-center">
          <div className="h-6 w-24 bg-slate-100 rounded shimmer-bg"></div>
          <div className="h-5 w-16 bg-slate-100 rounded-full shimmer-bg"></div>
        </div>
        
        <div className="h-6 w-3/4 bg-slate-100 rounded shimmer-bg"></div>
        <div className="h-4 w-1/2 bg-slate-100 rounded shimmer-bg"></div>
        
        <div className="border-t border-slate-100/80 pt-3 flex justify-between items-center">
          <div className="h-4 w-12 bg-slate-100 rounded shimmer-bg"></div>
          <div className="h-4 w-12 bg-slate-100 rounded shimmer-bg"></div>
          <div className="h-4 w-16 bg-slate-100 rounded shimmer-bg"></div>
        </div>

        <div className="border-t border-slate-100/80 pt-3 flex items-center justify-between">
          <div className="h-10 w-full bg-slate-100 rounded-full shimmer-bg"></div>
        </div>
      </div>
    </div>
  );
}
