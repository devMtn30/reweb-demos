import { ArrowUpRight, Check, Wand2 } from 'lucide-react';
import { formatKrw, getAgencyConfig } from '../config/agency';
import { INDUSTRY_THEMES } from '../data/industries';
import { CLIENT_PROSPECTS } from '../data/registry';
import { photoUrl } from '../lib/photos';
import type { IndustryKey } from '../types/prospect';

interface PortfolioHomeProps {
  onOpenDemo: (slug: string) => void;
  onOpenBuilder: () => void;
}

const THUMBNAIL_BY_INDUSTRY: Record<IndustryKey, string> = {
  interior: 'interior-hero.webp',
  'tax-legal': 'tax-hero.webp',
  fitness: 'pilates-hero.webp',
  academy: 'academy-hero.webp',
  'clinic-b2b': 'clinic-hero.webp',
  demolition: 'demolition-hero.webp',
  'scrap-metal': 'scrap-hero.webp',
};

export function PortfolioHome({ onOpenDemo, onOpenBuilder }: PortfolioHomeProps) {
  const agency = getAgencyConfig();

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0D0F12] text-neutral-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D0F12]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="text-sm font-bold tracking-tight text-white">{agency.agencyName}</span>
            <span className="hidden text-xs text-neutral-500 sm:inline">리뉴얼 시안 아카이브</span>
          </div>
          <button
            type="button"
            onClick={onOpenBuilder}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-950 transition hover:bg-neutral-200"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>30초 시안 생성기</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-5 py-14">
        <section className="max-w-3xl space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-400">
            Web Redesign Studio · Korea
          </p>
          <h1 className="font-serif-kr text-3xl font-medium leading-[1.3] tracking-tight text-white sm:text-5xl">
            업종별 실제 레퍼런스 기준으로 설계한
            <br />
            7대 고단가 · 현장 업종 리뉴얼 시안
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            인테리어·세무법인·필라테스·아카데미·치과부터 철거·원상복구·고물상(고철·비철 매입)까지
            현장 고객의 전화 전환 동선에 맞춰 업종마다 전혀 다른 구조로 제작했습니다.
          </p>
        </section>

        {/* 5 Flagship Industry Cards with Real Editorial Photography */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLIENT_PROSPECTS.map((p) => {
            const theme = INDUSTRY_THEMES[p.industry];
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => onOpenDemo(p.slug)}
                className="group overflow-hidden border border-white/10 bg-[#14171D] text-left transition hover:border-white/35"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                  <img
                    src={photoUrl(THUMBNAIL_BY_INDUSTRY[p.industry])}
                    alt={p.businessName}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400">
                    <span>{theme.shortLabel}</span>
                    <span>{p.region}</span>
                  </div>
                  <h2 className="font-serif-kr mt-2 text-lg font-medium text-white group-hover:text-neutral-200">
                    {p.businessName}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">{theme.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-white">
                    <span>실제 시안 열기</span>
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Pricing */}
        <section className="border-t border-white/10 pt-12">
          <h2 className="font-serif-kr text-2xl font-medium text-white">패키지 단가 기준</h2>
          <div className="mt-6 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {[
              {
                name: 'Basic · 포트폴리오 특가',
                price: formatKrw(agency.offerEarlyBirdKrw),
                note: '초기 3곳 후기 공개 조건',
                items: ['모바일 최적화 원페이지 리뉴얼', '기존 도메인 + SSL 무료 연결', '수정 2회 · 3일 내 납품'],
              },
              {
                name: 'Standard · 정규 리뉴얼',
                price: '₩990,000',
                note: '주력 전환형 패키지',
                items: ['업종별 맞춤형 에디토리얼 섹션', '상담 신청 → 카톡/이메일/시트 연동', '네이버·구글 SEO 기본 등록'],
              },
              {
                name: 'Premium · 확장형',
                price: '₩1,800,000',
                note: '법인 · 병의원 · 다지점 추천',
                items: ['다중 서브페이지 + 예약/견적 모달', '월간 수정 관리 옵션(+₩10만/월)', '광고 랜딩 페이지 추가 1종'],
              },
            ].map((tier) => (
              <div key={tier.name} className="bg-[#111419] p-6">
                <p className="text-xs font-semibold text-neutral-400">{tier.name}</p>
                <p className="mt-2 text-2xl font-bold text-white">{tier.price}</p>
                <p className="mt-1 text-xs text-neutral-500">{tier.note}</p>
                <ul className="mt-4 space-y-2 text-xs text-neutral-300">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/10 pt-6 text-center text-xs text-neutral-500">
          {agency.agencyName}
        </footer>
      </main>
    </div>
  );
}
