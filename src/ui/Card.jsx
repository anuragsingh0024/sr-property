import React from 'react';

export default function Card({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  ...props
}) {
  return (
    <div
      className={`bg-white border border-brand-border/60 rounded-2xl p-5 transition-all duration-500 
        ${hoverEffect ? 'shadow-premium hover:shadow-premium-hover hover:-translate-y-1' : 'shadow-sm'} 
        ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}
