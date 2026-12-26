import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, ExternalLink, MessageSquare } from 'lucide-react';
import { getAgencyConfig } from '../config/agency';
import { buildProspectDraft, INDUSTRY_LIST, slugifyBasic } from '../data/industries';
import { generateOutreachBundle } from '../lib/outreachTemplates';
import { encodeProspectPreview } from '../lib/previewCodec';
import type { IndustryKey, ProspectConfig } from '../types/prospect';
import { NaverAdPreviewCard } from './NaverAdPreviewCard';

interface ProspectBuilderProps {
  onGoHome: () => void;
  onOpenPreview: (prospect: ProspectConfig) => void;
}

type ScriptTab =
  | 'naverMessenger'
  | 'phoneThenSms'
  | 'instagramDm'
  | 'kakaoOrEmail'
  | 'followUpDay3'
  | 'followUpDay6';

export function ProspectBuilder({ onGoHome, onOpenPreview }: ProspectBuilderProps) {
  const agency = getAgencyConfig();
  const [industry, setIndustry] = useState<IndustryKey>('interior');
  const [businessName, setBusinessName] = useState('한강 디자인 스튜디오');
  const [region, setRegion] = useState('서울 마포구');
  const [slugInput, setSlugInput] = useState('hangang-design');
  const [phone, setPhone] = useState('02-333-0199');
  const [kakaoUrl, setKakaoUrl] = useState('');
  const [naverMapUrl, setNaverMapUrl] = useState('');
  const [customHeadline, setCustomHeadline] = useState('');
  const [issuesText, setIssuesText] = useState(
    '모바일에서 사진이 좌우로 넘쳐 불편합니다.\n상담 신청 버튼이 하단에 숨어 있습니다.\n예상 시공 비용 안내가 없어 이탈합니다.',
  );
  const [scriptTab, setScriptTab] = useState<ScriptTab>('naverMessenger');
  const [toast, setToast] = useState('');

  const prospect = useMemo(
    () =>
      buildProspectDraft({
        slug: slugifyBasic(slugInput || businessName),
        industry,
        businessName,
        region,
        phone,
        kakaoUrl,
        naverMapUrl,
        customHeadline,
        customIssues: issuesText
          .split(/\n|,/)
          .map((s) => s.trim())
          .filter(Boolean),
      }),
    [businessName, customHeadline, industry, issuesText, kakaoUrl, naverMapUrl, phone, region, slugInput],
  );

  const previewHash = useMemo(() => encodeProspectPreview(prospect), [prospect]);
  const previewUrl = `${agency.siteUrl}/${previewHash}`;
  const scripts = useMemo(
    () => generateOutreachBundle(prospect, previewUrl, agency),
    [agency, previewUrl, prospect],
  );

  const showNotice = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2500);
  };

  const handleCopy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard restrictions
    }
    showNotice(msg);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(prospect, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${prospect.slug}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showNotice(`${prospect.slug}.json 파일을 저장했습니다.`);
  };

  const tabMeta: { key: ScriptTab; label: string }[] = [
    { key: 'naverMessenger', label: '톡톡·카톡·당근' },
    { key: 'phoneThenSms', label: '15초통화+문자' },
    { key: 'instagramDm', label: '인스타 DM' },
    { key: 'kakaoOrEmail', label: '이메일 제안' },
    { key: 'followUpDay3', label: 'Day 3' },
    { key: 'followUpDay6', label: 'Day 6' },
  ];

  const smsDigits = phone.replace(/[^0-9+]/g, '');
  const smsHref = /\d/.test(smsDigits)
    ? `sms:${smsDigits}?body=${encodeURIComponent(
        `안녕하세요, ${prospect.businessName} 대표님! 방금 통화드린 ${agency.agencyName}입니다. 무료 리뉴얼 시안 링크 공유드립니다.\n${previewUrl}`,
      )}`
    : '';

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090B10] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#090B10]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>포트폴리오</span>
          </button>
          <p className="truncate text-xs font-extrabold text-emerald-300 sm:text-sm">
            30초 맞춤 시안 & 영업 문구 생성기
          </p>
          <button
            type="button"
            onClick={() => onOpenPreview(prospect)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-[#090B10] hover:brightness-110"
          >
            <span>시안 열기</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Form */}
        <section className="min-w-0 space-y-4 rounded-2xl border border-white/[0.08] bg-[#111622] p-5">
          <h1 className="text-lg font-extrabold text-white">타깃 업체 정보 입력</h1>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {INDUSTRY_LIST.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setIndustry(item.key)}
                className={`rounded-xl border px-2 py-2 text-xs font-bold transition ${
                  industry === item.key
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-white/10 bg-[#0B1019] text-slate-300 hover:border-white/25'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">업체명</span>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="factory-input"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">지역</span>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="factory-input"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">URL 슬러그 (영문/숫자/-)</span>
              <input
                type="text"
                value={slugInput}
                onChange={(e) => setSlugInput(e.target.value)}
                placeholder="hangang-design"
                className="factory-input font-mono"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">전화번호</span>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="factory-input"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">카카오 채널 URL (선택)</span>
              <input
                type="url"
                value={kakaoUrl}
                onChange={(e) => setKakaoUrl(e.target.value)}
                placeholder="https://pf.kakao.com/..."
                className="factory-input"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold text-slate-400">네이버 지도 URL (선택)</span>
              <input
                type="url"
                value={naverMapUrl}
                onChange={(e) => setNaverMapUrl(e.target.value)}
                placeholder="https://map.naver.com/..."
                className="factory-input"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-slate-400">히어로 헤드라인 (비우면 자동 생성)</span>
            <input
              type="text"
              value={customHeadline}
              onChange={(e) => setCustomHeadline(e.target.value)}
              placeholder="예: 마포·성수 상업공간 100건 완공"
              className="factory-input"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-slate-400">
              발견한 기존 사이트 문제점 (줄바꿈 또는 쉼표 구분)
            </span>
            <textarea
              rows={3}
              value={issuesText}
              onChange={(e) => setIssuesText(e.target.value)}
              className="factory-input resize-none"
            />
          </label>

          <div className="grid gap-2 pt-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onOpenPreview(prospect)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-xs font-extrabold text-[#090B10] hover:brightness-110"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>미리보기 열기</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy(previewUrl, '시안 공유 링크를 복사했습니다.')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-white hover:bg-white/10"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>시안 링크 복사</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-3 text-xs font-bold text-white hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span>JSON 저장</span>
            </button>
          </div>
        </section>

        {/* Outreach Script Panel */}
        <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#111622] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-white">맞춤형 한국어 영업 문구</h2>
            <div className="flex items-center gap-1.5">
              {scriptTab === 'phoneThenSms' && smsHref && (
                <a
                  href={smsHref}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/25"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>문자 앱 열기</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => handleCopy(scripts[scriptTab], '선택한 영업 문구를 복사했습니다.')}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>복사하기</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#0B1019] p-1 sm:grid-cols-3">
            {tabMeta.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setScriptTab(tab.key)}
                className={`rounded-lg py-1.5 text-[11px] font-bold transition ${
                  scriptTab === tab.key ? 'bg-emerald-500 text-[#090B10]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <pre className="min-h-[280px] max-w-full flex-1 overflow-x-auto whitespace-pre-wrap break-all [overflow-wrap:anywhere] rounded-xl border border-white/[0.08] bg-[#0B1019] p-4 font-sans text-xs leading-relaxed text-slate-200">
            {scripts[scriptTab]}
          </pre>

          <p className="break-words rounded-xl border border-sky-400/20 bg-sky-400/10 p-3 text-[11px] leading-relaxed text-sky-200">
            <strong>카톡/DM 전용 미리보기 카드 팁:</strong> 위 <code className="font-mono">JSON 저장</code> 파일을{' '}
            <code className="font-mono">src/clients/{prospect.slug}.json</code>에 넣고 배포하면
            깔끔한 전용 주소(<code className="font-mono">/demo/{prospect.slug}/</code>)와 업체명 OG 제목이 자동으로 생성됩니다.
          </p>
        </section>

        <NaverAdPreviewCard prospect={prospect} onNotify={showNotice} />
      </main>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-[#101622]/95 px-4 py-2.5 text-xs font-bold text-emerald-200 shadow-2xl"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
