import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, PackageCheck, Phone, ShieldCheck, Truck } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type MoveType = 'studio' | 'office' | 'cargo';

interface MoveSpec {
  key: MoveType;
  label: string;
  withElevator: { vehicle: string; included: string; billing: string };
  withStairs: { vehicle: string; included: string; billing: string };
}

const MOVE_SPECS: MoveSpec[] = [
  {
    key: 'studio',
    label: '원룸 · 반포장 이사',
    withElevator: {
      vehicle: '1톤 탑차 / 카고 (우천 방수)',
      included: '전용 바구니 · 매트리스 커버 · 가구 보양재 + 엘리베이터 상하차',
      billing: '출발 전 확정가 적용 (추가 대기요금 사전 안내)',
    },
    withStairs: {
      vehicle: '1톤 탑차 + 보조 인력 / 사다리차 옵션',
      included: '층수·짐량 기준 사전 확정, 벽체 스크래치 방지 보양',
      billing: '층수별 사전 정찰 추가금만 투명 안내 (현장 기습 청구 0원)',
    },
  },
  {
    key: 'office',
    label: '사무실 · 매장 이전',
    withElevator: {
      vehicle: '1톤~2.5톤 다대 동시 배차',
      included: 'PC·모니터 전용 에어캡 · 책상 분해/조립 · 관리실 보양 조율',
      billing: '세금계산서 발행 · 기업 월말 정산 협의 가능',
    },
    withStairs: {
      vehicle: '2.5톤 + 사다리차 / 전문 이전팀',
      included: '야간·주말 집중 이전으로 업무 공백 최소화',
      billing: '방문/사진 실측 기반 견적서 및 계약서 사전 발행',
    },
  },
  {
    key: 'cargo',
    label: '기업화물 · 단품 운송',
    withElevator: {
      vehicle: '1톤 유압 리프트 / 윙바디',
      included: '파렛트 화물·대형 가전·전시 집기 안전 고정 라쳇 벨트',
      billing: '거리별 투명 확정 요금 + 도착 완료 사진 보고',
    },
    withStairs: {
      vehicle: '유압 리프트 차량 + 2인 안전 운반',
      included: '계단·단차 구간 충격 방지 패드 보호 운반',
      billing: '상하차 조건 사전 확인 후 출발 전 금액 고정',
    },
  },
];

export function MovingCargoLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [moveType, setMoveType] = useState<MoveType>('studio');
  const [hasElevator, setHasElevator] = useState(true);
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const spec = MOVE_SPECS.find((m) => m.key === moveType) ?? MOVE_SPECS[0]!;
  const detail = hasElevator ? spec.withElevator : spec.withStairs;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0F172A] pb-20 text-slate-50 md:pb-0">
      {/* Express Slate Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0F172A]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-5 w-1.5 shrink-0 bg-[#C2410C]" />
            <span className="truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-300 md:flex">
            <a href="#recommend" className="hover:text-[#FB923C]">차량 추천</a>
            <a href="#pack" className="hover:text-[#FB923C]">안전 적재</a>
            <a href="#services" className="hover:text-[#FB923C]">운송 분야</a>
            <a href="#reviews" className="hover:text-[#FB923C]">이용 후기</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#FB923C] hover:text-orange-300 lg:inline-flex"
            >
              <Phone className="h-4 w-4" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#C2410C] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#9A3412]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Logistics Hero */}
      <section className="relative min-h-[540px] w-full overflow-hidden bg-[#090E1A] sm:min-h-[600px]">
        <img
          src={photoUrl('cargo-hero.webp')}
          alt={`${prospect.businessName} 1톤 탑차 및 유압 리프트`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/[0.94] via-[#0F172A]/80 to-[#0F172A]/25" />
        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-16 sm:min-h-[600px] lg:px-10">
          <p className="inline-flex w-fit items-center gap-2 bg-[#2563EB] px-3 py-1 text-[11px] font-extrabold text-white">
            <Truck className="h-3.5 w-3.5" />
            <span>{prospect.heroBadge}</span>
          </p>
          <h1 className="mt-5 max-w-2xl whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight sm:text-5xl">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-[15px]">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center gap-2 bg-[#C2410C] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#9A3412]"
            >
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="inline-flex items-center gap-2 border border-white/40 bg-[#0F172A]/70 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white backdrop-blur-sm"
            >
              <Phone className="h-4 w-4 text-[#FB923C]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
          </div>
          <p className="mt-4 text-xs text-slate-300">{prospect.region} · {prospect.hours}</p>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-white/10 bg-[#1E293B]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
          {[
            { icon: ShieldCheck, title: '적재물배상보험 가입', desc: '운송 중 파손·사고 100% 대비' },
            { icon: Truck, title: '1t 카고 · 탑차 · 리프트', desc: '화물 특성에 맞는 전용 차량 배차' },
            { icon: CheckCircle2, title: '출발 전 확정가', desc: '현장 도착 후 기습 추가요금 없음' },
            { icon: Clock, title: '전국 당일 직송', desc: '평균 15분 내 빠른 배차 연결' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
              <div>
                <p className="text-sm font-extrabold text-white">{title}</p>
                <p className="mt-0.5 text-xs text-slate-300">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="bg-[#0F172A]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-5 py-9 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-extrabold tabular-nums text-[#FB923C] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-slate-400 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 3-Type Tabs + Elevator/Stairs Toggle */}
      <section id="recommend" className="bg-white py-20 text-[#0F172A]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C2410C]">
                Smart Dispatch
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                이사 · 화물 유형별 맞춤 차량 추천기
              </h2>
            </div>
            <div className="inline-flex border border-slate-300 bg-slate-100 p-1" role="group" aria-label="상하차 조건 선택">
              <button
                type="button"
                aria-pressed={hasElevator}
                onClick={() => setHasElevator(true)}
                className={`px-3.5 py-2 text-xs font-extrabold transition ${
                  hasElevator ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                }`}
              >
                엘리베이터 있음
              </button>
              <button
                type="button"
                aria-pressed={!hasElevator}
                onClick={() => setHasElevator(false)}
                className={`px-3.5 py-2 text-xs font-extrabold transition ${
                  !hasElevator ? 'bg-[#C2410C] text-white' : 'text-slate-600'
                }`}
              >
                계단 · 사다리차
              </button>
            </div>
          </div>

          <div className="mt-7 grid gap-2.5 sm:grid-cols-3" role="tablist" aria-label="운송 유형">
            {MOVE_SPECS.map((m) => (
              <button
                key={m.key}
                type="button"
                role="tab"
                aria-selected={moveType === m.key}
                onClick={() => setMoveType(m.key)}
                className={`border px-4 py-3.5 text-sm font-extrabold transition ${
                  moveType === m.key
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-[#C2410C]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-6 border border-slate-300 bg-slate-50 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-1.5 bg-[#2563EB] px-2.5 py-1 text-[11px] font-extrabold text-white">
                <PackageCheck className="h-3.5 w-3.5" />
                <span>{spec.label} · {hasElevator ? '엘리베이터 있음' : '계단 · 사다리차'}</span>
              </p>
              <h3 className="text-2xl font-extrabold text-[#0F172A]">{detail.vehicle}</h3>
              <p className="text-sm text-slate-700">
                <strong>기본 포함:</strong> {detail.included}
              </p>
              <p className="text-sm font-semibold text-[#C2410C]">{detail.billing}</p>
            </div>
            <div className="flex flex-col justify-between bg-[#0F172A] p-6 text-white">
              <p className="text-xs leading-relaxed text-slate-300">
                출발지/도착지와 짐 사진 1장만 보내주시면 15분 내 확정 금액과 배차 가능 차량을 바로 안내해 드립니다.
              </p>
              <button
                type="button"
                onClick={onOpenConsult}
                className="mt-5 flex w-full items-center justify-center gap-2 bg-[#C2410C] py-3.5 text-sm font-extrabold text-white hover:bg-[#9A3412]"
              >
                <span>이 조건으로 배차 요금 확인</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Packing Photo & Cases */}
      <section id="pack" className="border-t border-white/10 bg-[#1E293B] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden border border-white/15 bg-[#0F172A]">
            <img
              src={photoUrl('cargo-pack.webp')}
              alt="전용 보양재와 결속 벨트로 안전 적재된 탑차 내부"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FB923C]">
              Zero-Damage Loading
            </p>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              전용 보양 담요와 라쳇 결속으로 파손 ZERO
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              비 오는 날에도 걱정 없는 탑차 내부 적재, 가구 전용 패드 보양, 도착 즉시 인증 사진 보고까지 책임감 있게 운송합니다.
            </p>
            <div className="divide-y divide-white/10 border-y border-white/15">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#93C5FD]">{item.tag}</span>
                    <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-300">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold text-[#FB923C]">{item.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services & Reviews */}
      <section id="services" className="bg-white py-20 text-[#0F172A]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C2410C]">Services</p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">운송 · 이전 전문 항목</h2>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2">
            {prospect.services.map((svc, idx) => (
              <div key={svc.name} className="bg-white p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-[#C2410C]">0{idx + 1}</span>
                  <span className="text-sm font-extrabold text-[#0F172A]">{svc.price}</span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{svc.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{svc.summary}</p>
              </div>
            ))}
          </div>

          <div id="reviews" className="mt-14 grid gap-6 md:grid-cols-2">
            {prospect.reviews.map((rev) => (
              <blockquote key={rev.author} className="border-l-4 border-[#C2410C] bg-slate-50 p-6">
                <p className="text-sm leading-relaxed text-slate-700">“{rev.quote}”</p>
                <footer className="mt-3 text-xs text-slate-500">
                  <strong className="text-[#0F172A]">{rev.author}</strong> · {rev.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#090E1A] py-14 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-1.5">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs">{prospect.address} · {prospect.hours}</p>
            <p className="text-xs text-slate-400">
              배차 직통 <strong className="tabular-nums text-[#FB923C]">{prospect.phone}</strong> · 적재물배상보험 가입 · 세금계산서 발행
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && (
              <a href={safeKakaoUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">
                카카오 배차문의
              </a>
            )}
            {safeMapUrl && (
              <a href={safeMapUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">
                배차센터 위치
              </a>
            )}
            <button type="button" onClick={onOpenConsult} className="bg-[#C2410C] px-5 py-2.5 text-xs font-extrabold text-white">
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-white/15 bg-[#090E1A] md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#FB923C]">
          <Phone className="h-4 w-4" />
          <span>즉시 배차 전화</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#C2410C] py-3.5 text-xs font-extrabold text-white">
          확정 요금 문의
        </button>
      </div>
    </div>
  );
}
