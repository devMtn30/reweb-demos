import { ArrowUpRight, Phone } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

export function ClinicLayout({ prospect, onOpenConsult }: LayoutProps) {
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-20 text-[#1A2328] md:pb-0">
      {/* Clean Medical Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#2B6B68]" />
            <span className="font-serif-kr truncate text-lg font-semibold text-[#1A2328]">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-xs font-medium text-slate-600 md:flex">
            <a href="#treatments" className="hover:text-[#2B6B68]">진료 과목</a>
            <a href="#facility" className="hover:text-[#2B6B68]">공간 · 장비</a>
            <a href="#hours" className="hover:text-[#2B6B68]">진료 시간</a>
            <a href="#reviews" className="hover:text-[#2B6B68]">진료 후기</a>
          </nav>
          <button
            type="button"
            onClick={onOpenConsult}
            className="shrink-0 rounded-full bg-[#2B6B68] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1F514E]"
          >
            {prospect.ctaLabel}
          </button>
        </div>
      </header>

      {/* Calm Full-Bleed Lounge Hero */}
      <section className="relative h-[520px] w-full overflow-hidden bg-slate-100 sm:h-[600px]">
        <img
          src={photoUrl('clinic-hero.webp')}
          alt={`${prospect.businessName} 로비 라운지`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102022]/75 via-[#102022]/40 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-5 lg:px-10">
          <p className="text-xs font-medium tracking-[0.16em] text-[#C8E4E2]">
            {prospect.region} · {prospect.heroBadge}
          </p>
          <h1 className="font-serif-kr mt-3 max-w-xl whitespace-pre-line text-3xl font-medium leading-[1.35] text-white sm:text-5xl">
            {prospect.heroHeadline}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-100/90">
            {prospect.heroSubheadline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenConsult}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#1A2328] transition hover:bg-[#E7F1F0]"
            >
              <span>{prospect.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PhoneAction
              phone={prospect.phone}
              onFallback={onOpenConsult}
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/20 px-5 py-3 text-xs font-medium text-white backdrop-blur-sm"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{prospect.phone}</span>
            </PhoneAction>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="border-b border-slate-200 bg-[#F4F7F7]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-slate-200 px-5 py-8 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-serif-kr text-2xl font-semibold text-[#2B6B68] sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] font-medium text-slate-600">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Treatments Directory */}
      <section id="treatments" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2B6B68]">
          Medical Care
        </p>
        <h2 className="font-serif-kr mt-2 text-2xl font-medium text-[#1A2328] sm:text-3xl">
          중점 진료 안내
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {prospect.services.map((svc, idx) => (
            <div key={svc.name} className="border-t border-slate-300 pt-6">
              <span className="font-mono text-xs text-[#2B6B68]">0{idx + 1}</span>
              <h3 className="font-serif-kr mt-2 text-xl font-medium text-[#1A2328]">{svc.name}</h3>
              <p className="mt-1 text-xs font-semibold text-[#2B6B68]">{svc.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{svc.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Equipment & Treatment Suite Feature */}
      <section id="facility" className="border-y border-slate-200 bg-[#F4F7F7] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 lg:px-10">
          <div className="aspect-[4/3] overflow-hidden bg-slate-200">
            <img
              src={photoUrl('clinic-suite.webp')}
              alt="프라이빗 디지털 진료실"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2B6B68]">
              Digital &amp; Safety
            </p>
            <h2 className="font-serif-kr text-2xl font-medium text-[#1A2328] sm:text-3xl">
              편안함을 위한 1인 프라이빗 진료 환경과 철저한 멸균 시스템
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {prospect.portfolio.map((item) => (
                <div key={item.title} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#1A2328]">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-600">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#2B6B68]">{item.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Weekly Clinic Hours + Reviews */}
      <section id="hours" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 lg:px-10">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2B6B68]">
            Clinic Hours
          </p>
          <h2 className="font-serif-kr mt-2 text-2xl font-medium text-[#1A2328]">
            진료 시간 및 위치 안내
          </h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            {[
              ['월 · 수 · 금', '10:00 – 19:00'],
              ['화 · 목 (야간진료)', '10:00 – 21:00'],
              ['토요일', '10:00 – 14:00 (점심시간 없음)'],
              ['점심시간', '13:00 – 14:00'],
              ['일 · 공휴일', '휴진'],
            ].map(([day, time]) => (
              <div key={day} className="flex items-center justify-between py-3">
                <span className="font-medium text-slate-700">{day}</span>
                <span className="font-mono text-xs text-[#1A2328]">{time}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-600">
            {prospect.address} · T. {prospect.phone}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {safeKakaoUrl && (
              <a
                href={safeKakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                카카오 상담
              </a>
            )}
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                네이버 지도
              </a>
            )}
          </div>
        </div>

        <div id="reviews" className="space-y-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2B6B68]">
            Patient Voices
          </p>
          <h2 className="font-serif-kr text-2xl font-medium text-[#1A2328]">환자 진료 후기</h2>
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-2 border-[#2B6B68] bg-[#F4F7F7] p-6">
              <p className="text-sm leading-relaxed text-slate-700">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-slate-500">
                <strong className="text-[#1A2328]">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-[#1A2328] py-10 text-center text-xs text-slate-400">
        © {prospect.businessName} · {prospect.phone}
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-slate-200 bg-white md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-[#1A2328]">
          <Phone className="h-3.5 w-3.5 text-[#2B6B68]" />
          <span>전화 예약</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#2B6B68] py-3.5 text-xs font-semibold text-white">
          진료 상담 신청
        </button>
      </div>
    </div>
  );
}
