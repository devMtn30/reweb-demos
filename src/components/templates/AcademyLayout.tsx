import { ArrowUpRight, Phone } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

export function AcademyLayout({ prospect, onOpenConsult }: LayoutProps) {
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-20 text-[#111827] md:pb-0">
      {/* Swiss Academic Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <div className="min-w-0">
            <span className="truncate text-lg font-extrabold tracking-tight text-[#1E3A5F]">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-600 md:flex">
            <a href="#results" className="hover:text-[#1E3A5F]">합격 실적</a>
            <a href="#curriculum" className="hover:text-[#1E3A5F]">커리큘럼</a>
            <a href="#reviews" className="hover:text-[#1E3A5F]">학부모 후기</a>
            <a href="#location" className="hover:text-[#1E3A5F]">캠퍼스 안내</a>
          </nav>
          <button
            type="button"
            onClick={onOpenConsult}
            className="shrink-0 bg-[#1E3A5F] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#152A46]"
          >
            {prospect.ctaLabel}
          </button>
        </div>
      </header>

      {/* Architectural Study Library Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-14 pt-10 lg:px-10 lg:pt-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#1E3A5F]">
              {prospect.region} · {prospect.heroBadge}
            </p>
            <h1 className="font-serif-kr mt-3 whitespace-pre-line text-3xl font-semibold leading-[1.3] tracking-tight text-slate-950 sm:text-5xl">
              {prospect.heroHeadline}
            </h1>
          </div>
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-600">{prospect.heroSubheadline}</p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center gap-1.5 bg-[#1E3A5F] px-5 py-3 text-xs font-bold text-white hover:bg-[#152A46]"
              >
                <span>{prospect.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <PhoneAction
                phone={prospect.phone}
                onFallback={onOpenConsult}
                className="inline-flex items-center gap-1.5 border border-slate-300 px-5 py-3 text-xs font-bold text-slate-800 hover:border-[#1E3A5F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#1E3A5F]" />
                <span>{prospect.phone}</span>
              </PhoneAction>
            </div>
          </div>
        </div>

        <div className="mt-10 aspect-[16/9] max-h-[520px] w-full overflow-hidden bg-slate-100">
          <img
            src={photoUrl('academy-hero.webp')}
            alt={`${prospect.businessName} 학습 공간`}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Admissions Scoreboard Strip */}
      <section id="results" className="bg-[#1E3A5F] py-14 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/20 px-5 text-center lg:px-10">
          {prospect.metrics.map((m) => (
            <div key={m.label} className="px-2">
              <p className="font-serif-kr text-2xl font-semibold sm:text-4xl">{m.value}</p>
              <p className="mt-1.5 text-xs font-medium text-sky-100/80">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Table Matrix */}
      <section id="curriculum" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1E3A5F]">Curriculum</p>
        <h2 className="font-serif-kr mt-2 text-2xl font-semibold text-slate-950 sm:text-3xl">
          반별 프로그램 및 수강료 기준
        </h2>

        <div className="mt-8 overflow-x-auto border-y border-slate-300">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-500">
                <th className="py-3.5 pr-4">과정명</th>
                <th className="py-3.5 pr-4">핵심 관리 내용</th>
                <th className="py-3.5 pr-4">수강료</th>
                <th className="py-3.5 text-right">신청</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {prospect.services.map((svc) => (
                <tr key={svc.name}>
                  <td className="py-5 pr-4 font-bold text-slate-900">{svc.name}</td>
                  <td className="py-5 pr-4 text-slate-600">{svc.summary}</td>
                  <td className="py-5 pr-4 font-bold text-[#1E3A5F]">{svc.price}</td>
                  <td className="py-5 text-right">
                    <button
                      type="button"
                      onClick={onOpenConsult}
                      className="border border-[#1E3A5F] px-3 py-1.5 text-xs font-bold text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white"
                    >
                      예약
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Highlights Row */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {prospect.portfolio.map((item) => (
            <div key={item.title} className="border-t-2 border-[#1E3A5F] pt-5">
              <p className="text-[11px] font-bold tracking-wider text-slate-400">{item.tag}</p>
              <p className="mt-1 text-xl font-black text-[#1E3A5F]">{item.metric}</p>
              <h3 className="mt-2 text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Parent & Student Voices */}
      <section id="reviews" className="border-t border-slate-200 bg-[#F4F6F9] py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:px-10">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-2 border-[#1E3A5F] bg-white p-7">
              <p className="text-sm leading-relaxed text-slate-800">“{rev.quote}”</p>
              <footer className="mt-4 text-xs text-slate-500">
                <strong className="text-slate-900">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="location" className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div>
            <p className="text-lg font-extrabold text-[#1E3A5F]">{prospect.businessName}</p>
            <p className="mt-2 text-xs text-slate-600">
              {prospect.address} · {prospect.hours} · T. {prospect.phone}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700"
              >
                캠퍼스 위치
              </a>
            )}
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#1E3A5F] px-5 py-2.5 text-xs font-bold text-white"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-slate-200 bg-white md:hidden">
        <PhoneAction
          phone={prospect.phone}
          onFallback={onOpenConsult}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-bold text-[#1E3A5F]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>전화 상담</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#1E3A5F] py-3.5 text-xs font-bold text-white">
          레벨테스트 신청
        </button>
      </div>
    </div>
  );
}
