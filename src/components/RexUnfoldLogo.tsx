import React from 'react';
import { AGENCY_LOGO_URL } from '../data/khansamaaData';

interface RexUnfoldLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'responsive';
  tone?: 'light' | 'dark';
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    container: 'gap-2',
    icon: 'w-6 h-6',
    text: 'text-[21px] tracking-[0.045em]',
  },
  md: {
    container: 'gap-2.5',
    icon: 'w-7 h-7',
    text: 'text-[24px] tracking-[0.045em]',
  },
  responsive: {
    container: 'gap-2 sm:gap-2.5',
    icon: 'w-6 h-6 sm:w-7 sm:h-7',
    text: 'text-[21px] sm:text-[25px] tracking-[0.045em]',
  },
  lg: {
    container: 'gap-3',
    icon: 'w-9 h-9',
    text: 'text-[34px] tracking-[0.05em]',
  },
} as const;

export const RexUnfoldLogo: React.FC<RexUnfoldLogoProps> = ({
  size = 'md',
  tone = 'light',
  className = '',
}) => {
  const styles = SIZE_STYLES[size];
  const isDarkSurface = tone === 'dark';

  return (
    <span
      data-tone={tone}
      className={`inline-flex items-center bg-transparent select-none shrink-0 ${styles.container} ${className}`}
    >
      <span className={`relative overflow-hidden bg-transparent shrink-0 ${styles.icon}`}>
        <img
          src={AGENCY_LOGO_URL}
          alt="Rex Media"
          className={`w-full h-full object-cover scale-[1.12] ${
            isDarkSurface
              ? 'mix-blend-lighten contrast-[2.2] brightness-[1.08]'
              : 'grayscale invert contrast-[3.2] brightness-[1.2] mix-blend-multiply'
          }`}
        />
      </span>
      <span
        className={`font-logo uppercase leading-[0.88] pt-[2px] whitespace-nowrap ${styles.text} ${
          isDarkSurface ? 'text-[#FAF8F4]' : 'text-[#14362D]'
        }`}
      >
        REX UNFOLD
      </span>
    </span>
  );
};
