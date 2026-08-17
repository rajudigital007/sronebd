import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showTagline = true, className = '' }) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-13 h-13',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* SR Monogram Mark */}
      <div className={`relative ${iconSizes[size]} bg-gradient-to-br from-[#0f2744] to-[#1e3a8a] rounded-xl flex items-center justify-center shadow-sm border border-slate-700/20 overflow-hidden flex-shrink-0 group`}>
        <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-transparent pointer-events-none" />
        
        {/* Stylized SR Monogram */}
        <div className="relative font-black tracking-tighter flex items-center justify-center">
          <span className="text-white text-base sm:text-lg leading-none font-bold tracking-tight">S</span>
          <span className="text-rose-500 text-base sm:text-lg leading-none font-bold -ml-0.5">R</span>
        </div>
        
        {/* Subtle accent corner */}
        <div className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-bl-sm" />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1 leading-tight">
          <span className={`font-extrabold tracking-tight text-slate-900 ${textSizes[size]}`}>
            SR One <span className="text-rose-600 font-black">BD</span>
          </span>
        </div>
        {showTagline && (
          <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 tracking-normal leading-tight font-sans">
            সবকিছু এক জায়গায়
          </span>
        )}
      </div>
    </div>
  );
};
