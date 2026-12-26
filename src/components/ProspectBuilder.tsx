import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, ExternalLink, MessageSquare } from 'lucide-react';
import { getAgencyConfig } from '../config/agency';
import { buildProspectDraft, INDUSTRY_LIST, slugifyBasic } from '../data/industries';
import {
  computeShortCode,
  formatShortLinkSnippet,
  hasShortLink,
  REGISTERED_SHORT_LINKS,
  type OutreachTrack,
} from '../data/shortLinks';
import { generateOutreachBundle } from '../lib/outreachTemplates';
import { encodeCompactPreview } from '../lib/previewCodec';
import type { IndustryKey, ProspectConfig } from '../types/prospect';
import { NaverAdPreviewCard } from './NaverAdPreviewCard';

interface ProspectBuilderProps {
  onGoHome: () => void;
  onOpenPreview: (prospect: ProspectConfig, customHash?: string) => void;
  onOpenShort: (code: string) => void;
}

type LinkMode = 'short' | 'instant';
type SavingPreset = '40-60' | '40-70' | '50-70';

type ScriptTab =
  | 'adCostSaving'
  | 'adCostPhoneSms'
  | 'adCostFollowUp'
  | 'naverMessenger'
  | 'phoneThenSms'
  | 'instagramDm'
  | 'kakaoOrEmail'
  | 'followUpDay3'
  | 'followUpDay6';

const SAVING_PRESETS: Record<SavingPreset, { label: string; min: number; max: number }> = {
  '40-60': { label: '40~60%', min: 40, max: 60 },
  '40-70': { label: '40~70%', min: 40, max: 70 },
  '50-70': { label: '50~70%', min: 50, max: 70 },
};

const TRACK1_TABS: { key: ScriptTab; label: string }[] = [
  { key: 'naverMessenger', label: '톡톡·카톡·당근' },
  { key: 'phoneThenSms', label: '15초통화+문자' },
  { key: 'instagramDm', label: '인스타 DM' },
  { key: 'kakaoOrEmail', label: '이메일 제안' },
  { key: 'followUpDay3', label: 'Day 3' },
  { key: 'followUpDay6', label: 'Day 6' },
];

const TRACK2_TABS: { key: ScriptTab; label: string }[] = [
  { key: 'adCostSaving', label: '절감 진단 톡톡·DM' },
  { key: 'adCostPhoneSms', label: '15초통화+문자' },
  { key: 'adCostFollowUp', label: 'Day 3 재안내' },
];

export function ProspectBuilder({ onGoHome, onOpenPreview, onOpenShort }: ProspectBuilderProps) {
  const agency = getAgencyConfig();
  const [track, setTrack] = useState<OutreachTrack>('track2');
  const [industry, setIndustry] = useState<IndustryKey>('interior');
  const [businessName, setBusinessName] = useState('한강 디자인 스튜디오');
  const [region, setRegion] = useState('서울 마포구');
  const [slugInput, setSlugInput] = useState('hangang-design');
  const [phone, setPhone] = useState('02-333-0199');
  const [kakaoUrl, setKakaoUrl] = useState('');
  const [naverMapUrl, setNaverMapUrl] = useState('');
  const [customHeadline, setCustomHeadline] = useState('');
  const [issuesText, setIssuesText] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [monthlyAdSpend, setMonthlyAdSpend] = useState(100);
  const [savingPreset, setSavingPreset] = useState<SavingPreset>('40-70');
  const [linkMode, setLinkMode] = useState<LinkMode>('short');
  const [scriptTab, setScriptTab] = useState<ScriptTab>('adCostSaving');
  const [toast, setToast] = useState('');

  const customIssues = useMemo(() => {
    const raw = issuesText.trim();
    if (!raw) return [];
    const parts = raw.includes('\n') ? raw.split(/\r?\n/) : raw.split(/(?<!\d),|,(?!\d)/);
    return parts.map((s) => s.trim()).filter(Boolean);
  }, [issuesText]);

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
        customIssues,
      }),
    [businessName, customHeadline, customIssues, industry, kakaoUrl, naverMapUrl, phone, region, slugInput],
  );

  const compactHash = useMemo(
    () =>
      encodeCompactPreview({
        slug: prospect.slug,
        industry,
        businessName,
        region,
        phone,
        kakaoUrl,
        naverMapUrl,
        customHeadline,
        customIssues,
      }),
    [businessName, customHeadline, customIssues, industry, kakaoUrl, naverMapUrl, phone, prospect.slug, region],
  );
  const shortCode = useMemo(
    () => computeShortCode(industry, businessName, region),
    [businessName, industry, region],
  );
  const isShortRegistered = hasShortLink(shortCode);
  const shortUrl = `${agency.siteUrl}/${shortCode}`;
  const instantUrl = `${agency.siteUrl}/${compactHash}`;
  const shareUrl = linkMode === 'short' ? shortUrl : instantUrl;
  const activeSaving = SAVING_PRESETS[savingPreset];

  const scripts = useMemo(
    () =>
      generateOutreachBundle(prospect, shareUrl, agency, {
        monthlyAdSpendManwon: monthlyAdSpend,
        savingMinPct: activeSaving.min,
        savingMaxPct: activeSaving.max,
        searchKeyword: searchKeyword.trim() || undefined,
      }),
    [activeSaving.max, activeSaving.min, agency, monthlyAdSpend, prospect, searchKeyword, shareUrl],
  );

  const shortSnippet = useMemo(
    () =>
      formatShortLinkSnippet(shortCode, {
        industry,
        businessName,
        region,
        phone,
        kakaoUrl,
        naverMapUrl,
        customHeadline,
        customIssues,
        defaultAdSpendManwon: monthlyAdSpend,
        searchKeyword: searchKeyword.trim() || undefined,
        track,
      }),
    [
      businessName,
      customHeadline,
      customIssues,
      industry,
      kakaoUrl,
      monthlyAdSpend,
      naverMapUrl,
      phone,
      region,
      searchKeyword,
      shortCode,
      track,
    ],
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

  const handleOpenActivePreview = () => {
    if (linkMode === 'short' && isShortRegistered) {
      onOpenShort(shortCode);
      return;
    }
    onOpenPreview(prospect, compactHash);
  };

  const handleTrackChange = (next: OutreachTrack) => {
    setTrack(next);
    setScriptTab(next === 'track1' ? 'naverMessenger' : 'adCostSaving');
  };

  const handleLoadRegistered = (code: string) => {
    const found = REGISTERED_SHORT_LINKS.find((item) => item.code === code);
    if (!found) return;
    const { entry } = found;
    if (entry.track) {
      setTrack(entry.track);
      setScriptTab(entry.track === 'track1' ? 'naverMessenger' : 'adCostSaving');
    }
    setIndustry(entry.industry);
    setBusinessName(entry.businessName);
    setRegion(entry.region);
    setSlugInput(code);
    setPhone(entry.phone || '');
    setKakaoUrl(entry.kakaoUrl || '');
    setNaverMapUrl(entry.naverMapUrl || '');
    setCustomHeadline(entry.customHeadline || '');
    setIssuesText((entry.customIssues ?? []).join('\n'));
    setSearchKeyword(entry.searchKeyword || '');
    setMonthlyAdSpend(entry.defaultAdSpendManwon ?? 100);
    setLinkMode('short');
    showNotice(`${entry.businessName} (/${code}) 설정을 불러왔습니다.`);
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

  const activeTabs = track === 'track1' ? TRACK1_TABS : TRACK2_TABS;
  const trackTargets = REGISTERED_SHORT_LINKS.filter(({ entry }) => entry.track === track && !entry.isSample);
  const sampleTargets =
    track === 'track1' ? REGISTERED_SHORT_LINKS.filter(({ entry }) => entry.isSample) : [];

  const smsDigits = phone.replace(/[^0-9+]/g, '');
  const smsMessage =
    scriptTab === 'adCostPhoneSms'
      ? `안녕하세요, ${prospect.businessName} 대표님! 방금 통화드린 ${agency.agencyName}입니다. 광고비 절감 무료 진단용 전용 시안 링크 공유드립니다.\n${shareUrl}`
      : `안녕하세요, ${prospect.businessName} 대표님! 방금 통화드린 ${agency.agencyName}입니다. 무료 리뉴얼 시안 링크 공유드립니다.\n${shareUrl}`;
  const smsHref = /\d/.test(smsDigits)
    ? `sms:${smsDigits}?body=${encodeURIComponent(smsMessage)}`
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
            onClick={handleOpenActivePreview}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-[#090B10] hover:brightness-110"
          >
            <span>시안 열기</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* 2-Track Switcher */}
        <div
          className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:col-span-2"
          role="group"
          aria-label="영업 트랙 선택"
        >
          <button
            type="button"
            aria-pressed={track === 'track1'}
            onClick={() => handleTrackChange('track1')}
            className={`min-w-0 rounded-2xl border px-4 py-3.5 text-left transition ${
              track === 'track1'
                ? 'border-sky-400 bg-sky-500/15 text-sky-100 ring-1 ring-sky-400/40'
                : 'border-white/10 bg-[#111622] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <p className="text-sm font-extrabold">트랙 1 · 광고 미집행 업체</p>
            <p className="mt-0.5 text-xs opacity-80">홈피 제작 + 네이버 광고 초기 세팅 · ₩49~69만</p>
          </button>
          <button
            type="button"
            aria-pressed={track === 'track2'}
            onClick={() => handleTrackChange('track2')}
            className={`min-w-0 rounded-2xl border px-4 py-3.5 text-left transition ${
              track === 'track2'
                ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100 ring-1 ring-emerald-400/40'
                : 'border-white/10 bg-[#111622] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <p className="text-sm font-extrabold">트랙 2 · 기존 광고주 (최적화)</p>
            <p className="mt-0.5 text-xs opacity-80">광고비 40~70% 절감 진단 + 전환 랜딩 · ₩69~99만</p>
          </button>
        </div>

        {/* Form */}
        <section className="min-w-0 space-y-4 rounded-2xl border border-white/[0.08] bg-[#111622] p-5">
          <h1 className="text-lg font-extrabold text-white">타깃 업체 정보 입력</h1>

          {(trackTargets.length > 0 || sampleTargets.length > 0) && (
            <div className="space-y-1.5 rounded-xl border border-white/[0.08] bg-[#0B1019] p-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="text-[11px] font-bold text-slate-200">
                  {track === 'track1'
                    ? `트랙 1 타깃 (${trackTargets.length}곳)`
                    : `트랙 2 타깃 (${trackTargets.length}곳)`}
                </p>
                <span className="text-[10px] text-slate-400">8자 실전 시안 빠른 불러오기</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {trackTargets.map(({ code, entry }) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLoadRegistered(code)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                      shortCode === code
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span>{entry.businessName}</span>
                    <span className="ml-1 font-mono text-[10px] opacity-75">/{code}</span>
                  </button>
                ))}
                {sampleTargets.map(({ code, entry }) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLoadRegistered(code)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                      shortCode === code
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="mr-1 rounded bg-white/10 px-1 py-0.5 text-[9px] text-sky-200">샘플</span>
                    <span>{entry.businessName}</span>
                    <span className="ml-1 font-mono text-[10px] opacity-75">/{code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {INDUSTRY_LIST.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setIndustry(item.key);
                  setSearchKeyword('');
                }}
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
                onChange={(e) => {
                  setRegion(e.target.value);
                  setSearchKeyword('');
                }}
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

          <div className="grid gap-3 sm:grid-cols-2">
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
              <span className="text-[11px] font-semibold text-slate-400">검색 키워드 (비우면 업종·지역 자동)</span>
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="예: 서울 철거"
                className="factory-input"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-slate-400">
              발견한 기존 사이트 문제점 (줄바꿈 또는 쉼표 구분)
            </span>
            <textarea
              rows={3}
              value={issuesText}
              onChange={(e) => setIssuesText(e.target.value)}
              placeholder="비우면 선택한 업종의 기본 개선 포인트 3가지가 자동 적용됩니다 (직접 입력 시 줄바꿈/쉼표 구분)"
              className="factory-input resize-none"
            />
          </label>

          <div className="grid gap-2 pt-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={handleOpenActivePreview}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-xs font-extrabold text-[#090B10] hover:brightness-110"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>미리보기 열기</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy(shareUrl, '시안 공유 링크를 복사했습니다.')}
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
            <div className="flex flex-wrap items-center gap-1.5">
              {(scriptTab === 'phoneThenSms' || scriptTab === 'adCostPhoneSms') && smsHref && (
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

          <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#0B1019] p-2">
            <div className="grid min-w-0 grid-cols-2 gap-1" role="group" aria-label="공유 링크 형식">
              <button
                type="button"
                aria-pressed={linkMode === 'short'}
                onClick={() => setLinkMode('short')}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                  linkMode === 'short'
                    ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                8자 단축 링크 (/{shortCode})
              </button>
              <button
                type="button"
                aria-pressed={linkMode === 'instant'}
                onClick={() => setLinkMode('instant')}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                  linkMode === 'instant'
                    ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                미배포 임시 링크 (#p=)
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold text-slate-400">
                  {shareUrl.length}자
                </span>
                {linkMode === 'short' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isShortRegistered
                        ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
                        : 'bg-amber-500/15 text-amber-200 ring-1 ring-amber-400/30'
                    }`}
                  >
                    {isShortRegistered ? '등록됨 · 바로 열림' : '미등록 · 8자 등록 필요'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(shortSnippet, `/${shortCode} 단축 링크 JSON 항목을 복사했습니다.`)
                }
                className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-bold text-slate-200 hover:bg-white/10"
              >
                <Copy className="h-3 w-3" />
                <span>8자 JSON 복사</span>
              </button>
            </div>
          </div>

          {track === 'track2' && (
            <div className="grid gap-2 rounded-xl border border-white/[0.08] bg-[#0B1019] p-2.5 sm:grid-cols-2">
              <label className="block min-w-0 space-y-1">
                <span className="text-[10px] font-semibold text-slate-400">추정 월 광고비 (만 원)</span>
                <input
                  type="number"
                  min={10}
                  max={5000}
                  step={10}
                  value={monthlyAdSpend}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setMonthlyAdSpend(Number.isFinite(next) ? next : 100);
                  }}
                  className="factory-input py-1.5 text-xs"
                />
              </label>
              <div className="min-w-0 space-y-1">
                <span className="block text-[10px] font-semibold text-slate-400">예상 절감 폭</span>
                <div className="grid grid-cols-3 gap-1" role="group" aria-label="예상 절감 폭">
                  {(Object.keys(SAVING_PRESETS) as SavingPreset[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={savingPreset === key}
                      onClick={() => setSavingPreset(key)}
                      className={`rounded-lg py-1.5 text-[10px] font-bold transition ${
                        savingPreset === key
                          ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                          : 'border border-white/10 bg-[#111622] text-slate-400 hover:text-white'
                      }`}
                    >
                      {SAVING_PRESETS[key].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#0B1019] p-1 sm:grid-cols-3">
            {activeTabs.map((tab) => (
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
            <strong>8자 단축 주소 등록 팁:</strong> 위 <code className="font-mono">8자 JSON 복사</code> 내용을{' '}
            <code className="font-mono">src/data/shortLinks.json</code>에 추가해 배포하면{' '}
            <code className="font-mono">/{shortCode}</code> 짧은 주소(총 {shortUrl.length}자)로 즉시 열립니다.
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
