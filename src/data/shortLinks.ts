import { sanitizeWebUrl } from '../config/agency';
import { buildProspectDraft } from './industries';
import { getFallbackProspect } from './registry';
import rawShortLinks from './shortLinks.json';
import { sanitizeProspectConfig } from '../lib/previewCodec';
import type { IndustryKey, ProspectConfig } from '../types/prospect';

export type OutreachTrack = 'track1' | 'track2';

export interface ShortLinkEntry {
  industry: IndustryKey;
  businessName: string;
  region: string;
  track?: OutreachTrack;
  isSample?: boolean;
  phone?: string;
  kakaoUrl?: string;
  naverMapUrl?: string;
  currentSiteUrl?: string;
  customHeadline?: string;
  customIssues?: string[];
  defaultAdSpendManwon?: number;
  searchKeyword?: string;
}

const INDUSTRY_SHORT_PREFIX = new Map<IndustryKey, string>([
  ['interior', 'in'],
  ['tax-legal', 'tx'],
  ['fitness', 'ft'],
  ['academy', 'ac'],
  ['clinic-b2b', 'cl'],
  ['demolition', 'dm'],
  ['scrap-metal', 'sm'],
  ['plumbing-leak', 'pl'],
  ['waste-disposal', 'ws'],
  ['moving-cargo', 'mv'],
  ['aircon-hvac', 'hv'],
  ['waterproofing-exterior', 'wp'],
  ['signage-exterior', 'sg'],
]);

export const SHORT_CODE_REGEX = /^(?=.*\d)[a-z0-9]{8}$/;

export const RESERVED_SHORT_CODES = new Set([
  'builder',
  'demo',
  'photos',
  'assets',
  'index',
  '404',
]);

function fnv1a32(input: string): number {
  const bytes = new TextEncoder().encode(input);
  let hash = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i += 1) {
    hash ^= bytes[i] ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function computeShortCode(
  industry: IndustryKey,
  businessName: string,
  region: string,
): string {
  const prefix = INDUSTRY_SHORT_PREFIX.get(industry) ?? 'rw';
  const normalized = `${industry}|${businessName.trim()}|${region.trim()}`;
  const rawHash = fnv1a32(normalized).toString(36).padStart(6, '0').slice(-6);
  const hashPart = /\d/.test(rawHash) ? rawHash : `${rawHash.slice(0, 5)}7`;
  return `${prefix}${hashPart}`;
}

export function isValidShortCode(code: string): boolean {
  const normalized = code.trim().toLowerCase();
  return SHORT_CODE_REGEX.test(normalized) && !RESERVED_SHORT_CODES.has(normalized);
}

const SHORT_LINK_MAP = new Map<string, ShortLinkEntry>(
  Object.entries(rawShortLinks as Record<string, ShortLinkEntry>)
    .map(([code, entry]) => [code.trim().toLowerCase(), entry] as const)
    .filter(([code]) => isValidShortCode(code)),
);

export const REGISTERED_SHORT_LINKS: Array<{ code: string; entry: ShortLinkEntry }> = Array.from(
  SHORT_LINK_MAP.entries(),
).map(([code, entry]) => ({ code, entry }));

export function hasShortLink(code: string): boolean {
  return SHORT_LINK_MAP.has(code.trim().toLowerCase());
}

export function getShortLinkEntry(code: string): ShortLinkEntry | undefined {
  return SHORT_LINK_MAP.get(code.trim().toLowerCase());
}

export function getShortLinkProspect(code: string): ProspectConfig | undefined {
  const normalized = code.trim().toLowerCase();
  if (!isValidShortCode(normalized)) return undefined;
  const entry = SHORT_LINK_MAP.get(normalized);
  if (!entry) return undefined;

  const fallback = getFallbackProspect();
  const draft = buildProspectDraft({
    slug: normalized,
    industry: entry.industry,
    businessName: entry.businessName,
    region: entry.region,
    phone: entry.phone,
    kakaoUrl: sanitizeWebUrl(entry.kakaoUrl) || undefined,
    naverMapUrl: sanitizeWebUrl(entry.naverMapUrl) || undefined,
    customHeadline: entry.customHeadline,
    customIssues: entry.customIssues,
  });
  const sanitized = sanitizeProspectConfig(draft, fallback);
  const currentSiteUrl = sanitizeWebUrl(entry.currentSiteUrl) || undefined;
  return {
    ...sanitized,
    slug: normalized,
    currentSiteUrl,
  };
}

export function formatShortLinkSnippet(code: string, entry: ShortLinkEntry): string {
  const clean: Record<string, unknown> = {
    industry: entry.industry,
    businessName: entry.businessName.trim(),
    region: entry.region.trim(),
  };
  if (entry.track) clean.track = entry.track;
  if (entry.isSample) clean.isSample = true;
  if (entry.phone?.trim()) clean.phone = entry.phone.trim();
  const kakao = sanitizeWebUrl(entry.kakaoUrl);
  if (kakao) clean.kakaoUrl = kakao;
  const map = sanitizeWebUrl(entry.naverMapUrl);
  if (map) clean.naverMapUrl = map;
  const currentSite = sanitizeWebUrl(entry.currentSiteUrl);
  if (currentSite) clean.currentSiteUrl = currentSite;
  if (entry.customHeadline?.trim()) clean.customHeadline = entry.customHeadline.trim();
  if (entry.customIssues && entry.customIssues.length > 0) {
    clean.customIssues = entry.customIssues.slice(0, 4);
  }
  if (entry.defaultAdSpendManwon) clean.defaultAdSpendManwon = entry.defaultAdSpendManwon;
  if (entry.searchKeyword?.trim()) clean.searchKeyword = entry.searchKeyword.trim();

  return `"${code}": ${JSON.stringify(clean, null, 2)}`;
}
