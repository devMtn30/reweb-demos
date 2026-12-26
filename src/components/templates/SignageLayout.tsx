import { useState } from 'react';
import { ArrowUpRight, Factory, FileCheck2, Layers, Phone, ShieldCheck } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

type SignageFilter = 'all' | 'channel' | 'titanium' | 'projecting';

interface SignSpec {
  id: string;
  category: Exclude<SignageFilter, 'all'>;
  name: string;
  material: string;
  lighting: string;
  budget: string;
  fit: string;
}

const SIGN_SPECS: SignSpec[] = [
  {
    id: 'led-front',
    category: 'channel',
    name: '전광 에폭시 / LED 채널',
    material: '알루미늄 바 · 아크릴 캡 · 방수 LED',
    lighting: '전면 고휘도 주야간 시인성',
    budget: '공장 직영 180만 원~',
    fit: '식당 · 병원 · 학원 · 프랜차이즈',
  },
  {
    id: 'led-halo',
    category: 'channel',
    name: '후광 간접 LED 채널',
    material: '스텐 · 알루미늄 도장 · 후면 확산',
    lighting: '은은한 벽면 반사 무드등',
    budget: '공장 직영 220만 원~',
    fit: '뷰티샵 · 필라테스 · 오피스 로비',
  },
  {
    id: 'ti-gold',
    category: 'titanium',
    name: '티타늄 골드 · 헤어라인 사인',
    material: 'SUS304 티타늄 발색 · 정밀 레이저',
    lighting: '웜화이트 후광 / 무조명 선택',
    budget: '맞춤 제작 260만 원~',
    fit: '스페셜티 카페 · 쇼룸 · 프리미엄 치과',
  },
  {
    id: 'galva-facade',
    category: 'titanium',
    name: '갈바 프레임 · 파사드 일체형',
    material: '아연도금 철판 분체도장 + 매립 LED',
    lighting: '라인 간접조명 통합 설계',
    budget: '외벽 실측 후 견적',
    fit: '성수 · 연남 · 청담 단독 매장',
  },
  {
    id: 'projecting-round',
    category: 'projecting',
    name: '양면 LED 원형 · 사각 돌출',
    material: '분체 브라켓 · 아크릴 확산판',
    lighting: '보행자 양방향 노출',
    budget: '45만 원~',
    fit: '골목 상권 · 2층 이상 매장 필수',
  },
  {
    id: 'awning-sheet',
    category: 'projecting',
    name: '고정 어닝 · 윈도우 시트 패키지',
    material: '방염 캔버스 · UV 차단 컷팅 시트',
    lighting: '하단 다운라이트 연계 가능',
    budget: '현장 폭 기준 정찰 견적',
    fit: '베이커리 · 카페 · 신규 오픈 패키지',
  },
];

const FILTERS: { key: SignageFilter; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'channel', label: 'LED 채널' },
  { key: 'titanium', label: '티타늄 · 스텐' },
  { key: 'projecting', label: '돌출 · 어닝 · 시트' },
];

export function SignageLayout({ prospect, onOpenConsult }: LayoutProps) {
  const [filter, setFilter] = useState<SignageFilter>('all');
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const visible = filter === 'all' ? SIGN_SPECS : SIGN_SPECS.filter((s) => s.category === filter);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#111113] pb-20 text-[#FAFAFA] md:pb-0">
      {/* Obsidian Gallery Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111113]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 bg-[#F59E0B]" />
            <span className="truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-zinc-400 md:flex">
            <a href="#gallery" className="hover:text-[#F59E0B]">간판 타입</a>
            <a href="#factory" className="hover:text-[#F59E0B]">자체 공장</a>
            <a href="#cases" className="hover:text-[#F59E0B]">시공 기록</a>
            <a href="#reviews" className="hover:text-[#F59E0B]">점주 후기</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="hidden items-center gap-1.5 text-sm font-extrabold tabular-nums text-[#FBBF24] hover:text-amber-300 lg:inline-flex">
              <Phone className="h-4 w-4" />
              <span>{prospect.phone}</span>
            </PhoneAction>
            <button type="button" onClick={onOpenConsult} className="bg-[#F59E0B] px-4 py-2.5 text-xs font-extrabold text-[#111113] transition hover:bg-[#FBBF24]">
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Twilight Storefront Hero */}
      <section className="relative min-h-[540px] w-full overflow-hidden bg-black sm:min-h-[600px]">
        <img src={photoUrl('signage-hero.webp')} alt={`${prospect.businessName} 야간 매장 파사드 간접조명 시공`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/[0.92] via-[#111113]/75 to-[#111113]/20" />
        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-16 sm:min-h-[600px] lg:px-10">
          <p className="inline-flex w-fit items-center gap-2 border border-[#F59E0B]/60 bg-[#F59E0B]/20 px-3 py-1 text-[11px] font-bold text-[#FCD34D]">
            <Factory className="h-3.5 w-3.5" />
            <span>{prospect.heroBadge}</span>
          </p>
          <h1 className="mt-5 max-w-2xl whitespace-pre-line text-3xl font-extrabold leading-[1.24] tracking-tight text-white sm:text-5xl">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onOpenConsult} className="inline-flex items-center gap-2 bg-[#F59E0B] px-6 py-3.5 text-sm font-extrabold text-[#111113] hover:bg-[#FBBF24]">
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="inline-flex items-center gap-2 border border-white/35 bg-black/50 px-5 py-3.5 text-sm font-extrabold tabular-nums text-white backdrop-blur-sm">
              <Phone className="h-4 w-4 text-[#FBBF24]" />
              <span>{prospect.phone}</span>
            </PhoneAction>
          </div>
          <p className="mt-4 text-xs text-zinc-300">{prospect.region} · {prospect.hours}</p>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-white/10 bg-[#1A1A1E]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
          {[
            { icon: Factory, title: '자체 공장 직영 제작', desc: '중간 대행 마진 없는 합리적 견적' },
            { icon: Layers, title: '3D 야간 시안 무료', desc: '실제 매장 외벽 사진 기반 합성' },
            { icon: ShieldCheck, title: 'LED/SMPS 2년 A/S', desc: '국산 정품 모듈·방수 안정기 적용' },
            { icon: FileCheck2, title: '옥외광고물 허가 대행', desc: '구청 인허가 서류 원스톱 처리' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
              <div>
                <p className="text-sm font-extrabold text-white">{title}</p>
                <p className="mt-0.5 text-xs text-zinc-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="bg-[#111113]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-5 py-9 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-extrabold tabular-nums text-[#FBBF24] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-400 sm:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Signage Type Filter Gallery */}
      <section id="gallery" className="bg-[#FAFAFA] py-20 text-[#111113]">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">Signage Catalog</p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">간판 타입별 소재 · 예산 가이드</h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="간판 타입 필터">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={`border px-3.5 py-2 text-xs font-extrabold transition ${
                    filter === f.key ? 'border-[#111113] bg-[#111113] text-white' : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#F59E0B]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((spec) => (
              <div key={spec.id} className="flex flex-col justify-between border border-zinc-200 bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-extrabold text-[#92400E]">
                      {FILTERS.find((x) => x.key === spec.category)?.label}
                    </span>
                    <span className="text-xs font-extrabold text-[#111113]">{spec.budget}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#111113]">{spec.name}</h3>
                  <dl className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-600">
                    <div className="flex justify-between gap-3">
                      <dt className="font-bold text-zinc-500">소재</dt>
                      <dd className="text-right font-medium text-zinc-800">{spec.material}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-bold text-zinc-500">조명</dt>
                      <dd className="text-right font-medium text-zinc-800">{spec.lighting}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-bold text-zinc-500">추천 업종</dt>
                      <dd className="text-right font-medium text-zinc-800">{spec.fit}</dd>
                    </div>
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="mt-6 w-full border border-[#111113] py-2.5 text-xs font-extrabold text-[#111113] transition hover:bg-[#111113] hover:text-white"
                >
                  이 타입 3D 시안 요청 →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabrication Workshop & Cases */}
      <section id="factory" className="border-t border-white/10 bg-[#1A1A1E] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden border border-white/15 bg-[#111113]">
            <img src={photoUrl('signage-workshop.webp')} alt="자체 공장 티타늄·스텐 금속 사인 가공 작업대" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div id="cases" className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F59E0B]">Direct Workshop</p>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">레이저 절곡부터 LED 에이징 테스트까지 직영</h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              외부 하청으로 미루지 않고 자체 제작 라인에서 금속 마감과 방수 배선 검수를 끝낸 뒤 야간 시인성까지 현장 확인합니다.
            </p>
            <div className="divide-y divide-white/10 border-y border-white/15">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#FCD34D]">{item.tag}</span>
                    <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                    <p className="text-xs text-zinc-400">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-extrabold text-[#F59E0B]">{item.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-[#111113] py-20">
        <div className="mx-auto max-w-7xl grid gap-6 px-5 md:grid-cols-2 lg:px-10">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-4 border-[#F59E0B] bg-[#1A1A1E] p-6">
              <p className="text-sm leading-relaxed text-zinc-200">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-zinc-400">
                <strong className="text-white">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0A0A0B] py-14 text-zinc-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div className="space-y-1.5">
            <p className="text-lg font-extrabold text-white">{prospect.businessName}</p>
            <p className="text-xs">{prospect.address} · {prospect.hours}</p>
            <p className="text-xs text-zinc-400">
              직통 상담 <strong className="tabular-nums text-[#FBBF24]">{prospect.phone}</strong> · LED/SMPS 2년 무상 A/S
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {safeKakaoUrl && <a href={safeKakaoUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">카카오 사진견적</a>}
            {safeMapUrl && <a href={safeMapUrl} target="_blank" rel="noopener noreferrer" className="border border-white/25 px-4 py-2.5 text-xs font-bold text-white">제작 공장 위치</a>}
            <button type="button" onClick={onOpenConsult} className="bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#111113]">{prospect.ctaLabel}</button>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-white/15 bg-[#0A0A0B] md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#FBBF24]">
          <Phone className="h-4 w-4" />
          <span>직통 견적 전화</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#F59E0B] py-3.5 text-xs font-extrabold text-[#111113]">무료 3D 시안</button>
      </div>
    </div>
  );
}
