import {
  AGENCY_CONTACT,
  CHAPTER_ONE_HOOK,
  DIRECT_RIVALS,
  KHANSAMAA_PROFILE,
  OPTIONAL_ADDONS,
  OWNER_PRIORITIES,
  PEACE_OF_MIND_RESPONSIBILITIES,
  SERVICES_DATA,
  ServiceJustification,
} from '../data/khansamaaData';

export interface PriorityRecommendation {
  selectedPriorityLabels: string[];
  headline: string;
  rationale: string;
  primaryServices: ServiceJustification[];
  supportingServices: ServiceJustification[];
  highlightedStations: string[];
}

export function rankServicesByPriorities(
  selectedPriorityIds: string[],
  services: ServiceJustification[] = SERVICES_DATA
): PriorityRecommendation {
  const activePriorities = OWNER_PRIORITIES.filter((p) => selectedPriorityIds.includes(p.id));

  if (activePriorities.length === 0) {
    return {
      selectedPriorityLabels: [],
      headline: 'Balanced Foundational & Growth Roadmap for Khansamaa Restaurant',
      rationale:
        'Select one or more business priorities above to tailor this proposal around your immediate goals, whether filling weeknight tables, expanding celebration bookings, or capturing direct platter orders.',
      primaryServices: services.filter((s) => s.tier === 'foundational'),
      supportingServices: services.filter((s) => s.tier !== 'foundational'),
      highlightedStations: ['visualBrand', 'bookingPortal', 'executiveAnalytics'],
    };
  }

  const scoreMap = new Map<string, number>();
  const stationSet = new Set<string>();

  for (const priority of activePriorities) {
    priority.recommendedServiceIds.forEach((serviceId, idx) => {
      const weight = 3 - Math.min(idx, 2);
      scoreMap.set(serviceId, (scoreMap.get(serviceId) ?? 0) + weight);
    });
    priority.highlightedStationIds.forEach((st) => stationSet.add(st));
  }

  const sorted = [...services].sort((a, b) => {
    const scoreDiff = (scoreMap.get(b.id) ?? 0) - (scoreMap.get(a.id) ?? 0);
    if (scoreDiff !== 0) return scoreDiff;
    const tierOrder = { foundational: 0, growth: 1, optional: 2 };
    return tierOrder[a.tier] - tierOrder[b.tier];
  });

  const primaryServices = sorted.filter((s) => (scoreMap.get(s.id) ?? 0) >= 2);
  const supportingServices = sorted.filter((s) => (scoreMap.get(s.id) ?? 0) < 2);

  const labels = activePriorities.map((p) => p.shortLabel);
  const headline =
    activePriorities.length === 1
      ? `Focused Strategy: ${activePriorities[0].label}`
      : `Coordinated Strategy for ${labels.join(' + ')}`;

  const rationale = activePriorities.map((p) => p.strategicFocus).join(' ');

  return {
    selectedPriorityLabels: activePriorities.map((p) => p.label),
    headline,
    rationale,
    primaryServices: primaryServices.length > 0 ? primaryServices : sorted.slice(0, 3),
    supportingServices,
    highlightedStations: Array.from(stationSet),
  };
}

export function formatPkr(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-US')}`;
}

export function calculateTotalRetainerPkr(services: ServiceJustification[] = SERVICES_DATA): number {
  return services.reduce((sum, srv) => sum + srv.monthlyFeePkr, 0);
}

export function calculateSelectedAddonsTotalPkr(selectedAddonIds: string[]): number {
  return OPTIONAL_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id)).reduce(
    (sum, addon) => sum + addon.feePkr,
    0
  );
}

export interface BriefExportPayload {
  selectedPriorityIds: string[];
  focusedServiceId: string;
  selectedAddonIds: string[];
}

export function generatePlainTextBrief(payload: BriefExportPayload): string {
  const recommendation = rankServicesByPriorities(payload.selectedPriorityIds);
  const focusedService =
    SERVICES_DATA.find((s) => s.id === payload.focusedServiceId) ?? SERVICES_DATA[0];

  const monthlyRetainerPkr = calculateTotalRetainerPkr(SERVICES_DATA);
  const addonsSelected = OPTIONAL_ADDONS.filter((a) => payload.selectedAddonIds.includes(a.id));
  const addonsTotalPkr = calculateSelectedAddonsTotalPkr(payload.selectedAddonIds);

  const lines: string[] = [
    `${AGENCY_CONTACT.platformName.toUpperCase()} · PERSONALIZED COMMERCIAL BRIEF (NON BINDING)`,
    `Prepared by ${AGENCY_CONTACT.name} for ${KHANSAMAA_PROFILE.brandName} (${KHANSAMAA_PROFILE.instagramHandle})`,
    `Strategic Hook: ${CHAPTER_ONE_HOOK}`,
    `Location: ${KHANSAMAA_PROFILE.address}`,
    `Hours: ${KHANSAMAA_PROFILE.hours} · Capacity: ${KHANSAMAA_PROFILE.capacity}`,
    `Agency Direct Contact: ${AGENCY_CONTACT.phoneDisplay} · ${AGENCY_CONTACT.email} · ${AGENCY_CONTACT.website}`,
    '======================================================================',
    '',
    '1. SELECTED BUSINESS OBJECTIVES',
    ...(recommendation.selectedPriorityLabels.length > 0
      ? recommendation.selectedPriorityLabels.map((l) => `* ${l}`)
      : ['* General Foundational & Growth Assessment (No specific priority filter applied)']),
    '',
    '2. STRATEGIC RECOMMENDATION',
    recommendation.headline,
    recommendation.rationale,
    '',
    '3. PRIORITIZED SERVICES & COMMERCIAL PURPOSE',
    ...recommendation.primaryServices.map(
      (s) =>
        `[${s.tier.toUpperCase()}] ${s.code}. ${s.name} (${formatPkr(s.monthlyFeePkr)} / month)\n  Problem: ${s.A_currentProblem}\n  Solution: ${s.D_proposedSolution}\n  Customer Benefit: ${s.F_customerBenefits[0]}\n  Financial Mechanism: ${s.H_financialBenefits}\n  KPIs: ${s.K_measurableIndicators.join('; ')}`
    ),
    '',
    `4. FEATURED EXPLORER STATION: ${focusedService.name}`,
    `  Operational Benefit: ${focusedService.I_operationalBenefits.join(' ')}`,
    `  Owner Peace of Mind: ${focusedService.J_timeSavingsPeaceOfMind}`,
    '',
    '5. DIRECT GULSHAN E IQBAL RIVAL BENCHMARKS',
    ...DIRECT_RIVALS.map((r) => `* ${r.name}: ${r.khansamaaOpportunity}`),
    '',
    '6. CENTRALIZED EXECUTION & OWNER PEACE OF MIND',
    ...PEACE_OF_MIND_RESPONSIBILITIES.map((item) => `* ${item.category}: ${item.task}`),
    'Note: Owner retains final authority over menu offers, pricing, and monthly ad ceilings while delegating daily production and campaign coordination.',
    '',
    '7. COMPLETE INVESTMENT BREAKDOWN (REVEALED IN CHAPTER 08)',
    ...SERVICES_DATA.map((s) => `* ${s.code}. ${s.name}: ${formatPkr(s.monthlyFeePkr)} / month`),
    `* Full 8 Service Monthly Retainer Total: ${formatPkr(monthlyRetainerPkr)} / month`,
    ...(addonsSelected.length > 0
      ? addonsSelected.map((a) => `* Selected Optional Add On · ${a.name}: ${formatPkr(a.feePkr)} (${a.billingLabel})`)
      : ['* Optional Add Ons: None selected yet (Custom Portal Build PKR 65,000 one time; Extra Shoot PKR 25,000 per session)']),
    ...(addonsTotalPkr > 0
      ? [`* Selected Add Ons Total: ${formatPkr(addonsTotalPkr)}`]
      : []),
    '* Note: Paid Meta ad spend (paid directly to Meta) and third party hosting/domain fees are separate from Rex Media management fees.',
    '',
    '8. RECOMMENDED NEXT STEPS',
    `1. Call or WhatsApp Rex Media on ${AGENCY_CONTACT.phoneDisplay} or email ${AGENCY_CONTACT.email}.`,
    '2. Confirm priority focus and preferred Phase 1 launch date.',
    '3. Share Partner access to Instagram, Meta Business Suite, and Google Business Profile, then schedule your 3 hour dining room shoot.',
    '',
    'Advisory Note: This personalized brief summarizes your interactive selections and does not constitute a binding contract.',
  ];

  return lines.join('\n');
}

export function buildInquirySubject(): string {
  return `Khansamaa Restaurant Growth Proposal · Audit & Launch Inquiry`;
}

export function buildInquiryBody(payload: BriefExportPayload): string {
  const recommendation = rankServicesByPriorities(payload.selectedPriorityIds);
  const monthlyTotal = calculateTotalRetainerPkr(SERVICES_DATA);
  const selectedLabels =
    recommendation.selectedPriorityLabels.length > 0
      ? recommendation.selectedPriorityLabels.join(', ')
      : 'Balanced 8 Service Growth Plan';

  return [
    `Hello ${AGENCY_CONTACT.name} team,`,
    '',
    `We reviewed the ${AGENCY_CONTACT.platformName} growth proposal for ${KHANSAMAA_PROFILE.brandName} (${KHANSAMAA_PROFILE.instagramHandle}) and would like to schedule our kick off review.`,
    '',
    `Selected Priorities: ${selectedLabels}`,
    `Proposed 8 Service Monthly Retainer: ${formatPkr(monthlyTotal)} / month`,
    `Venue: ${KHANSAMAA_PROFILE.address} (${KHANSAMAA_PROFILE.hours})`,
    '',
    'Please share available times this week for our discovery call and Phase 1 dining room shoot schedule.',
  ].join('\n');
}
