import { describe, expect, it } from 'vitest';
import { getAgencyConfig } from '../config/agency';
import { getFallbackProspect, getProspectBySlug } from '../data/registry';
import { generateOutreachBundle } from '../lib/outreachTemplates';

describe('generateOutreachBundle', () => {
  it('generates all 6 personalized Korean scripts with honest Naver Powerlink guidance', () => {
    const prospect = getFallbackProspect();
    const previewUrl = 'https://devmtn30.github.io/reweb-demos/demo/atelier-gangnam/';
    const bundle = generateOutreachBundle(prospect, previewUrl, getAgencyConfig());

    for (const script of [
      bundle.naverMessenger,
      bundle.phoneThenSms,
      bundle.instagramDm,
      bundle.kakaoOrEmail,
      bundle.followUpDay3,
      bundle.followUpDay6,
    ]) {
      expect(script).toContain(prospect.businessName);
      expect(script).toContain(previewUrl);
      expect(script).not.toContain('1등 보장');
    }
    expect(bundle.naverMessenger).toContain('5%');
    expect(bundle.phoneThenSms).toContain('5%');
    expect(bundle.naverMessenger).toContain('이미지형 서브링크 3장');
    expect(bundle.kakaoOrEmail).toContain(prospect.detectedIssues[0]!.before);
    expect(bundle.instagramDm).toContain('₩490,000');
  });

  it('omits image sublink claims for medical clinic prospects per Naver ad policy', () => {
    const clinic = getProspectBySlug('clear-dental')!;
    const bundle = generateOutreachBundle(
      clinic,
      'https://devmtn30.github.io/reweb-demos/demo/clear-dental/',
      getAgencyConfig(),
    );
    expect(bundle.naverMessenger).not.toContain('이미지형 서브링크 3장');
    expect(bundle.naverMessenger).toContain('텍스트 확장소재');
    expect(bundle.phoneThenSms).not.toContain('이미지형 서브링크 3장');
  });
});
