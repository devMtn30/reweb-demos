import type { IndustryKey, ProspectConfig } from '../types/prospect';

export type SublinkCrop = 'left' | 'center' | 'right';

export interface NaverAdSublink {
  label: string;
  photo: string;
  crop: SublinkCrop;
}

export interface NaverAdPreset {
  keywordSuffix: string;
  headlineSuffix: string;
  description: string;
  callout: string;
  imageSublinkAllowed: boolean;
  restrictionNote?: string;
  sublinks: [NaverAdSublink, NaverAdSublink, NaverAdSublink];
}

export interface NaverAdModel {
  searchQuery: string;
  displayDomain: string;
  businessName: string;
  headline: string;
  description: string;
  callout: string;
  imageSublinkAllowed: boolean;
  restrictionNote?: string;
  sublinks: [NaverAdSublink, NaverAdSublink, NaverAdSublink];
}

export const NAVER_AD_PRESETS: Record<IndustryKey, NaverAdPreset> = {
  demolition: {
    keywordSuffix: '철거',
    headlineSuffix: '상가 원상복구 · 직영 철거 전문',
    description:
      '하도급 없는 100% 직영팀 시공, 영업배상책임보험·폐기물 정식 허가 보유. 고철 및 주방 집기 매입 상계로 비용 부담을 낮추세요.',
    callout: '100% 직영 시공 · 추가금 ZERO',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '무료방문견적', photo: 'demolition-hero.webp', crop: 'center' },
      { label: '직영장비철거', photo: 'demolition-site-1.webp', crop: 'center' },
      { label: '원상복구완료', photo: 'demolition-site-2.webp', crop: 'center' },
    ],
  },
  'scrap-metal': {
    keywordSuffix: '고물상',
    headlineSuffix: '고철 · 비철금속 최고가 당일 정산',
    description:
      '구리·신주·알루미늄·스텐부터 폐전선·공장 설비·철거 부산물까지 전자 계근대 100% 공개 후 당일 계좌이체/현금으로 정산합니다.',
    callout: '전자 계근대 100% 공개 · 당일 현금정산',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '전자계근야드', photo: 'scrap-hero.webp', crop: 'center' },
      { label: '비철최고가', photo: 'scrap-copper.webp', crop: 'center' },
      { label: '집게차출장', photo: 'scrap-truck.webp', crop: 'center' },
    ],
  },
  'plumbing-leak': {
    keywordSuffix: '누수탐지',
    headlineSuffix: '미발견 시 0원 · 3중 정밀 누수탐지',
    description:
      '열화상·공기압·청음 장비로 바닥 파손을 최소화해 원인만 정확히 진단합니다. 일상배상책임보험 청구 서류까지 당일 지원합니다.',
    callout: '미발견 시 출장비 0원 · 보험서류 지원',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '열화상탐지', photo: 'leak-hero.webp', crop: 'center' },
      { label: '정밀진단장비', photo: 'leak-equip.webp', crop: 'center' },
      { label: '배관긴급보수', photo: 'leak-hero.webp', crop: 'right' },
    ],
  },
  'waste-disposal': {
    keywordSuffix: '폐기물 처리',
    headlineSuffix: '정식 허가 폐기물 수거 · 톤수 정찰제',
    description:
      '가정 대형 폐기물부터 유품정리, 사무실·사업장 폐기물까지 정식 허가 차량으로 수거하고 올바로 인계서를 당일 발급합니다.',
    callout: '폐기물 수집·운반 정식 허가 · 올바로 인계서',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '정식허가차량', photo: 'waste-hero.webp', crop: 'center' },
      { label: '깔끔한마감', photo: 'waste-clean.webp', crop: 'center' },
      { label: '톤수정찰수거', photo: 'waste-hero.webp', crop: 'right' },
    ],
  },
  'moving-cargo': {
    keywordSuffix: '1톤 용달',
    headlineSuffix: '추가금 없는 확정 배차 · 당일 직송',
    description:
      '원룸 반포장 이사, 사무실 이전, 기업화물·단품 운송까지 적재물배상보험 가입 직영 차량으로 출발 전 확정가 그대로 운송합니다.',
    callout: '출발 전 확정가 · 적재물배상보험 가입',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '1톤리프트', photo: 'cargo-hero.webp', crop: 'center' },
      { label: '안전보양적재', photo: 'cargo-pack.webp', crop: 'center' },
      { label: '전국당일직송', photo: 'cargo-hero.webp', crop: 'left' },
    ],
  },
  'aircon-hvac': {
    keywordSuffix: '에어컨 세척',
    headlineSuffix: '시스템에어컨 완전 분해 살균 · 설치',
    description:
      '벽걸이·스탠드·천장형 1Way·4Way 전문 세척 및 정밀 시공. 진공·누설 테스트 기본 준수와 설치 2년 무상 A/S를 보장합니다.',
    callout: '완전 분해 스팀 살균 · 설치 2년 A/S',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '시스템에어컨', photo: 'hvac-hero.webp', crop: 'center' },
      { label: '완전분해세척', photo: 'hvac-service.webp', crop: 'center' },
      { label: '상업다대시공', photo: 'hvac-hero.webp', crop: 'right' },
    ],
  },
  'waterproofing-exterior': {
    keywordSuffix: '옥상 방수',
    headlineSuffix: '정품 우레탄 방수 · 외벽 코킹 전문',
    description:
      '정품 자재 현장 개봉 확인과 하도·중도·상도 공정 사진 보고 원칙. 빌라·상가 옥상부터 무비계 로프 코킹까지 보증 시공합니다.',
    callout: '정품 자재 개봉 · 하자보증 3~5년',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '옥상우레탄', photo: 'waterproof-hero.webp', crop: 'center' },
      { label: '외벽로프코킹', photo: 'waterproof-wall.webp', crop: 'center' },
      { label: '공정사진보고', photo: 'waterproof-hero.webp', crop: 'right' },
    ],
  },
  'signage-exterior': {
    keywordSuffix: '간판',
    headlineSuffix: '자체 공장 직영 LED · 디자인 간판',
    description:
      'LED 채널부터 티타늄·스텐 프리미엄 사인, 돌출·어닝·시트 시공까지 중간 마진 없이 3D 야간 시안을 무료로 먼저 제공합니다.',
    callout: '자체 공장 직영 · 3D 야간 시안 무료',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '야간LED', photo: 'signage-hero.webp', crop: 'center' },
      { label: '자체공장직영', photo: 'signage-workshop.webp', crop: 'center' },
      { label: '티타늄파사드', photo: 'signage-hero.webp', crop: 'right' },
    ],
  },
  interior: {
    keywordSuffix: '인테리어',
    headlineSuffix: '주거 · 상업 공간 맞춤 리모델링',
    description:
      '3D 사전 시안과 투명한 공정표 기반 책임 시공. 평형별 예상 견적과 시공 포트폴리오를 모바일에서 바로 확인하고 무료 실측을 신청하세요.',
    callout: '3D 사전 시안 · 무상 A/S 24개월',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '주거리모델링', photo: 'interior-hero.webp', crop: 'center' },
      { label: '주방맞춤시공', photo: 'interior-case-1.webp', crop: 'center' },
      { label: '상업공간설계', photo: 'interior-case-3.webp', crop: 'center' },
    ],
  },
  'tax-legal': {
    keywordSuffix: '세무사',
    headlineSuffix: '법인 · 개인사업자 절세·기장 전담',
    description:
      '국세청 조사·재산제세 실무 기반 파트너 세무사가 직접 검토합니다. 투명한 기장료 기준과 1분 빠른 상담을 지금 확인하세요.',
    callout: '대표 세무사 직접 검토 · 분기 절세 리포트',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '법인기장상담', photo: 'tax-hero.webp', crop: 'center' },
      { label: '전담세무사', photo: 'tax-advisor.webp', crop: 'center' },
      { label: '절세사례진단', photo: 'tax-hero.webp', crop: 'right' },
    ],
  },
  fitness: {
    keywordSuffix: '필라테스',
    headlineSuffix: '1:1 프라이빗 기구 필라테스 체험',
    description:
      '체형 분석 기반 맞춤 케어와 소규모 그룹 클래스 운영. 모바일에서 수강권 가격과 첫 체험 혜택을 한눈에 비교하고 바로 예약하세요.',
    callout: '1:1 프라이빗 체형분석 · 첫 체험 특가',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '1:1레슨', photo: 'pilates-hero.webp', crop: 'center' },
      { label: '프라이빗룸', photo: 'pilates-space.webp', crop: 'center' },
      { label: '힐링라운지', photo: 'pilates-lounge.webp', crop: 'center' },
    ],
  },
  academy: {
    keywordSuffix: '입시학원',
    headlineSuffix: '내신 · 수능 집중 관리 & 레벨테스트',
    description:
      '학교별 기출 분석, 주간 성적 리포트, 소수정예 밀착 피드백으로 성과를 증명합니다. 24시간 무료 레벨테스트 예약을 지원합니다.',
    callout: '1:1 무료 레벨테스트 · 주간 성적 리포트',
    imageSublinkAllowed: true,
    sublinks: [
      { label: '무료레벨진단', photo: 'academy-hero.webp', crop: 'center' },
      { label: '소수정예관리', photo: 'academy-hero.webp', crop: 'left' },
      { label: '합격실적안내', photo: 'academy-hero.webp', crop: 'right' },
    ],
  },
  'clinic-b2b': {
    keywordSuffix: '치과',
    headlineSuffix: '과잉 없는 3D 정밀 검진 · 예약 진료',
    description:
      '자연치아 보존 원칙과 1인 프라이빗 진료 환경, 야간·토요 예약 진료 안내. 모바일에서 진료 시간과 위치를 바로 확인하세요.',
    callout: '과잉 없는 3D 정밀 검진 · 야간/토요 진료',
    imageSublinkAllowed: false,
    restrictionNote:
      '네이버 검색광고 정책상 병·의원 업종은 이미지형 서브링크가 제한됩니다. 텍스트 확장소재(홍보문구·서브링크) + 모바일 전환 홈페이지 조합으로 세팅합니다.',
    sublinks: [
      { label: '3D정밀검진', photo: 'clinic-hero.webp', crop: 'center' },
      { label: '프라이빗진료', photo: 'clinic-suite.webp', crop: 'center' },
      { label: '야간토요진료', photo: 'clinic-hero.webp', crop: 'right' },
    ],
  },
};

export function clampSublinkLabel(value: string): string {
  return Array.from(value).slice(0, 6).join('');
}

export function extractShortRegion(region: string): string {
  const cleaned = region.replace(/[·,/]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return '서울';
  const tokens = cleaned.split(' ').filter((t) => t && !['전역', '수도권', '인근'].includes(t));
  if (tokens.length === 0) return '서울';
  const first = tokens[0]!.replace(/(특별시|광역시|특별자치시|도)$/, '');
  if (tokens.length >= 2 && tokens[1]!.length <= 4 && !['경기', '인천', '서울', '전국'].includes(tokens[1]!)) {
    const second = tokens[1]!.replace(/(구|시|군|동)$/, '');
    return `${first} ${second}`;
  }
  return first;
}

export function buildNaverAdModel(
  prospect: ProspectConfig,
  overrides?: { searchQuery?: string; labels?: [string, string, string] },
): NaverAdModel {
  const preset = NAVER_AD_PRESETS[prospect.industry];
  const shortRegion = extractShortRegion(prospect.region);
  const defaultQuery = `${shortRegion} ${preset.keywordSuffix}`.trim();
  const searchQuery = (overrides?.searchQuery ?? defaultQuery).trim() || defaultQuery;
  const sublinks: [NaverAdSublink, NaverAdSublink, NaverAdSublink] = [
    {
      ...preset.sublinks[0],
      label: clampSublinkLabel(overrides?.labels?.[0] ?? preset.sublinks[0].label),
    },
    {
      ...preset.sublinks[1],
      label: clampSublinkLabel(overrides?.labels?.[1] ?? preset.sublinks[1].label),
    },
    {
      ...preset.sublinks[2],
      label: clampSublinkLabel(overrides?.labels?.[2] ?? preset.sublinks[2].label),
    },
  ];
  const safeSlug = prospect.slug.replace(/[^a-z0-9-]/g, '') || 'demo';

  return {
    searchQuery,
    displayDomain: `${safeSlug}.co.kr`,
    businessName: prospect.businessName,
    headline: `${prospect.businessName} · ${preset.headlineSuffix}`,
    description: preset.description,
    callout: preset.callout,
    imageSublinkAllowed: preset.imageSublinkAllowed,
    restrictionNote: preset.restrictionNote,
    sublinks,
  };
}
