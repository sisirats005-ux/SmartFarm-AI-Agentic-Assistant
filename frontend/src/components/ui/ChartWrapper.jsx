import React from 'react';
import { ResponsiveContainer } from 'recharts';
import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from './EmptyState';

export default function ChartWrapper({
  title,
  subtitle,
  children,
  loading = false,
  empty = false,
  height = 300,
  className = ''
}) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {(title || subtitle) && (
        <div className="flex flex-col">
          {title && <h4 className="text-sm font-semibold font-secondary text-gray-200">{title}</h4>}
          {subtitle && <span className="text-xs text-gray-400 font-primary">{subtitle}</span>}
        </div>
      )}
      
      <div className="w-full relative flex items-center justify-center bg-white/2 rounded-xl border border-white/5 p-4" style={{ height }}>
        {loading ? (
          <div className="w-full h-full flex flex-col gap-3 justify-center">
            <LoadingSkeleton className="h-6 w-1/3 rounded-lg" />
            <LoadingSkeleton className="h-[70%] w-full rounded-lg" />
          </div>
        ) : empty ? (
          <EmptyState className="py-0" compact />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
