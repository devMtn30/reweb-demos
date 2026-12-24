import { useEffect, useState } from 'react';
import { CheckCircle2, EyeOff, Home, SlidersHorizontal, X } from 'lucide-react';
import type { ProspectConfig } from '../types/prospect';

interface PreviewBannerProps {
  prospect: ProspectConfig;
  onGoHome: () => void;
  onOpenOffer: () => void;
}

export function PreviewBanner({ prospect, onGoHome, onOpenOffer }: PreviewBannerProps) {
  const [hidden, setHidden] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);

  useEffect(() => {
    if (!auditOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAuditOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [auditOpen]);

  return (
    <>
      {hidden ? (
        <button
          type="button"
          onClick={() => setHidden(false)}
          className="fixed bottom-20 right-3 z-40 rounded-full border border-white/15 bg-neutral-900/90 px-3 py-1.5 text-[11px] font-medium text-neutral-200 shadow-lg backdrop-blur md:bottom-5 md:right-5"
        >
          시안 바 보기
        </button>
      ) : (
        <div
          aria-label="시안 컨트롤 바"
          className="fixed bottom-20 right-3 z-40 flex items-center gap-1 rounded-full border border-white/15 bg-neutral-950/90 p-1.5 text-neutral-100 shadow-2xl backdrop-blur-md md:bottom-5 md:right-5"
        >
          <button
            type="button"
            onClick={onGoHome}
            aria-label="포트폴리오 홈"
            title="포트폴리오 홈"
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/10 hover:text-white"
          >
            <Home className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setAuditOpen(true)}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-neutral-200 transition hover:bg-white/10"
          >
            <SlidersHorizontal className="h-3 w-3 text-neutral-400" />
            <span>개선 포인트 ({prospect.detectedIssues.length})</span>
          </button>

          <button
            type="button"
            onClick={onOpenOffer}
            className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-neutral-950 transition hover:bg-neutral-200"
          >
            이 시안 적용 문의
          </button>

          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label="배너 숨기기"
            title="배너 숨기기"
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-400 transition hover:bg-white/10 hover:text-white"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {auditOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="기존 사이트 개선 포인트"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setAuditOpen(false)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-neutral-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAuditOpen(false)}
              aria-label="개선 포인트 닫기"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              {prospect.businessName} · REDESIGN AUDIT
            </p>
            <h2 className="mt-1 text-lg font-bold text-white">
              기존 화면 대비 핵심 개선 내역 (Before → After)
            </h2>

            <div className="mt-5 divide-y divide-neutral-800 border-y border-neutral-800">
              {prospect.detectedIssues.map((issue, idx) => (
                <div key={`${issue.before}-${idx}`} className="grid gap-3 py-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                      BEFORE · 불편 요소
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-300">{issue.before}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      AFTER · 리뉴얼 개선
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white">{issue.after}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAuditOpen(false)}
                className="rounded-lg border border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-300 hover:bg-white/5"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuditOpen(false);
                  onOpenOffer();
                }}
                className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-neutral-200"
              >
                적용 문의하기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
