import React, { useState } from 'react';
import { ShieldCheck, Clock, Users } from 'lucide-react';
import { PEACE_OF_MIND_RESPONSIBILITIES } from '../data/khansamaaData';
import { brandAudio } from '../utils/soundEffects';

export const SimulatorAndPeaceSection: React.FC = () => {
  const [peaceViewMode, setPeaceViewMode] = useState<'centralized' | 'diy'>('centralized');

  return (
    <section id="chapter06" className="scroll-mt-20 border-b border-[#E4DDD0] bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Chapter 06 · Operational Delegation &amp; Owner Workload Relief
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
              style={{ textWrap: 'balance' }}
            >
              Keep final authority over dishes and offers while handing over daily execution
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#47524D] leading-relaxed">
              Running a 100 seat Gulshan dining room from 6:00 PM to 2:00 AM already demands sharp kitchen and host leadership. Rex Media removes vendor chasing and creative bottlenecks while leaving pricing, hospitality, and spending ceilings under your approval. Complete investment breakdown follows in Chapter 08.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-lg bg-white border border-[#DDD4C2] p-1 w-full sm:w-auto self-start shrink-0">
            <button
              type="button"
              aria-pressed={peaceViewMode === 'centralized'}
              onClick={() => {
                brandAudio.playSoftClick();
                setPeaceViewMode('centralized');
              }}
              className={`min-h-[40px] px-3 sm:px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                peaceViewMode === 'centralized'
                  ? 'bg-[#14362D] text-[#FAF8F4]'
                  : 'text-[#47524D] hover:text-[#14362D]'
              }`}
            >
              Centralized with Rex Media
            </button>
            <button
              type="button"
              aria-pressed={peaceViewMode === 'diy'}
              onClick={() => {
                brandAudio.playSoftClick();
                setPeaceViewMode('diy');
              }}
              className={`min-h-[40px] px-3 sm:px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                peaceViewMode === 'diy'
                  ? 'bg-[#8C621F] text-white'
                  : 'text-[#47524D] hover:text-[#14362D]'
              }`}
            >
              Handled Manually Today
            </button>
          </div>
        </div>

        {/* 10 Delegated Operational Workflows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {PEACE_OF_MIND_RESPONSIBILITIES.map((item) => (
            <div
              key={item.task}
              className={`rounded-xl p-4 border transition-colors flex flex-col justify-between ${
                peaceViewMode === 'centralized'
                  ? 'bg-white border-[#C6D8CF]'
                  : 'bg-[#FAF8F4] border-[#E4DDD0]'
              }`}
            >
              <div>
                <p className="text-[11px] font-semibold text-[#8C621F]">{item.category}</p>
                <p className="mt-1 text-xs font-semibold text-[#14362D] leading-snug">{item.task}</p>
              </div>
              <p
                className={`mt-3 pt-2.5 border-t border-[#EAE3D5] text-[11px] font-medium leading-relaxed ${
                  peaceViewMode === 'centralized' ? 'text-[#14362D]' : 'text-[#8C621F]'
                }`}
              >
                {peaceViewMode === 'centralized'
                  ? 'Managed by Rex Media · Owner approves in 20 min cycle'
                  : 'Consumes owner & manager hours between evening prep'}
              </p>
            </div>
          ))}
        </div>

        {/* Owner Decision Authority Pillars */}
        <div className="rounded-xl bg-[#14362D] text-[#FAF8F4] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#E5C17A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-white">Full Owner Approval Control</h3>
              <p className="mt-1 text-xs text-[#D6E0DC] leading-relaxed">
                Every promotional offer, platter spotlight, celebration decor tier, and monthly ad budget cap is approved by Khansamaa before publishing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-[#E5C17A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-white">20 Minute Executive Rhythm</h3>
              <p className="mt-1 text-xs text-[#D6E0DC] leading-relaxed">
                Structured monthly batches eliminate daily designer chasing and ad hoc poster edits during prime 6 PM to 2 AM dinner hours.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Users className="w-5 h-5 text-[#E5C17A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-white">Zero Floor Disruption</h3>
              <p className="mt-1 text-xs text-[#D6E0DC] leading-relaxed">
                Filming schedules run inside one calm pre service window once a month, leaving chefs and floor servers focused on guest hospitality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
