import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

export default function ErrorState({
  title = "An Error Occurred",
  message = "Failed to load requested resource from SmartFarm database.",
  onRetry,
  className = ''
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-red-500/10 bg-red-950/5 rounded-2xl ${className}`}>
      <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full mb-4">
        <AlertCircle size={28} />
      </div>
      <h3 className="font-secondary font-bold text-gray-200">{title}</h3>
      <p className="font-primary text-sm text-gray-400 max-w-md mt-1.5 mb-5">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} icon={RefreshCw} className="border-red-500/20 hover:bg-red-500/5 text-red-400">
          Try Again
        </Button>
      )}
    </div>
  );
}
