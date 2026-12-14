import React, { useState } from 'react';
import {
  GENERATED_MEDIA,
  KHANSAMAA_PROFILE,
  OBSERVED_INSTAGRAM_EVIDENCE,
  TRANSFORMATION_DIMENSIONS,
} from '../data/khansamaaData';
import { brandAudio } from '../utils/soundEffects';

export const TransformationAndAuditSection: React.FC = () => {
  const [activeDimId, setActiveDimId] = useState<string>(TRANSFORMATION_DIMENSIONS[0].id);
  const [sliderPct, setSliderPct] = useState<number>(50);
  const [platterFailed, setPlatterFailed] = useState<boolean>(false);

  const activeDim =
    TRANSFORMATION_DIMENSIONS.find((d) => d.id === activeDimId) ?? TRANSFORMATION_DIMENSIONS[0];

  return (
    <section id="chapter03" className="scroll-mt-20 border-b border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#8C621F]">
            Chapter 03 · Transformation &amp; Observed {KHANSAMAA_PROFILE.instagramHandle} Audit
          </p>
          <h2
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
            style={{ textWrap: 'balance' }}
          >
            From fragmented social posts to a cohesive dining &amp; booking experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#47524D] leading-relaxed">
            Compare Khansamaa’s observed digital footprint against the proposed operating concepts below. Future states represent intended UX architecture rather than retrospective promises.
          </p>
        </div>

        {/* Dimension Tabs */}
        <div
          className="mt-7 grid grid-cols-1 sm:flex sm:flex-wrap gap-2"
          role="tablist"
          aria-label="Transformation dimensions"
        >
          {TRANSFORMATION_DIMENSIONS.map((dim) => {
            const active = dim.id === activeDimId;
            return (
              <button
                key={dim.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  brandAudio.playSoftClick();
                  setActiveDimId(dim.id);
                }}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold text-left sm:text-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14362D] text-[#FAF8F4]'
                    : 'bg-white text-[#14362D] border border-[#DDD4C2] hover:bg-[#F2EDE3]'
                }`}
              >
                {dim.area}
              </button>
            );
          })}
        </div>

        {/* Comparison Split (Zero Raw Browser Screenshots & Zero Word Clipping) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-xl bg-white border border-[#E4DDD0] p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B665D] mb-3">
                <span>Observed Current Baseline</span>
                <span>Proposed Concept · Editorial &amp; Booking Flow</span>
              </div>

              <div className="relative w-full h-72 sm:h-80 rounded-lg overflow-hidden border border-[#E4DDD0] bg-[#14362D]">
                {/* Right Side: Proposed Editorial Culinary & Booking Visual */}
                {!platterFailed ? (
                  <img
                    src={GENERATED_MEDIA.shahiPlatter}
                    alt="Proposed editorial culinary showcase for Khansamaa BBQ Rice Platters"
                    referrerPolicy="no-referrer"
                    onError={() => setPlatterFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#14362D] flex items-center justify-center text-[#FAF8F4] text-sm p-6">
                    Proposed Concept: Editorial Platter &amp; Digital Menu Showcase
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30 pointer-events-none" />

                <div className="absolute top-3 right-3 w-[44%] rounded-lg bg-[#0F2A22]/92 border border-[#C9933B]/65 p-2.5 sm:p-3 text-right text-[#FAF8F4]">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#E5C17A]">
                    Proposed System
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs font-semibold leading-snug">
                    3s Hook Ads &amp; Ordering Funnel
                  </p>
                </div>

                {/* Left Side: Desaturated Culinary Feed + Bounded Diagnostic Checklist */}
                <div
                  className="absolute inset-0 overflow-hidden bg-[#1D2220] text-[#FAF8F4]"
                  style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
                >
                  <img
                    src={GENERATED_MEDIA.handiFlambe}
                    alt="Khansamaa culinary flames baseline"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-50 contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30 pointer-events-none" />
                  <div className="absolute top-3 left-3 w-[44%] rounded-lg bg-[#191D1B]/92 border border-white/15 p-2.5 sm:p-3">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4A146]">
                      Current State
                    </p>
                    <p className="mt-1 text-[11px] sm:text-xs font-semibold text-white leading-snug">
                      Tiny Ads &amp; No Website Funnel
                    </p>
                  </div>
                </div>

                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#FAF8F4] pointer-events-none"
                  style={{ left: `${sliderPct}%` }}
                />

                <div className="absolute bottom-3 left-3 rounded bg-black/80 px-2.5 py-1 text-[11px] font-medium text-white">
                  Current Leaks
                </div>
                <div className="absolute bottom-3 right-3 rounded bg-[#14362D]/95 px-2.5 py-1 text-[11px] font-medium text-[#F5DFAF]">
                  Proposed Concept
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="before-after-slider"
                className="flex items-center justify-between text-xs font-medium text-[#47524D]"
              >
                <span>Slide to compare Current Leaks vs. Proposed Concept</span>
                <span className="font-mono tabular-nums text-[#14362D]">{sliderPct}%</span>
              </label>
              <input
                id="before-after-slider"
                type="range"
                min={10}
                max={90}
                value={sliderPct}
                onChange={(e) => setSliderPct(Number(e.target.value))}
                className="mt-2 w-full accent-[#14362D] cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl bg-white border border-[#E4DDD0] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs text-[#8C621F]">{activeDim.evidenceTag}</p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#14362D]">
                {activeDim.area}
              </h3>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-lg bg-[#FAF8F4] border border-[#E4DDD0] p-4">
                  <p className="text-xs font-semibold text-[#5D635F]">Current Situation</p>
                  <p className="mt-1.5 text-xs text-[#2E3532] leading-relaxed">
                    {activeDim.currentSituation}
                  </p>
                </div>
                <div className="rounded-lg bg-[#F0F5F2] border border-[#C6D8CF] p-4">
                  <p className="text-xs font-semibold text-[#14362D]">
                    Proposed Concept (Intended Outcome)
                  </p>
                  <p className="mt-1.5 text-xs text-[#1E332B] leading-relaxed">
                    {activeDim.proposedImprovement}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#EAE3D5]">
              <div>
                <p className="text-xs font-semibold text-[#8C621F]">Why This Improvement Matters</p>
                <p className="mt-1 text-xs text-[#3D4642] leading-relaxed">{activeDim.whyItMatters}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#14362D]">Potential Business Benefit</p>
                  <p className="mt-1 text-xs text-[#3D4642] leading-relaxed">
                    {activeDim.potentialBusinessBenefit}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#14362D]">Potential Operational Benefit</p>
                  <p className="mt-1 text-xs text-[#3D4642] leading-relaxed">
                    {activeDim.potentialOperationalBenefit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Observed @khansamaarestaurant Audit Findings (Clean Editorial Cards — Zero Screenshots) */}
        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#E4DDD0]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#8C621F]">Direct Channel Audit Findings</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#14362D]">
                Key observations from {KHANSAMAA_PROFILE.instagramHandle}
              </h3>
            </div>
            <p className="text-xs text-[#5D635F]">
              Every module in Chapter 04 addresses specific conversion and positioning gaps found on your profile.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {OBSERVED_INSTAGRAM_EVIDENCE.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-xl bg-white border border-[#E4DDD0] p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-[#8C621F]">
                      0{idx + 1} · {item.category}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-semibold text-[#14362D] leading-snug">
                    {item.caption}
                  </h4>
                  <p className="mt-2 text-xs text-[#47524D] leading-relaxed">
                    {item.observation}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EAE3D5]">
                  <p className="font-mono text-xs font-semibold text-[#14362D] tabular-nums">
                    {item.metric}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
