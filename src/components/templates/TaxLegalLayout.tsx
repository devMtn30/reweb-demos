import { ArrowUpRight, Phone } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

export function TaxLegalLayout({ prospect, onOpenConsult }: LayoutProps) {
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-20 text-[#0F1D36] md:pb-0">
      {/* Authoritative Corporate Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="h-5 w-1 shrink-0 bg-[#9A7B4F]" />
            <span className="font-serif-kr truncate text-lg font-semibold tracking-tight text-[#0F1D36]">
              {prospect.businessName}
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.06em] text-slate-600 md:flex">
            <a href="#practice" className="hover:text-[#0F1D36]">업무 영역</a>
            <a href="#partner" className="hover:text-[#0F1D36]">대표 세무사</a>
            <a href="#cases" className="hover:text-[#0F1D36]">절세 사례</a>
            <a href="#contact" className="hover:text-[#0F1D36]">오시는 길</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="hidden text-xs font-semibold text-slate-700 lg:inline-block">
              {prospect.phone}
            </PhoneAction>
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1B3158]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Split Corporate Hero */}
      <section className="border-b border-slate-200 bg-[#F8F9FB]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B4F]">
              {prospect.region} · {prospect.heroBadge}
            </p>
            <h1 className="font-serif-kr mt-4 whitespace-pre-line text-3xl font-semibold leading-[1.32] tracking-tight text-[#0F1D36] sm:text-4xl lg:text-[46px]">
              {prospect.heroHeadline}
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {prospect.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center gap-2 bg-[#0F1D36] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#1B3158]"
              >
                <span>{prospect.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <PhoneAction
                phone={prospect.phone}
                onFallback={onOpenConsult}
                className="inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-3.5 text-xs font-semibold text-[#0F1D36] transition hover:border-[#0F1D36]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" />
                <span>직통 전화 상담</span>
              </PhoneAction>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
              {prospect.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-serif-kr text-xl font-bold text-[#0F1D36] sm:text-2xl">{m.value}</p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="aspect-[16/10] overflow-hidden bg-slate-200 shadow-lg">
            <img
              src={photoUrl('tax-hero.webp')}
              alt={`${prospect.businessName} 임원 회의실`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Practice Matrix */}
      <section id="practice" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <div className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B4F]">
            Practice Areas
          </p>
          <h2 className="font-serif-kr mt-2 text-2xl font-semibold text-[#0F1D36] sm:text-3xl">
            전문 자문 및 기장료 기준
          </h2>
        </div>

        <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
          {prospect.services.map((svc, idx) => (
            <div key={svc.name} className="flex flex-col justify-between bg-white p-8">
              <div>
                <span className="font-mono text-xs font-bold text-[#9A7B4F]">
                  0{idx + 1}
                </span>
                <h3 className="font-serif-kr mt-3 text-xl font-semibold text-[#0F1D36]">{svc.name}</h3>
                <p className="mt-2 text-base font-bold text-[#0F1D36]">{svc.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{svc.summary}</p>
              </div>
              <button
                type="button"
                onClick={onOpenConsult}
                className="mt-8 self-start border-b border-[#0F1D36] pb-1 text-xs font-semibold text-[#0F1D36] hover:border-[#9A7B4F] hover:text-[#9A7B4F]"
              >
                상담 요청 →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Representative Partner Bio */}
      <section id="partner" className="border-y border-slate-200 bg-[#0F1D36] py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-[0.75fr_1.25fr] lg:px-10">
          <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-slate-800">
            <img
              src={photoUrl('tax-advisor.webp')}
              alt="대표 세무사 프로필"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4B483]">
              Managing Partner
            </p>
            <h2 className="font-serif-kr mt-3 text-2xl font-medium leading-snug sm:text-3xl">
              “세금은 사후 신고가 아니라, 분기별 사전 설계에서 수천만 원이 갈립니다.”
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {prospect.businessName}은 기장 담당자에게만 맡겨두지 않습니다. 국세청 조사·재산제세 실무 경험을
              갖춘 파트너 세무사가 매 분기 직접 리포트를 검토하고 리스크를 선제 차단합니다.
            </p>
            <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-slate-200">
              <li>· 전 서울지방국세청 조사팀 실무 자문 경력</li>
              <li>· 법인 전환 · 가업승계 · 경정청구 누적 480건+</li>
              <li>· IT·커머스·병의원 전담 팀제 운영</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tax-Saving Case Ledger Table */}
      <section id="cases" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B4F]">
          Track Record
        </p>
        <h2 className="font-serif-kr mt-2 text-2xl font-semibold text-[#0F1D36] sm:text-3xl">
          주요 절세 · 자문 수행 사례
        </h2>
        <div className="mt-8 overflow-x-auto border-y border-slate-200">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 pr-4">분야</th>
                <th className="py-3.5 pr-4">수행 과제</th>
                <th className="py-3.5 pr-4">핵심 내용</th>
                <th className="py-3.5 text-right">성과</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {prospect.portfolio.map((item) => (
                <tr key={item.title} className="hover:bg-slate-50">
                  <td className="py-4 pr-4 font-mono text-xs font-bold text-[#9A7B4F]">{item.tag}</td>
                  <td className="py-4 pr-4 font-semibold text-[#0F1D36]">{item.title}</td>
                  <td className="py-4 pr-4 text-slate-600">{item.subtitle}</td>
                  <td className="py-4 text-right font-bold text-[#0F1D36]">{item.metric}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="border-l-2 border-[#9A7B4F] pl-5">
              <p className="text-sm leading-relaxed text-slate-700">“{rev.quote}”</p>
              <footer className="mt-3 text-xs text-slate-500">
                <strong className="text-[#0F1D36]">{rev.author}</strong> · {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200 bg-[#F8F9FB] py-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-end lg:px-10">
          <div>
            <p className="font-serif-kr text-lg font-semibold text-[#0F1D36]">{prospect.businessName}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {prospect.address} · {prospect.hours} · T. {prospect.phone}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0F1D36]"
              >
                오시는 길
              </a>
            )}
            <button
              type="button"
              onClick={onOpenConsult}
              className="bg-[#0F1D36] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1B3158]"
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-slate-200 bg-white md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-bold text-[#0F1D36]">
          <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" />
          <span>전화 상담</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#0F1D36] py-3.5 text-xs font-bold text-white">
          {prospect.ctaLabel}
        </button>
      </div>
    </div>
  );
}
