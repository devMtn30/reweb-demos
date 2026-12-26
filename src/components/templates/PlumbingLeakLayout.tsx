import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Droplets, FileText, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type LeakSymptom = 'ceiling' | 'meter' | 'boiler' | 'wall';

interface SymptomInfo {
  key: LeakSymptom;
  label: string;
  cause: string;
  insurance: string;
  emergency: string;
  inspection: string;
}

const SYMPTOMS: SymptomInfo[] = [
  {
    key: 'ceiling',
    label: '아랫집 천장 젖음 · 낙수',
    cause: '욕실 방수층 손상 또는 매립 온수/배수 배관 핀홀 가능성이 높습니다.',
    insurance: '배관 원인으로 확인되면 일상배상책임보험 청구 대상 가능성이 높습니다.',
    emergency: '사진·동영상으로 피해 범위를 먼저 남기고 수도 사용을 잠시 중단하세요.',
    inspection: '공기압 검사 + 적외선 열화상 + 방수층 담수 테스트 교차 진단',
  },
  {
    key: 'meter',
    label: '수도 계량기 미세 회전',
    cause: '벽체·바닥 내부 급수·온수 배관에서 보이지 않는 미세 누수가 진행 중입니다.',
    insurance: '전용부 급수 배관 파손 시 소견서·사진 첨부로 보험 접수 지원 가능합니다.',
    emergency: '모든 수전을 잠근 뒤 계량기 별침이 도는지 1분간 확인하고 계량기 사진을 찍으세요.',
    inspection: '질소/공기압 가압 테스트 + 청음식 탐지기로 비파괴 위치 특정',
  },
  {
    key: 'boiler',
    label: '보일러 압력 저하 · 물 보충 경고',
    cause: '난방 분배기 밸브 누수 또는 바닥 엑셀/동관 코일 균열을 의심해야 합니다.',
    insurance: '타 세대 피해 동반 시 일상배상책임보험 서류 패키지 발급이 가능합니다.',
    emergency: '강제 난방 가동을 멈추고 보일러 하단 배관 밸브 주변 젖음을 확인하세요.',
    inspection: '난방 라인별 개별 압력 차단 검사 + 열화상 바닥 온도 분포 스캔',
  },
  {
    key: 'wall',
    label: '벽지 곰팡이 · 걸레받이 들뜸',
    cause: '배관 미세 결로, 창틀 외벽 빗물 유입, 또는 욕실 인접 벽체 방수 저하일 수 있습니다.',
    insurance: '외벽 공용부·창틀 여부에 따라 관리사무소 협의 또는 보험 적용 여부가 달라집니다.',
    emergency: '전열기구 접촉을 피하고 곰팡이 확산 범위와 비 온 직후 습기 변화를 기록하세요.',
    inspection: '비파괴 수분 측정기 + 열화상 스캔으로 결로와 배관 누수를 정확히 분리',
  },
];

export function PlumbingLeakLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [selected, setSelected] = useState<LeakSymptom>('ceiling');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const current = SYMPTOMS.find((s) => s.key === selected) ?? SYMPTOMS[0]!;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B2239] pb-20 text-[#F0F9FF] md:pb-0">
      {/* Hydro Navy Header */}
      <header className="sticky top-0 z-30 border-b border-sky-200/15 bg-[#0B2239]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-full bg-[#38BDF8]" />
            <span className="truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-sky-100/80 md:flex">
            <a href="#diagnose" className="hover:text-white">증상 자가진단</a>
            <a href="#equip" className="hover:text-white">정밀 장비</a>
            <a href="#services" className="hover:text-white">수리 항목</a>
            <a href="#reviews" className="hover:text-white">고객 후기</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2.5">
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#7DD3FC] hover:text-white lg:inline-flex"
            >
              <Phone className="h-4 w-4" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#0369A1] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#075985]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Urgent Hydro Hero */}
      <section className="relative min-h-[540px] w-full overflow-hidden bg-[#071829] sm:min-h-[600px]">
        <img
          src={photoUrl('leak-hero.webp')}
          alt={`${prospect.businessName} 비파괴 열화상 누수탐지 현장`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071829]/[0.94] via-[#0B2239]/80 to-[#0B2239]/30" />
        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-16 sm:min-h-[600px] lg:px-10">
          <p className="inline-flex w-fit items-center gap-2 bg-[#DC2626] px-3 py-1 text-[11px] font-extrabold text-white">
            <Droplets className="h-3.5 w-3.5" />
            <span>{prospect.heroBadge}</span>
          </p>
          <h1 className="mt-5 max-w-2xl whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight text-white sm:text-5xl">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-sky-100/90 sm:text-[15px]">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="inline-flex items-center gap-2 bg-[#DC2626] px-6 py-3.5 text-sm font-extrabold tabular-nums text-white transition hover:bg-[#B91C1C]"
            >
              <Phone className="h-4 w-4" />
              <span>24시 긴급 {prospect.phone}</span>
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center gap-2 border border-sky-200/40 bg-[#0B2239]/70 px-5 py-3.5 text-sm font-extrabold text-white backdrop-blur-sm hover:border-white"
            >
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-4 text-xs text-sky-200/80">
            {prospect.region} · {prospect.hours}
          </p>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-sky-200/15 bg-[#12314F]">
        <div className="mx-auto grid max-w-7xl divide-y divide-sky-200/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
          {[
            { icon: ShieldCheck, title: '미발견 시 출장비 0원', desc: '원인 규명 전 무리한 청구 없음' },
            { icon: FileText, title: '일상배상책임보험 서류', desc: '소견서·견적서·전후 사진 당일 발급' },
            { icon: Wrench, title: '3중 정밀 비파괴 탐지', desc: '열화상 · 공기압 · 청음 교차 확인' },
            { icon: CheckCircle2, title: '40분 긴급 출동', desc: '수도권 야간·휴일 즉시 대응' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
              <div>
                <p className="text-sm font-extrabold text-white">{title}</p>
                <p className="mt-0.5 text-xs text-sky-100/75">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="bg-[#0B2239]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-sky-200/15 px-5 py-9 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-extrabold tabular-nums text-[#38BDF8] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-sky-100/75 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 10-Second Symptom Self-Check */}
      <section id="diagnose" className="bg-white py-20 text-[#0B2239]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0369A1]">
              10-Second Check
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              증상별 10초 자가진단 &amp; 보험 안내
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              현재 보이는 증상을 누르면 예상 원인, 보험 청구 가능성, 응급 대처법을 바로 확인합니다.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-2.5">
              {SYMPTOMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelected(item.key)}
                  className={`flex items-center justify-between border px-5 py-4 text-left text-sm font-extrabold transition ${
                    selected === item.key
                      ? 'border-[#0B2239] bg-[#0B2239] text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-[#0369A1]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className={`h-4 w-4 shrink-0 ${selected === item.key ? 'text-[#38BDF8]' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between border border-sky-200 bg-[#F0F9FF] p-6 sm:p-8">
              <div className="space-y-4">
                <span className="inline-block bg-[#0369A1] px-2.5 py-1 text-[11px] font-extrabold text-white">
                  진단 가이드 · {current.label}
                </span>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border border-sky-200 bg-white p-4">
                    <p className="text-[11px] font-bold text-[#0369A1]">예상 원인</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{current.cause}</p>
                  </div>
                  <div className="border border-emerald-200 bg-emerald-50/70 p-4">
                    <p className="text-[11px] font-bold text-emerald-700">일상배상책임보험 안내</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{current.insurance}</p>
                  </div>
                  <div className="border border-rose-200 bg-rose-50/70 p-4">
                    <p className="text-[11px] font-bold text-rose-700">지금 바로 응급조치</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{current.emergency}</p>
                  </div>
                  <div className="border border-slate-200 bg-white p-4">
                    <p className="text-[11px] font-bold text-slate-700">정밀 탐지 방법</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{current.inspection}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#0369A1] px-5 py-3.5 text-sm font-extrabold text-white hover:bg-[#075985]"
                >
                  <span>이 증상으로 긴급 점검 요청</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <PhoneAction
                  phone={prospect.phone}
                  onFallback={onOpenConsult}
                  className="inline-flex items-center justify-center gap-2 border border-[#0B2239] bg-white px-5 py-3.5 text-sm font-extrabold tabular-nums text-[#0B2239]"
                >
                  <Phone className="h-4 w-4 text-[#DC2626]" />
                  <span>바로 전화</span>
                </PhoneAction>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Cases */}
      <section id="equip" className="border-t border-sky-200/15 bg-[#12314F] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden border border-sky-200/20 bg-[#0B2239]">
            <img
              src={photoUrl('leak-equip.webp')}
              alt="공기압 게이지 매니폴드 및 초음파 누수탐지 정밀 장비"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#38BDF8]">
              Precision Tools
            </p>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              타일을 깨기 전, 3중 장비로 정확히 특정합니다
            </h2>
            <p className="text-sm leading-relaxed text-sky-100/85">
              감에 의존하는 과잉 공사를 차단합니다. 공기압·질소 가압 테스트, 초음파 청음 탐지, 적외선 열화상 카메라를 교차 적용해 수리 범위를 최소화합니다.
            </p>
            <div className="divide-y divide-sky-200/15 border-y border-sky-200/20">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#7DD3FC]">{item.tag}</span>
                    <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                    <p className="text-xs text-sky-100/75">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold text-[#FDE047]">{item.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services & Reviews */}
      <section id="services" className="bg-white py-20 text-[#0B2239]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0369A1]">
            Repair Scope
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">전문 탐지 · 배관 보수 항목</h2>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2">
            {prospect.services.map((svc, idx) => (
              <div key={svc.name} className="bg-white p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-[#0369A1]">0{idx + 1}</span>
                  <span className="text-sm font-extrabold text-[#0B2239]">{svc.price}</span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{svc.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{svc.summary}</p>
              </div>
            ))}
          </div>

          <div id="reviews" className="mt-14 grid gap-6 md:grid-cols-2">
            {prospect.reviews.map((rev) => (
              <blockquote key={rev.author} className="border-l-4 border-[#0369A1] bg-[#F0F9FF] p-6">
                <p className="text-sm leading-relaxed text-slate-700">“{rev.quote}”</p>
                <footer className="mt-3 text-xs text-slate-500">
                  <strong className="text-[#0B2239]">{rev.author}</strong> · {rev.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-sky-200/15 bg-[#071829] py-14 text-sky-100/80">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-1.5">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs">{prospect.address} · {prospect.hours}</p>
            <p className="text-xs text-sky-200/70">
              24시 직통 <strong className="tabular-nums text-[#7DD3FC]">{prospect.phone}</strong> · 일상배상책임보험 청구 서류 발급 지원
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && (
              <a href={safeKakaoUrl} target="_blank" rel="noopener noreferrer" className="border border-sky-200/30 px-4 py-2.5 text-xs font-bold text-white">
                카카오 사진문의
              </a>
            )}
            {safeMapUrl && (
              <a href={safeMapUrl} target="_blank" rel="noopener noreferrer" className="border border-sky-200/30 px-4 py-2.5 text-xs font-bold text-white">
                오시는 길
              </a>
            )}
            <button type="button" onClick={onOpenConsult} className="bg-[#0369A1] px-5 py-2.5 text-xs font-extrabold text-white">
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-sky-200/20 bg-[#071829] md:hidden">
        <PhoneAction
          phone={prospect.phone}
          onFallback={onOpenConsult}
          className="flex items-center justify-center gap-1.5 bg-[#DC2626] py-3.5 text-xs font-extrabold text-white"
        >
          <Phone className="h-4 w-4" />
          <span>24시 긴급 전화</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#0369A1] py-3.5 text-xs font-extrabold text-white">
          사진 진단 요청
        </button>
      </div>
    </div>
  );
}
