import { describe, expect, it } from 'vitest';
import { INDUSTRY_LIST } from '../data/industries';
import {
  computeShortCode,
  formatShortLinkSnippet,
  getShortLinkEntry,
  getShortLinkProspect,
  hasShortLink,
  isValidShortCode,
  REGISTERED_SHORT_LINKS,
  RESERVED_SHORT_CODES,
} from '../data/shortLinks';

describe('shortLinks (8-char URL registry)', () => {
  it('generates deterministic 8-char alphanumeric codes with digits across all 13 industries', () => {
    for (const industry of INDUSTRY_LIST) {
      const code = computeShortCode(industry.key, '테스트 상호', '서울 강남구');
      expect(code).toMatch(/^[a-z0-9]{8}$/);
      expect(/\d/.test(code)).toBe(true);
      expect(RESERVED_SHORT_CODES.has(code)).toBe(false);
      expect(code).toBe(computeShortCode(industry.key, ' 테스트 상호 ', ' 서울 강남구 '));
    }
  });

  it('validates all registered shortLinks.json keys match computeShortCode and cover 5+5 two-track targets', () => {
    expect(REGISTERED_SHORT_LINKS.length).toBeGreaterThanOrEqual(11);
    const track1Real = REGISTERED_SHORT_LINKS.filter(
      ({ entry }) => entry.track === 'track1' && !entry.isSample,
    );
    const track2Real = REGISTERED_SHORT_LINKS.filter(
      ({ entry }) => entry.track === 'track2' && !entry.isSample,
    );
    expect(track1Real.length).toBeGreaterThanOrEqual(5);
    expect(track2Real.length).toBeGreaterThanOrEqual(5);

    for (const { code, entry } of REGISTERED_SHORT_LINKS) {
      expect(isValidShortCode(code)).toBe(true);
      expect(code).toBe(computeShortCode(entry.industry, entry.businessName, entry.region));
      expect(hasShortLink(code)).toBe(true);
      expect(getShortLinkEntry(code)?.businessName).toBe(entry.businessName);

      const prospect = getShortLinkProspect(code);
      expect(prospect).toBeDefined();
      expect(prospect?.slug).toBe(code);
      expect(prospect?.businessName).toBe(entry.businessName);
      expect(prospect?.industry).toBe(entry.industry);

      const snippet = formatShortLinkSnippet(code, entry);
      expect(snippet).toContain(`"${code}"`);
      expect(snippet).toContain(entry.businessName);
    }
  });

  it('guards against prototype keys and reserved route names', () => {
    for (const bad of ['constructor', 'toString', '__proto__', 'builder', '1234567', '123456789']) {
      expect(isValidShortCode(bad)).toBe(false);
      expect(getShortLinkEntry(bad)).toBeUndefined();
      expect(getShortLinkProspect(bad)).toBeUndefined();
    }
  });
});
