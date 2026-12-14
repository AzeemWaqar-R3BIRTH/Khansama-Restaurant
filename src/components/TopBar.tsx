import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RexUnfoldLogo } from './RexUnfoldLogo';
import { brandAudio } from '../utils/soundEffects';

interface TopBarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: '#chapter02', label: 'Rivals' },
  { href: '#chapter03', label: 'Audit' },
  { href: '#chapter04', label: '3D System' },
  { href: '#chapter06', label: 'Delegation' },
  { href: '#chapter08', label: 'Investment' },
];

export const TopBar: React.FC<TopBarProps> = ({ onOpenInquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 relative bg-[#FAF8F4] border-b border-[#E4DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Zone 1: Replicated REX UNFOLD Brand Lockup */}
        <a
          href="#chapter01"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center shrink-0"
          aria-label="Rex Unfold by Rex Media"
        >
          <RexUnfoldLogo size="responsive" tone="light" />
        </a>

        {/* Zone 2: Desktop Navigation (5 concise single-line links) */}
        <nav
          aria-label="Proposal chapters"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#47524D]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#14362D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile/Tablet Chapter Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              brandAudio.playSoftClick();
              setMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="min-h-[40px] px-3.5 sm:px-4 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#14362D] rounded-lg hover:bg-[#1D4B3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Review
          </button>

          <button
            type="button"
            onClick={() => {
              brandAudio.playSoftClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close chapter menu' : 'Open chapter menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DDD4C2] bg-white text-[#14362D] hover:bg-[#F2EDE3] transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Overlay Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile proposal chapters"
          className="lg:hidden absolute left-0 right-0 top-full z-40 border-t border-b border-[#E4DDD0] bg-[#FAF8F4] shadow-lg px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[40px] px-3 py-2 rounded-lg bg-white border border-[#E4DDD0] text-xs font-semibold text-[#14362D] flex items-center justify-center hover:bg-[#F2EDE3]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
