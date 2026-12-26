import { describe, expect, it } from 'vitest';
import { getAgencyConfig } from '../config/agency';
import { getFallbackProspect, getProspectBySlug } from '../data/registry';
import { generateOutreachBundle } from '../lib/outreachTemplates';

describe('generateOutreachBundle', () => {
  it('generates all 9 personalized Korean scripts across Track 1 and Track 2 with know-how hidden', () => {
    const prospect = getFallbackProspect();
    const previewUrl = 'https://devmtn30.github.io/reweb-demos/in8zyiil';
    const bundle = generateOutreachBundle(prospect, previewUrl, getAgencyConfig(), {
      monthlyAdSpendManwon: 150,
      savingMinPct: 40,
      savingMaxPct: 70,
      searchKeyword: '마포 인테리어',
    });

    for (const script of [
      bundle.adCostSaving,
      bundle.adCostPhoneSms,
      bundle.adCostFollowUp,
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
      expect(script).not.toContain('무조건 보장');
    }

    // All 3 Track 2 scripts must strictly hide know-how mechanics
    for (const track2Script of [
      bundle.adCostSaving,
      bundle.adCostPhoneSms,
      bundle.adCostFollowUp,
    ]) {
      expect(track2Script).toContain('마포 인테리어');
      expect(track2Script).toContain('월 150만 원대');
      expect(track2Script).toContain('40~70%');
      expect(track2Script).toContain('월 약 60~105만 원');
      expect(track2Script).not.toContain('브랜드 콘텐츠');
      expect(track2Script).not.toContain('파워컨텐츠');
      expect(track2Script).not.toContain('플레이스');
      expect(track2Script).not.toContain('블로그');
      expect(track2Script).not.toContain('세부 키워드');
    }

    expect(bundle.adCostSaving).toContain('월 45~90만 원대');
    expect(bundle.adCostSaving).toContain('저희 자체 저단가 노출 구조 전환 방식');
    expect(bundle.adCostSaving).toContain('진단 비용 0원');
    expect(bundle.adCostPhoneSms).toContain('15초 육성 통화 멘트');
    expect(bundle.adCostFollowUp).toContain('3일 전');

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
