import React from 'react';

export default function LoadingSkeleton({ className = '', count = 1 }) {
  const items = Array.from({ length: count });

  return (
    <>
      {items.map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-white/5 rounded-xl ${className}`}
          style={{
            animationDuration: '1.5s',
          }}
        />
      ))}
    </>
  );
}
