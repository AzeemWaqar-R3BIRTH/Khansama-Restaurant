import React, { useState } from 'react';
import { ArrowDownRight, Check } from 'lucide-react';
import {
  CHAPTER_ONE_HOOK,
  GENERATED_MEDIA,
  KHANSAMAA_PROFILE,
  OWNER_PRIORITIES,
} from '../data/khansamaaData';
import { PriorityRecommendation } from '../utils/proposalLogic';
import { brandAudio } from '../utils/soundEffects';

interface HeroSectionProps {
  selectedPriorityIds: string[];
  onTogglePriority: (id: string) => void;
  recommendation: PriorityRecommendation;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedPriorityIds,
  onTogglePriority,
  recommendation,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="chapter01" className="border-b border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 lg:py-16">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8C621F] font-medium">
                <span>Chapter 01 · Diagnostic Opening</span>
                <span aria-hidden="true">·</span>
                <span>{KHANSAMAA_PROFILE.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>Gulshan e Iqbal, Karachi</span>
              </div>

              <h1
                data-testid="chapter-one-hook"
                className="mt-3.5 font-display text-[clamp(1.95rem,4.4vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-[#14362D]"
                style={{ textWrap: 'balance' }}
              >
                {CHAPTER_ONE_HOOK}
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed text-[#3D4642] max-w-xl">
                Khansamaa commands a memorable emerald velvet dining room and 100 guest capacity, yet six months of past campaigns left the page at 1,762 followers instead of 3,000 to 4,000. Tilted profile alignment, shaky reels, tiny unreadable ads, and zero website landing funnel quietly leak direct orders every night.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#chapter04"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF8F4] bg-[#14362D] rounded-lg hover:bg-[#1D4B3F] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore the 8 Part System</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#chapter02"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#14362D] border border-[#C9BFA9] rounded-lg hover:bg-[#F2EDE3] transition-colors whitespace-nowrap shrink-0"
              >
                Review Local Rivals &amp; Leaks
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full h-64 sm:h-80 lg:h-auto lg:min-h-full rounded-xl overflow-hidden border border-[#E4DDD0] bg-[#14362D]">
              {!heroImgFailed ? (
                <img
                  src={GENERATED_MEDIA.diningHero}
                  alt="Khansamaa Restaurant emerald velvet booths and brass lantern interior"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col justify-end p-8 bg-gradient-to-br from-[#14362D] to-[#0B1915] text-[#FAF8F4]">
                  <p className="font-display text-2xl font-semibold">Khansamaa Restaurant</p>
                  <p className="mt-1 text-sm text-[#D6CFC2]">{KHANSAMAA_PROFILE.address}</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-[#FAF8F4]">
                <p className="text-xs text-[#E5C17A]">
                  Observed Venue Profile · {KHANSAMAA_PROFILE.hours}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium leading-snug">
                  {KHANSAMAA_PROFILE.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Observed Baseline Strip (Strictly NO Rex Media pricing) */}
        <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#E4DDD0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <div className="rounded-lg bg-white/60 sm:bg-transparent p-3.5 sm:p-0 border sm:border-0 border-[#E4DDD0]">
            <p className="text-xs text-[#6B665D]">Six Month Follower Gap</p>
            <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#14362D] tabular-nums">
              1,762 vs. 3,000 to 4,000
            </p>
            <p className="mt-1 text-xs text-[#47524D] leading-relaxed">
              Six months of unoptimized ads kept growth far below peer benchmarks; bio still misses a website link.
            </p>
          </div>
          <div className="rounded-lg bg-white/60 sm:bg-transparent p-3.5 sm:p-0 border sm:border-0 border-[#E4DDD0]">
            <p className="text-xs text-[#6B665D]">Target Original Cadence</p>
            <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#14362D] tabular-nums">
              12 Reels + 8 to 10 Posts
            </p>
            <p className="mt-1 text-xs text-[#47524D] leading-relaxed">
              Every other day stabilized original production alongside spaced, well supported micro influencers.
            </p>
          </div>
          <div className="rounded-lg bg-white/60 sm:bg-transparent p-3.5 sm:p-0 border sm:border-0 border-[#E4DDD0]">
            <p className="text-xs text-[#6B665D]">Nightly Service Hours</p>
            <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#14362D] tabular-nums">
              6:00 PM to 2:00 AM
            </p>
            <p className="mt-1 text-xs text-[#47524D] leading-relaxed">
              100 seat Block 4 KDA Scheme dining room primed for Gulshan dinners &amp; celebrations.
            </p>
          </div>
          <div className="rounded-lg bg-white/60 sm:bg-transparent p-3.5 sm:p-0 border sm:border-0 border-[#E4DDD0]">
            <p className="text-xs text-[#6B665D]">Missing Funnel Architecture</p>
            <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#14362D] tabular-nums">
              No Landing Page
            </p>
            <p className="mt-1 text-xs text-[#47524D] leading-relaxed">
              Bio exits to Facebook; ads lack 3 second scroll stop hooks and website ordering destinations.
            </p>
          </div>
        </div>

        {/* Interactive Owner Priority Selector */}
        <div id="priorities" className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#E4DDD0]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8C621F]">
                Interactive Owner Priority Filter
              </p>
              <h2 className="mt-1.5 font-display text-2xl lg:text-3xl font-semibold text-[#14362D]">
                What commercial outcome matters most to Khansamaa right now?
              </h2>
            </div>
            <p className="text-xs text-[#5D635F] max-w-md leading-relaxed">
              Select one or more goals below to highlight the matching 3D stations, tailored recommendations, and executive PDF brief.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {OWNER_PRIORITIES.map((priority) => {
              const selected = selectedPriorityIds.includes(priority.id);
              return (
                <button
                  key={priority.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    brandAudio.playSoftClick();
                    onTogglePriority(priority.id);
                  }}
                  className={`min-h-[44px] text-left rounded-xl p-4 sm:p-5 border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#14362D] text-[#FAF8F4] border-[#14362D]'
                      : 'bg-white text-[#14362D] border-[#E4DDD0] hover:bg-[#F4EFE4]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-base font-semibold leading-snug">
                      {priority.label}
                    </span>
                    <span
                      className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded border shrink-0 ${
                        selected
                          ? 'bg-[#D4A146] border-[#D4A146] text-[#14362D]'
                          : 'border-[#C9BFA9] bg-transparent'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      selected ? 'text-[#D6E0DC]' : 'text-[#5D635F]'
                    }`}
                  >
                    {priority.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl bg-[#F4EFE4] border border-[#E4DDD0] p-4 sm:p-5">
            <p className="text-xs font-semibold text-[#8C621F]">
              Tailored Focus · {recommendation.headline}
            </p>
            <p className="mt-1.5 text-sm text-[#2E3532] leading-relaxed">
              {recommendation.rationale}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
