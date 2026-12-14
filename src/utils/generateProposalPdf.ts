import { jsPDF } from 'jspdf';
import {
  AGENCY_CONTACT,
  AGENCY_LOGO_URL,
  CHAPTER_ONE_HOOK,
  DIRECT_RIVALS,
  KHANSAMAA_PROFILE,
  OPTIONAL_ADDONS,
  PEACE_OF_MIND_RESPONSIBILITIES,
  ROADMAP_PHASES,
  SCOPE_BOUNDARIES,
  SERVICES_DATA,
} from '../data/khansamaaData';
import {
  BriefExportPayload,
  calculateSelectedAddonsTotalPkr,
  calculateTotalRetainerPkr,
  formatPkr,
  rankServicesByPriorities,
} from './proposalLogic';

function sanitizePdfText(input: string): string {
  // Guarantee zero hyphens or dashes in rendered proposal copy while keeping clean readable words
  return input.replace(/[—–-]/g, ' ');
}

let cachedBannerLogoDataUrl: string | null = null;
let preloadStarted = false;

function buildBannerWithOptionalImage(img: HTMLImageElement | null): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 334;
  canvas.height = 102;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Matte charcoal-black lockup replicating REX UNFOLD mark
  ctx.fillStyle = '#121312';
  ctx.fillRect(0, 0, 334, 102);
  ctx.strokeStyle = '#2C2D2A';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 332, 100);

  if (img && img.naturalWidth > 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighten';
    ctx.drawImage(img, 14, 16, 68, 68);
    ctx.restore();
  } else {
    ctx.fillStyle = '#F2EAD7';
    ctx.font = 'bold 34px "Bebas Neue", "Arial Narrow", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('R', 48, 52);
  }

  ctx.fillStyle = '#F2EAD7';
  ctx.font = '400 54px "Bebas Neue", "Arial Narrow", Impact, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('REX UNFOLD', 94, 54);

  return canvas.toDataURL('image/png');
}

export function preloadAgencyLogoDataUrl(): void {
  if (preloadStarted || typeof window === 'undefined' || typeof Image === 'undefined') return;
  preloadStarted = true;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  const renderCached = () => {
    try {
      cachedBannerLogoDataUrl = buildBannerWithOptionalImage(img);
    } catch {
      cachedBannerLogoDataUrl = buildBannerWithOptionalImage(null);
    }
  };
  img.onload = () => {
    if (document.fonts?.ready) {
      document.fonts.ready.then(renderCached).catch(renderCached);
    } else {
      renderCached();
    }
  };
  img.onerror = () => {
    cachedBannerLogoDataUrl = buildBannerWithOptionalImage(null);
  };
  img.src = AGENCY_LOGO_URL;
}

function getAgencyLogoPngDataUrl(): string {
  if (cachedBannerLogoDataUrl) return cachedBannerLogoDataUrl;
  return buildBannerWithOptionalImage(null);
}

export function downloadBrandedProposalPdf(payload: BriefExportPayload): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 42;
  const maxContentW = pageWidth - marginX * 2;

  const recommendation = rankServicesByPriorities(payload.selectedPriorityIds);
  const totalRetainerPkr = calculateTotalRetainerPkr(SERVICES_DATA);
  const selectedAddons = OPTIONAL_ADDONS.filter((a) => payload.selectedAddonIds.includes(a.id));
  const addonsTotalPkr = calculateSelectedAddonsTotalPkr(payload.selectedAddonIds);

  let y = 44;

  const drawFooter = (pageNum: number) => {
    doc.setDrawColor(218, 209, 191);
    doc.line(marginX, pageHeight - 40, pageWidth - marginX, pageHeight - 40);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(93, 99, 95);
    doc.text(
      sanitizePdfText(
        `${AGENCY_CONTACT.name} · ${AGENCY_CONTACT.phoneDisplay} · ${AGENCY_CONTACT.email} · ${AGENCY_CONTACT.websiteDisplay}`
      ),
      marginX,
      pageHeight - 24
    );
    doc.text(`Page ${pageNum}`, pageWidth - marginX, pageHeight - 24, { align: 'right' });
  };

  let pageNumber = 1;
  const ensureSpace = (neededPt: number) => {
    if (y + neededPt > pageHeight - 58) {
      drawFooter(pageNumber);
      doc.addPage();
      pageNumber += 1;
      y = 46;
    }
  };

  const addSectionHeading = (kicker: string, title: string) => {
    ensureSpace(48);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(140, 98, 31);
    doc.text(sanitizePdfText(kicker.toUpperCase()), marginX, y);
    y += 14;
    doc.setFont('times', 'bold');
    doc.setFontSize(14.5);
    doc.setTextColor(20, 54, 45);
    const wrapped = doc.splitTextToSize(sanitizePdfText(title), maxContentW);
    doc.text(wrapped, marginX, y);
    y += wrapped.length * 17 + 4;
  };

  const addParagraph = (text: string, fontSize = 9.5, color: [number, number, number] = [55, 63, 59]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const wrapped = doc.splitTextToSize(sanitizePdfText(text), maxContentW);
    ensureSpace(wrapped.length * (fontSize + 3.5) + 6);
    doc.text(wrapped, marginX, y);
    y += wrapped.length * (fontSize + 3.5) + 6;
  };

  // Header Banner
  doc.setFillColor(20, 54, 45);
  doc.rect(0, 0, pageWidth, 134, 'F');

  const logoPng = getAgencyLogoPngDataUrl();
  if (logoPng) {
    doc.addImage(logoPng, 'PNG', marginX, 22, 148, 45);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(229, 193, 122);
  doc.text('COMMERCIAL GROWTH PROPOSAL · NON BINDING', pageWidth - marginX, 34, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(230, 236, 233);
  doc.text(`Prepared for ${sanitizePdfText(KHANSAMAA_PROFILE.brandName)}`, pageWidth - marginX, 50, {
    align: 'right',
  });
  doc.text(sanitizePdfText(KHANSAMAA_PROFILE.instagramHandle), pageWidth - marginX, 62, {
    align: 'right',
  });

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(250, 248, 244);
  const hookLines = doc.splitTextToSize(sanitizePdfText(CHAPTER_ONE_HOOK), maxContentW);
  doc.text(hookLines, marginX, 88);

  y = 158;

  // Client Baseline & Direct Clickable Links
  addSectionHeading('Chapter 01 · Venue Baseline & Agency Links', 'Khansamaa Restaurant Profile & Direct Access');
  addParagraph(
    `Branch & Hours: ${KHANSAMAA_PROFILE.address} · ${KHANSAMAA_PROFILE.hours} · ${KHANSAMAA_PROFILE.capacity} · Venue Desk ${KHANSAMAA_PROFILE.venuePhone}`
  );
  addParagraph(
    `Observed Baseline: ${KHANSAMAA_PROFILE.observedAudit.followers} Instagram followers across ${KHANSAMAA_PROFILE.observedAudit.posts} posts · Peak reels ${KHANSAMAA_PROFILE.observedAudit.peakReels} · Platters ${KHANSAMAA_PROFILE.observedAudit.platterPriceRangePkr}`
  );

  // Clickable action link row
  ensureSpace(26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(20, 54, 45);
  const links: Array<{ label: string; url: string }> = [
    { label: `Call ${AGENCY_CONTACT.phoneDisplay}`, url: AGENCY_CONTACT.phoneUri },
    { label: 'WhatsApp Rex Media', url: `https://wa.me/${AGENCY_CONTACT.whatsappNumber}` },
    { label: `Email ${AGENCY_CONTACT.email}`, url: `mailto:${AGENCY_CONTACT.email}` },
    { label: 'Visit rexmedia.ae', url: AGENCY_CONTACT.website },
    { label: 'Google Maps Location', url: KHANSAMAA_PROFILE.mapsQueryUrl },
  ];
  let linkX = marginX;
  for (const item of links) {
    const label = sanitizePdfText(item.label);
    const widthPt = doc.getTextWidth(label) + 12;
    if (linkX + widthPt > pageWidth - marginX) {
      y += 16;
      linkX = marginX;
    }
    doc.textWithLink(label, linkX, y, { url: item.url });
    linkX += widthPt + 6;
  }
  y += 22;

  // Chapter 01 Priorities
  addSectionHeading('Selected Owner Priorities', recommendation.headline);
  if (recommendation.selectedPriorityLabels.length > 0) {
    recommendation.selectedPriorityLabels.forEach((label) => addParagraph(`* ${label}`));
  } else {
    addParagraph('* Complete balanced growth architecture across all 8 modules.');
  }
  addParagraph(recommendation.rationale);

  // Chapter 02 Direct Rivals
  addSectionHeading('Chapter 02 · Competitive Landscape', '4 Direct Gulshan Dining Rivals & Khansamaa Advantage');
  for (const rival of DIRECT_RIVALS) {
    ensureSpace(34);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 54, 45);
    doc.text(sanitizePdfText(`${rival.name} · ${rival.positioning}`), marginX, y);
    y += 12;
    addParagraph(`Opportunity: ${rival.khansamaaOpportunity}`, 9);
  }

  // Chapter 04 · 8 Service Modules
  addSectionHeading('Chapter 04 · System Architecture', '8 Core Service Modules & Operational Purpose');
  for (const srv of SERVICES_DATA) {
    ensureSpace(46);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 54, 45);
    doc.text(
      sanitizePdfText(`${srv.code}. ${srv.name} (${srv.tier.toUpperCase()})`),
      marginX,
      y
    );
    y += 12;
    addParagraph(
      `Problem: ${srv.problemAddressedSummary} Solution: ${srv.shortHook} KPI: ${srv.K_measurableIndicators[0]}`,
      8.8
    );
  }

  // Chapter 06 & 07 Owner Delegation & 90 Day Roadmap
  addSectionHeading('Chapters 06 & 07 · Delegation & 90 Day Roadmap', 'Owner Peace of Mind & Phased Execution Schedule');
  addParagraph(
    `Centralized Execution (${PEACE_OF_MIND_RESPONSIBILITIES.length} Managed Workflows): ${PEACE_OF_MIND_RESPONSIBILITIES.map((p) => p.task).join(' · ')}. Owner keeps full authority over offers, pricing, and budgets in one 20 minute review cycle.`
  );
  for (const phase of ROADMAP_PHASES) {
    ensureSpace(36);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(20, 54, 45);
    doc.text(sanitizePdfText(`${phase.phase} (${phase.window}): ${phase.title}`), marginX, y);
    y += 12;
    addParagraph(phase.milestones.join(' · '), 8.8);
  }

  // Chapter 08 Complete Investment Breakdown
  addSectionHeading('Chapter 08 · Complete Investment Breakdown', `Full 8 Service Monthly Retainer: ${formatPkr(totalRetainerPkr)} / month`);
  SERVICES_DATA.forEach((srv) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(35, 42, 39);
    doc.text(sanitizePdfText(`${srv.code}. ${srv.name} (${srv.tier})`), marginX, y);
    doc.setFont('courier', 'bold');
    doc.text(`${formatPkr(srv.monthlyFeePkr)} / mo`, pageWidth - marginX, y, { align: 'right' });
    y += 14;
  });

  ensureSpace(26);
  doc.setDrawColor(20, 54, 45);
  doc.line(marginX, y - 4, pageWidth - marginX, y - 4);
  y += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(20, 54, 45);
  doc.text('Total 8 Service Monthly Retainer', marginX, y);
  doc.setFont('courier', 'bold');
  doc.text(`${formatPkr(totalRetainerPkr)} / month`, pageWidth - marginX, y, { align: 'right' });
  y += 18;

  if (selectedAddons.length > 0) {
    selectedAddons.forEach((addon) => {
      addParagraph(`Selected Optional Add On · ${addon.name}: ${formatPkr(addon.feePkr)} (${addon.billingLabel})`);
    });
    addParagraph(`Selected Optional Add Ons Total: ${formatPkr(addonsTotalPkr)}`);
  }

  addParagraph(
    `Scope Boundaries: ${SCOPE_BOUNDARIES.additionalCostsAndThirdParty[0]} · ${SCOPE_BOUNDARIES.scopeLimitations[2]}`,
    8.5,
    [88, 95, 91]
  );

  // Final Booking CTA Box
  ensureSpace(64);
  doc.setFillColor(242, 237, 227);
  doc.rect(marginX, y, maxContentW, 54, 'F');
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(20, 54, 45);
  doc.text('Ready to Launch Khansamaa Phase 01?', marginX + 14, y + 19);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 63, 59);
  doc.textWithLink(
    sanitizePdfText(`Call or WhatsApp ${AGENCY_CONTACT.phoneDisplay} · Email ${AGENCY_CONTACT.email}`),
    marginX + 14,
    y + 37,
    { url: `https://wa.me/${AGENCY_CONTACT.whatsappNumber}` }
  );

  drawFooter(pageNumber);

  // Synchronous save inside click handler for mobile & Safari compatibility
  doc.save('Khansamaa_Rex_Media_Growth_Proposal.pdf');
}
