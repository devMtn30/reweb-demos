import type { ProspectConfig } from '../types/prospect';

const clientModules = import.meta.glob<{ default: ProspectConfig }>('../clients/*.json', {
  eager: true,
});

const ORDER = [
  'atelier-gangnam',
  'barun-tax',
  'lumina-pilates',
  'prime-academy',
  'clear-dental',
  'taesan-demolition',
  'hanbit-metal',
  'hanul-leak',
  'cheongsol-waste',
  'baro-cargo',
  'cooltech-hvac',
  'geumgang-waterproof',
  'bitmaru-signage',
];

export const CLIENT_PROSPECTS: ProspectConfig[] = Object.values(clientModules)
  .map((mod) => mod.default)
  .sort((a, b) => {
    const ai = ORDER.indexOf(a.slug);
    const bi = ORDER.indexOf(b.slug);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.slug.localeCompare(b.slug);
  });

export function getProspectBySlug(slug: string): ProspectConfig | undefined {
  return CLIENT_PROSPECTS.find((p) => p.slug === slug);
}

export function getFallbackProspect(): ProspectConfig {
  return CLIENT_PROSPECTS[0]!;
}
