export interface AgencyConfig {
  agencyName: string;
  siteUrl: string;
  kakaoUrl: string;
  email: string;
  phone: string;
  offerRegularKrw: number;
  offerEarlyBirdKrw: number;
}

export function sanitizeExternalUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    ) {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function sanitizeWebUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function parsePositiveInt(raw: unknown, fallback: number): number {
  const num = typeof raw === 'string' ? Number(raw.replace(/[^0-9]/g, '')) : Number(raw);
  return Number.isFinite(num) && num > 0 ? Math.round(num) : fallback;
}

export function getAgencyConfig(): AgencyConfig {
  const env = import.meta.env;
  const emailRaw = typeof env.VITE_AGENCY_EMAIL === 'string' ? env.VITE_AGENCY_EMAIL.trim() : '';
  const safeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw : '';
  const phoneRaw = typeof env.VITE_AGENCY_PHONE === 'string' ? env.VITE_AGENCY_PHONE.trim() : '';
  const safePhone = /^[0-9+\-()\s]{7,24}$/.test(phoneRaw) ? phoneRaw : '';

  return {
    agencyName:
      typeof env.VITE_AGENCY_NAME === 'string' && env.VITE_AGENCY_NAME.trim()
        ? env.VITE_AGENCY_NAME.trim()
        : 'ReWeb Studio',
    siteUrl: (
      sanitizeWebUrl(env.VITE_SITE_URL) || 'https://devmtn30.github.io/reweb-demos'
    ).replace(/\/+$/, ''),
    kakaoUrl: sanitizeWebUrl(env.VITE_AGENCY_KAKAO_URL),
    email: safeEmail,
    phone: safePhone,
    offerRegularKrw: parsePositiveInt(env.VITE_OFFER_REGULAR_KRW, 1200000),
    offerEarlyBirdKrw: parsePositiveInt(env.VITE_OFFER_EARLYBIRD_KRW, 490000),
  };
}

export function formatKrw(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`;
}
