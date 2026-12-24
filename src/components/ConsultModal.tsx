import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { ProspectConfig } from '../types/prospect';

interface ConsultModalProps {
  open: boolean;
  prospect: ProspectConfig;
  accentColor: string;
  accentTextColor: string;
  onClose: () => void;
}

export function ConsultModal({
  open,
  prospect,
  accentColor,
  accentTextColor,
  onClose,
}: ConsultModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="상담창 닫기"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="space-y-3 py-4 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-500" />
            <h3 className="text-lg font-extrabold text-slate-900">상담 신청 시연 완료!</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              실제 오픈 버전에서는 입력하신 문의가 <strong>{prospect.businessName}</strong> 대표님
              카카오톡·이메일·구글 시트로 실시간 자동 전송됩니다.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 w-full rounded-xl py-2.5 text-xs font-extrabold"
              style={{ backgroundColor: accentColor, color: accentTextColor }}
            >
              시안 계속 둘러보기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {prospect.businessName}
              </p>
              <h2 id="consult-modal-title" className="text-lg font-extrabold text-slate-900">
                {prospect.ctaLabel}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                데모 화면이므로 입력값은 외부 서버로 전송되지 않습니다.
              </p>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">성함</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-slate-500 focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">연락처</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="010-0000-0000"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-slate-500 focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">문의 내용 (선택)</span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="원하시는 상담 시간 또는 궁금한 내용을 남겨주세요."
                className="w-full resize-none rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-slate-500 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl py-3 text-sm font-extrabold transition hover:brightness-105"
              style={{ backgroundColor: accentColor, color: accentTextColor }}
            >
              무료 상담 접수하기
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
