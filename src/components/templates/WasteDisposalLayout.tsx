import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileCheck2, Lock, Phone, Truck } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type TonnageKey = 'half' | '1t' | '2.5t' | '5t';

interface TonnageSpec {
  key: TonnageKey;
  label: string;
  volume: string;
  crew: string;
  duration: string;
  priceRange: string;
  fit: string;
}

const TONNAGE_SPECS: TonnageSpec[] = [
  {
    key: 'half',
    label: '반차 (소량)',
    volume: '가구 2~3점 · 생활 마대 10~15포',
    crew: '기사 1명 상차',
    duration: '약 1시간 내',
    priceRange: '15~25만 원 선',
    fit: '원룸 이사 잔여물, 침대·소파 소량 폐기',
  },
  {
    key: '1t',
    label: '1톤 카고',
    volume: '원룸 전체 · 50L 마대 30~40포',
    crew: '작업자 1~2명',
    duration: '1.5~2시간',
    priceRange: '30~45만 원 선',
    fit: '투룸 정리, 소형 상가 · 소규모 인테리어 잔재',
  },
  {
    key: '2.5t',
    label: '2.5톤 트럭',
    volume: '20~30평대 가정 · 사무실 집기',
    crew: '작업자 2~3명',
    duration: '반나절 (3~5시간)',
    priceRange: '60~95만 원 선',
    fit: '아파트 유품정리, 빈집 일괄 비움, 매장 폐업',
  },
  {
    key: '5t',
    label: '5톤 집게차',
    volume: '대형 사무실 · 창고 · 공장 잔재',
    crew: '전문 장비 + 기사',
    duration: '현장 맞춤 배차',
    priceRange: '현장 방문 정찰 견적',
    fit: '올바로 인계서 필수 사업장, 대량 적재물',
  },
];

export function WasteDisposalLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [tonnage, setTonnage] = useState<TonnageKey>('1t');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const current = TONNAGE_SPECS.find((t) => t.key === tonnage) ?? TONNAGE_SPECS[1]!;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F8F6] pb-20 text-[#14261C] md:pb-0">
      {/* Eco Charcoal Header */}
      <header className="sticky top-0 z-30 border-b-2 border-[#14261C] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-full bg-[#15803D]" />
            <span className="truncate text-base font-extrabold tracking-tight text-[#14261C] sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-stone-600 md:flex">
            <a href="#matcher" className="hover:text-[#15803D]">톤수별 매칭</a>
            <a href="#result" className="hover:text-[#15803D]">정리 결과</a>
            <a href="#services" className="hover:text-[#15803D]">처리 분야</a>
            <a href="#reviews" className="hover:text-[#15803D]">고객 후기</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#14261C] hover:text-[#15803D] lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#15803D]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#15803D] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#166534]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Split Licensed Collection Hero */}
      <section className="bg-[#14261C] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 bg-[#15803D] px-3 py-1 text-[11px] font-extrabold text-white">
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>{prospect.heroBadge}</span>
            </p>
            <h1 className="mt-5 whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight sm:text-[44px]">
              {prospect.heroHeadline}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-emerald-50/85 sm:text-[15px]">
              {prospect.heroSubheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center gap-2 bg-[#B45309] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#92400E]"
              >
                <span>{prospect.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <PhoneAction
                phone={prospect.phone}
                onFallback={onOpenConsult}
                className="inline-flex items-center gap-2 border border-white/35 bg-white/5 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white hover:border-white"
              >
                <Phone className="h-4 w-4 text-[#86EFAC]" />
                <span>{prospect.phone}</span>
              </PhoneAction>
            </div>
            <p className="mt-4 text-xs text-emerald-100/70">
              {prospect.region} · {prospect.hours}
            </p>
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden border border-white/15 bg-black/20 shadow-2xl">
            <img
              src={photoUrl('waste-hero.webp')}
              alt={`${prospect.businessName} 정식 수집·운반 차량`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Trust Strip */}
        <div className="border-t border-white/15 bg-[#0F1E16]">
          <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
            {[
              { icon: CheckCircle2, title: '정식 수집·운반 허가', desc: '무허가 불법 투기 걱정 ZERO' },
              { icon: FileCheck2, title: '올바로 인계서 발급', desc: '세금계산서·처리 확인서 당일 발행' },
              { icon: Truck, title: '톤수 정찰제', desc: '사전 협의 없는 추가 요금 없음' },
              { icon: Lock, title: '유품·빈집 비밀보장', desc: '귀중품 분리 보관 및 비대면 보고' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#86EFAC]" />
                <div>
                  <p className="text-sm font-extrabold text-white">{title}</p>
                  <p className="mt-0.5 text-xs text-emerald-100/70">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-stone-200 px-5 py-8 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-xl font-extrabold tabular-nums text-[#15803D] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-stone-600 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Tonnage Vehicle Matcher */}
      <section id="matcher" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803D]">
            Vehicle Matcher
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            적재 톤수별 차량 매칭 계산기
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            배출할 물량 크기를 선택하면 적합한 차량, 투입 인력, 예상 비용 범위를 바로 안내합니다.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {TONNAGE_SPECS.map((spec) => (
            <button
              key={spec.key}
              type="button"
              onClick={() => setTonnage(spec.key)}
              className={`border px-4 py-3.5 text-sm font-extrabold transition ${
                tonnage === spec.key
                  ? 'border-[#14261C] bg-[#14261C] text-white'
                  : 'border-stone-300 bg-white text-stone-800 hover:border-[#15803D]'
              }`}
            >
              {spec.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-6 border border-stone-300 bg-white p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-bold text-[#15803D]">선택 차량 · {current.label}</p>
            <h3 className="mt-1 text-2xl font-extrabold text-[#14261C]">{current.volume}</h3>
            <p className="mt-2 text-sm text-stone-600">추천 대상: {current.fit}</p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-stone-200 pt-5 text-xs">
              <div>
                <p className="text-stone-500">투입 인력</p>
                <p className="mt-1 font-extrabold text-[#14261C]">{current.crew}</p>
              </div>
              <div>
                <p className="text-stone-500">예상 소요</p>
                <p className="mt-1 font-extrabold text-[#14261C]">{current.duration}</p>
              </div>
              <div>
                <p className="text-stone-500">참고 비용</p>
                <p className="mt-1 font-extrabold text-[#B45309]">{current.priceRange}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between bg-[#EBF0EC] p-5">
            <p className="text-xs leading-relaxed text-stone-700">
              * 엘리베이터 유무, 품목 종류(혼합/불연/대형가전), 사다리차 필요 여부에 따라 최종 견적이 확정됩니다. 사진 1~2장 전송 시 당일 확정가를 안내합니다.
            </p>
            <button
              type="button"
              onClick={onOpenConsult}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-[#15803D] py-3.5 text-sm font-extrabold text-white hover:bg-[#166534]"
            >
              <span>{current.label} 기준으로 견적 문의</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Clean Finished Room Showcase */}
      <section id="result" className="border-y border-stone-200 bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden border border-stone-200 bg-stone-100">
            <img
              src={photoUrl('waste-clean.webp')}
              alt="폐기물 수거 및 유품정리 후 깨끗하게 비워진 실내"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803D]">
              Clean Handover
            </p>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              비움부터 바닥 정리, 인계서 발급까지 한 번에
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              단순히 짐만 실어 나르지 않습니다. 비대면 요청 시 작업 전·후 사진으로 완료 상태를 보고하고, 사업장은 올바로 시스템 인계서까지 확실하게 마무리합니다.
            </p>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#15803D]">{item.tag}</span>
                    <h3 className="text-sm font-extrabold text-[#14261C]">{item.title}</h3>
                    <p className="text-xs text-stone-600">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold text-[#B45309]">{item.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services & Reviews */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803D]">Services</p>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">정식 폐기물 · 정리 서비스</h2>
        <div className="mt-8 grid gap-px border border-stone-300 bg-stone-300 md:grid-cols-2">
          {prospect.services.map((svc, idx) => (
            <div key={svc.name} className="bg-white p-7">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs font-bold text-[#15803D]">0{idx + 1}</span>
                <span className="text-sm font-extrabold text-[#14261C]">{svc.price}</span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold">{svc.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{svc.summary}</p>
            </div>
          ))}
        </div>

        <div id="reviews" className="mt-14 grid gap-6 md:grid-cols-2">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-4 border-[#15803D] bg-white p-6">
              <p className="text-sm leading-relaxed text-stone-700">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-stone-500">
                <strong className="text-[#14261C]">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="border-t-2 border-[#14261C] bg-[#14261C] py-14 text-emerald-50/80">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-1.5">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs">{prospect.address} · {prospect.hours}</p>
            <p className="text-xs text-emerald-100/70">
              직통 상담 <strong className="tabular-nums text-[#86EFAC]">{prospect.phone}</strong> · 정식 허가 수집운반 및 올바로 인계서 발급
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && (
              <a href={safeKakaoUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">
                카카오 사진견적
              </a>
            )}
            {safeMapUrl && (
              <a href={safeMapUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">
                집하장 위치
              </a>
            )}
            <button type="button" onClick={onOpenConsult} className="bg-[#B45309] px-5 py-2.5 text-xs font-extrabold text-white">
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-stone-300 bg-white md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#14261C]">
          <Phone className="h-4 w-4 text-[#15803D]" />
          <span>직통 전화 견적</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#15803D] py-3.5 text-xs font-extrabold text-white">
          사진 1장 견적
        </button>
      </div>
    </div>
  );
}
