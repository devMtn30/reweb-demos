import { ArrowRight, Check, Sparkles, Wand2 } from 'lucide-react';
import { formatKrw, getAgencyConfig } from '../config/agency';
import { INDUSTRY_THEMES } from '../data/industries';
import { CLIENT_PROSPECTS } from '../data/registry';

interface PortfolioHomeProps {
  onOpenDemo: (slug: string) => void;
  onOpenBuilder: () => void;
}

export function PortfolioHome({ onOpenDemo, onOpenBuilder }: PortfolioHomeProps) {
  const agency = getAgencyConfig();

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090B10] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#090B10]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-[#090B10]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold tracking-tight text-white">{agency.agencyName}</p>
              <p className="text-[11px] text-slate-400">선시안 리뉴얼 외주 팩토리</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenBuilder}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-[#090B10] transition hover:brightness-110"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>30초 시안 생성기</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
        {/* Hero */}
        <section className="space-y-5 text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
            말로 제안하지 마세요 · 완성된 모바일 시안을 먼저 보내세요
          </span>
          <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
            노후 홈페이지 리뉴얼,
            <br />
            <span className="text-emerald-400">선시안 라이브 URL</span>로 계약합니다
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            인테리어·세무·필라테스·학원·치과 등 고단가 5대 업종 플래그십 시안이 준비되어 있습니다.
            업체명과 불편 요소 3가지만 입력하면 30초 만에 맞춤형 시안 링크와 DM 영업 문구가 완성됩니다.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenBuilder}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-[#090B10] shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
            >
              <Wand2 className="h-4 w-4" />
              <span>새 업체 시안 바로 만들기</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDemo(CLIENT_PROSPECTS[0]!.slug)}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <span>대표 시안 체험하기</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* 5 Flagship Industry Demos */}
        <section className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                FLAGSHIP DEMOS
              </p>
              <h2 className="mt-1 text-2xl font-black text-white">5대 고단가 업종 샘플 시안</h2>
            </div>
            <span className="font-mono text-xs text-slate-400">{CLIENT_PROSPECTS.length} DEMOS</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_PROSPECTS.map((p) => {
              const theme = INDUSTRY_THEMES[p.industry];
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => onOpenDemo(p.slug)}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111622] p-5 text-left transition hover:border-emerald-400/60 hover:bg-[#141B2B]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                        style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                      >
                        {theme.shortLabel}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{p.region}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-white group-hover:text-emerald-300">
                      {p.businessName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {theme.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs font-bold text-emerald-400">
                    <span>라이브 시안 열기</span>
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Pricing Tiers */}
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-white">권장 수주 단가표 (1인 외주 기준)</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: 'Basic · 포트폴리오 특가',
                price: formatKrw(agency.offerEarlyBirdKrw),
                note: '초기 3~5곳 후기 확보용',
                items: ['모바일 최적화 원페이지 리뉴얼', '기존 도메인 + SSL 무료 연결', '수정 2회 · 3일 내 납품'],
                highlight: false,
              },
              {
                name: 'Standard · 정규 리뉴얼',
                price: '₩990,000',
                note: '가장 잘 팔리는 주력 패키지',
                items: ['맞춤형 섹션 + 사례 갤러리', '상담 신청 → 카톡/이메일/시트 연동', '네이버·구글 SEO 기본 등록'],
                highlight: true,
              },
              {
                name: 'Premium · 매출 전환형',
                price: '₩1,800,000',
                note: '병원·법인·다지점 추천',
                items: ['다중 서브페이지 + 예약/견적 계산기', '월간 리포트/유지보수(+₩10만/월)', '광고 랜딩 페이지 추가 1종'],
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-6 ${
                  tier.highlight
                    ? 'border-emerald-400 bg-emerald-500/[0.06]'
                    : 'border-white/[0.08] bg-[#111622]'
                }`}
              >
                <p className="text-xs font-bold text-emerald-300">{tier.name}</p>
                <p className="mt-2 text-3xl font-black text-white">{tier.price}</p>
                <p className="mt-1 text-xs text-slate-400">{tier.note}</p>
                <ul className="mt-4 space-y-2 text-xs text-slate-200">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/[0.08] pt-6 text-center text-xs text-slate-500">
          {agency.agencyName} · 서버비 0원 선시안 외주 시스템
        </footer>
      </main>
    </div>
  );
}
