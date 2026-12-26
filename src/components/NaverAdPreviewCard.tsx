import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Download, ImageDown, Megaphone, Search } from 'lucide-react';
import {
  buildNaverAdModel,
  clampSublinkLabel,
  extractShortRegion,
  NAVER_AD_PRESETS,
} from '../data/naverAdPresets';
import {
  exportNaverAdPreviewPng,
  exportNaverSublinkPngs,
  exportSingleSublinkPng,
} from '../lib/naverAdExporter';
import { photoUrl } from '../lib/photos';
import type { ProspectConfig } from '../types/prospect';

interface NaverAdPreviewCardProps {
  prospect: ProspectConfig;
  onNotify: (msg: string) => void;
}

export function NaverAdPreviewCard({ prospect, onNotify }: NaverAdPreviewCardProps) {
  const preset = NAVER_AD_PRESETS[prospect.industry];
  const defaultQuery = `${extractShortRegion(prospect.region)} ${preset.keywordSuffix}`.trim();

  const [searchQuery, setSearchQuery] = useState(defaultQuery);
  const [labels, setLabels] = useState<[string, string, string]>([
    preset.sublinks[0].label,
    preset.sublinks[1].label,
    preset.sublinks[2].label,
  ]);
  const [busyPreview, setBusyPreview] = useState(false);
  const [busySublinks, setBusySublinks] = useState(false);

  useEffect(() => {
    const nextPreset = NAVER_AD_PRESETS[prospect.industry];
    setLabels([
      nextPreset.sublinks[0].label,
      nextPreset.sublinks[1].label,
      nextPreset.sublinks[2].label,
    ]);
  }, [prospect.industry]);

  useEffect(() => {
    const nextPreset = NAVER_AD_PRESETS[prospect.industry];
    setSearchQuery(`${extractShortRegion(prospect.region)} ${nextPreset.keywordSuffix}`.trim());
  }, [prospect.industry, prospect.region]);

  const model = useMemo(
    () => buildNaverAdModel(prospect, { searchQuery, labels }),
    [labels, prospect, searchQuery],
  );

  const hasDuplicateLabel = useMemo(() => {
    const trimmed = labels.map((l) => l.trim()).filter(Boolean);
    return new Set(trimmed).size !== trimmed.length;
  }, [labels]);

  const updateLabel = (index: 0 | 1 | 2, value: string) => {
    const clamped = clampSublinkLabel(value);
    setLabels((prev) => {
      const next: [string, string, string] = [prev[0], prev[1], prev[2]];
      next[index] = clamped;
      return next;
    });
  };

  const handleExportPreview = async () => {
    setBusyPreview(true);
    try {
      const filename = await exportNaverAdPreviewPng(model, prospect.slug);
      onNotify(`${filename} 시안을 저장했습니다. 메신저에 첨부해 보세요.`);
    } catch {
      onNotify('시안 PNG 저장 중 오류가 발생했습니다.');
    } finally {
      setBusyPreview(false);
    }
  };

  const handleExportAllSublinks = async () => {
    if (!model.imageSublinkAllowed) return;
    setBusySublinks(true);
    try {
      await exportNaverSublinkPngs(model, prospect.slug);
      onNotify('네이버 등록용 214×214 실사 3장을 저장했습니다.');
    } catch {
      onNotify('214×214 이미지 저장 중 오류가 발생했습니다.');
    } finally {
      setBusySublinks(false);
    }
  };

  const handleExportSingle = async (idx: 0 | 1 | 2) => {
    if (!model.imageSublinkAllowed) return;
    try {
      const filename = await exportSingleSublinkPng(model, idx, prospect.slug);
      onNotify(`${filename} (214×214px) 저장 완료`);
    } catch {
      onNotify('이미지 저장 중 오류가 발생했습니다.');
    }
  };

  const compactQuery = model.searchQuery.replace(/\s+/g, '');
  const initialChar = Array.from(model.businessName.trim())[0] ?? 'N';

  return (
    <section
      id="naver-ad-simulator"
      className="min-w-0 space-y-4 rounded-2xl border border-white/[0.08] bg-[#111622] p-5 lg:col-span-2"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-extrabold text-white">
              네이버 최상단 파워링크 · 이미지형 서브링크 미리보기
            </h2>
            {model.imageSublinkAllowed ? (
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                214×214 · 6자 규격
              </span>
            ) : (
              <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                병·의원 텍스트 전용
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {model.imageSublinkAllowed
              ? '메신저에 첨부할 검색 노출 예시 PNG와 실제 네이버 광고 등록용 214×214px 실사 3장을 즉시 뽑습니다.'
              : '병·의원 네이버 정책에 맞춘 텍스트 파워링크 노출 예시 PNG를 메신저 첨부용으로 즉시 뽑습니다.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busyPreview}
            onClick={handleExportPreview}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2.5 text-xs font-extrabold text-[#090B10] transition hover:brightness-110 disabled:opacity-60"
          >
            <ImageDown className="h-3.5 w-3.5" />
            <span>{busyPreview ? '생성 중...' : '메신저용 시안 PNG 저장'}</span>
          </button>

          {model.imageSublinkAllowed && (
            <button
              type="button"
              disabled={busySublinks}
              onClick={handleExportAllSublinks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10 disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{busySublinks ? '저장 중...' : '214×214 3장 저장'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline quick-edit controls */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <label className="block min-w-0 space-y-1">
          <span className="text-[11px] font-semibold text-slate-400">검색 키워드</span>
          <input
            type="text"
            aria-label="네이버 검색 키워드"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="factory-input"
          />
        </label>
        {([0, 1, 2] as const).map((idx) => (
          <label key={idx} className="block min-w-0 space-y-1">
            <span className="text-[11px] font-semibold text-slate-400">
              서브링크 #{idx + 1} (최대 6자)
            </span>
            <input
              type="text"
              aria-label={`서브링크 ${idx + 1} 라벨`}
              maxLength={6}
              value={labels[idx]}
              onChange={(e) => updateLabel(idx, e.target.value)}
              className="factory-input"
            />
          </label>
        ))}
      </div>

      {hasDuplicateLabel && (
        <p className="flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>네이버 심사 기준상 3개 서브링크 이름은 서로 중복될 수 없습니다.</span>
        </p>
      )}

      {!model.imageSublinkAllowed && model.restrictionNote && (
        <p className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>{model.restrictionNote}</span>
        </p>
      )}

      {/* Scoped Light-Mode Naver Search Preview */}
      <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6F8] p-3 text-[#111827] sm:p-5">
        {/* Search Bar */}
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-full border-2 border-[#03C75A] bg-white px-4 py-2 shadow-sm">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="shrink-0 text-lg font-black leading-none text-[#03C75A]">N</span>
            <span className="truncate text-sm font-bold text-[#111827] sm:text-base">
              {model.searchQuery}
            </span>
          </div>
          <Search className="h-4 w-4 shrink-0 text-[#03C75A]" />
        </div>

        {/* Powerlink Card */}
        <div className="mx-auto mt-3 max-w-4xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span className="truncate text-xs font-bold text-slate-900 sm:text-sm">
              {compactQuery} 관련 광고
            </span>
            <span className="shrink-0 text-[11px] font-medium text-slate-500">등록 안내</span>
          </div>

          <div
            className={`mt-3.5 flex min-w-0 flex-col gap-4 ${
              model.imageSublinkAllowed ? 'md:flex-row md:items-start md:justify-between' : ''
            }`}
          >
            {/* Left copy column */}
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold text-white">
                  {initialChar}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-xs font-bold text-slate-900">
                      {model.businessName}
                    </span>
                    <span className="rounded border border-slate-200 bg-slate-100 px-1 py-0.5 text-[10px] font-semibold leading-none text-slate-600">
                      광고
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-slate-500">{model.displayDomain}</p>
                </div>
              </div>

              <p className="text-sm font-bold leading-snug text-[#0068C3] sm:text-[15px]">
                {model.headline}
              </p>
              <p className="text-xs leading-relaxed text-slate-700">{model.description}</p>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-800">
                <span className="flex min-w-0 items-center gap-1.5">
                  <Megaphone className="h-3.5 w-3.5 shrink-0 text-[#0369A1]" />
                  <span className="truncate">{model.callout}</span>
                </span>
                <span className="shrink-0 text-slate-400">&gt;</span>
              </div>

              {!model.imageSublinkAllowed && (
                <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-[#0068C3]">
                  {model.sublinks.map((s, idx) => (
                    <span key={`${s.label}-${idx}`}>{s.label}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Right 3-image sublink grid */}
            {model.imageSublinkAllowed && (
              <div className="grid shrink-0 grid-cols-3 gap-2 md:w-[330px]">
                {([0, 1, 2] as const).map((idx) => {
                  const slot = model.sublinks[idx];
                  const objPos =
                    slot.crop === 'left'
                      ? 'object-left'
                      : slot.crop === 'right'
                        ? 'object-right'
                        : 'object-center';
                  return (
                    <div key={idx} className="flex min-w-0 flex-col items-center gap-1.5">
                      <div className="aspect-square w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                        <img
                          src={photoUrl(slot.photo)}
                          alt={slot.label}
                          className={`h-full w-full object-cover ${objPos}`}
                        />
                      </div>
                      <span className="w-full truncate text-center text-[11px] font-semibold text-slate-800">
                        {slot.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleExportSingle(idx)}
                        className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 transition hover:border-slate-500 hover:bg-slate-50"
                      >
                        214px #{idx + 1}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <p className="mt-2.5 text-center text-[10px] text-slate-500">
          ※ 네이버 파워링크 + 모바일 홈페이지 연동 시 노출 예시 시안 (광고비 별도 · 사장님 본인 계정 직접 충전 · 순위 보장 아님)
        </p>
      </div>
    </section>
  );
}
