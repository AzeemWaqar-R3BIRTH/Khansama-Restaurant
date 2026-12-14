import React, { useState } from 'react';
import { X, Mail, Copy, Check, Phone, MessageSquare, ExternalLink } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/khansamaaData';
import { RexUnfoldLogo } from './RexUnfoldLogo';
import {
  BriefExportPayload,
  buildInquiryBody,
  buildInquirySubject,
  generatePlainTextBrief,
} from '../utils/proposalLogic';
import { brandAudio } from '../utils/soundEffects';

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
  payload: BriefExportPayload;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ open, onClose, payload }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  if (!open) return null;

  const subject = buildInquirySubject();
  const body = buildInquiryBody(payload);
  const encodedTo = encodeURIComponent(AGENCY_CONTACT.email);
  const encodedSubj = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubj}&body=${encodedBody}`;
  const zohoHref = `https://mail.zoho.com/zm/#compose/to=${encodedTo}&subject=${encodedSubj}&content=${encodedBody}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedTo}&subject=${encodedSubj}&body=${encodedBody}`;
  const mailtoHref = `mailto:${AGENCY_CONTACT.email}?subject=${encodedSubj}&body=${encodedBody}`;
  const whatsappHref = `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodedBody}`;

  const handleCopyEmail = async () => {
    brandAudio.playSoftClick();
    try {
      await navigator.clipboard.writeText(AGENCY_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleCopyBrief = async () => {
    brandAudio.playSoftClick();
    try {
      const fullBrief = generatePlainTextBrief(payload);
      await navigator.clipboard.writeText(fullBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      data-testid="inquiry-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08130F]/80 p-4"
    >
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#FAF8F4] border border-[#D4C9B4] p-6 sm:p-8 text-[#171A18] max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0]">
          <div>
            <RexUnfoldLogo size="sm" tone="light" className="mb-2.5" />
            <p className="text-xs font-medium text-[#8C621F]">
              Rex Media Direct Inquiry &amp; Booking Desk
            </p>
            <h3
              id="inquiry-modal-title"
              className="mt-0.5 font-display text-xl sm:text-2xl font-semibold text-[#14362D]"
            >
              Send Your Khansamaa Launch Brief
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              brandAudio.playSoftClick();
              onClose();
            }}
            aria-label="Close inquiry modal"
            className="rounded-lg p-2 text-[#47524D] hover:bg-[#EFE9DC] hover:text-[#14362D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-xs text-[#47524D] leading-relaxed">
          Choose your preferred mail client or direct channel below. Your selected Khansamaa priorities and Phase 01 review details are already prefilled for <span className="font-semibold text-[#14362D]">{AGENCY_CONTACT.email}</span>.
        </p>

        {/* Webmail & Mail App 1-Click Buttons */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => brandAudio.playSoftClick()}
            className="inline-flex items-center justify-between gap-2 rounded-lg bg-[#14362D] text-[#FAF8F4] px-4 py-3 text-xs font-semibold hover:bg-[#1D4B3F] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E5C17A]" aria-hidden="true" />
              <span>Compose in Gmail Web</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>

          <a
            href={zohoHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => brandAudio.playSoftClick()}
            className="inline-flex items-center justify-between gap-2 rounded-lg bg-white border border-[#C9BFA9] text-[#14362D] px-4 py-3 text-xs font-semibold hover:bg-[#F2EDE3] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8C621F]" aria-hidden="true" />
              <span>Compose in Zoho Mail Web</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </a>

          <a
            href={outlookHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => brandAudio.playSoftClick()}
            className="inline-flex items-center justify-between gap-2 rounded-lg bg-white border border-[#C9BFA9] text-[#14362D] px-4 py-3 text-xs font-semibold hover:bg-[#F2EDE3] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8C621F]" aria-hidden="true" />
              <span>Compose in Outlook Web</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </a>

          <a
            href={mailtoHref}
            onClick={() => brandAudio.playSoftClick()}
            className="inline-flex items-center justify-between gap-2 rounded-lg bg-white border border-[#C9BFA9] text-[#14362D] px-4 py-3 text-xs font-semibold hover:bg-[#F2EDE3] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8C621F]" aria-hidden="true" />
              <span>Open Default Mail App</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {/* Copy & Instant Messaging Options */}
        <div className="mt-4 pt-4 border-t border-[#E4DDD0] grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EFE9DC] text-[#14362D] px-4 py-2.5 text-xs font-semibold hover:bg-[#E5DEC9] transition-colors cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-[#14362D]" aria-hidden="true" />
                <span>Copied {AGENCY_CONTACT.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Email Address</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EFE9DC] text-[#14362D] px-4 py-2.5 text-xs font-semibold hover:bg-[#E5DEC9] transition-colors cursor-pointer"
          >
            {copiedBrief ? (
              <>
                <Check className="w-4 h-4 text-[#14362D]" aria-hidden="true" />
                <span>Full Strategy Brief Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Full Brief Text</span>
              </>
            )}
          </button>
        </div>

        {/* Direct Phone & WhatsApp Strip */}
        <div className="mt-4 rounded-xl bg-[#14362D] text-[#FAF8F4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs">
            <p className="text-[#E5C17A] font-semibold">Prefer Immediate Voice or WhatsApp?</p>
            <p className="mt-0.5 text-[#D6E0DC]">
              Reach Rex Media directly on {AGENCY_CONTACT.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C9933B] text-[#0D1F1A] px-3.5 py-2 text-xs font-semibold hover:bg-[#DBA74F] transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={AGENCY_CONTACT.phoneUri}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E4A3E] text-[#FAF8F4] border border-[#346C5C] px-3.5 py-2 text-xs font-semibold hover:bg-[#25594B] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call {AGENCY_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
