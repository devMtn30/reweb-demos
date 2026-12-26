import fs from 'node:fs';
import path from 'node:path';

function getArg(name) {
  const idx = process.argv.indexOf(name);
  if (idx === -1) return undefined;
  return process.argv[idx + 1];
}

const slug = (getArg('--slug') || '').trim().toLowerCase();
const industry = (getArg('--industry') || 'interior').trim();
const name = (getArg('--name') || '').trim();
const region = (getArg('--region') || '').trim();
const phone = (getArg('--phone') || '02-0000-0000').trim();
const currentUrl = (getArg('--url') || '').trim();
const issuesRaw = getArg('--issues') || '';
const addTracker = process.argv.includes('--add-tracker');

const VALID = new Set([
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
if (!/^[a-z0-9-]+$/.test(slug) || !name || !region || !VALID.has(industry)) {
  console.log('Usage:');
  console.log(
    '  npm run new-prospect -- --slug <slug> --industry <interior|tax-legal|fitness|academy|clinic-b2b|demolition|scrap-metal|plumbing-leak|waste-disposal|moving-cargo|aircon-hvac|waterproofing-exterior|signage-exterior> --name "<업체명>" --region "<지역>" [--phone "..."] [--url "..."] [--issues "문제1,문제2,문제3"] [--add-tracker]',
  );
  process.exit(1);
}

const siteUrl = (process.env.VITE_SITE_URL || 'https://devmtn30.github.io/reweb-demos').replace(
  /\/+$/,
  '',
);

const defaultFixes = [
  '모바일 최적화 카드 구조와 큰 글씨 가독성으로 3초 안에 핵심 신뢰를 전달했습니다.',
  '모바일 하단 고정 바(전화 + 무료 상담)로 문의 전환 동선을 1탭으로 단축했습니다.',
  '투명한 서비스·가격 기준과 고객 후기를 첫 화면 흐름에 명확히 배치했습니다.',
];

const parsedIssues = issuesRaw
  ? (issuesRaw.includes('\n')
      ? issuesRaw.split(/\r?\n/)
      : issuesRaw.split(/(?<!\d),|,(?!\d)/)
    )
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3)
      .map((before, i) => ({ before, after: defaultFixes[i] || defaultFixes[0] }))
  : [
      { before: '모바일에서 글자 크기와 이미지 비율이 불편해 이탈이 발생합니다.', after: defaultFixes[0] },
      { before: '상담·전화 버튼이 한눈에 보이지 않아 문의 전환을 놓칩니다.', after: defaultFixes[1] },
      { before: '가격 기준과 대표 사례가 분산되어 결정이 늦어집니다.', after: defaultFixes[2] },
    ];

const headlineByIndustry = {
  interior: `${region}의 품격을 바꾸는\n${name} 맞춤 시공`,
  'tax-legal': `${name},\n대표님의 세금과 리스크를 지킵니다`,
  fitness: `하루 50분, 몸이 달라지는\n${name} 프라이빗 케어`,
  academy: `성적과 합격을 증명하는\n${region} ${name}`,
  'clinic-b2b': `과잉 없는 정밀 진단,\n${region} ${name}`,
  demolition: `추가금 없는 직영 철거,\n${region} ${name}`,
  'scrap-metal': `전자 계근대 100% 공개,\n${region} ${name}`,
  'plumbing-leak': `미발견 시 출장비 0원,\n${region} ${name}`,
  'waste-disposal': `정식 허가 투명 정찰제,\n${region} ${name}`,
  'moving-cargo': `추가금 없는 확정 배차,\n${region} ${name}`,
  'aircon-hvac': `완전 분해 살균·정밀 시공,\n${region} ${name}`,
  'waterproofing-exterior': `정품 자재 · 보증 5년 시공,\n${region} ${name}`,
  'signage-exterior': `자체 공장 직영 디자인 간판,\n${region} ${name}`,
};

const prospect = {
  slug,
  industry,
  businessName: name,
  region,
  tagline: `${region} 전문 리뉴얼 시안`,
  heroBadge: `${region} 추천`,
  heroHeadline: headlineByIndustry[industry],
  heroSubheadline: `${name}의 기존 홈페이지 불편 요소를 개선해 모바일에서도 즉시 신뢰하고 상담받을 수 있도록 제작한 무료 리뉴얼 시안입니다.`,
  metrics: [
    { label: '모바일 로딩', value: '0.8초' },
    { label: '핵심 동선', value: '1탭 상담' },
    { label: '고객 만족도', value: '4.9/5' },
  ],
  phone,
  address: `${region} 중심 상권 (상세 주소 반영 가능)`,
  hours: '평일 09:30–19:00 · 토요일 예약제',
  ...(currentUrl ? { currentSiteUrl: currentUrl } : {}),
  detectedIssues: parsedIssues,
  services: [
    { name: '대표 상담 · 진단', price: '무료/특가', summary: '초기 방문 고객을 위한 핵심 상담 패키지', highlight: true },
    { name: '주력 프로그램', price: '맞춤 견적', summary: '투명한 기준표와 프로세스 기반 진행' },
    { name: '집중 패키지', price: '상담 후 확정', summary: '고객 만족도가 가장 높은 베스트 구성' },
  ],
  portfolio: [
    { title: '대표 사례 #01', subtitle: `${region} 고객 맞춤형 프로젝트`, metric: '만족도 최상', tag: 'BEST' },
    { title: '대표 사례 #02', subtitle: '검증된 프로세스 적용 사례', metric: '재방문 높음', tag: 'CASE' },
    { title: '대표 사례 #03', subtitle: '신뢰 인증 대표 결과물', metric: '추천 1위', tag: 'NEW' },
  ],
  reviews: [
    { author: '김*현 님', role: `${region} 방문 고객`, quote: '모바일에서 가격과 상담 정보를 한 번에 볼 수 있어서 바로 결정했습니다.', rating: 5 },
    { author: '박*수 님', role: '소개 재방문 고객', quote: '설명이 투명하고 응대가 빨라서 주변에도 추천하고 있습니다.', rating: 5 },
  ],
  ctaLabel: '무료 상담 · 예약 신청',
};

const clientPath = path.resolve('src/clients', `${slug}.json`);
fs.mkdirSync(path.dirname(clientPath), { recursive: true });
fs.writeFileSync(clientPath, `${JSON.stringify(prospect, null, 2)}\n`, 'utf8');

const demoUrl = `${siteUrl}/demo/${slug}/`;
const outreachDir = path.resolve('outreach/generated');
fs.mkdirSync(outreachDir, { recursive: true });
const md = `# ${name} (${region}) 맞춤형 영업 스크립트

- **시안 URL:** ${demoUrl}
- **업종:** ${industry}
- **기존 URL:** ${currentUrl || '(미입력)'}

## 인스타 DM (짧은 버전)

\`\`\`text
안녕하세요, ${name} 대표님!
${region} 지역 업체 모바일 홈페이지를 둘러보다가 바로 적용해 보실 수 있는 무료 리뉴얼 시안을 먼저 만들어 보았습니다.

👇 스마트폰으로 5초 만에 확인하기
${demoUrl}

기존 화면에서 아쉬웠던 부분(${parsedIssues[0].before})을 개선해 두었습니다.
마음에 안 드시면 편하게 넘기셔도 되고, 실제 적용을 원하시면 포트폴리오 특가(₩490,000, 정가 ₩1,200,000)로 도메인 연결까지 도와드리겠습니다!
\`\`\`

## Day 3 리마인드

\`\`\`text
대표님, 안녕하세요! 3일 전 공유드린 ${name} 무료 리뉴얼 시안 혹시 보셨을까요?
수정 원하시는 문구나 사진이 있으면 무료로 1회 반영해 다시 보내드릴 수 있습니다 :)
${demoUrl}
\`\`\`
`;
fs.writeFileSync(path.join(outreachDir, `${slug}.md`), md, 'utf8');

if (addTracker) {
  const trackerPath = path.resolve('outreach/tracker.csv');
  const today = new Date().toISOString().slice(0, 10);
  const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const row = [today, name, industry, region, currentUrl, demoUrl, phone, 'DM/메일', '시안제작완료', '', '', ''].map(esc).join(',');
  fs.appendFileSync(trackerPath, `\n${row}`, 'utf8');
  console.log('Appended row to outreach/tracker.csv');
}

console.log('Created:', clientPath);
console.log('Outreach script:', path.join(outreachDir, `${slug}.md`));
console.log('Demo URL after deploy:', demoUrl);
