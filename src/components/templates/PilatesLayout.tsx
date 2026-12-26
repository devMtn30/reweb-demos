import { Phone } from 'lucide-react';
import { sanitizeExternalUrl } from '../../config/agency';
import { photoUrl } from '../../lib/photos';
import type { ProspectConfig } from '../../types/prospect';
import { PhoneAction } from '../PhoneAction';

interface LayoutProps {
  prospect: ProspectConfig;
  onOpenConsult: () => void;
}

export function PilatesLayout({ prospect, onOpenConsult }: LayoutProps) {
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F4EE] pb-20 text-[#24201C] md:pb-0">
      {/* Kinfolk Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-[#E3DCCF] bg-[#F7F4EE]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <span className="font-serif-kr truncate text-lg font-medium tracking-tight text-[#24201C]">
            {prospect.businessName}
          </span>
          <nav className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.14em] text-[#6B6156] md:flex">
            <a href="#space" className="hover:text-[#24201C]">SPACE</a>
            <a href="#programs" className="hover:text-[#24201C]">PROGRAMS</a>
            <a href="#voices" className="hover:text-[#24201C]">VOICES</a>
            <a href="#visit" className="hover:text-[#24201C]">VISIT</a>
          </nav>
          <button
            type="button"
            onClick={onOpenConsult}
            className="shrink-0 rounded-full border border-[#24201C] px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-[#24201C] transition hover:bg-[#24201C] hover:text-[#F7F4EE]"
          >
            {prospect.ctaLabel}
          </button>
        </div>
      </header>

      {/* Editorial Centered Intro + Wide Framed Photo */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 text-center lg:px-8 lg:pt-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6E5E]">
          {prospect.region} · {prospect.heroBadge}
        </p>
        <h1 className="font-serif-kr mx-auto mt-4 max-w-2xl whitespace-pre-line text-3xl font-normal leading-[1.35] tracking-tight text-[#24201C] sm:text-5xl">
          {prospect.heroHeadline}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#6B6156]">
          {prospect.heroSubheadline}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenConsult}
            className="rounded-full bg-[#24201C] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#F7F4EE] transition hover:bg-[#4A4138]"
          >
            {prospect.ctaLabel}
          </button>
          <PhoneAction
            phone={prospect.phone}
            onFallback={onOpenConsult}
            className="rounded-full border border-[#C9C0B1] px-6 py-3 text-xs font-medium text-[#24201C] transition hover:border-[#24201C]"
          >
            {prospect.phone}
          </PhoneAction>
        </div>

        <div className="mt-12 aspect-[16/9] overflow-hidden bg-[#E7E0D4]">
          <img
            src={photoUrl('pilates-hero.webp')}
            alt={`${prospect.businessName} 채광 스튜디오`}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Asymmetric Lookbook Spread */}
      <section id="space" className="border-y border-[#E3DCCF] bg-[#EFEAE0] py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="aspect-[4/3] overflow-hidden bg-[#DDD5C7]">
            <img
              src={photoUrl('pilates-space.webp')}
              alt="기구 필라테스 프라이빗 공간"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7D6E5E]">
              The Sanctuary
            </p>
            <h2 className="font-serif-kr text-2xl font-normal leading-snug text-[#24201C] sm:text-3xl">
              온전히 호흡과 정렬에만 몰입하는 소수 정예 스튜디오
            </h2>
            <p className="text-sm leading-relaxed text-[#5E554B]">
              {prospect.tagline}. 모든 클래스는 체형 분석을 바탕으로 관절의 부담을 덜고 코어 중심을
              세우는 방향으로 세심하게 설계됩니다.
            </p>
            <div className="grid grid-cols-3 gap-4 border-t border-[#D6CEC0] pt-6">
              {prospect.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-serif-kr text-xl font-medium text-[#24201C]">{m.value}</p>
                  <p className="mt-0.5 text-[11px] text-[#7D6E5E]">{m.label}</p>
                </div>
              ))}
            </div>
            <div className="aspect-[4/3] w-full max-w-sm overflow-hidden bg-[#DDD5C7] pt-0">
              <img
                src={photoUrl('pilates-lounge.webp')}
                alt="스튜디오 리셉션 라운지"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu-Style Hairline Pricing */}
      <section id="programs" className="mx-auto max-w-4xl px-5 py-20 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D6E5E]">
            Programs &amp; Tuition
          </p>
          <h2 className="font-serif-kr mt-2 text-2xl font-normal text-[#24201C] sm:text-3xl">
            클래스 및 수강 안내
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
          {prospect.services.map((svc) => (
            <div key={svc.name} className="flex flex-col justify-between gap-3 py-7 sm:flex-row sm:items-center">
              <div className="max-w-lg">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif-kr text-lg font-medium text-[#24201C]">{svc.name}</h3>
                  {svc.highlight && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7D6E5E]">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6156]">{svc.summary}</p>
              </div>
              <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-1.5">
                <span className="font-serif-kr text-base font-medium text-[#24201C]">{svc.price}</span>
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="text-[11px] font-medium text-[#6B6156] underline underline-offset-4 hover:text-[#24201C]"
                >
                  체험 예약
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Member Notes */}
      <section id="voices" className="border-t border-[#E3DCCF] bg-[#EFEAE0] py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 md:grid-cols-2 lg:px-8">
          {prospect.reviews.map((rev) => (
            <blockquote key={rev.author} className="space-y-4">
              <p className="font-serif-kr text-lg leading-relaxed text-[#24201C]">
                “{rev.quote}”
              </p>
              <footer className="text-xs text-[#6B6156]">
                <strong className="font-medium text-[#24201C]">{rev.author}</strong> — {rev.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Visit & Footer */}
      <footer id="visit" className="mx-auto max-w-6xl px-5 py-16 text-center lg:px-8">
        <p className="font-serif-kr text-xl font-medium text-[#24201C]">{prospect.businessName}</p>
        <p className="mt-3 text-xs leading-relaxed text-[#6B6156]">
          {prospect.address}
          <br />
          {prospect.hours} · {prospect.phone}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenConsult}
            className="rounded-full bg-[#24201C] px-6 py-2.5 text-xs font-medium text-[#F7F4EE]"
          >
            {prospect.ctaLabel}
          </button>
          {safeKakaoUrl && (
            <a
              href={safeKakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#C9C0B1] px-5 py-2.5 text-xs text-[#24201C]"
            >
              카카오 문의
            </a>
          )}
          {safeMapUrl && (
            <a
              href={safeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#C9C0B1] px-5 py-2.5 text-xs text-[#24201C]"
            >
              오시는 길
            </a>
          )}
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[#E3DCCF] bg-[#F7F4EE]/95 backdrop-blur md:hidden">
        <PhoneAction phone={prospect.phone} onFallback={onOpenConsult} className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-medium text-[#24201C]">
          <Phone className="h-3.5 w-3.5" />
          <span>전화 문의</span>
        </PhoneAction>
        <button type="button" onClick={onOpenConsult} className="bg-[#24201C] py-3.5 text-xs font-medium text-[#F7F4EE]">
          {prospect.ctaLabel}
        </button>
      </div>
    </div>
  );
}
