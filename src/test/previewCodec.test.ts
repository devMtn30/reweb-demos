import { describe, expect, it } from 'vitest';
import { getFallbackProspect } from '../data/registry';
import {
  decodeProspectPreview,
  encodeProspectPreview,
  sanitizeProspectConfig,
} from '../lib/previewCodec';

describe('previewCodec', () => {
  it('round-trips Korean prospect config cleanly via #preview= base64url hash', () => {
    const sample = {
      ...getFallbackProspect(),
      slug: 'seongsu-studio',
      businessName: '성수 리빙 인테리어',
      region: '서울 성동구',
      kakaoUrl: 'https://pf.kakao.com/_sample',
    };
    const hash = encodeProspectPreview(sample);
    expect(hash.startsWith('#preview=')).toBe(true);

    const decoded = decodeProspectPreview(hash, getFallbackProspect());
    expect(decoded.valid).toBe(true);
    expect(decoded.prospect.businessName).toBe('성수 리빙 인테리어');
    expect(decoded.prospect.kakaoUrl).toBe('https://pf.kakao.com/_sample');
  });

  it('strips dangerous URL schemes, guards prototype pollution, and handles corrupt hashes', () => {
    const fallback = getFallbackProspect();
    expect(decodeProspectPreview('#preview=%%%BAD%%%', fallback)).toEqual({
      prospect: fallback,
      valid: false,
    });

    const hostile = JSON.parse(
      '{"__proto__":{"polluted":true},"industry":"unknown","kakaoUrl":"javascript:alert(1)","naverMapUrl":"data:text/html,xss"}',
    ) as unknown;
    const sanitized = sanitizeProspectConfig(hostile, fallback);
    expect(sanitized.industry).toBe(fallback.industry);
    expect(sanitized.kakaoUrl).toBeUndefined();
    expect(sanitized.naverMapUrl).toBeUndefined();
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});
