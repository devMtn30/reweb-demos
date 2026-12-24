import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, EyeOff, Home, Sparkles, X } from 'lucide-react';
import type { ProspectConfig } from '../types/prospect';

interface PreviewBannerProps {
  prospect: ProspectConfig;
  onGoHome: () => void;
  onOpenOffer: () => void;
}

export function PreviewBanner({ prospect, onGoHome, onOpenOffer }: PreviewBannerProps) {
  const [hidden, setHidden] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className="fixed bottom-20 right-3 z-40 rounded-full border border-emerald-400/40 bg-[#090B10]/90 px-3 py-1.5 text-[11px] font-bold text-emerald-300 shadow-lg backdrop-blur md:bottom-4"
      >
        시안 바 보기
      </button>
    );
  }

  return (
    <div className="sticky top-0 z-40 border-b border-emerald-500/30 bg-[#090B10]/95 text-slate-100 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onGoHome}
            title="ReWeb Studio 포트폴리오로 이동"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <Home className="h-3.5 w-3.5" />
          </button>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold text-emerald-300">
            <Sparkles className="h-3 w-3" />
            무료 시안
          </span>
          <span className="truncate text-xs font-bold text-white">
            {prospect.businessName} 모바일 리뉴얼
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAuditOpen((v) => !v)}
            className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <span>개선 포인트 ({prospect.detectedIssues.length})</span>
            {auditOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>

          <button
            type="button"
            onClick={onOpenOffer}
            className="flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-extrabold text-[#090B10] transition hover:brightness-110"
          >
            <span>이 시안 적용 문의</span>
            <ArrowRight className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label="배너 숨기기"
            title="배너 숨기기"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {auditOpen && (
        <div className="border-t border-white/10 bg-[#0D131E] px-4 py-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-extrabold text-emerald-300">
                기존 화면 대비 핵심 개선 내역 (Before → After)
              </p>
              <button
                type="button"
                onClick={() => setAuditOpen(false)}
                aria-label="개선 포인트 닫기"
                className="text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-2.5 md:grid-cols-3">
              {prospect.detectedIssues.map((issue, idx) => (
                <div
                  key={`${issue.before}-${idx}`}
                  className="rounded-xl border border-white/10 bg-[#121927] p-3 text-xs"
                >
                  <p className="font-semibold text-rose-300">BEFORE · 불편 요소</p>
                  <p className="mt-1 text-slate-300">{issue.before}</p>
                  <p className="mt-2.5 flex items-center gap-1 font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    AFTER · 시안 개선
                  </p>
                  <p className="mt-1 text-slate-100">{issue.after}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
