
import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'w-8 h-8 text-[10px]', md: 'w-12 h-12 text-xs', lg: 'w-24 h-24 text-2xl' };
  return (
    <div className={`rounded-full border border-current flex items-center justify-center font-black tracking-tighter ${sizes[size]} ${className}`}>
      CC
    </div>
  );
};
