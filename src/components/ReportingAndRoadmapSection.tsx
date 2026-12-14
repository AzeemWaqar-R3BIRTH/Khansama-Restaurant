import React from 'react';
import { REPORTING_METRICS, ROADMAP_PHASES } from '../data/khansamaaData';

export const ReportingAndRoadmapSection: React.FC = () => {
  return (
    <section id="chapter07" className="scroll-mt-20 border-b border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18 space-y-12 sm:space-y-16">
        {/* 1. Transparent Reporting & Commercial KPIs */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Chapter 07 · Accountability Metrics &amp; 90 Day Execution Roadmap
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
              style={{ textWrap: 'balance' }}
            >
              How Khansamaa verifies real progress without marketing jargon
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#47524D] leading-relaxed">
              Every month brings one plain English commercial scorecard tying digital channels to table inquiries, direct platter taps, Maps directions, and host desk bookings.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REPORTING_METRICS.map((metric) => (
              <article
                key={metric.id}
                className="rounded-xl bg-white border border-[#E4DDD0] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold text-[#8C621F]">{metric.category}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#14362D]">
                    {metric.name}
                  </h3>
                  <p className="mt-2.5 text-xs text-[#3D4642] leading-relaxed">
                    <strong className="text-[#14362D]">Measured signal:</strong> {metric.whatItMeasures}
                  </p>
                  <p className="mt-2 text-xs text-[#3D4642] leading-relaxed">
                    <strong className="text-[#14362D]">Commercial reason:</strong> {metric.whyItMatters}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EAE3D5] text-xs space-y-1.5">
                  <p className="text-[#47524D]">
                    <strong className="text-[#14362D]">Optimization action:</strong> {metric.optimizationUse}
                  </p>
                  <p className="text-[11px] text-[#6B665D]">
                    Source: {metric.dataSourceRequired}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. 90 Day Phased Execution Roadmap */}
        <div className="pt-12 border-t border-[#E4DDD0]">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Disciplined Phased Rollout
            </p>
            <h3 className="mt-1.5 font-display text-2xl lg:text-3xl font-semibold text-[#14362D]">
              Ninety days structured cleanly around kitchen readiness
            </h3>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-xl bg-[#14362D] text-[#FAF8F4] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#E5C17A] font-mono">
                    <span>{phase.phase}</span>
                    <span>{phase.window}</span>
                  </div>
                  <h4 className="mt-2 font-display text-2xl font-semibold text-white">
                    {phase.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#D6E0DC] leading-relaxed">{phase.focus}</p>
                </div>

                <ul className="pt-4 border-t border-[#2A5B4D] space-y-2 text-xs text-[#E5ECE9] list-disc pl-4 leading-relaxed">
                  {phase.milestones.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
