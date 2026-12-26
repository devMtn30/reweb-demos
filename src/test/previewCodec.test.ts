import { describe, expect, it } from 'vitest';
import { INDUSTRY_LIST } from '../data/industries';
import { getFallbackProspect } from '../data/registry';
import {
  decodeProspectPreview,
  encodeCompactPreview,
  encodeProspectPreview,
  isPreviewHash,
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

  it('encodes ultra-short #p= hash (<250 chars) across all 13 industries and blocks hostile URLs', () => {
    const fallback = getFallbackProspect();
    for (const industry of INDUSTRY_LIST) {
      const compact = encodeCompactPreview({
        slug: 'test-biz',
        industry: industry.key,
        businessName: '한강 디자인 스튜디오',
        region: '서울 마포구',
        phone: '02-333-0199',
      });
      expect(compact.startsWith('#p=')).toBe(true);
      expect(compact.length).toBeLessThan(250);
      expect(isPreviewHash(compact)).toBe(true);

      const decoded = decodeProspectPreview(compact, fallback);
      expect(decoded.valid).toBe(true);
      expect(decoded.prospect.industry).toBe(industry.key);
      expect(decoded.prospect.businessName).toBe('한강 디자인 스튜디오');
      expect(decoded.prospect.region).toBe('서울 마포구');
      expect(decoded.prospect.phone).toBe('02-333-0199');
    }

    const custom = encodeCompactPreview({
      slug: 'taesan-test',
      industry: 'demolition',
      businessName: '태산 철거',
      region: '서울 강남',
      customHeadline: '당일 철거 완료',
      customIssues: ['전화 버튼 숨김'],
      kakaoUrl: 'javascript:alert(1)',
      naverMapUrl: 'data:text/html,xss',
    });
    const decodedCustom = decodeProspectPreview(custom, fallback);
    expect(decodedCustom.valid).toBe(true);
    expect(decodedCustom.prospect.heroHeadline).toBe('당일 철거 완료');
    expect(decodedCustom.prospect.detectedIssues[0]?.before).toBe('전화 버튼 숨김');
    expect(decodedCustom.prospect.kakaoUrl).toBeUndefined();
    expect(decodedCustom.prospect.naverMapUrl).toBeUndefined();
    expect(isPreviewHash('#diagnose')).toBe(false);
    expect(isPreviewHash('#preview=abc')).toBe(true);

    // Prototype key collision safety (constructor / toString / __proto__)
    for (const badCode of ['constructor', 'toString', '__proto__']) {
      const json = JSON.stringify({ i: badCode, n: '테스트', r: '서울' });
      const b64 = btoa(
        Array.from(new TextEncoder().encode(json), (b) => String.fromCharCode(b)).join(''),
      )
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
      const decoded = decodeProspectPreview(`#p=${b64}`, fallback);
      expect(decoded.valid).toBe(true);
      expect(decoded.prospect.industry).toBe(fallback.industry);
      expect(decoded.prospect.businessName).toBe('테스트');
    }
  });
});
