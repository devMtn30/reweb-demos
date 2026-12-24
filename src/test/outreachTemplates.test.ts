import { describe, expect, it } from 'vitest';
import { getAgencyConfig } from '../config/agency';
import { getFallbackProspect } from '../data/registry';
import { generateOutreachBundle } from '../lib/outreachTemplates';

describe('generateOutreachBundle', () => {
  it('generates all 4 personalized Korean scripts with business name, preview URL, and issues', () => {
    const prospect = getFallbackProspect();
    const previewUrl = 'https://devmtn30.github.io/reweb-demos/demo/atelier-gangnam/';
    const bundle = generateOutreachBundle(prospect, previewUrl, getAgencyConfig());

    for (const script of [
      bundle.instagramDm,
      bundle.kakaoOrEmail,
      bundle.followUpDay3,
      bundle.followUpDay6,
    ]) {
      expect(script).toContain(prospect.businessName);
      expect(script).toContain(previewUrl);
    }
    expect(bundle.kakaoOrEmail).toContain(prospect.detectedIssues[0]!.before);
    expect(bundle.instagramDm).toContain('₩490,000');
  });
});
