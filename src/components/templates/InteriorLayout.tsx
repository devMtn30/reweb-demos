import { useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

const CASE_IMAGES = [
  'interior-case-1.webp',
  'interior-case-2.webp',
  'interior-case-3.webp',
];

const PROCESS_STEPS = [
  { no: '01', title: '현장 실측 및 상담', desc: '라이프스타일·예산·희망 일정을 청취하고 실측 데이터를 확보합니다.' },
  { no: '02', title: '3D 설계 및 자재 확정', desc: '평면도·3D 시안과 상세 내역서를 투명하게 공유해 오차를 줄입니다.' },
  { no: '03', title: '책임 시공 및 주간 리포트', desc: '전담 현장 소장이 공정표대로 진행하며 매주 사진 리포트를 발송합니다.' },
  { no: '04', title: '준공 점검 및 2년 A/S', desc: '입주 전 체크리스트 합동 점검 후 24개월 무상 사후관리를 보장합니다.' },
];

export function InteriorLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [filter, setFilter] = useState<'ALL' | 'APT' | 'COMMERCIAL'>('ALL');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);

  const visibleProjects = prospect.portfolio.filter((item) => {
    if (filter === 'ALL') return true;
    return item.tag.toUpperCase() === filter;
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAFAF8] pb-20 text-[#18181B] md:pb-0">
      {/* Minimal Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAFAF8]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <a href="#top" className="min-w-0">
            <span className="font-serif-kr block truncate text-lg font-semibold tracking-tight text-stone-900">
              {prospect.businessName}
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.08em] text-stone-600 md:flex">
            <a href="#projects" className="transition hover:text-stone-950">PROJECTS</a>
            <a href="#process" className="transition hover:text-stone-950">PROCESS</a>
            <a href="#scope" className="transition hover:text-stone-950">SCOPE</a>
            <a href="#reviews" className="transition hover:text-stone-950">REVIEWS</a>
          </nav>
          <button
            type="button"
            onClick={onOpenConsult}
            className="shrink-0 bg-[#18181B] px-4 py-2.5 text-xs font-medium tracking-[0.04em] text-white transition hover:bg-[#8C6239]"
          >
            {prospect.ctaLabel}
          </button>
        </div>
      </header>

      {/* Full-Bleed Architectural Hero */}
      <section id="top" className="relative h-[560px] w-full overflow-hidden bg-stone-900 sm:h-[640px] lg:h-[700px]">
        <img
          src={photoUrl('interior-hero.webp')}
          alt={`${prospect.businessName} 대표 주거 공간`}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-5 pb-12 sm:pb-16 lg:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-stone-200">
            {prospect.region} · {prospect.heroBadge}
          </p>
          <h1 className="font-serif-kr mt-3 max-w-3xl whitespace-pre-line text-3xl font-medium leading-[1.28] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.04em] text-stone-950 transition hover:bg-stone-200"
            >
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="inline-flex items-center gap-2 border border-white/60 bg-black/25 px-5 py-3.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{prospect.phone}</span>
            </PhoneAction>
          </div>
        </div>
      </section>

      {/* Metrics Hairline Strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-stone-200 px-5 lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label} className="px-3 py-8 text-center sm:py-10">
              <p className="font-serif-kr text-2xl font-semibold text-stone-900 sm:text-3xl">
                {m.value}
              </p>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.12em] text-stone-500">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Gallery with Interactive Filter */}
      <section id="projects" className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
              Selected Works
            </p>
            <h2 className="font-serif-kr mt-2 text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl">
              공간 아카이브
            </h2>
          </div>
          <div className="flex items-center gap-5 text-xs font-medium tracking-[0.08em]">
            {[
              { key: 'ALL' as const, label: '전체' },
              { key: 'APT' as const, label: '주거 공간' },
              { key: 'COMMERCIAL' as const, label: '상업 공간' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`border-b-2 pb-1.5 transition ${
                  filter === tab.key
                    ? 'border-stone-900 text-stone-900'
                    : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {visibleProjects.map((item, idx) => (
            <article key={item.title} className="group">
              <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                <img
                  src={photoUrl(CASE_IMAGES[idx % CASE_IMAGES.length]!)}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h3 className="font-serif-kr text-lg font-medium text-stone-900">{item.title}</h3>
                <span className="text-xs font-medium text-[#8C6239]">{item.metric}</span>
              </div>
              <p className="mt-1 text-xs text-stone-500">{item.subtitle}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Process 01–04 */}
      <section id="process" className="border-y border-stone-200 bg-[#F3EFE8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
            Standardized Process
          </p>
          <h2 className="font-serif-kr mt-2 text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl">
            투명한 4단계 책임 시공
          </h2>
          <div className="mt-10 divide-y divide-stone-300/80 border-y border-stone-300/80">
            {PROCESS_STEPS.map((step) => (
              <div key={step.no} className="grid gap-2 py-6 sm:grid-cols-[80px_240px_1fr] sm:items-baseline">
                <span className="font-mono text-xs font-bold text-[#8C6239]">{step.no}</span>
                <h3 className="text-base font-semibold text-stone-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope & Starting Guide */}
      <section id="scope" className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
          Service & Guide
        </p>
        <h2 className="font-serif-kr mt-2 text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl">
          시공 범위 및 예산 기준
        </h2>
        <div className="mt-10 grid gap-px border border-stone-200 bg-stone-200 md:grid-cols-3">
          {prospect.services.map((svc) => (
            <div key={svc.name} className="flex flex-col justify-between bg-white p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400">
                  {svc.highlight ? 'Signature' : 'Program'}
                </p>
                <h3 className="font-serif-kr mt-3 text-xl font-medium text-stone-900">{svc.name}</h3>
                <p className="mt-2 text-lg font-semibold text-[#8C6239]">{svc.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">{svc.summary}</p>
              </div>
              <button
                type="button"
                onClick={onOpenConsult}
                className="mt-8 inline-flex items-center gap-1.5 border-b border-stone-900 pb-1 text-xs font-semibold text-stone-900 self-start transition hover:border-[#8C6239] hover:text-[#8C6239]"
              >
                <span>상세 견적 문의</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Client Testimonials */}
      <section id="reviews" className="border-t border-stone-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="grid gap-10 md:grid-cols-2">
            {prospect.reviews.map((rev) => (
              <blockquote key={`${rev.author}-${rev.role}`} className="border-l-2 border-[#8C6239] pl-6">
                <p className="font-serif-kr text-lg leading-relaxed text-stone-800">
                  “{rev.quote}”
                </p>
                <footer className="mt-4 text-xs text-stone-500">
                  <strong className="font-semibold text-stone-900">{rev.author}</strong> · {rev.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-[#18181B] py-16 text-stone-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:px-10">
          <div>
            <p className="font-serif-kr text-xl font-medium text-white">{prospect.businessName}</p>
            <p className="mt-3 text-xs leading-relaxed text-stone-400">
              {prospect.address}
              <br />
              {prospect.hours}
              <br />
              T. {prospect.phone}
            </p>
          </div>
          <div className="flex flex-col items-start justify-end gap-3 md:items-end">
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-white px-6 py-3 text-xs font-semibold text-stone-950 transition hover:bg-stone-200"
            >
              {prospect.ctaLabel}
            </button>
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-stone-400 underline underline-offset-4 hover:text-white"
              >
                네이버 지도 열기
              </a>
            )}
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-stone-200 bg-white/95 backdrop-blur md:hidden">
        <PhoneAction
          phone={prospect.phone}
          onFallback={onOpenConsult}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-stone-900"
        >
          <Phone className="h-3.5 w-3.5 text-[#8C6239]" />
          <span>전화 상담</span>
        </PhoneAction>
        <button
          type="button"
          onClick={onOpenConsult}
          className="bg-[#18181B] py-3.5 text-xs font-semibold text-white"
        >
          {prospect.ctaLabel}
        </button>
      </div>
    </div>
  );
}
