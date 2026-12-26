import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Phone, ShieldCheck, Sparkles, Wind } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type HvacTab = 'home' | 'system' | 'commercial';

interface HvacSpec {
  key: HvacTab;
  label: string;
  steps: string[];
  rows: { item: string; scope: string; price: string }[];
}

const HVAC_TABS: HvacSpec[] = [
  {
    key: 'home',
    label: '벽걸이 · 스탠드',
    steps: ['전원 차단 · 작동 점검', '외관/필터/송풍팬 완전 분해', '전용 보양 가드 · 고압 스팀 살균', '드레인 통수 · 시운전 검증'],
    rows: [
      { item: '벽걸이형 완전 분해 세척', scope: '열교환기 · 송풍팬 · 필터', price: '8만 원~' },
      { item: '스탠드형 완전 분해 세척', scope: '스마트/일반형 분해 고압 세척', price: '13만 원~' },
      { item: '투인원 (스탠드+벽걸이)', scope: '동시 방문 패키지 할인 적용', price: '19만 원~' },
    ],
  },
  {
    key: 'system',
    label: '천장형 1Way · 4Way',
    steps: ['천장 패널 · PCB 보호 분리', '드레인판 · 펌프 곰팡이 제거', '핀 코일 친환경 약품 고압 세척', '냉난방 토출 온도 측정 완료'],
    rows: [
      { item: '천장형 1Way 시스템 세척', scope: '가정 · 소형 오피스 전용 보양', price: '11만 원~' },
      { item: '천장형 4Way 시스템 세척', scope: '매장 · 카페 · 학원 정밀 세척', price: '13만 원~' },
      { item: '냉매 점검 · 진공 보충', scope: '질소 기밀 · 누설 테스트 포함', price: '점검 후 확정' },
    ],
  },
  {
    key: 'commercial',
    label: '상업 · 사무실 대량 관리',
    steps: ['현장 대수/배관 무상 실사', '영업 방해 없는 야간/휴일 일정', '전 호기 전·후 열교환기 사진 보고', '세금계산서 · 정기 관리 할인'],
    rows: [
      { item: '5대 이상 다대 세척 계약', scope: '사무실 · 병원 · 교습소 맞춤', price: '대수별 할인' },
      { item: '신규 냉난방기 설치 · 이전', scope: 'LG·삼성 시스템 정품 시공', price: '설치 2년 A/S' },
      { item: '연간 정기 점검 멤버십', scope: '하절기/동절기 전환기 2회 점검', price: '맞춤 견적' },
    ],
  },
];

export function AirconHvacLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [tab, setTab] = useState<HvacTab>('system');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const current = HVAC_TABS.find((t) => t.key === tab) ?? HVAC_TABS[1]!;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F8FB] pb-20 text-[#0C192C] md:pb-0">
      {/* Crisp Arctic Header */}
      <header className="sticky top-0 z-30 border-b border-sky-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <Wind className="h-5 w-5 shrink-0 text-[#0369A1]" />
            <span className="truncate text-base font-extrabold tracking-tight text-[#0C192C] sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-600 md:flex">
            <a href="#pricing" className="hover:text-[#0369A1]">기종별 단가</a>
            <a href="#quality" className="hover:text-[#0369A1]">세척 품질</a>
            <a href="#cases" className="hover:text-[#0369A1]">시공 사례</a>
            <a href="#reviews" className="hover:text-[#0369A1]">고객 후기</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#0C192C] hover:text-[#0369A1] lg:inline-flex">
              <Phone className="h-4 w-4 text-[#0369A1]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button type="button" onClick={onOpenConsult} className="bg-[#0369A1] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#075985]">
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Architectural HVAC Hero */}
      <section className="border-b border-sky-200 bg-[#0C192C] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 bg-[#0369A1]/25 px-3 py-1 text-[11px] font-bold text-[#7DD3FC] border border-[#0369A1]/50">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{prospect.heroBadge}</span>
            </p>
            <h1 className="mt-5 whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight sm:text-[44px]">
              {prospect.heroHeadline}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-sky-100/85 sm:text-[15px]">
              {prospect.heroSubheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={onOpenConsult} className="inline-flex items-center gap-2 bg-[#0369A1] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#075985]">
                <span>{prospect.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="inline-flex items-center gap-2 border border-sky-200/35 bg-white/5 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white hover:border-white">
                <Phone className="h-4 w-4 text-[#7DD3FC]" />
                <span>{prospect.phone}</span>
              </PhoneAction>
            </div>
            <p className="mt-4 text-xs text-sky-200/70">{prospect.region} · {prospect.hours}</p>
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden border border-white/15 bg-slate-800 shadow-2xl">
            <img src={photoUrl('hvac-hero.webp')} alt={`${prospect.businessName} 4Way 시스템에어컨 시공 사례`} className="h-full w-full object-cover" />
          </div>
        </div>

        {/* Trust Strip */}
        <div className="border-t border-white/10 bg-[#081220]">
          <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
            {[
              { icon: Wind, title: 'LG · 삼성 시스템 전문', desc: '1Way · 4Way · 다대 설치 노하우' },
              { icon: Sparkles, title: '완전 분해 스팀 살균', desc: '송풍팬·코일 곰팡이 근본 세척' },
              { icon: CheckCircle2, title: '진공 · 누설 테스트 기본', desc: '정밀 시공 매뉴얼 100% 준수' },
              { icon: ShieldCheck, title: '설치 2년 무상 A/S', desc: '시공 후 냉매·배수 문제 끝까지 책임' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                <div>
                  <p className="text-sm font-extrabold text-white">{title}</p>
                  <p className="mt-0.5 text-xs text-sky-100/70">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-b border-sky-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-sky-100 px-5 py-8 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-xl font-extrabold tabular-nums text-[#0369A1] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-slate-600 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 3-Tab Pricing & Step Checklist */}
      <section id="pricing" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0369A1]">Service &amp; Pricing</p>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">기종별 서비스 · 단가 기준표</h2>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="에어컨 기종 선택">
          {HVAC_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={`border px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                tab === t.key ? 'border-[#0C192C] bg-[#0C192C] text-white' : 'border-sky-200 bg-white text-slate-700 hover:border-[#0369A1]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border border-sky-200 bg-white p-6">
            <p className="text-xs font-extrabold text-[#0369A1]">기본 작업 체크리스트</p>
            <ul className="mt-4 space-y-3">
              {current.steps.map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 sm:text-sm">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#E0F2FE] font-mono text-[10px] font-bold text-[#0369A1]">
                    {idx + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between border border-sky-200 bg-white">
            <div className="divide-y divide-sky-100">
              {current.rows.map((row) => (
                <div key={row.item} className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0C192C]">{row.item}</h3>
                    <p className="mt-0.5 text-xs text-slate-600">{row.scope}</p>
                  </div>
                  <span className="shrink-0 text-sm font-extrabold tabular-nums text-[#0369A1]">{row.price}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-sky-100 bg-[#F4F8FB] p-5">
              <button type="button" onClick={onOpenConsult} className="flex w-full items-center justify-center gap-2 bg-[#0369A1] py-3.5 text-sm font-extrabold text-white hover:bg-[#075985]">
                <span>{current.label} 일정 · 견적 문의</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Spread & Track Record */}
      <section id="quality" className="border-y border-sky-200 bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden border border-sky-200 bg-slate-100">
            <img src={photoUrl('hvac-service.webp')} alt="고압 스팀 살균 완료된 열교환기 냉각 핀과 배관" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div id="cases" className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0369A1]">Before &amp; After</p>
            <h2 className="text-2xl font-extrabold sm:text-3xl">눈으로 확인하는 내부 코일 세척 · 정밀 시공</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              겉면 필터만 닦고 끝내지 않습니다. 보이지 않는 열교환기와 드레인 내부까지 세척한 뒤 전·후 사진을 바로 전달드립니다.
            </p>
            <div className="divide-y divide-sky-100 border-y border-sky-200">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#0369A1]">{item.tag}</span>
                    <h3 className="text-sm font-extrabold text-[#0C192C]">{item.title}</h3>
                    <p className="text-xs text-slate-600">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold text-[#0369A1]">{item.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-4 border-[#0369A1] bg-white p-6">
              <p className="text-sm leading-relaxed text-slate-700">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-slate-500">
                <strong className="text-[#0C192C]">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="border-t border-sky-200 bg-[#0C192C] py-14 text-sky-100/80">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-1.5">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs">{prospect.address} · {prospect.hours}</p>
            <p className="text-xs text-sky-200/70">
              직통 상담 <strong className="tabular-nums text-[#7DD3FC]">{prospect.phone}</strong> · 설치 2년 무상 A/S
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && <a href={safeKakaoUrl} target="_blank" rel="noopener noreferrer" className="border border-sky-200/30 px-4 py-2.5 text-xs font-bold text-white">카카오 견적</a>}
            {safeMapUrl && <a href={safeMapUrl} target="_blank" rel="noopener noreferrer" className="border border-sky-200/30 px-4 py-2.5 text-xs font-bold text-white">오시는 길</a>}
            <button type="button" onClick={onOpenConsult} className="bg-[#0369A1] px-5 py-2.5 text-xs font-extrabold text-white">{prospect.ctaLabel}</button>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-sky-200 bg-white md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#0C192C]">
          <Phone className="h-4 w-4 text-[#0369A1]" />
          <span>전화 예약</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#0369A1] py-3.5 text-xs font-extrabold text-white">세척·설치 견적</button>
      </div>
    </div>
  );
}
