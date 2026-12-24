import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone, X } from 'lucide-react';
import { formatKrw, getAgencyConfig } from '../config/agency';
import type { ProspectConfig } from '../types/prospect';

interface OfferModalProps {
  open: boolean;
  prospect: ProspectConfig;
  onClose: () => void;
}

export function OfferModal({ open, prospect, onClose }: OfferModalProps) {
  const agency = getAgencyConfig();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const inquiryMessage = `[${prospect.businessName}] 무료 리뉴얼 시안 적용 문의드립니다.
원하는 반영 사항 / 기존 도메인 여부: `;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryMessage);
    } catch {
      // ignore clipboard restrictions
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const hasDirectContact = Boolean(agency.kakaoUrl || agency.email || agency.phone);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#101622] p-6 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="모달 닫기"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-flex rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-[11px] font-semibold text-neutral-300">
          초기 포트폴리오 특가 · 월 3곳 한정
        </span>

        <h2 id="offer-modal-title" className="font-serif-kr mt-3 text-xl font-medium text-white">
          {prospect.businessName} 시안 그대로 적용하기
        </h2>
        <p className="mt-1 text-sm text-neutral-400">
          보신 화면 그대로 문구·사진·도메인만 연결해 3일 안에 오픈해 드립니다.
        </p>

        <div className="mt-4 rounded-xl border border-neutral-800 bg-neutral-900/70 p-4">
          <div className="flex items-baseline gap-2.5">
            <span className="text-3xl font-bold text-white">
              {formatKrw(agency.offerEarlyBirdKrw)}
            </span>
            <span className="text-sm font-medium text-neutral-500 line-through">
              {formatKrw(agency.offerRegularKrw)}
            </span>
          </div>
          <p className="mt-1 text-xs text-neutral-400">1회 제작비 · 서버/호스팅 유지비 0원 세팅 포함</p>

          <ul className="mt-3 space-y-1.5 text-xs text-neutral-200">
            {[
              '기존 도메인 연결 + SSL 보안 인증서 무료 적용',
              '실제 사진·로고·가격표·네이버 지도 교체 (수정 2회 포함)',
              '모바일 최적화 + 검색엔진(네이버/구글) 기본 메타 등록',
              '최종 확인 후 만족 시 결제 (리스크 ZERO)',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 space-y-2">
          {agency.kakaoUrl && (
            <a
              href={agency.kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-300 py-3 text-sm font-extrabold text-[#191600] transition hover:brightness-105"
            >
              <span>카카오톡으로 바로 문의하기</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <div className="grid gap-2 sm:grid-cols-2">
            {agency.email && (
              <a
                href={`mailto:${agency.email}?subject=${encodeURIComponent(`[${prospect.businessName}] 시안 적용 문의`)}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                <span>{agency.email}</span>
              </a>
            )}
            {agency.phone && (
              <a
                href={`tel:${agency.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>{agency.phone}</span>
              </a>
            )}
          </div>

          {!hasDirectContact && (
            <p className="rounded-lg border border-amber-400/25 bg-amber-400/10 p-3 text-xs text-amber-200">
              이 시안을 전달받으신 DM·카톡·이메일에 바로 답장해 주시면 담당자가 즉시 답변드립니다.
            </p>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? '문의 문구 복사 완료!' : '적용 문의 문구 복사하기'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
