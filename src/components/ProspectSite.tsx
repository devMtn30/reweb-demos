import { useState } from 'react';
import { INDUSTRY_THEMES } from '../data/industries';
import type { ProspectConfig } from '../types/prospect';
import { ConsultModal } from './ConsultModal';
import { OfferModal } from './OfferModal';
import { PreviewBanner } from './PreviewBanner';
import { AcademyLayout } from './templates/AcademyLayout';
import { AirconHvacLayout } from './templates/AirconHvacLayout';
import { ClinicLayout } from './templates/ClinicLayout';
import { DemolitionLayout } from './templates/DemolitionLayout';
import { InteriorLayout } from './templates/InteriorLayout';
import { MovingCargoLayout } from './templates/MovingCargoLayout';
import { PilatesLayout } from './templates/PilatesLayout';
import { PlumbingLeakLayout } from './templates/PlumbingLeakLayout';
import { ScrapMetalLayout } from './templates/ScrapMetalLayout';
import { SignageLayout } from './templates/SignageLayout';
import { TaxLegalLayout } from './templates/TaxLegalLayout';
import { WasteDisposalLayout } from './templates/WasteDisposalLayout';
import { WaterproofingLayout } from './templates/WaterproofingLayout';

interface ProspectSiteProps {
  prospect: ProspectConfig;
  onGoHome: () => void;
}

const MODAL_ACCENT: Record<ProspectConfig['industry'], { bg: string; text: string }> = {
  interior: { bg: '#18181B', text: '#FFFFFF' },
  'tax-legal': { bg: '#0F1D36', text: '#FFFFFF' },
  fitness: { bg: '#24201C', text: '#F7F4EE' },
  academy: { bg: '#1E3A5F', text: '#FFFFFF' },
  'clinic-b2b': { bg: '#2B6B68', text: '#FFFFFF' },
  demolition: { bg: '#D97706', text: '#FFFFFF' },
  'scrap-metal': { bg: '#B45309', text: '#FFFFFF' },
  'plumbing-leak': { bg: '#0284C7', text: '#FFFFFF' },
  'waste-disposal': { bg: '#15803D', text: '#FFFFFF' },
  'moving-cargo': { bg: '#EA580C', text: '#FFFFFF' },
  'aircon-hvac': { bg: '#0284C7', text: '#FFFFFF' },
  'waterproofing-exterior': { bg: '#047857', text: '#FFFFFF' },
  'signage-exterior': { bg: '#F59E0B', text: '#111113' },
};

export function ProspectSite({ prospect, onGoHome }: ProspectSiteProps) {
  const [consultOpen, setConsultOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const theme = INDUSTRY_THEMES[prospect.industry];
  const modalAccent = MODAL_ACCENT[prospect.industry] ?? { bg: theme.accent, text: theme.accentText };

  const openConsult = () => setConsultOpen(true);

  return (
    <>
      {prospect.industry === 'interior' && (
        <InteriorLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'tax-legal' && (
        <TaxLegalLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'fitness' && (
        <PilatesLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'academy' && (
        <AcademyLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'clinic-b2b' && (
        <ClinicLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'demolition' && (
        <DemolitionLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'scrap-metal' && (
        <ScrapMetalLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'plumbing-leak' && (
        <PlumbingLeakLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'waste-disposal' && (
        <WasteDisposalLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'moving-cargo' && (
        <MovingCargoLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'aircon-hvac' && (
        <AirconHvacLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'waterproofing-exterior' && (
        <WaterproofingLayout prospect={prospect} onOpenConsult={openConsult} />
      )}
      {prospect.industry === 'signage-exterior' && (
        <SignageLayout prospect={prospect} onOpenConsult={openConsult} />
      )}

      <PreviewBanner
        prospect={prospect}
        onGoHome={onGoHome}
        onOpenOffer={() => setOfferOpen(true)}
      />

      <ConsultModal
        open={consultOpen}
        prospect={prospect}
        accentColor={modalAccent.bg}
        accentTextColor={modalAccent.text}
        onClose={() => setConsultOpen(false)}
      />

      <OfferModal
        open={offerOpen}
        prospect={prospect}
        onClose={() => setOfferOpen(false)}
      />
    </>
  );
}
