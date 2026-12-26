import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileCheck2, Phone, Recycle, ShieldCheck } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type SpaceType = 'retail' | 'office' | 'restaurant' | 'warehouse';

interface SpaceMeta {
  key: SpaceType;
  label: string;
  minPerPyeongMan: number;
  maxPerPyeongMan: number;
  pyeongPerDay: number;
  offsetNote: string;
}

const SPACE_TYPES: SpaceMeta[] = [
  {
    key: 'retail',
    label: '상가 · 카페',
    minPerPyeongMan: 11,
    maxPerPyeongMan: 16,
    pyeongPerDay: 14,
    offsetNote: '덕트·조명·고철 및 매장 집기 매입 상계 가능',
  },
  {
    key: 'office',
    label: '사무실 · 오피스',
    minPerPyeongMan: 9,
    maxPerPyeongMan: 14,
    pyeongPerDay: 18,
    offsetNote: 'OA 파티션·전선·사무 집기 상태에 따라 차감 적용',
  },
  {
    key: 'restaurant',
    label: '식당 · 주방',
    minPerPyeongMan: 14,
    maxPerPyeongMan: 21,
    pyeongPerDay: 11,
    offsetNote: '스테인리스 주방설비·냉장고·구리 배선 높은 상계율',
  },
  {
    key: 'warehouse',
    label: '공장 · 창고',
    minPerPyeongMan: 8,
    maxPerPyeongMan: 13,
    pyeongPerDay: 22,
    offsetNote: 'H빔·고철·폐전선 대량 매입 시 실부담 큰 폭 절감',
  },
];

const AREA_PRESETS = [20, 30, 50, 80, 120];

export function DemolitionLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [spaceType, setSpaceType] = useState<SpaceType>('retail');
  const [areaPyeong, setAreaPyeong] = useState<number>(30);

  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);

  const estimate = useMemo(() => {
    const meta = SPACE_TYPES.find((s) => s.key === spaceType) ?? SPACE_TYPES[0]!;
    const minMan = Math.round((areaPyeong * meta.minPerPyeongMan) / 10) * 10;
    const maxMan = Math.round((areaPyeong * meta.maxPerPyeongMan) / 10) * 10;
    const baseDays = Math.max(1, Math.ceil(areaPyeong / meta.pyeongPerDay));
    const daysText = baseDays <= 1 ? '1일 내 완료' : `${baseDays}~${baseDays + 1}일`;
    return { meta, minMan, maxMan, daysText };
  }, [areaPyeong, spaceType]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#141619] pb-20 text-[#F5F5F4] md:pb-0">
      {/* Rugged Industrial Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#141619]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-5 w-1.5 shrink-0 bg-[#D97706]" />
            <span className="truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-stone-300 md:flex">
            <a href="#calculator" className="hover:text-[#F59E0B]">개략 견적</a>
            <a href="#process" className="hover:text-[#F59E0B]">작업 절차</a>
            <a href="#cases" className="hover:text-[#F59E0B]">현장 사례</a>
            <a href="#services" className="hover:text-[#F59E0B]">시공 분야</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2.5">
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#FBBF24] hover:text-amber-300 lg:inline-flex"
            >
              <Phone className="h-4 w-4" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#D97706] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#B45309]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Documentary Demolition Hero */}
      <section className="relative min-h-[540px] w-full overflow-hidden bg-[#0E1013] sm:min-h-[600px]">
        <img
          src={photoUrl('demolition-hero.webp')}
          alt={`${prospect.businessName} 원상복구 완료 현장`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1013]/[0.92] via-[#0E1013]/75 to-[#0E1013]/25" />
        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-16 sm:min-h-[600px] lg:px-10">
          <p className="inline-flex w-fit items-center gap-2 border border-[#D97706]/60 bg-[#D97706]/20 px-3 py-1 text-[11px] font-bold tracking-wide text-[#FCD34D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{prospect.heroBadge}</span>
          </p>
          <h1 className="mt-5 max-w-2xl whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight text-white sm:text-5xl">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-[15px]">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center gap-2 bg-[#D97706] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#B45309]"
            >
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="inline-flex items-center gap-2 border border-white/40 bg-[#141619]/70 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white backdrop-blur-sm hover:border-white"
            >
              <Phone className="h-4 w-4 text-[#FBBF24]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
          </div>
          <p className="mt-4 text-xs text-stone-300">
            {prospect.region} · {prospect.hours}
          </p>
        </div>
      </section>

      {/* High-Contrast Trust Strip */}
      <section className="border-y border-white/15 bg-[#1D2025]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
          {[
            { icon: ShieldCheck, title: '100% 직영 시공', desc: '하도급·중간 수수료 없이 직접 투입' },
            { icon: CheckCircle2, title: '영업배상책임보험 가입', desc: '인접 상가·공용부 파손 리스크 대비' },
            { icon: FileCheck2, title: '폐기물 정식 수집·운반', desc: '합법 반출 및 처리 확인서 발급' },
            { icon: Recycle, title: '고철 · 집기 매입 상계', desc: '재활용 자재 비용 즉시 견적 차감' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
              <div>
                <p className="text-sm font-extrabold text-white">{title}</p>
                <p className="mt-0.5 text-xs text-stone-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Field Metrics */}
      <section className="border-b border-white/10 bg-[#141619]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-5 py-9 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-extrabold tabular-nums text-[#FBBF24] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-stone-400 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Rough-Estimate Calculator */}
      <section id="calculator" className="bg-white py-20 text-[#141619]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
              Quick Estimate
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#141619] sm:text-3xl">
              평수별 예상 공정 · 개략 견적 확인
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              공간 유형과 면적을 선택하면 예상 작업 기간과 참고 견적 범위를 바로 계산합니다.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6 border border-stone-200 bg-stone-50 p-6 sm:p-8">
              <div>
                <p className="text-xs font-bold text-stone-700">1. 철거 공간 유형 선택</p>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SPACE_TYPES.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSpaceType(item.key)}
                      className={`border px-3 py-3 text-xs font-extrabold transition ${
                        spaceType === item.key
                          ? 'border-[#141619] bg-[#141619] text-white'
                          : 'border-stone-300 bg-white text-stone-700 hover:border-stone-500'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="demolition-area-range" className="text-xs font-bold text-stone-700">
                    2. 작업 면적 선택
                  </label>
                  <span className="text-2xl font-extrabold tabular-nums text-[#B45309]">
                    {areaPyeong}평
                  </span>
                </div>
                <input
                  id="demolition-area-range"
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={areaPyeong}
                  onChange={(e) => setAreaPyeong(Number(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer appearance-none bg-stone-300 accent-[#D97706]"
                />
                <div className="mt-2 flex justify-between text-[11px] font-medium text-stone-500">
                  <span>10평</span>
                  <span>50평</span>
                  <span>100평</span>
                  <span>150평</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {AREA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaPyeong(preset)}
                      className={`border px-3 py-1.5 text-xs font-bold tabular-nums transition ${
                        areaPyeong === preset
                          ? 'border-[#D97706] bg-[#FEF3C7] text-[#92400E]'
                          : 'border-stone-300 bg-white text-stone-600 hover:border-stone-500'
                      }`}
                    >
                      {preset}평
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[#141619] p-6 text-white sm:p-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                  {estimate.meta.label} · {areaPyeong}평 기준 참고치
                </p>
                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/15 py-5">
                  <div>
                    <p className="text-xs text-stone-400">예상 작업 기간</p>
                    <p className="mt-1 text-xl font-extrabold text-white">{estimate.daysText}</p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">참고 비용 범위</p>
                    <p className="mt-1 text-xl font-extrabold tabular-nums text-[#FBBF24]">
                      {estimate.minMan.toLocaleString()}~{estimate.maxMan.toLocaleString()}만
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-2.5 border border-[#D97706]/40 bg-[#D97706]/10 p-3.5 text-xs leading-relaxed text-amber-100">
                  <Recycle className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>
                    <strong>상계 차감 안내:</strong> {estimate.meta.offsetNote}.
                  </span>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-stone-400">
                  * 엘리베이터 유무·야간 작업·폐기물량에 따라 달라지며, 정확한 확정 금액은 현장 무료 방문 후 안내합니다.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenConsult}
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#D97706] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#B45309]"
              >
                <span>이 조건으로 무료 방문견적 요청</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Field Process */}
      <section id="process" className="border-t border-white/10 bg-[#141619] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F59E0B]">
            Field Process
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            투명하고 빠른 4단계 직영 철거 절차
          </h2>
          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: '전화 · 사진 접수', desc: '현장 사진 2~3장만 보내주시면 대략 견적과 일정을 즉시 안내합니다.' },
              { step: '02', title: '무료 방문 · 정찰 견적', desc: '직영 팀장이 직접 방문해 폐기물량과 고철·집기 상계 금액을 산출합니다.' },
              { step: '03', title: '보양 · 직영 철거 · 반출', desc: '공용부 보양, 소음 저감 공정 준수, 정식 차량으로 폐기물을 반출합니다.' },
              { step: '04', title: '임대인 검수 · 서류 발급', desc: '깨끗한 물청소 마감 후 관리단 검수와 처리 확인서 발급까지 완료합니다.' },
            ].map((item) => (
              <div key={item.step} className="bg-[#1B1F25] p-6">
                <span className="font-mono text-sm font-extrabold text-[#F59E0B]">{item.step}</span>
                <h3 className="mt-3 text-base font-extrabold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2-Photo Documentary Gallery & Case Ledger */}
      <section id="cases" className="border-t border-white/10 bg-[#1B1F25] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F59E0B]">
            Completed Sites
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            실제 작업 현장 · 원상복구 완료 기록
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden border border-white/10 bg-[#141619]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photoUrl('demolition-site-1.webp')}
                  alt="상업공간 내부 직영 미니굴삭기 철거 현장"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs text-stone-300">
                <strong className="text-white">내부 보양 · 직영 장비 철거:</strong> 분진·소음 차단 보양 및 품목별 분리 반출
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-white/10 bg-[#141619]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photoUrl('demolition-site-2.webp')}
                  alt="임대인 검수 완료된 깨끗한 원상복구 현장"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs text-stone-300">
                <strong className="text-white">임대인 인계 마감 상태:</strong> 설비 마감 캡핑 및 바닥 잔재 완전 청소
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/15">
            {prospect.portfolio.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <span className="border border-[#D97706]/60 bg-[#D97706]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FCD34D]">
                    {item.tag}
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                    <p className="text-xs text-stone-400">{item.subtitle}</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#FBBF24]">{item.metric}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Reviews */}
      <section id="services" className="bg-white py-20 text-[#141619]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
            Service Scope
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#141619] sm:text-3xl">
            전문 철거 시공 분야
          </h2>
          <div className="mt-8 grid gap-px border border-stone-200 bg-stone-200 md:grid-cols-2">
            {prospect.services.map((svc, idx) => (
              <div key={svc.name} className="flex flex-col justify-between bg-white p-7">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs font-bold text-[#B45309]">0{idx + 1}</span>
                    <span className="text-sm font-extrabold text-[#141619]">{svc.price}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-[#141619]">{svc.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{svc.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {prospect.reviews.map((rev) => (
              <blockquote key={rev.author} className="border-l-4 border-[#D97706] bg-stone-50 p-6">
                <p className="text-sm leading-relaxed text-stone-700">“{rev.quote}”</p>
                <footer className="mt-3 text-xs text-stone-500">
                  <strong className="text-[#141619]">{rev.author}</strong> · {rev.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Permit & Contact Footer */}
      <footer className="border-t border-white/10 bg-[#0E1013] py-14 text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-2">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs leading-relaxed text-stone-400">
              {prospect.address} · {prospect.hours}
            </p>
            <p className="text-xs text-stone-500">
              직통 상담 <strong className="tabular-nums text-[#FBBF24]">{prospect.phone}</strong> · 건설폐기물 수집·운반 및 영업배상책임보험 안내 가능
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
                카카오 사진견적
              </a>
            )}
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-white"
              >
                차고지 위치
              </a>
            )}
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#D97706] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#B45309]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Call Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-white/15 bg-[#141619] md:hidden">
        <PhoneAction
          phone={prospect.phone}
          onFallback={onOpenConsult}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#FBBF24]"
        >
          <Phone className="h-4 w-4" />
          <span>직통 전화 상담</span>
        </PhoneAction>
        <button
          type="button"
          onClick={onOpenConsult}
          className="bg-[#D97706] py-3.5 text-xs font-extrabold text-white"
        >
          무료 방문견적
        </button>
      </div>
    </div>
  );
}
