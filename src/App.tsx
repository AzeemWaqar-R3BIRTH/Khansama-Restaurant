import { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { AGENCY_CONTACT, KHANSAMAA_PROFILE } from './data/khansamaaData';
import { rankServicesByPriorities } from './utils/proposalLogic';
import { brandAudio } from './utils/soundEffects';
import { Preloader } from './components/Preloader';
import { KhansamaaEntrance3D } from './components/KhansamaaEntrance3D';
import { RexUnfoldLogo } from './components/RexUnfoldLogo';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { CompetitiveAndCostSection } from './components/CompetitiveAndCostSection';
import { TransformationAndAuditSection } from './components/TransformationAndAuditSection';
import { Architecture3DAndServicesSection } from './components/Architecture3DAndServicesSection';
import { EcosystemAndModelsSection } from './components/EcosystemAndModelsSection';
import { SimulatorAndPeaceSection } from './components/SimulatorAndPeaceSection';
import { ReportingAndRoadmapSection } from './components/ReportingAndRoadmapSection';
import { InvestmentAndBookingSection } from './components/InvestmentAndBookingSection';
import { StationId } from './components/KhansamaaStage3D';
import { InquiryModal } from './components/InquiryModal';

function shouldAutostartProposal(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
  return false;
}

export default function App() {
  const initialAutostart = useMemo(() => shouldAutostartProposal(), []);
  const [preloaderDone, setPreloaderDone] = useState<boolean>(initialAutostart);
  const [entranceComplete, setEntranceComplete] = useState<boolean>(initialAutostart);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [inquiryModalOpen, setInquiryModalOpen] = useState<boolean>(false);

  const [selectedPriorityIds, setSelectedPriorityIds] = useState<string[]>([
    'fillWeeknights',
    'bookCelebrations',
  ]);
  const [activeStationId, setActiveStationId] = useState<StationId>('bookingPortal');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>('visualBrand');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  useEffect(() => {
    brandAudio.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const recommendation = useMemo(
    () => rankServicesByPriorities(selectedPriorityIds),
    [selectedPriorityIds]
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const handleEnterProposal = useCallback(() => {
    setPreloaderDone(true);
    setEntranceComplete(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEntrance = useCallback(() => {
    brandAudio.playSoftClick();
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEntranceComplete(false);
  }, []);

  const handleTogglePriority = (id: string) => {
    setSelectedPriorityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleExpandService = (id: string) => {
    setExpandedServiceId((prev) => (prev === id ? null : id));
  };

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((item) => item !== addonId) : [...prev, addonId]
    );
  };

  const highlightedServiceIds = recommendation.primaryServices.map((s) => s.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#171A18] overflow-x-clip">
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {!entranceComplete && (
        <KhansamaaEntrance3D
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onEnterProposal={handleEnterProposal}
        />
      )}

      <TopBar onOpenInquiry={() => setInquiryModalOpen(true)} />

      <main className="flex-1">
        <HeroSection
          selectedPriorityIds={selectedPriorityIds}
          onTogglePriority={handleTogglePriority}
          recommendation={recommendation}
        />

        <CompetitiveAndCostSection />

        <TransformationAndAuditSection />

        <Architecture3DAndServicesSection
          activeStationId={activeStationId}
          onSelectStation={setActiveStationId}
          highlightedServiceIds={highlightedServiceIds}
          expandedServiceId={expandedServiceId}
          onToggleExpandService={handleToggleExpandService}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <EcosystemAndModelsSection />

        <SimulatorAndPeaceSection />

        <ReportingAndRoadmapSection />

        <InvestmentAndBookingSection
          selectedPriorityIds={selectedPriorityIds}
          focusedServiceId={activeStationId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
          recommendation={recommendation}
          onOpenInquiryModal={() => setInquiryModalOpen(true)}
        />
      </main>

      <footer className="border-t border-[#E4DDD0] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#5D635F]">
          <div className="flex flex-wrap items-center gap-2.5">
            <RexUnfoldLogo size="sm" tone="light" />
            <span aria-hidden="true">·</span>
            <span>Prepared by {AGENCY_CONTACT.name} for {KHANSAMAA_PROFILE.brandName}</span>
            <span aria-hidden="true">·</span>
            <span>{AGENCY_CONTACT.phoneDisplay}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <button
              type="button"
              onClick={handleToggleSound}
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-md border border-[#DDD4C2] bg-white px-3 py-1.5 text-xs font-medium text-[#14362D] hover:bg-[#F2EDE3] transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#8C621F]" aria-hidden="true" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sound Off</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-testid="replay-3d-entrance-btn"
              onClick={handleReplayEntrance}
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-md border border-[#14362D] bg-[#14362D] px-3 py-1.5 text-xs font-semibold text-[#FAF8F4] hover:bg-[#1D4B3F] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay 3D Entrance</span>
            </button>
          </div>
        </div>
      </footer>

      <InquiryModal
        open={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        payload={{
          selectedPriorityIds,
          focusedServiceId: activeStationId,
          selectedAddonIds,
        }}
      />
    </div>
  );
}
