import React from 'react';
import ministryLogoImg from '../assets/ministry-logo.jpg';

interface MinistryLogoProps {
  darkMode?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const MinistryLogo: React.FC<MinistryLogoProps> = ({
  darkMode = false,
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-8'
      : size === 'lg'
        ? 'h-16 md:h-20'
        : 'h-11 md:h-12';

  return (
    <div
      className={[
        'inline-flex items-center justify-center select-none transition-all',
        darkMode
          ? 'bg-white/95 rounded-2xl px-3 py-1.5 shadow-md'
          : 'bg-white/80 backdrop-blur-sm rounded-2xl px-2.5 py-1 shadow-xs border border-emerald-900/5',
        className,
      ].join(' ')}
    >
      <img
        src={ministryLogoImg}
        alt="شعار وزارة التعليم - المملكة العربية السعودية"
        className={`${heightClass} w-auto object-contain rounded-lg`}
      />
    </div>
  );
};
