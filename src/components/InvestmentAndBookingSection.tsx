import React, { useEffect } from 'react';
import { Download, Mail, MessageSquare, Phone, Check } from 'lucide-react';
import {
  AGENCY_CONTACT,
  KHANSAMAA_PROFILE,
  OPTIONAL_ADDONS,
  SCOPE_BOUNDARIES,
  SERVICES_DATA,
} from '../data/khansamaaData';
import {
  PriorityRecommendation,
  buildInquiryBody,
  calculateSelectedAddonsTotalPkr,
  calculateTotalRetainerPkr,
  formatPkr,
} from '../utils/proposalLogic';
import {
  downloadBrandedProposalPdf,
  preloadAgencyLogoDataUrl,
} from '../utils/generateProposalPdf';
import { brandAudio } from '../utils/soundEffects';

interface InvestmentAndBookingSectionProps {
  selectedPriorityIds: string[];
  focusedServiceId: string;
  selectedAddonIds: string[];
  onToggleAddon: (addonId: string) => void;
  recommendation: PriorityRecommendation;
  onOpenInquiryModal: () => void;
}

export const InvestmentAndBookingSection: React.FC<InvestmentAndBookingSectionProps> = ({
  selectedPriorityIds,
  focusedServiceId,
  selectedAddonIds,
  onToggleAddon,
  recommendation,
  onOpenInquiryModal,
}) => {
  useEffect(() => {
    preloadAgencyLogoDataUrl();
  }, []);

  const monthlyRetainerPkr = calculateTotalRetainerPkr(SERVICES_DATA);
  const selectedAddonsTotalPkr = calculateSelectedAddonsTotalPkr(selectedAddonIds);

  const briefPayload = {
    selectedPriorityIds,
    focusedServiceId,
    selectedAddonIds,
  };

  const whatsappUrl = `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    buildInquiryBody(briefPayload)
  )}`;

  const handleDownloadPdf = () => {
    brandAudio.playBrassChime(1.05);
    // Synchronous doc.save inside click handler for mobile & Safari popup compatibility
    downloadBrandedProposalPdf(briefPayload);
  };

  return (
    <section id="chapter08" data-testid="chapter-eight-investment" className="scroll-mt-20 bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-18 space-y-12 sm:space-y-14">
        {/* 1. Complete 8-Module Monthly Retainer Breakdown (Revealed Strictly Here in Chapter 08) */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#8C621F]">
              Chapter 08 · Complete Investment Breakdown &amp; Launch Booking
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#14362D]"
              style={{ textWrap: 'balance' }}
            >
              Transparent PKR 350,000 / month retainer across all eight core service modules
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#47524D] leading-relaxed">
              Every module below maps directly to the leaks audited in Chapters 01 through 07. Fixed management fees stay cleanly separated from your chosen Meta ad spend budget.
            </p>
          </div>

          {/* Mobile & Small Tablet Stacked Investment Cards */}
          <div className="mt-6 md:hidden space-y-3">
            {SERVICES_DATA.map((srv) => (
              <div
                key={srv.id}
                className="rounded-xl bg-white border border-[#E4DDD0] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono font-semibold text-[#8C621F] capitalize">
                      Module {srv.code} · {srv.tier}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#14362D] leading-snug">
                      {srv.name}
                    </h3>
                  </div>
                  <p className="font-mono text-sm font-semibold text-[#14362D] tabular-nums whitespace-nowrap shrink-0">
                    {formatPkr(srv.monthlyFeePkr)} / mo
                  </p>
                </div>
                <p className="text-xs text-[#47524D] leading-relaxed">
                  {srv.deliverables.join(' · ')}
                </p>
              </div>
            ))}

            <div className="rounded-xl bg-[#F0F5F2] border-2 border-[#14362D] p-4 flex items-center justify-between gap-3">
              <p className="font-display text-base font-semibold text-[#14362D]">
                Total 8 Module Retainer
              </p>
              <p className="font-mono text-lg font-semibold text-[#14362D] tabular-nums whitespace-nowrap">
                {formatPkr(monthlyRetainerPkr)} / mo
              </p>
            </div>
          </div>

          {/* Desktop & Tablet Table */}
          <div className="mt-8 hidden md:block overflow-x-auto rounded-xl bg-white border border-[#E4DDD0]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DDD0] bg-[#FAF8F4] text-xs font-semibold text-[#5D635F]">
                  <th className="py-3.5 px-5">Module</th>
                  <th className="py-3.5 px-5">Service Scope &amp; Deliverables</th>
                  <th className="py-3.5 px-5">Tier</th>
                  <th className="py-3.5 px-5 text-right">Monthly Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE3D5] text-xs">
                {SERVICES_DATA.map((srv) => (
                  <tr key={srv.id} className="hover:bg-[#FAF8F4]/70">
                    <td className="py-4 px-5 font-mono font-semibold text-[#8C621F] align-top whitespace-nowrap">
                      {srv.code}
                    </td>
                    <td className="py-4 px-5 align-top">
                      <p className="font-semibold text-sm text-[#14362D]">{srv.name}</p>
                      <p className="mt-1 text-[#47524D] leading-relaxed">
                        {srv.deliverables.join(' · ')}
                      </p>
                    </td>
                    <td className="py-4 px-5 capitalize font-medium text-[#47524D] align-top whitespace-nowrap">
                      {srv.tier}
                    </td>
                    <td className="py-4 px-5 text-right font-mono text-sm font-semibold text-[#14362D] tabular-nums align-top whitespace-nowrap">
                      {formatPkr(srv.monthlyFeePkr)} / mo
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#14362D] bg-[#F0F5F2]">
                  <td colSpan={3} className="py-4 px-5 font-display text-lg font-semibold text-[#14362D]">
                    Total Monthly Management Retainer (All 8 Modules)
                  </td>
                  <td
                    data-testid="total-retainer-amount"
                    className="py-4 px-5 text-right font-mono text-xl font-semibold text-[#14362D] tabular-nums whitespace-nowrap"
                  >
                    {formatPkr(monthlyRetainerPkr)} / month
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Interactive Optional Add-Ons */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {OPTIONAL_ADDONS.map((addon) => {
              const selected = selectedAddonIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    brandAudio.playSoftClick();
                    onToggleAddon(addon.id);
                  }}
                  className={`min-h-[44px] text-left rounded-xl p-4 sm:p-5 border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#14362D] text-[#FAF8F4] border-[#14362D]'
                      : 'bg-white text-[#14362D] border-[#E4DDD0] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div>
                      <p className={`text-xs font-semibold ${selected ? 'text-[#E5C17A]' : 'text-[#8C621F]'}`}>
                        Optional Add On · {addon.billingLabel}
                      </p>
                      <h3 className="mt-1 font-display text-base sm:text-lg font-semibold">{addon.name}</h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums">
                        {formatPkr(addon.feePkr)}
                      </span>
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded border ${
                          selected
                            ? 'bg-[#D4A146] border-[#D4A146] text-[#14362D]'
                            : 'border-[#C9BFA9]'
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      </span>
                    </div>
                  </div>
                  <p className={`mt-2 text-xs leading-relaxed ${selected ? 'text-[#D6E0DC]' : 'text-[#47524D]'}`}>
                    {addon.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Transparent Scope Boundaries */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            <div className="rounded-xl bg-white border border-[#E4DDD0] p-5">
              <h4 className="text-sm font-semibold text-[#14362D]">
                Ad Spend &amp; Third Party Expenses
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#47524D] list-disc pl-4 leading-relaxed">
                {SCOPE_BOUNDARIES.additionalCostsAndThirdParty.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white border border-[#E4DDD0] p-5">
              <h4 className="text-sm font-semibold text-[#14362D]">
                Khansamaa Team Responsibilities
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#47524D] list-disc pl-4 leading-relaxed">
                {SCOPE_BOUNDARIES.clientResponsibilities.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white border border-[#E4DDD0] p-5">
              <h4 className="text-sm font-semibold text-[#14362D]">
                Clear Scope Boundaries
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#47524D] list-disc pl-4 leading-relaxed">
                {SCOPE_BOUNDARIES.scopeLimitations.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Personalized Executive Summary, Synchronous Branded PDF & Booking Desk */}
        <div
          id="summary"
          data-testid="personalized-summary"
          className="rounded-xl bg-[#14362D] text-[#FAF8F4] p-5 sm:p-7 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#2A5B4D]">
            <div>
              <p className="text-xs text-[#E5C17A]">
                Executive Summary &amp; Phase 01 Activation
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                Khansamaa Restaurant Launch Summary
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#D6E0DC]">
                Synced live with your selected business priorities and optional scope preferences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                data-testid="download-pdf-btn"
                onClick={handleDownloadPdf}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#D4A146] text-[#0D1F1A] hover:bg-[#E1B25D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Branded PDF</span>
              </button>

              <button
                type="button"
                data-testid="open-inquiry-modal-btn"
                onClick={() => {
                  brandAudio.playSoftClick();
                  onOpenInquiryModal();
                }}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#1E4A3E] text-[#FAF8F4] border border-[#346C5C] hover:bg-[#25594B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email &amp; Brief Options</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#1E4A3E] text-[#FAF8F4] border border-[#346C5C] hover:bg-[#25594B] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#E5C17A]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={AGENCY_CONTACT.phoneUri}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#1E4A3E] text-[#FAF8F4] border border-[#346C5C] hover:bg-[#25594B] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#E5C17A]" aria-hidden="true" />
                <span>{AGENCY_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 sm:mt-7 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-xs">
            <div className="rounded-lg bg-[#1A4237] border border-[#2A5B4D] p-5">
              <p className="font-semibold text-[#E5C17A]">1. Selected Objectives</p>
              {recommendation.selectedPriorityLabels.length > 0 ? (
                <ul className="mt-2.5 space-y-1.5 text-[#E5ECE9] list-disc pl-4 leading-relaxed">
                  {recommendation.selectedPriorityLabels.map((lbl) => (
                    <li key={lbl}>{lbl}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-[#D6E0DC] leading-relaxed">
                  Balanced 8 Service Foundational &amp; Growth Roadmap.
                </p>
              )}
              <p className="mt-3 text-[#C7D4CE] leading-relaxed">{recommendation.rationale}</p>
            </div>

            <div className="rounded-lg bg-[#1A4237] border border-[#2A5B4D] p-5">
              <p className="font-semibold text-[#E5C17A]">2. Priority Modules Included</p>
              <ul className="mt-2.5 space-y-2 text-[#E5ECE9] leading-relaxed">
                {recommendation.primaryServices.map((srv) => (
                  <li key={srv.id}>
                    <span className="font-semibold text-white">{srv.code}. {srv.name}:</span>{' '}
                    <span className="text-[#D6E0DC]">{srv.E_immediateImprovements[0]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-[#1A4237] border border-[#2A5B4D] p-5">
              <p className="font-semibold text-[#E5C17A]">3. Investment &amp; Scope Summary</p>
              <p className="mt-2.5 text-[#D6E0DC] leading-relaxed">
                <strong className="text-white">Full 8 Module Retainer:</strong>{' '}
                <span className="font-mono text-[#E5C17A] tabular-nums">{formatPkr(monthlyRetainerPkr)} / month</span>
              </p>
              {selectedAddonsTotalPkr > 0 && (
                <p className="mt-1.5 text-[#D6E0DC] leading-relaxed">
                  <strong className="text-white">Selected Optional Add Ons:</strong>{' '}
                  <span className="font-mono text-[#E5C17A] tabular-nums">{formatPkr(selectedAddonsTotalPkr)}</span>
                </p>
              )}
              <p className="mt-2 text-[#D6E0DC] leading-relaxed">
                <strong className="text-white">Phase 1 Shoot &amp; Portal Launch:</strong>{' '}
                Scheduled within Days 1 to 30 following Partner account access.
              </p>
              <p className="mt-2 text-[#C7D4CE] leading-relaxed">
                Prepared for {KHANSAMAA_PROFILE.brandName} · Non binding commercial brief.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
