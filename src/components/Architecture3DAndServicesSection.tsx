import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { SERVICES_DATA, ServiceJustification, ServiceTier } from '../data/khansamaaData';
import { KhansamaaStage3D, StationId } from './KhansamaaStage3D';
import { brandAudio } from '../utils/soundEffects';

interface Architecture3DAndServicesSectionProps {
  activeStationId: StationId;
  onSelectStation: (id: StationId) => void;
  highlightedServiceIds: string[];
  expandedServiceId: string | null;
  onToggleExpandService: (id: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const TIER_LABELS: Record<'all' | ServiceTier, string> = {
  all: 'All 8 Modules',
  foundational: 'Foundational (Essential Now)',
  growth: 'Growth (Recommended)',
  optional: 'Optional Phase 2',
};

const TIER_BADGE_TEXT: Record<ServiceTier, string> = {
  foundational: 'Foundational · Essential Now',
  growth: 'Growth · Recommended',
  optional: 'Optional · Phase 2 Expansion',
};

export const Architecture3DAndServicesSection: React.FC<Architecture3DAndServicesSectionProps> = ({
  activeStationId,
  onSelectStation,
  highlightedServiceIds,
  expandedServiceId,
  onToggleExpandService,
  soundEnabled,
  onToggleSound,
}) => {
  const [explodedAmount, setExplodedAmount] = useState(0);
  const [tierFilter, setTierFilter] = useState<'all' | ServiceTier>('all');

  const activeStationService: ServiceJustification =
    SERVICES_DATA.find((s) => s.id === activeStationId) ?? SERVICES_DATA[0];

  const visibleServices =
    tierFilter === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.tier === tierFilter);

  const handleJumpToCard = (serviceId: string) => {
    if (expandedServiceId !== serviceId) {
      onToggleExpandService(serviceId);
    }
    const el = document.getElementById(`service-${serviceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="chapter04" className="scroll-mt-20 border-b border-[#E4DDD0] bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18 space-y-12 sm:space-y-14">
        {/* Stage 2: 3D Architecture Explorer + 6-Stage Journey */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Chapter 04 · 3D System Architecture &amp; 8 Core Service Justifications
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
              style={{ textWrap: 'balance' }}
            >
              Inspect how eight synchronized modules orbit Khansamaa’s dining room
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#47524D] leading-relaxed">
              Click any orbital station around Khansamaa’s central brass deg or adjust the explode layers slider to examine how each service repairs a specific leak along your guest’s journey from discovery to seated cover.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <KhansamaaStage3D
                activeStationId={activeStationId}
                highlightedStations={highlightedServiceIds}
                onSelectStation={onSelectStation}
                explodedAmount={explodedAmount}
                onChangeExploded={setExplodedAmount}
                soundEnabled={soundEnabled}
                onToggleSound={onToggleSound}
              />
            </div>

            {/* 6-Stage Customer Order Journey Impact */}
            <div className="lg:col-span-5 rounded-xl bg-white border border-[#E4DDD0] p-6">
              <div className="flex items-center justify-between gap-2 text-xs text-[#8C621F]">
                <span>Station {activeStationService.code} · Customer Journey Impact</span>
                <span className="font-medium capitalize">{activeStationService.tier}</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#14362D]">
                {activeStationService.stationName}
              </h3>
              <p className="mt-1 text-xs text-[#5D635F]">{activeStationService.name}</p>

              <ol className="mt-5 space-y-3">
                {activeStationService.journeyImpact.map((step, idx) => (
                  <li
                    key={step.stage}
                    className="rounded-lg bg-[#FAF8F4] border border-[#EAE3D5] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#8C621F]">
                      <span>0{idx + 1} · {step.stage}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#14362D]">{step.title}</p>
                    <p className="mt-0.5 text-xs text-[#47524D] leading-relaxed">{step.detail}</p>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => {
                  brandAudio.playSoftClick();
                  handleJumpToCard(activeStationService.id);
                }}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14362D] text-[#FAF8F4] px-4 py-2.5 text-xs font-semibold hover:bg-[#1D4B3F] transition-colors cursor-pointer"
              >
                <span>Open Full 12 Point Justification for {activeStationService.code}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 8 Core Service Justification Modules (Zero Pricing Upfront) */}
        <div id="services" className="pt-10 border-t border-[#DDD4C2]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8C621F]">
                Mandatory Service Justification Engine (Elements A through L)
              </p>
              <h3 className="mt-1.5 font-display text-2xl lg:text-3xl font-semibold text-[#14362D]">
                Why every module is necessary before discussing commercial investment
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services by priority tier">
              {(['all', 'foundational', 'growth', 'optional'] as const).map((tier) => {
                const active = tierFilter === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      brandAudio.playSoftClick();
                      setTierFilter(tier);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14362D] text-[#FAF8F4]'
                        : 'bg-white text-[#14362D] border border-[#DDD4C2] hover:bg-[#EFE9DC]'
                    }`}
                  >
                    {TIER_LABELS[tier]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {visibleServices.map((srv) => {
              const isExpanded = expandedServiceId === srv.id;
              const isPriorityMatch = highlightedServiceIds.includes(srv.id);

              return (
                <article
                  key={srv.id}
                  id={`service-${srv.id}`}
                  className={`rounded-xl bg-white border transition-colors ${
                    isPriorityMatch ? 'border-[#C9933B]' : 'border-[#E4DDD0]'
                  }`}
                >
                  <div className="p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#8C621F]">
                          Module {srv.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#14362D]">
                          {TIER_BADGE_TEXT[srv.tier]}
                        </span>
                        {isPriorityMatch && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#8C621F]">
                              Priority Match
                            </span>
                          </>
                        )}
                      </div>

                      <h4 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#14362D]">
                        {srv.name}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#47524D] leading-relaxed">
                        {srv.shortHook}
                      </p>
                      <p className="mt-2 text-xs text-[#6B665D]">
                        <strong className="text-[#14362D]">Why this tier:</strong> {srv.tierReason}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (soundEnabled) brandAudio.playStationChord(srv.id);
                          onSelectStation(srv.id as StationId);
                          document.getElementById('chapter04')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#F5F1E8] text-[#14362D] border border-[#DDD4C2] hover:bg-[#EAE3D5] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Inspect in 3D
                      </button>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => {
                          brandAudio.playSoftClick();
                          onToggleExpandService(srv.id);
                        }}
                        className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#14362D] text-[#FAF8F4] hover:bg-[#1D4B3F] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide 12 Point Case' : srv.ctaLabel}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-4 sm:pt-5 border-t border-[#EAE3D5] bg-[#FAF8F4]/70 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#8C621F]">A. Current Business Problem</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.A_currentProblem}</p>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#8C621F]">B. Why This Service Is Necessary</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.B_whyNecessary}</p>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#8C621F]">C. Cost of Inaction</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.C_costOfInaction}</p>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">D. Rex Media Proposed Solution</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.D_proposedSolution}</p>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">E. Immediate Practical Improvements</p>
                        <ul className="mt-1.5 space-y-1 text-[#3D4642] list-disc pl-4 leading-relaxed">
                          {srv.E_immediateImprovements.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">F. Customer Experience Benefits</p>
                        <ul className="mt-1.5 space-y-1 text-[#3D4642] list-disc pl-4 leading-relaxed">
                          {srv.F_customerBenefits.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">G. Commercial Business Benefits</p>
                        <ul className="mt-1.5 space-y-1 text-[#3D4642] list-disc pl-4 leading-relaxed">
                          {srv.G_businessBenefits.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">H. Financial &amp; Profitability Mechanism</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.H_financialBenefits}</p>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">I. Operational Simplification</p>
                        <ul className="mt-1.5 space-y-1 text-[#3D4642] list-disc pl-4 leading-relaxed">
                          {srv.I_operationalBenefits.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">J. Time Savings &amp; Owner Peace of Mind</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.J_timeSavingsPeaceOfMind}</p>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">K. Measurable Performance KPIs</p>
                        <ul className="mt-1.5 space-y-1 text-[#3D4642] list-disc pl-4 leading-relaxed">
                          {srv.K_measurableIndicators.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-white border border-[#E4DDD0] p-4">
                        <p className="font-semibold text-[#14362D]">L. Long Term Equity Value</p>
                        <p className="mt-1.5 text-[#3D4642] leading-relaxed">{srv.L_longTermValue}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
