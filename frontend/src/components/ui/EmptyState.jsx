import React from 'react';
import { Sprout, RefreshCw } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = "No Data Found",
  description = "There is no information to display here at the moment.",
  icon: Icon = Sprout,
  onRetry,
  compact = false,
  className = ''
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-6 ${compact ? 'py-4' : 'py-12'} ${className}`}>
      <div className={`p-4 bg-white/2 rounded-full border border-white/5 text-gray-500 mb-4 ${compact ? 'p-2.5 mb-2' : 'p-4 mb-4'}`}>
        <Icon size={compact ? 24 : 36} />
      </div>
      <h3 className={`font-secondary font-bold text-gray-300 ${compact ? 'text-sm' : 'text-base'}`}>{title}</h3>
      <p className={`font-primary text-gray-500 max-w-sm mt-1 mb-4 ${compact ? 'text-xs mb-2' : 'text-sm mb-5'}`}>{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} icon={RefreshCw}>
          Retry
        </Button>
      )}
    </div>
  );
}
