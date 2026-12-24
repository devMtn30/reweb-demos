import type { AuditIssue, IndustryKey, ProspectConfig } from '../types/prospect';

export interface IndustryTheme {
  key: IndustryKey;
  label: string;
  shortLabel: string;
  description: string;
  pageBg: string;
  surfaceBg: string;
  surfaceAltBg: string;
  borderColor: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  badgeBg: string;
  badgeText: string;
  isDark: boolean;
  defaultIssues: AuditIssue[];
}

export const INDUSTRY_THEMES: Record<IndustryKey, IndustryTheme> = {
  interior: {
    key: 'interior',
    label: '인테리어 · 공간 디자인',
    shortLabel: '인테리어',
    description: '시공 포트폴리오 · 평형별 견적 · 무료 실측 상담 전환 특화',
    pageBg: '#F6F3EE',
    surfaceBg: '#FFFFFF',
    surfaceAltBg: '#ECE6DC',
    borderColor: '#DDD4C5',
    textPrimary: '#1C1917',
    textMuted: '#57534E',
    accent: '#B45309',
    accentText: '#FFFFFF',
    accentSoft: '#FEF3C7',
    badgeBg: '#1C1917',
    badgeText: '#FDE68A',
    isDark: false,
    defaultIssues: [
      {
        before: '모바일에서 시공 사진이 깨지거나 좌우로 넘쳐 포트폴리오 확인이 어렵습니다.',
        after: '모바일 최적화 갤러리 카드와 평형·비용 태그로 3초 안에 신뢰를 형성합니다.',
      },
      {
        before: '견적 문의 버튼이 하단 구석에 숨어 있어 이탈률이 높습니다.',
        after: '하단 고정 무료 실측/전화 상담 바로 방문 즉시 문의를 유도합니다.',
      },
      {
        before: '네이버 지도·영업시간·시공 범위가 한눈에 보이지 않습니다.',
        after: '핵심 프로세스와 오시는 길 정보를 첫 화면 동선에 깔끔하게 정리했습니다.',
      },
    ],
  },
  'tax-legal': {
    key: 'tax-legal',
    label: '세무 · 회계 · 법률 사무소',
    shortLabel: '세무·법률',
    description: '권위감 있는 다크 네이비 톤 · 기장료 비교 · 1분 상담 신청',
    pageBg: '#0B1220',
    surfaceBg: '#121C2E',
    surfaceAltBg: '#18243A',
    borderColor: 'rgba(148, 163, 184, 0.2)',
    textPrimary: '#F8FAFC',
    textMuted: '#94A3B8',
    accent: '#38BDF8',
    accentText: '#0B1220',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    badgeBg: 'rgba(56, 189, 248, 0.16)',
    badgeText: '#7DD3FC',
    isDark: true,
    defaultIssues: [
      {
        before: '텍스트만 길게 나열되어 신뢰감과 전문성이 떨어져 보입니다.',
        after: '핵심 절세 사례·수임 지표·투명한 기장료 표로 전문성을 즉시 증명합니다.',
      },
      {
        before: '스마트폰에서 상담 신청 폼 입력이 불편해 문의 전에 이탈합니다.',
        after: '이름·연락처만으로 끝나는 1분 빠른 상담 모달을 상단·모바일 하단에 배치했습니다.',
      },
      {
        before: '구버전 디자인으로 신규 법인·개인사업자 고객에게 올드한 인상을 줍니다.',
        after: '최신 B2B 핀테크 스타일의 다크 네이비UI로 브랜드 신뢰도를 높였습니다.',
      },
    ],
  },
  fitness: {
    key: 'fitness',
    label: '필라테스 · PT · 웰니스',
    shortLabel: '필라테스',
    description: '감성 에디토리얼 톤 · 체험권 특가 · 수업 커리큘럼 안내',
    pageBg: '#F4F7F5',
    surfaceBg: '#FFFFFF',
    surfaceAltBg: '#E7EFEA',
    borderColor: '#CEDBD3',
    textPrimary: '#132A20',
    textMuted: '#4A6357',
    accent: '#059669',
    accentText: '#FFFFFF',
    accentSoft: '#D1FAE5',
    badgeBg: '#132A20',
    badgeText: '#A7F3D0',
    isDark: false,
    defaultIssues: [
      {
        before: '인스타 링크만 있고 수강권 가격·체험 예약 안내가 분산되어 있습니다.',
        after: '1:1·듀엣·그룹 수강권과 첫 체험 혜택을 한 페이지에서 바로 비교하게 했습니다.',
      },
      {
        before: '블로그 공지를 일일이 눌러봐야 시간표와 지점 위치를 알 수 있습니다.',
        after: '운영 시간·오시는 길·상담 버튼을 모바일 고정 바로 즉시 연결했습니다.',
      },
      {
        before: '강사 소개와 회원 변화 후기가 눈에 띄지 않아 등록 결정이 늦어집니다.',
        after: '검증된 회원 후기 카드와 핵심 지표를 상단에 배치해 체험 신청률을 높입니다.',
      },
    ],
  },
  academy: {
    key: 'academy',
    label: '학원 · 입시 · 어학 · 코딩',
    shortLabel: '학원·교육',
    description: '합격 실적 강조 · 레벨테스트 예약 · 학부모 신뢰형 레이아웃',
    pageBg: '#F8FAFC',
    surfaceBg: '#FFFFFF',
    surfaceAltBg: '#EEF2FF',
    borderColor: '#D6DDF5',
    textPrimary: '#0F172A',
    textMuted: '#475569',
    accent: '#4F46E5',
    accentText: '#FFFFFF',
    accentSoft: '#E0E7FF',
    badgeBg: '#312E81',
    badgeText: '#C7D2FE',
    isDark: false,
    defaultIssues: [
      {
        before: '학부모가 모바일에서 가장 궁금한 커리큘럼·성과·수강료를 찾기 어렵습니다.',
        after: '합격/성적 상승 지표와 반별 커리큘럼을 첫 화면 직후 명확하게 배치했습니다.',
      },
      {
        before: '전화 연결 외에 야간에 상담·레벨테스트를 신청할 창구가 없습니다.',
        after: '24시간 접수되는 빠른 레벨테스트 예약 모달로 놓치던 학부모 문의를 확보합니다.',
      },
      {
        before: 'PC 전용 고정폭 페이지라 스마트폰에서 글씨가 너무 작게 축소됩니다.',
        after: '100% 반응형 타이포그래피로 어떤 기기에서도 또렷하게 읽히도록 개선했습니다.',
      },
    ],
  },
  'clinic-b2b': {
    key: 'clinic-b2b',
    label: '치과 · 병의원 · 클리닉',
    shortLabel: '치과·의원',
    description: '신뢰 중심 클린 틸 UI · 진료 항목 · 야간/토요 진료·예약 동선',
    pageBg: '#F2F9F9',
    surfaceBg: '#FFFFFF',
    surfaceAltBg: '#E1F0F0',
    borderColor: '#C5DEDE',
    textPrimary: '#0D2B2F',
    textMuted: '#3E6066',
    accent: '#0E7490',
    accentText: '#FFFFFF',
    accentSoft: '#CFFAFE',
    badgeBg: '#0E7490',
    badgeText: '#ECFEFF',
    isDark: false,
    defaultIssues: [
      {
        before: '노후 팝업과 복잡한 메뉴로 첫 방문 환자가 진료 시간과 위치를 놓칩니다.',
        after: '진료 과목·야간/토요 시간·전화 예약 버튼을 직관적 카드 구조로 단순화했습니다.',
      },
      {
        before: '모바일 로딩이 느리고 글자 대비가 낮아 신뢰감을 떨어뜨립니다.',
        after: '초경량 정적 페이지로 1초 내 즉시 열리며 의료 신뢰 톤의 고대비 디자인을 적용했습니다.',
      },
      {
        before: '진료 철학과 장비·후기가 분산되어 상담 전환까지 동선이 깁니다.',
        after: '장점 요약·주요 진료 안내·실제 환자 후기를 한 흐름으로 자연스럽게 연결했습니다.',
      },
    ],
  },
  demolition: {
    key: 'demolition',
    label: '철거 · 상가 원상복구',
    shortLabel: '철거·원상복구',
    description: '직영 시공 신뢰감 · 평수별 개략 견적 · 고철/집기 매입 상계 차감 강조',
    pageBg: '#141619',
    surfaceBg: '#1D2025',
    surfaceAltBg: '#252930',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    textPrimary: '#F5F5F4',
    textMuted: '#A8A29E',
    accent: '#D97706',
    accentText: '#FFFFFF',
    accentSoft: 'rgba(217, 119, 6, 0.16)',
    badgeBg: '#D97706',
    badgeText: '#FFFFFF',
    isDark: true,
    defaultIssues: [
      {
        before: '직영 시공 여부와 배상책임보험·폐기물 허가 정보가 보이지 않아 신뢰하기 어렵습니다.',
        after: '100% 직영팀 · 영업배상책임보험 · 폐기물 수집운반 허가를 상단 신뢰 바에 고정 노출했습니다.',
      },
      {
        before: '블로그 글만 나열돼 있어 평수별 작업 기간과 대략 비용을 가늠하기 힘듭니다.',
        after: '공간 유형 + 평수 슬라이더로 예상 작업일과 고철/집기 상계 혜택을 바로 확인할 수 있습니다.',
      },
      {
        before: '폐업·원상복구 급건 고객이 스마트폰에서 바로 전화할 버튼이 눈에 띄지 않습니다.',
        after: '모바일 하단 고정 직통 전화 바와 사진 1장 무료 방문 견적 모달로 1탭 연결합니다.',
      },
    ],
  },
  'scrap-metal': {
    key: 'scrap-metal',
    label: '고물상 · 고철·비철 매입',
    shortLabel: '고물상·비철',
    description: '전자 계근대 100% 공개 · 당일 현금정산 · 1t~25t 집게차 출장 수거 안내',
    pageBg: '#F3F4F6',
    surfaceBg: '#FFFFFF',
    surfaceAltBg: '#E5E7EB',
    borderColor: '#D1D5DB',
    textPrimary: '#111827',
    textMuted: '#4B5563',
    accent: '#B45309',
    accentText: '#FFFFFF',
    accentSoft: '#FEF3C7',
    badgeBg: '#15803D',
    badgeText: '#FFFFFF',
    isDark: false,
    defaultIssues: [
      {
        before: '계근 투명성과 정산 방식 안내가 없어 전화 전 단가·중량 걱정이 큽니다.',
        after: '전자 계근대 100% 공개와 당일 계좌이체/현금정산 원칙을 첫 화면에 선명하게 명시했습니다.',
      },
      {
        before: '고철·구리·알루미늄·폐전선 중 무엇을 매입하는지 한눈에 보기 어렵습니다.',
        after: '비철금속·고철·공장 설비 3개 탭 매입 품목표와 오늘 단가 문의 버튼으로 정리했습니다.',
      },
      {
        before: '출장 수거 가능 차량 톤수와 야드 위치가 블로그 깊숙이 묻혀 있습니다.',
        after: '1t~25t 집게차 배차 안내, 3단계 수거 절차, 계근장 위치를 하단 전화 바로 즉시 연결했습니다.',
      },
    ],
  },
};

export const INDUSTRY_LIST: IndustryTheme[] = Object.values(INDUSTRY_THEMES);

export function slugifyBasic(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleaned || `preview-${Date.now().toString(36).slice(-5)}`;
}

export function buildProspectDraft(input: {
  slug?: string;
  industry: IndustryKey;
  businessName: string;
  region: string;
  phone?: string;
  kakaoUrl?: string;
  naverMapUrl?: string;
  currentSiteUrl?: string;
  customHeadline?: string;
  customIssues?: string[];
}): ProspectConfig {
  const theme = INDUSTRY_THEMES[input.industry];
  const businessName = input.businessName.trim() || `${input.region.trim() || '우리동네'} 대표 업체`;
  const region = input.region.trim() || '서울';
  const phone = input.phone?.trim() || '02-0000-0000';
  const slug = slugifyBasic(input.slug || '');

  const parsedIssues: AuditIssue[] =
    input.customIssues && input.customIssues.filter((s) => s.trim()).length > 0
      ? input.customIssues
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 4)
          .map((before, idx) => ({
            before,
            after:
              theme.defaultIssues[idx]?.after ||
              '모바일 최적화 카드 구조와 즉시 상담 동선으로 이탈을 줄이고 문의를 높였습니다.',
          }))
      : theme.defaultIssues;

  const headlineMap: Record<IndustryKey, string> = {
    interior: `${region}의 품격을 바꾸는\n${businessName} 맞춤 시공`,
    'tax-legal': `${businessName},\n대표님의 세금과 리스크를 지킵니다`,
    fitness: `하루 50분, 몸이 달라지는\n${businessName} 프라이빗 케어`,
    academy: `성적과 합격을 증명하는\n${region} ${businessName}`,
    'clinic-b2b': `과잉 없는 정밀 진단,\n${region} ${businessName}`,
    demolition: `추가금 없는 직영 철거,\n${region} ${businessName}`,
    'scrap-metal': `전자 계근대 100% 공개,\n${region} ${businessName}`,
  };

  const servicesMap: Record<IndustryKey, ProspectConfig['services']> = {
    interior: [
      { name: '아파트 · 주거 리모델링', price: '평당 150만~', summary: '3D 도면 시안과 투명한 공정표 기반 책임 시공', highlight: true },
      { name: '상업 공간 · 카페 · 오피스', price: '맞춤 견적', summary: '브랜드 동선 설계부터 간판·조명까지 원스톱 진행' },
      { name: '부분 시공 · 주방/욕실', price: '상담 후 확정', summary: '합리적 예산으로 체감 만족도가 높은 핵심 리뉴얼' },
    ],
    'tax-legal': [
      { name: '개인 · 법인 기장 대행', price: '월 11만 원~', summary: '전담 세무사 매칭 및 월별 예상 세액 리포트 제공', highlight: true },
      { name: '종합소득세 · 부가세 신고', price: '사전 무료 진단', summary: '누락 공제 항목 정밀 검토 및 절세 시뮬레이션' },
      { name: '법인 설립 · 세무조사 대응', price: '맞춤 수임', summary: '초기 정관 설계부터 리스크 예방 자문까지 밀착 지원' },
    ],
    fitness: [
      { name: '1:1 프라이빗 체험 수업', price: '첫 1회 특가', summary: '체형 분석 + 맞춤 기구 필라테스 50분 진단 세션', highlight: true },
      { name: '2:1 듀엣 레슨', price: '월 29만 원~', summary: '지인·커플과 함께 즐기는 집중 자세 교정 프로그램' },
      { name: '소그룹 6:1 클래스', price: '회당 2만 원대', summary: '퇴근 후·주말 타임 자유 예약제 운영' },
    ],
    academy: [
      { name: '1:1 무료 레벨테스트', price: '무료 진단', summary: '취약 단원 리포트 + 맞춤 학습 로드맵 즉시 제공', highlight: true },
      { name: '내신 · 수능 집중반', price: '월 38만 원~', summary: '학교별 기출 분석 및 주간 테스트 피드백 관리' },
      { name: '방학 단기 특강', price: '별도 공지', summary: '핵심 개념 압축 완성 및 질의응답 클리닉 상시 운영' },
    ],
    'clinic-b2b': [
      { name: '정밀 3D 검진 & 1:1 상담', price: '사전 예약제', summary: '디지털 CT 기반 정밀 진단과 투명한 치료 계획 안내', highlight: true },
      { name: '심미 · 보철 · 임플란트', price: '상담 후 안내', summary: '자연치아 보존 원칙을 최우선으로 한 맞춤 진료' },
      { name: '야간 · 토요 예약 진료', price: '직장인 맞춤', summary: '바쁜 일정에도 대기 시간을 최소화한 사전 예약 시스템' },
    ],
    demolition: [
      { name: '상가 · 사무실 원상복구', price: '평당 12만 원~', summary: '임대인 검수 기준 완벽 준수, 집기·고철 매입 상계 차감', highlight: true },
      { name: '식당 · 카페 폐업 철거', price: '방문 무료 견적', summary: '주방 설비·덕트·가벽 철거 및 정식 폐기물 반출 일괄 처리' },
      { name: '인테리어 · 공장 내부 철거', price: '맞춤 견적', summary: '직영 장비 투입, 야간·휴일 소음 저감 공정 지원' },
    ],
    'scrap-metal': [
      { name: '구리 · 비철금속 최고가 매입', price: '당일 시세 적용', summary: 'A동·상동·신주·스텐·알루미늄 전자 계근 후 즉시 정산', highlight: true },
      { name: '고철 · 중량철 · 구조물 수거', price: '1t~25t 집게차', summary: '현장 직접 상차 및 대량 물량 당일 배차 지원' },
      { name: '폐전선 · 공장 설비 · 철거 부산물', price: '방문 견적 무료', summary: '철거·이전 현장 불용 자재 일괄 매입 및 계량표 발급' },
    ],
  };

  return {
    slug,
    industry: input.industry,
    businessName,
    region,
    tagline: `${region} ${theme.shortLabel} 전문`,
    heroBadge: `${region} 추천 · ${theme.shortLabel}`,
    heroHeadline: input.customHeadline?.trim() || headlineMap[input.industry],
    heroSubheadline: `${businessName}의 기존 홈페이지 불편 요소를 개선해 모바일에서도 한눈에 신뢰하고 바로 상담받을 수 있도록 구성한 무료 리뉴얼 시안입니다.`,
    metrics: [
      { label: '모바일 로딩', value: '0.8초' },
      { label: '핵심 동선', value: '1탭 상담' },
      { label: '고객 만족도', value: '4.9/5' },
    ],
    phone,
    kakaoUrl: input.kakaoUrl?.trim() || undefined,
    naverMapUrl: input.naverMapUrl?.trim() || undefined,
    address: `${region} 중심 상권 (상세 주소 연동 가능)`,
    hours: '평일 09:30–19:00 · 토요일 예약 운영',
    currentSiteUrl: input.currentSiteUrl?.trim() || undefined,
    detectedIssues: parsedIssues,
    services: servicesMap[input.industry],
    portfolio: [
      { title: '대표 사례 #01', subtitle: `${region} 고객 맞춤형 프로젝트`, metric: '만족도 최상', tag: 'BEST' },
      { title: '대표 사례 #02', subtitle: '핵심 강점이 드러나는 결과물', metric: '재방문 높음', tag: 'CASE' },
      { title: '대표 사례 #03', subtitle: '체계적인 프로세스 적용 사례', metric: '신뢰 인증', tag: 'NEW' },
    ],
    reviews: [
      { author: '김*현 님', role: `${region} 방문 고객`, quote: '모바일에서 가격과 상담 정보를 한 번에 볼 수 있어서 바로 결정했습니다.', rating: 5 },
      { author: '박*수 님', role: '소개 재방문 고객', quote: '설명이 투명하고 응대가 빨라서 주변 지인에게도 자신 있게 추천하고 있어요.', rating: 5 },
    ],
    ctaLabel: '무료 상담 · 예약 신청',
  };
}
