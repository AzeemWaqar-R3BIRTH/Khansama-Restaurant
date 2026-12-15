import React from 'react';
import { COST_OF_DOING_NOTHING, DIRECT_RIVALS } from '../data/khansamaaData';

export const CompetitiveAndCostSection: React.FC = () => {
  return (
    <section id="chapter02" className="scroll-mt-20 border-b border-[#E4DDD0] bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18 space-y-12 sm:space-y-14">
        {/* 3 Direct Gulshan e Iqbal Rivals */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Chapter 02 · Competitive Landscape &amp; Cost of Inaction
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
              style={{ textWrap: 'balance' }}
            >
              Where three successful Gulshan e Iqbal dining rivals win today and how Khansamaa outpaces them
            </h2>
            <p className="mt-3 text-base text-[#47524D] leading-relaxed">
              Diners comparing Mughlai, BBQ platters, and group dinner venues around Gulshan e Iqbal weigh digital clarity before picking a table. Here is how Khansamaa turns rival friction into your clearest advantage.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {DIRECT_RIVALS.map((rival, idx) => (
              <article
                key={rival.id}
                className="rounded-xl bg-white border border-[#E4DDD0] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-xs text-[#8C621F]">0{idx + 1} · Gulshan e Iqbal Rival</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#14362D]">
                    {rival.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5D635F]">{rival.positioning}</p>

                  <div className="mt-4 space-y-2.5 text-xs">
                    <div>
                      <p className="font-semibold text-[#14362D]">Their Digital Edge</p>
                      <p className="mt-0.5 text-[#47524D] leading-relaxed">{rival.digitalStrength}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#8C621F]">Their Friction Point</p>
                      <p className="mt-0.5 text-[#47524D] leading-relaxed">{rival.bookingFriction}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EAE3D5] text-xs">
                  <p className="font-semibold text-[#14362D]">Khansamaa Opportunity</p>
                  <p className="mt-1 text-[#2E3532] leading-relaxed">{rival.khansamaaOpportunity}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dedicated Cost of Doing Nothing */}
        <div className="rounded-xl bg-[#14362D] text-[#FAF8F4] p-5 sm:p-7 lg:p-10">
          <div className="max-w-3xl">
            <p className="text-xs text-[#E5C17A]">Commercial Opportunity Assessment</p>
            <h3
              className="mt-2 font-display text-2xl lg:text-3xl font-semibold"
              style={{ textWrap: 'balance' }}
            >
              The quiet cost of leaving the current digital journey unchanged
            </h3>
            <p className="mt-2.5 text-sm text-[#D6E0DC] leading-relaxed">
              Khansamaa already delights guests once they walk upstairs and taste the food. Yet leaving the current digital leaks unaddressed carries steady operational and booking leaks every week:
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COST_OF_DOING_NOTHING.map((item, index) => (
              <div
                key={item.title}
                className="rounded-lg bg-[#1A4237] border border-[#2A5B4D] p-5"
              >
                <p className="font-mono text-xs text-[#E5C17A]">0{index + 1}</p>
                <h4 className="mt-1.5 text-sm font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-xs text-[#D6E0DC] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
