import React from 'react';
import { AGENCY_LOGO_URL } from '../data/khansamaaData';

interface RexUnfoldLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'responsive';
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    container: 'px-2.5 py-1.5 gap-2 rounded-lg',
    icon: 'w-6 h-6',
    text: 'text-[21px] tracking-[0.045em]',
  },
  md: {
    container: 'px-3 py-1.5 gap-2.5 rounded-lg',
    icon: 'w-7 h-7',
    text: 'text-[24px] tracking-[0.045em]',
  },
  responsive: {
    container: 'px-2.5 sm:px-3 py-1.5 gap-2 sm:gap-2.5 rounded-lg',
    icon: 'w-6 h-6 sm:w-7 sm:h-7',
    text: 'text-[20px] sm:text-[24px] tracking-[0.045em]',
  },
  lg: {
    container: 'px-4 py-2.5 gap-3 rounded-xl',
    icon: 'w-9 h-9',
    text: 'text-[34px] tracking-[0.05em]',
  },
} as const;

export const RexUnfoldLogo: React.FC<RexUnfoldLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const styles = SIZE_STYLES[size];

  return (
    <span
      className={`inline-flex items-center bg-[#121312] border border-[#2C2D2A] shadow-sm select-none shrink-0 ${styles.container} ${className}`}
    >
      <span className={`relative overflow-hidden bg-[#121312] shrink-0 ${styles.icon}`}>
        <img
          src={AGENCY_LOGO_URL}
          alt="Rex Media"
          className="w-full h-full object-cover scale-[1.18] mix-blend-lighten"
        />
      </span>
      <span
        className={`font-logo uppercase leading-[0.88] text-[#F2EAD7] pt-[2px] whitespace-nowrap ${styles.text}`}
      >
        REX UNFOLD
      </span>
    </span>
  );
};
