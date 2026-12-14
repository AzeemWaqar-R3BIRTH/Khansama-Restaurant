import React, { useEffect, useState } from 'react';
import { RexUnfoldLogo } from './RexUnfoldLogo';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 460);
    const doneTimer = window.setTimeout(() => onComplete(), 720);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Preparing Khansamaa Restaurant proposal"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091813] text-[#FAF8F4] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="max-w-md px-6 text-center flex flex-col items-center">
        <RexUnfoldLogo size="lg" className="mb-5 border-[#C9933B]/55 shadow-lg" />
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#D4A146]">
          Rex Media · Growth Architecture
        </p>
        <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FAF8F4]">
          Khansamaa Restaurant
        </h2>
        <div className="mt-5 mx-auto w-56 h-[2px] bg-[#1E3B31] overflow-hidden rounded-full">
          <div className="h-full bg-[#D4A146] animate-[preloaderSlide_0.55s_ease-out_forwards]" />
        </div>
        <p className="mt-3 text-xs text-[#A9BAB3]">
          Gulshan e Iqbal · Preparing 3D Entrance
        </p>
      </div>
    </div>
  );
};
