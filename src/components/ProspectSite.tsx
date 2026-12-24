import { useState } from 'react';
import { INDUSTRY_THEMES } from '../data/industries';
import type { ProspectConfig } from '../types/prospect';
import { ConsultModal } from './ConsultModal';
import { OfferModal } from './OfferModal';
import { PreviewBanner } from './PreviewBanner';
import { AcademyLayout } from './templates/AcademyLayout';
import { ClinicLayout } from './templates/ClinicLayout';
import { DemolitionLayout } from './templates/DemolitionLayout';
import { InteriorLayout } from './templates/InteriorLayout';
import { PilatesLayout } from './templates/PilatesLayout';
import { ScrapMetalLayout } from './templates/ScrapMetalLayout';
import { TaxLegalLayout } from './templates/TaxLegalLayout';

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
