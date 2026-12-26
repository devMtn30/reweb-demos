import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Phone, Scale, Truck } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type RateTab = 'nonferrous' | 'ferrous' | 'cable';

interface RateRow {
  item: string;
  spec: string;
  settlement: string;
  note: string;
}

const RATE_TABS: { key: RateTab; label: string; rows: RateRow[] }[] = [
  {
    key: 'nonferrous',
    label: '비철금속',
    rows: [
      { item: 'A동 (박피 구리)', spec: '피복 제거 순동 · 코일', settlement: '당일 시세 최고가', note: '전자 계근 즉시 정산' },
      { item: '상동 · 파이프동', spec: '에어컨 배관 · 용접부 제거', settlement: '당일 시세 적용', note: '이물질 분리 시 우대' },
      { item: '신주 (황동)', spec: '밸브 · 수전 · 가공 부속', settlement: '당일 현금/이체', note: '소량 야드 입고 환영' },
      { item: '알루미늄 (샷시·휠)', spec: '6063 창호 · 자동차 휠 · 판재', settlement: '당일 시세 적용', note: '철부착 여부 현장 판정' },
      { item: '스테인리스 (SUS304)', spec: '주방 설비 · 배관 · 탱크', settlement: '성분 확인 후 우대', note: '자석 테스트 투명 공개' },
    ],
  },
  {
    key: 'ferrous',
    label: '고철',
    rows: [
      { item: '중량철 · H빔', spec: '두께 6mm 이상 구조물', settlement: '당일 계근 정산', note: '집게차 직접 상차' },
      { item: '경량고철 · 철근', spec: '현장 절단 철근 · 철판', settlement: '당일 계근 정산', note: '1t~25t 배차 지원' },
      { item: '선반칩 · 절삭분', spec: '금속가공 공장 부산물', settlement: '월정산 / 당일 선택', note: '전용 마대·암롤 지원' },
      { item: '생철 · 주물 고철', spec: '기계 베이스 · 주철 자재', settlement: '당일 시세 우대', note: '세금계산서 즉시 발행' },
    ],
  },
  {
    key: 'cable',
    label: '폐전선 · 공장 설비 · 철거 부산물',
    rows: [
      { item: '피복 폐전선 (CV·IV)', spec: '구리 함량별 현장 판정', settlement: '샘플 절단 후 단가', note: '대량 물량 출장 매입' },
      { item: '산업용 모터 · 변압기', spec: '폐전동기 · 배전반 일체', settlement: '대당 / kg 선택 정산', note: '크레인 상차 지원' },
      { item: '철거 현장 부산물', spec: '덕트 · 배관 · 앵글 일괄', settlement: '철거비 상계 정산', note: '당일 오전 긴급 배차' },
      { item: '불용 재고 · 공장 이전', spec: '금형 · 설비 · 랙 일괄 정리', settlement: '방문 견적 확정', note: '계량표·거래명세서 발급' },
    ],
  },
];

export function ScrapMetalLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [activeTab, setActiveTab] = useState<RateTab>('nonferrous');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);

  const currentTab = RATE_TABS.find((t) => t.key === activeTab) ?? RATE_TABS[0]!;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F4F6] pb-20 text-[#111827] md:pb-0">
      {/* Crisp Steel & Concrete Header */}
      <header className="sticky top-0 z-30 border-b-2 border-[#111827] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-full bg-[#15803D]" />
            <span className="truncate text-base font-extrabold tracking-tight text-[#111827] sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-600 md:flex">
            <a href="#rates" className="hover:text-[#111827]">매입 품목표</a>
            <a href="#yard" className="hover:text-[#111827]">계근 · 차량</a>
            <a href="#process" className="hover:text-[#111827]">수거 절차</a>
            <a href="#location" className="hover:text-[#111827]">야드 위치</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#111827] hover:text-[#B45309] lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#B45309]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#B45309] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#92400E]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Split Steel-Slate Industrial Hero */}
      <section className="bg-[#111827] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 bg-[#15803D] px-3 py-1 text-[11px] font-extrabold text-white">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>전자 계근대 100% 공개 · 당일 현금정산</span>
            </p>
            <h1 className="mt-5 whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight text-white sm:text-[44px]">
              {prospect.heroHeadline}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {prospect.heroSubheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center gap-2 bg-[#B45309] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#D97706]"
              >
                <span>{prospect.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <PhoneAction
                phone={prospect.phone}
                onFallback={onOpenConsult}
                className="inline-flex items-center gap-2 border border-slate-500 bg-white/5 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white hover:border-white"
              >
                <Phone className="h-4 w-4 text-[#FBBF24]" />
                <span>{prospect.phone}</span>
              </PhoneAction>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              {prospect.region} · {prospect.heroBadge}
            </p>
          </div>

          <div className="aspect-[16/10] w-full overflow-hidden border border-white/15 bg-slate-800 shadow-2xl">
            <img
              src={photoUrl('scrap-hero.webp')}
              alt={`${prospect.businessName} 계근장 및 선별 야드`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* 3 Hard Metrics Bar */}
        <div className="border-t border-white/10 bg-[#0B1220]">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-5 py-7 text-center lg:px-10">
            {prospect.metrics.map((m) => (
              <div key={m.label}>
                <p className="text-xl font-extrabold tabular-nums text-white sm:text-3xl">{m.value}</p>
                <p className="mt-1 text-[11px] font-semibold text-slate-400 sm:text-xs">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Buying Items & Daily Rate Reference Table */}
      <section id="rates" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
              Buying Guide
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              매입 품목 · 당일 시세 기준표
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 border border-[#15803D]/30 bg-[#DCFCE7] px-3 py-1.5 text-xs font-bold text-[#166534]">
            <Scale className="h-3.5 w-3.5" />
            <span>정식 검정 전자 계근표 즉시 발급</span>
          </span>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="매입 품목 카테고리">
          {RATE_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`border px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                activeTab === tab.key
                  ? 'border-[#111827] bg-[#111827] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Reference Ledger Table */}
        <div className="mt-4 overflow-x-auto border border-slate-300 bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-100 text-xs font-extrabold text-slate-600">
                <th className="px-5 py-3.5">품목명</th>
                <th className="px-5 py-3.5">분류 · 기준</th>
                <th className="px-5 py-3.5">단가 · 정산 방식</th>
                <th className="px-5 py-3.5">비고</th>
                <th className="px-5 py-3.5 text-right">시세 확인</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {currentTab.rows.map((row) => (
                <tr key={row.item} className="hover:bg-amber-50/40">
                  <td className="px-5 py-4 font-extrabold text-[#111827]">{row.item}</td>
                  <td className="px-5 py-4 text-xs text-slate-600">{row.spec}</td>
                  <td className="px-5 py-4 text-xs font-bold text-[#15803D]">{row.settlement}</td>
                  <td className="px-5 py-4 text-xs text-slate-500">{row.note}</td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={onOpenConsult}
                      className="border border-[#B45309] bg-white px-3 py-1.5 text-xs font-extrabold text-[#B45309] transition hover:bg-[#B45309] hover:text-white"
                    >
                      오늘 단가 문의
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          * 구리·알루미늄 등 비철 시세는 당일 국제/국내 시세에 따라 변동됩니다. 현장 사진을 문자 또는 전화로 알려주시면 오늘 정확한 매입 단가를 바로 안내해 드립니다.
        </p>
      </section>

      {/* 2-Photo Trust Spread */}
      <section id="yard" className="border-y border-slate-300 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
              Verified Yard &amp; Fleet
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              깔끔한 품목 선별과 신속한 자체 배차
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden border border-slate-200 bg-[#F3F4F6]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photoUrl('scrap-copper.webp')}
                  alt="선별된 박피 구리 코일 및 황동·스테인리스 비철금속"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-5">
                <h3 className="text-base font-extrabold text-[#111827]">비철금속 정밀 선별 · 최고 등급 인정</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  구리·신주·스텐 혼합 물량도 눈앞에서 투명하게 분리 계량해 손해 없는 단가를 산출합니다.
                </p>
              </figcaption>
            </figure>

            <figure className="overflow-hidden border border-slate-200 bg-[#F3F4F6]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photoUrl('scrap-truck.webp')}
                  alt="출장 수거용 집게차 및 크레인 화물 트럭"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-5">
                <h3 className="text-base font-extrabold text-[#111827]">1t ~ 25t 집게차 · 크레인 상시 배차</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  협소한 상가 골목부터 대형 공장·철거 현장까지 물량에 맞는 차량을 신속히 투입합니다.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3-Step Pickup Process */}
      <section id="process" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
          Pickup Flow
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-3xl">
          간편한 3단계 출장 수거 · 정산
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { icon: Phone, step: '01', title: '전화 · 사진으로 단가 확인', desc: '대략적인 품목과 양만 알려주시면 당일 매입 단가와 배차 가능 시간을 즉시 회신합니다.' },
            { icon: Truck, step: '02', title: '현장 방문 · 직접 상차', desc: '1t~25t 적합한 차량이 방문해 작업자 동선 방해 없이 깔끔하게 상차합니다.' },
            { icon: Scale, step: '03', title: '전자 계근 · 당일 현금정산', desc: '고객 입회하에 계근 중량을 확인하고 계량표 발급과 동시에 즉시 입금·정산합니다.' },
          ].map(({ icon: Icon, step, title, desc }) => (
            <div key={step} className="border border-slate-300 bg-white p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-extrabold text-[#B45309]">{step}</span>
                <Icon className="h-5 w-5 text-[#15803D]" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#111827]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        {/* Service Highlights + Track Record + Reviews */}
        <div className="mt-14 divide-y divide-slate-300 border-y border-slate-300 bg-white">
          {prospect.portfolio.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between gap-2 px-5 py-5 sm:flex-row sm:items-center"
            >
              <div>
                <span className="font-mono text-[10px] font-bold text-[#15803D]">{item.tag}</span>
                <h3 className="mt-0.5 text-sm font-extrabold text-[#111827]">{item.title}</h3>
                <p className="text-xs text-slate-600">{item.subtitle}</p>
              </div>
              <span className="text-xs font-extrabold text-[#B45309]">{item.metric}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-4 border-[#15803D] bg-white p-6">
              <p className="text-sm leading-relaxed text-slate-700">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-slate-500">
                <strong className="text-[#111827]">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Yard Location Footer */}
      <footer id="location" className="border-t-2 border-[#111827] bg-[#111827] py-14 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-2">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs leading-relaxed text-slate-300">
              야드 · 계근장 위치: {prospect.address}
            </p>
            <p className="text-xs text-slate-400">
              {prospect.hours} · 직통 <strong className="tabular-nums text-[#FBBF24]">{prospect.phone}</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && (
              <a
                href={safeKakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-white"
              >
                카카오 단가문의
              </a>
            )}
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-white"
              >
                계근장 지도보기
              </a>
            )}
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#B45309] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#D97706]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Call Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-slate-300 bg-white md:hidden">
        <PhoneAction
          phone={prospect.phone}
          onFallback={onOpenConsult}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#111827]"
        >
          <Phone className="h-4 w-4 text-[#B45309]" />
          <span>직통 전화 시세문의</span>
        </PhoneAction>
        <button
          type="button"
          onClick={onOpenConsult}
          className="bg-[#B45309] py-3.5 text-xs font-extrabold text-white"
        >
          수거 · 배차 요청
        </button>
      </div>
    </div>
  );
}
