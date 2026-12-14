import React, { useState } from 'react';
import { OPERATING_MODELS, SERVICES_DATA } from '../data/khansamaaData';
import { brandAudio } from '../utils/soundEffects';

export const EcosystemAndModelsSection: React.FC = () => {
  const [activeEcoId, setActiveEcoId] = useState<string>('bookingPortal');
  const [comparedModelId, setComparedModelId] = useState<string>('individualFreelancers');

  const activeEcoService =
    SERVICES_DATA.find((s) => s.id === activeEcoId) ?? SERVICES_DATA[2];

  const rexModel = OPERATING_MODELS.find((m) => m.id === 'rexMedia') ?? OPERATING_MODELS[4];
  const altModel = OPERATING_MODELS.find((m) => m.id === comparedModelId) ?? OPERATING_MODELS[1];

  const comparisonRows: Array<[string, string, string]> = [
    ['When This Model Fits', altModel.suitabilityNote, rexModel.suitabilityNote],
    ['Coordination Requirements', altModel.coordination, rexModel.coordination],
    ['Creative Consistency', altModel.creativeConsistency, rexModel.creativeConsistency],
    ['Strategic Alignment', altModel.strategicAlignment, rexModel.strategicAlignment],
    ['Technical Capabilities', altModel.technicalCapability, rexModel.technicalCapability],
    ['Owner Management Workload', altModel.managementWorkload, rexModel.managementWorkload],
    ['Accountability', altModel.accountability, rexModel.accountability],
    ['Reporting Clarity', altModel.reporting, rexModel.reporting],
    [
      'Scalability & Flexibility',
      `${altModel.scalability} (${altModel.flexibility})`,
      `${rexModel.scalability} (${rexModel.flexibility})`,
    ],
    ['Operational Complexity', altModel.operationalComplexity, rexModel.operationalComplexity],
  ];

  return (
    <section id="chapter05" className="scroll-mt-20 border-b border-[#E4DDD0] bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18 space-y-12 sm:space-y-16">
        {/* 8-Module Connected Ecosystem */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Chapter 05 · Connected Growth Ecosystem &amp; Execution Model
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
              style={{ textWrap: 'balance' }}
            >
              Why an integrated system outperforms disconnected marketing chores
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#47524D] leading-relaxed">
              Reels spark craving, Google Maps captures nearby dinner intent, Meta campaigns scale group bookings, and your portal routes orders directly into WhatsApp. Select any module to trace how it strengthens its neighbours.
            </p>
          </div>

          <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SERVICES_DATA.map((srv) => {
                const isSelected = srv.id === activeEcoId;
                const isConnected = activeEcoService.connectedServiceIds.includes(srv.id);
                return (
                  <button
                    key={srv.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      brandAudio.playStationChord(srv.id);
                      setActiveEcoId(srv.id);
                    }}
                    className={`min-h-[44px] text-left rounded-xl p-4 sm:p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#14362D] text-[#FAF8F4] border-[#14362D]'
                        : isConnected
                          ? 'bg-white text-[#14362D] border-[#B07D2B] ring-1 ring-[#B07D2B]/30'
                          : 'bg-white/80 text-[#47524D] border-[#E4DDD0] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`truncate ${isSelected ? 'text-[#E5C17A]' : 'text-[#8C621F]'}`}>
                        {srv.code} · {srv.stationName}
                      </span>
                      {isConnected && !isSelected && (
                        <span className="font-semibold text-[#8C621F] whitespace-nowrap shrink-0">
                          Reinforces Active
                        </span>
                      )}
                    </div>
                    <h3
                      className={`mt-1.5 font-display text-base sm:text-lg font-semibold ${
                        isSelected ? 'text-white' : 'text-[#14362D]'
                      }`}
                    >
                      {srv.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isSelected ? 'text-[#D6E0DC]' : 'text-[#5D635F]'
                      }`}
                    >
                      {srv.ecosystemRole}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-xl bg-white border border-[#E4DDD0] p-5 sm:p-6">
              <p className="text-xs text-[#8C621F]">Ecosystem Synergy Detail</p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#14362D]">
                {activeEcoService.name}
              </h3>
              <p className="mt-2 text-sm text-[#3D4642] leading-relaxed">
                {activeEcoService.ecosystemRole}
              </p>

              <div className="mt-5 pt-4 border-t border-[#EAE3D5]">
                <p className="text-xs font-semibold text-[#14362D]">
                  Directly Connected Modules ({activeEcoService.connectedServiceIds.length})
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeEcoService.connectedServiceIds.map((cid) => {
                    const target = SERVICES_DATA.find((s) => s.id === cid);
                    if (!target) return null;
                    return (
                      <li
                        key={cid}
                        className="rounded-lg bg-[#FAF8F4] border border-[#EAE3D5] p-3"
                      >
                        <p className="text-xs font-semibold text-[#14362D]">
                          {target.code}. {target.name}
                        </p>
                        <p className="mt-1 text-xs text-[#47524D] leading-relaxed">
                          {target.ecosystemRole}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Option Operating Model Comparison */}
        <div className="pt-10 sm:pt-12 border-t border-[#DDD4C2]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#8C621F]">
                Operating Model Evaluation
              </p>
              <h3
                className="mt-2 font-display text-2xl lg:text-3xl font-semibold text-[#14362D]"
                style={{ textWrap: 'balance' }}
              >
                Why partner with Rex Media instead of hiring freelancers or managing internally?
              </h3>
              <p className="mt-2.5 text-sm text-[#47524D] leading-relaxed">
                In house staff or multi vendor retainers can suit four branch groups, yet single location fine dining venues thrive with one aligned partner owning creative, portal UX, search, and tracking together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 max-w-full">
              <label htmlFor="compare-model-select" className="text-xs font-medium text-[#47524D]">
                Compare Rex Media against:
              </label>
              <select
                id="compare-model-select"
                value={comparedModelId}
                onChange={(e) => {
                  brandAudio.playSoftClick();
                  setComparedModelId(e.target.value);
                }}
                className="min-h-[40px] max-w-full rounded-lg border border-[#C9BFA9] bg-white px-3 py-2 text-xs font-semibold text-[#14362D]"
              >
                {OPERATING_MODELS.filter((m) => m.id !== 'rexMedia').map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile & Small Tablet Stacked Comparison Cards */}
          <div className="mt-6 md:hidden space-y-3">
            {comparisonRows.map(([factor, altVal, rexVal]) => (
              <div key={factor} className="rounded-xl border border-[#E4DDD0] bg-white overflow-hidden">
                <div className="bg-[#FAF8F4] px-4 py-2.5 border-b border-[#E4DDD0]">
                  <p className="text-xs font-semibold text-[#14362D]">{factor}</p>
                </div>
                <div className="p-4 space-y-3 text-xs">
                  <div>
                    <p className="text-[11px] font-semibold text-[#6B665D]">{altModel.name}</p>
                    <p className="mt-1 text-[#47524D] leading-relaxed">{altVal}</p>
                  </div>
                  <div className="rounded-lg bg-[#F0F5F2] border border-[#C6D8CF] p-3">
                    <p className="text-[11px] font-semibold text-[#14362D]">{rexModel.name}</p>
                    <p className="mt-1 text-[#14362D] leading-relaxed font-medium">{rexVal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Landscape Tablet Comparison Table */}
          <div className="mt-6 hidden md:block overflow-x-auto rounded-xl border border-[#E4DDD0] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DDD0] bg-[#FAF8F4]">
                  <th className="py-3.5 px-5 text-xs font-semibold text-[#5D635F] w-1/4">
                    Evaluation Factor
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-[#47524D] w-[37.5%]">
                    {altModel.name}
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-[#14362D] bg-[#F0F5F2] w-[37.5%]">
                    {rexModel.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE3D5] text-xs">
                {comparisonRows.map(([factor, altVal, rexVal]) => (
                  <tr key={factor}>
                    <td className="py-3.5 px-5 font-semibold text-[#14362D] align-top">{factor}</td>
                    <td className="py-3.5 px-5 text-[#47524D] leading-relaxed align-top">{altVal}</td>
                    <td className="py-3.5 px-5 text-[#14362D] bg-[#F6FAF8] leading-relaxed align-top font-medium">
                      {rexVal}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
