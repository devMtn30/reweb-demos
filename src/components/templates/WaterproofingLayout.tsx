import { useState } from 'react';
import { ArrowUpRight, Camera, CheckCircle2, Layers, Phone, ShieldCheck } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type MethodKey = 'urethane' | 'caulking' | 'crack';

interface MethodSpec {
  key: MethodKey;
  label: string;
  warranty: string;
  cycle: string;
  layers: { step: string; name: string; detail: string }[];
  note: string;
}

const METHODS: MethodSpec[] = [
  {
    key: 'urethane',
    label: '옥상 우레탄 방수',
    warranty: '하자보증 3 ~ 5년',
    cycle: '권장 재시공 주기 7~10년',
    layers: [
      { step: '01', name: '바탕 면처리 · 고압 세척', detail: '들뜸·레이턴스 완전 연삭 및 함수율 확인' },
      { step: '02', name: '하도 (프라이머)', detail: '콘크리트 부착력 강화를 위한 정품 침투 도포' },
      { step: '03', name: '중도 (우레탄 3mm)', detail: '규격 두께 준수 및 정품 자재 현장 개봉 확인' },
      { step: '04', name: '상도 (탑코팅)', detail: '자외선 차단 및 내후성 보호 마감' },
    ],
    note: '전 과정 자재 통 수량과 도포 두께 사진을 매일 건축주/관리소장에게 전송합니다.',
  },
  {
    key: 'caulking',
    label: '외벽 · 창틀 코킹',
    warranty: '하자보증 3년',
    cycle: '권장 점검 주기 5~7년',
    layers: [
      { step: '01', name: '무비계 로프 안전 세팅', detail: '고층 안전장비 및 지상 출입 통제선 설치' },
      { step: '02', name: '노후 실리콘 완전 제거', detail: '덧방 없이 기존 경화 부위 스크래퍼 제거' },
      { step: '03', name: '피착면 청소 · 프라이머', detail: '먼지·습기 제거 후 접착 증진제 정밀 도포' },
      { step: '04', name: '변성 실리콘 두툼 충진', detail: '내후성 정품 실란트 헤라 압착 마감' },
    ],
    note: '고층 빌딩·오피스텔·아파트 남/서향 빗물 유입 구간 집중 시공이 가능합니다.',
  },
  {
    key: 'crack',
    label: '외벽 균열보수 · 도장',
    warranty: '하자보증 3년',
    cycle: '건물 노후도에 따라 진단',
    layers: [
      { step: '01', name: '외벽 크랙 전수 조사', detail: '빗물 유입 취약 부위 마킹 및 폭 측정' },
      { step: '02', name: 'V커팅 · 에폭시 퍼티', detail: '미세 균열 및 구조 크랙 밀실 보강' },
      { step: '03', name: '바인더 하도 도포', detail: '기존 외벽 도장면과 신재 결합력 확보' },
      { step: '04', name: '방수 발수제 · 외벽 도장', detail: '건물 전체 톤 매칭 및 방오 코팅 완료' },
    ],
    note: '창호 주변 빗물 번짐과 콘크리트 중성화를 동시에 예방합니다.',
  },
];

export function WaterproofingLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [method, setMethod] = useState<MethodKey>('urethane');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const current = METHODS.find((m) => m.key === method) ?? METHODS[0]!;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5F5F4] pb-20 text-[#1C1917] md:pb-0">
      {/* Architectural Stone Header */}
      <header className="sticky top-0 z-30 border-b-2 border-[#1C1917] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-5 w-1.5 shrink-0 bg-[#047857]" />
            <span className="truncate text-base font-extrabold tracking-tight text-[#1C1917] sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-stone-600 md:flex">
            <a href="#methods" className="hover:text-[#047857]">공법 비교</a>
            <a href="#detail" className="hover:text-[#047857]">코킹 디테일</a>
            <a href="#services" className="hover:text-[#047857]">시공 범위</a>
            <a href="#reviews" className="hover:text-[#047857]">건축주 후기</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#1C1917] hover:text-[#047857] lg:inline-flex">
              <Phone className="h-4 w-4 text-[#047857]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button type="button" onClick={onOpenConsult} className="bg-[#047857] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#065F46]">
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Rooftop Urethane Hero */}
      <section className="relative min-h-[540px] w-full overflow-hidden bg-[#141210] sm:min-h-[600px]">
        <img src={photoUrl('waterproof-hero.webp')} alt={`${prospect.businessName} 옥상 우레탄 방수 시공 완료`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/[0.92] via-[#1C1917]/75 to-[#1C1917]/25" />
        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-16 sm:min-h-[600px] lg:px-10">
          <p className="inline-flex w-fit items-center gap-2 bg-[#047857] px-3 py-1 text-[11px] font-extrabold text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{prospect.heroBadge}</span>
          </p>
          <h1 className="mt-5 max-w-2xl whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight text-white sm:text-5xl">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone-100/90 sm:text-[15px]">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onOpenConsult} className="inline-flex items-center gap-2 bg-[#B45309] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#92400E]">
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="inline-flex items-center gap-2 border border-white/40 bg-[#1C1917]/65 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white backdrop-blur-sm">
              <Phone className="h-4 w-4 text-[#6EE7B7]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
          </div>
          <p className="mt-4 text-xs text-stone-200">{prospect.region} · {prospect.hours}</p>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-stone-300 bg-[#1C1917] text-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
          {[
            { icon: CheckCircle2, title: '정품 자재 현장 개봉', desc: '희석·저가 자재 사용 절대 없음' },
            { icon: Camera, title: '공정별 사진 보고', desc: '하도·중도·상도 일자별 전송' },
            { icon: ShieldCheck, title: '하자보증 3 ~ 5년', desc: '정식 시공 보증서 발급' },
            { icon: Layers, title: '무비계 로프 전문', desc: '고층 외벽 코킹 비용 절감' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]" />
              <div>
                <p className="text-sm font-extrabold text-white">{title}</p>
                <p className="mt-0.5 text-xs text-stone-300">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="border-b border-stone-300 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-stone-200 px-5 py-8 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-xl font-extrabold tabular-nums text-[#047857] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-stone-600 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 3-Tab Method Comparison & Warranty Guide */}
      <section id="methods" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#047857]">Spec &amp; Warranty</p>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">시공 공법 비교 · 보증 가이드</h2>

        <div className="mt-8 grid gap-2.5 sm:grid-cols-3" role="tablist" aria-label="방수 시공 공법 선택">
          {METHODS.map((m) => (
            <button
              key={m.key}
              type="button"
              role="tab"
              aria-selected={method === m.key}
              onClick={() => setMethod(m.key)}
              className={`border px-4 py-3.5 text-sm font-extrabold transition ${
                method === m.key ? 'border-[#1C1917] bg-[#1C1917] text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-[#047857]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-4 border border-stone-300 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-stone-200 pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-extrabold text-[#1C1917]">{current.label}</h3>
              <p className="mt-1 text-xs text-stone-500">{current.cycle}</p>
            </div>
            <span className="w-fit bg-[#D1FAE5] px-3 py-1.5 text-xs font-extrabold text-[#065F46]">
              {current.warranty}
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {current.layers.map((layer) => (
              <div key={layer.step} className="border border-stone-200 bg-stone-50 p-4">
                <span className="font-mono text-xs font-extrabold text-[#047857]">{layer.step}</span>
                <h4 className="mt-2 text-sm font-extrabold text-[#1C1917]">{layer.name}</h4>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">{layer.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 bg-[#E7E5E4] p-5 sm:flex-row sm:items-center">
            <p className="text-xs font-medium text-stone-700">{current.note}</p>
            <button type="button" onClick={onOpenConsult} className="shrink-0 bg-[#047857] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#065F46]">
              무료 실측 요청 →
            </button>
          </div>
        </div>
      </section>

      {/* Caulking Detail Photo & Portfolio */}
      <section id="detail" className="border-y border-stone-300 bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden border border-stone-200 bg-stone-100">
            <img src={photoUrl('waterproof-wall.webp')} alt="외벽 창틀 내후성 변성 실리콘 코킹 정밀 마감" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#047857]">Field Record</p>
            <h2 className="text-2xl font-extrabold sm:text-3xl">눈속임 없는 올제거 코킹과 정품 방수 기록</h2>
            <p className="text-sm leading-relaxed text-stone-600">
              장마철·태풍 직후 빗물 재유입으로 고통받지 않도록, 눈에 보이지 않는 창호 하단과 난간 코너까지 원칙대로 마감합니다.
            </p>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#047857]">{item.tag}</span>
                    <h3 className="text-sm font-extrabold text-[#1C1917]">{item.title}</h3>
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
        <div className="grid gap-px border border-stone-300 bg-stone-300 md:grid-cols-2">
          {prospect.services.map((svc, idx) => (
            <div key={svc.name} className="bg-white p-7">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs font-bold text-[#047857]">0{idx + 1}</span>
                <span className="text-sm font-extrabold text-[#1C1917]">{svc.price}</span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold">{svc.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{svc.summary}</p>
            </div>
          ))}
        </div>

        <div id="reviews" className="mt-14 grid gap-6 md:grid-cols-2">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-4 border-[#047857] bg-white p-6">
              <p className="text-sm leading-relaxed text-stone-700">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-slate-500">
                <strong className="text-[#1C1917]">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="border-t-2 border-[#1C1917] bg-[#1C1917] py-14 text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-1.5">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs">{prospect.address} · {prospect.hours}</p>
            <p className="text-xs text-stone-400">
              직통 실측 <strong className="tabular-nums text-[#6EE7B7]">{prospect.phone}</strong> · 하자보증 3~5년 정식 보증서 발급
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && <a href={safeKakaoUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">카카오 사진진단</a>}
            {safeMapUrl && <a href={safeMapUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">오시는 길</a>}
            <button type="button" onClick={onOpenConsult} className="bg-[#047857] px-5 py-2.5 text-xs font-extrabold text-white">{prospect.ctaLabel}</button>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-stone-300 bg-white md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#1C1917]">
          <Phone className="h-4 w-4 text-[#047857]" />
          <span>직통 실측 전화</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#047857] py-3.5 text-xs font-extrabold text-white">무료 실측 신청</button>
      </div>
    </div>
  );
}
