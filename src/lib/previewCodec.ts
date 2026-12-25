import { sanitizeWebUrl } from '../config/agency';
import type { AuditIssue, IndustryKey, MetricItem, PortfolioItem, ProspectConfig, ReviewItem, ServiceItem } from '../types/prospect';

const VALID_INDUSTRIES = new Set<IndustryKey>([
  'interior',
  'tax-legal',
  'fitness',
  'academy',
  'clinic-b2b',
  'demolition',
  'scrap-metal',
  'plumbing-leak',
  'waste-disposal',
  'moving-cargo',
  'aircon-hvac',
  'waterproofing-exterior',
  'signage-exterior',
]);

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(b64url: string): string {
  const base64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padding = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
  const binary = atob(base64 + padding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function safeStr(val: unknown, fallback: string, maxLen = 240): string {
  if (typeof val !== 'string') return fallback;
  return val.slice(0, maxLen);
}

function safeIssues(raw: unknown, fallback: AuditIssue[]): AuditIssue[] {
  if (!Array.isArray(raw)) return fallback;
  const parsed = raw
    .slice(0, 6)
    .map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const obj = item as Record<string, unknown>;
      const before = safeStr(obj.before, '', 220).trim();
      const after = safeStr(obj.after, '', 220).trim();
      return before && after ? { before, after } : null;
    })
    .filter((i): i is AuditIssue => i !== null);
  return parsed.length > 0 ? parsed : fallback;
}

function safeServices(raw: unknown, fallback: ServiceItem[]): ServiceItem[] {
  if (!Array.isArray(raw)) return fallback;
  const parsed = raw
    .slice(0, 6)
    .map((item): ServiceItem | null => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const obj = item as Record<string, unknown>;
      const name = safeStr(obj.name, '', 80).trim();
      if (!name) return null;
      return {
        name,
        price: safeStr(obj.price, '상담 후 안내', 40),
        summary: safeStr(obj.summary, '', 160),
        highlight: Boolean(obj.highlight),
      };
    })
    .filter((i): i is ServiceItem => i !== null);
  return parsed.length > 0 ? parsed : fallback;
}

function safePortfolio(raw: unknown, fallback: PortfolioItem[]): PortfolioItem[] {
  if (!Array.isArray(raw)) return fallback;
  const parsed = raw
    .slice(0, 6)
    .map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const obj = item as Record<string, unknown>;
      const title = safeStr(obj.title, '', 80).trim();
      if (!title) return null;
      return {
        title,
        subtitle: safeStr(obj.subtitle, '', 120),
        metric: safeStr(obj.metric, '', 40),
        tag: safeStr(obj.tag, 'CASE', 20),
      };
    })
    .filter((i): i is PortfolioItem => i !== null);
  return parsed.length > 0 ? parsed : fallback;
}

function safeReviews(raw: unknown, fallback: ReviewItem[]): ReviewItem[] {
  if (!Array.isArray(raw)) return fallback;
  const parsed = raw
    .slice(0, 6)
    .map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const obj = item as Record<string, unknown>;
      const quote = safeStr(obj.quote, '', 260).trim();
      if (!quote) return null;
      const ratingNum = typeof obj.rating === 'number' && Number.isFinite(obj.rating) ? obj.rating : 5;
      return {
        author: safeStr(obj.author, '고객', 40),
        role: safeStr(obj.role, '방문 고객', 40),
        quote,
        rating: Math.max(1, Math.min(5, Math.round(ratingNum))),
      };
    })
    .filter((i): i is ReviewItem => i !== null);
  return parsed.length > 0 ? parsed : fallback;
}

function safeMetrics(raw: unknown, fallback: MetricItem[]): MetricItem[] {
  if (!Array.isArray(raw)) return fallback;
  const parsed = raw
    .slice(0, 4)
    .map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const obj = item as Record<string, unknown>;
      const label = safeStr(obj.label, '', 30).trim();
      const value = safeStr(obj.value, '', 30).trim();
      return label && value ? { label, value } : null;
    })
    .filter((i): i is MetricItem => i !== null);
  return parsed.length > 0 ? parsed : fallback;
}

export function sanitizeProspectConfig(raw: unknown, fallback: ProspectConfig): ProspectConfig {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return fallback;
  }
  const obj = raw as Record<string, unknown>;
  const industry = VALID_INDUSTRIES.has(obj.industry as IndustryKey)
    ? (obj.industry as IndustryKey)
    : fallback.industry;
  const rawSlug = safeStr(obj.slug, fallback.slug, 48).toLowerCase().replace(/[^a-z0-9-]/g, '');

  return {
    slug: rawSlug || fallback.slug,
    industry,
    businessName: safeStr(obj.businessName, fallback.businessName, 80),
    region: safeStr(obj.region, fallback.region, 60),
    tagline: safeStr(obj.tagline, fallback.tagline, 80),
    heroBadge: safeStr(obj.heroBadge, fallback.heroBadge, 60),
    heroHeadline: safeStr(obj.heroHeadline, fallback.heroHeadline, 140),
    heroSubheadline: safeStr(obj.heroSubheadline, fallback.heroSubheadline, 300),
    metrics: safeMetrics(obj.metrics, fallback.metrics),
    phone: safeStr(obj.phone, fallback.phone, 32),
    kakaoUrl: sanitizeWebUrl(obj.kakaoUrl) || undefined,
    naverMapUrl: sanitizeWebUrl(obj.naverMapUrl) || undefined,
    address: safeStr(obj.address, fallback.address, 140),
    hours: safeStr(obj.hours, fallback.hours, 120),
    currentSiteUrl: sanitizeWebUrl(obj.currentSiteUrl) || undefined,
    detectedIssues: safeIssues(obj.detectedIssues, fallback.detectedIssues),
    services: safeServices(obj.services, fallback.services),
    portfolio: safePortfolio(obj.portfolio, fallback.portfolio),
    reviews: safeReviews(obj.reviews, fallback.reviews),
    ctaLabel: safeStr(obj.ctaLabel, fallback.ctaLabel, 40),
  };
}

export function encodeProspectPreview(prospect: ProspectConfig): string {
  const json = JSON.stringify(prospect);
  return `#preview=${utf8ToBase64Url(json)}`;
}

export function decodeProspectPreview(
  hash: string,
  fallback: ProspectConfig,
): { prospect: ProspectConfig; valid: boolean } {
  if (!hash) return { prospect: fallback, valid: false };
  const match = hash.match(/(?:^#|&|^)preview=([A-Za-z0-9\-_]+)/);
  const payload = match?.[1];
  if (!payload || payload.length > 24_000) {
    return { prospect: fallback, valid: false };
  }
  try {
    const parsed: unknown = JSON.parse(base64UrlToUtf8(payload));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { prospect: fallback, valid: false };
    }
    return {
      prospect: sanitizeProspectConfig(parsed, fallback),
      valid: true,
    };
  } catch {
    return { prospect: fallback, valid: false };
  }
}
