import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import { sanitizeExternalUrl } from '../config/agency';
import { INDUSTRY_THEMES } from '../data/industries';
import type { ProspectConfig } from '../types/prospect';
import { ConsultModal } from './ConsultModal';
import { IndustryArtwork } from './IndustryArtwork';
import { OfferModal } from './OfferModal';
import { PreviewBanner } from './PreviewBanner';

interface ProspectSiteProps {
  prospect: ProspectConfig;
  onGoHome: () => void;
}

export function ProspectSite({ prospect, onGoHome }: ProspectSiteProps) {
  const theme = INDUSTRY_THEMES[prospect.industry];
  const [consultOpen, setConsultOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const safeMapUrl = sanitizeExternalUrl(prospect.naverMapUrl);
  const safeKakaoUrl = sanitizeExternalUrl(prospect.kakaoUrl);
  const telHref = `tel:${prospect.phone.replace(/[^0-9+]/g, '')}`;

  return (
    <div
      className="min-h-screen overflow-x-hidden pb-20 md:pb-0"
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
    >
      <PreviewBanner
        prospect={prospect}
        onGoHome={onGoHome}
        onOpenOffer={() => setOfferOpen(true)}
      />

      {/* Business Header */}
      <header
        className="border-b backdrop-blur-sm"
        style={{
          backgroundColor: theme.isDark ? 'rgba(11,18,32,0.88)' : 'rgba(255,255,255,0.88)',
          borderColor: theme.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-base font-black tracking-tight sm:text-lg">
              {prospect.businessName}
            </p>
            <p className="truncate text-xs" style={{ color: theme.textMuted }}>
              {prospect.region} · {prospect.tagline}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={telHref}
              className="hidden items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition sm:inline-flex"
              style={{ borderColor: theme.borderColor, color: theme.textPrimary }}
            >
              <Phone className="h-3.5 w-3.5" style={{ color: theme.accent }} />
              <span>{prospect.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="rounded-xl px-3.5 py-2 text-xs font-extrabold transition hover:brightness-105"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              {prospect.ctaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:py-16">
        <div className="space-y-5">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold"
            style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
          >
            {prospect.heroBadge}
          </span>

          <h1 className="whitespace-pre-line text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {prospect.heroHeadline}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: theme.textMuted }}>
            {prospect.heroSubheadline}
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold shadow-lg transition hover:brightness-105"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              <span>{prospect.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-bold transition hover:opacity-80"
              style={{ borderColor: theme.borderColor, backgroundColor: theme.surfaceBg }}
            >
              <Phone className="h-4 w-4" style={{ color: theme.accent }} />
              <span>전화 바로 연결</span>
            </a>
          </div>

          <div
            className="grid grid-cols-3 gap-3 rounded-2xl border p-4"
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
          >
            {prospect.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-lg font-black sm:text-2xl" style={{ color: theme.accent }}>
                  {metric.value}
                </p>
                <p className="text-[11px] font-semibold" style={{ color: theme.textMuted }}>
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <IndustryArtwork industry={prospect.industry} businessName={prospect.businessName} />
        </div>
      </section>

      {/* Services & Pricing */}
      <section className="py-12" style={{ backgroundColor: theme.surfaceAltBg }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.accent }}>
            PROGRAMS & PRICING
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            주요 서비스 및 투명 비용 안내
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {prospect.services.map((svc) => (
              <div
                key={svc.name}
                className="flex flex-col justify-between rounded-2xl border p-6 shadow-sm"
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: svc.highlight ? theme.accent : theme.borderColor,
                }}
              >
                <div>
                  {svc.highlight && (
                    <span
                      className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                      style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                    >
                      BEST 추천
                    </span>
                  )}
                  <h3 className="text-base font-extrabold">{svc.name}</h3>
                  <p className="mt-2 text-xl font-black" style={{ color: theme.accent }}>
                    {svc.price}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: theme.textMuted }}>
                    {svc.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConsultOpen(true)}
                  className="mt-5 w-full rounded-xl border py-2.5 text-xs font-bold transition hover:opacity-80"
                  style={{
                    borderColor: svc.highlight ? theme.accent : theme.borderColor,
                    backgroundColor: svc.highlight ? theme.accent : 'transparent',
                    color: svc.highlight ? theme.accentText : theme.textPrimary,
                  }}
                >
                  상담 요청하기
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Cases */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.accent }}>
          CASES & STRENGTHS
        </p>
        <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
          대표 사례 및 핵심 강점
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {prospect.portfolio.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border p-5"
              style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
                  style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                >
                  {item.tag}
                </span>
                <span className="text-xs font-extrabold" style={{ color: theme.accent }}>
                  {item.metric}
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold">{item.title}</h3>
              <p className="mt-1 text-xs" style={{ color: theme.textMuted }}>
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12" style={{ backgroundColor: theme.surfaceAltBg }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">고객 후기</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {prospect.reviews.map((rev) => (
              <div
                key={`${rev.author}-${rev.role}`}
                className="rounded-2xl border p-6"
                style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
              >
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed">“{rev.quote}”</p>
                <p className="mt-3 text-xs font-bold">
                  {rev.author}{' '}
                  <span className="font-normal" style={{ color: theme.textMuted }}>
                    · {rev.role}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Footer */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div
          className="grid gap-6 rounded-3xl border p-6 sm:p-8 md:grid-cols-[1.2fr_0.8fr]"
          style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderColor }}
        >
          <div className="space-y-3">
            <h2 className="text-xl font-black">{prospect.businessName} 오시는 길</h2>
            <p className="flex items-start gap-2 text-sm" style={{ color: theme.textMuted }}>
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <span>{prospect.address}</span>
            </p>
            <p className="flex items-start gap-2 text-sm" style={{ color: theme.textMuted }}>
              <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <span>{prospect.hours}</span>
            </p>
            <p className="flex items-start gap-2 text-sm" style={{ color: theme.textMuted }}>
              <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <span>{prospect.phone}</span>
            </p>
          </div>
          <div className="flex flex-col justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="w-full rounded-xl py-3 text-sm font-extrabold"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              {prospect.ctaLabel}
            </button>
            {safeKakaoUrl && (
              <a
                href={safeKakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold"
                style={{ borderColor: theme.borderColor }}
              >
                <MessageCircle className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                <span>카카오톡 채널 문의</span>
              </a>
            )}
            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold"
                style={{ borderColor: theme.borderColor }}
              >
                <span>네이버 지도 열기</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
        <footer className="mt-8 text-center text-xs" style={{ color: theme.textMuted }}>
          © {prospect.businessName}
          {prospect.isSample ? ' · 샘플 리뉴얼 시안' : ''}
        </footer>
      </section>

      {/* Mobile Sticky CTA Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t p-2.5 backdrop-blur-md md:hidden"
        style={{
          backgroundColor: theme.isDark ? 'rgba(11,18,32,0.95)' : 'rgba(255,255,255,0.95)',
          borderColor: theme.borderColor,
        }}
      >
        <a
          href={telHref}
          className="flex items-center justify-center gap-1.5 rounded-xl border py-3 text-xs font-extrabold"
          style={{ borderColor: theme.borderColor, color: theme.textPrimary }}
        >
          <Phone className="h-3.5 w-3.5" style={{ color: theme.accent }} />
          <span>전화 상담</span>
        </a>
        <button
          type="button"
          onClick={() => setConsultOpen(true)}
          className="flex items-center justify-center gap-1.5 rounded-xl py-3 text-xs font-extrabold"
          style={{ backgroundColor: theme.accent, color: theme.accentText }}
        >
          <span>빠른 무료 견적</span>
        </button>
      </div>

      <ConsultModal
        open={consultOpen}
        prospect={prospect}
        accentColor={theme.accent}
        accentTextColor={theme.accentText}
        onClose={() => setConsultOpen(false)}
      />

      <OfferModal
        open={offerOpen}
        prospect={prospect}
        onClose={() => setOfferOpen(false)}
      />
    </div>
  );
}
