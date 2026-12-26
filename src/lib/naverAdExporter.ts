import type { NaverAdModel, SublinkCrop } from '../data/naverAdPresets';
import { photoUrl } from './photos';

export function computeSquareCropRect(
  imgW: number,
  imgH: number,
  crop: SublinkCrop,
): { sx: number; sy: number; size: number } {
  const size = Math.min(imgW, imgH);
  if (imgW > imgH) {
    const sx =
      crop === 'left'
        ? 0
        : crop === 'right'
          ? imgW - size
          : Math.floor((imgW - size) / 2);
    return { sx, sy: 0, size };
  }
  const sy =
    crop === 'left'
      ? 0
      : crop === 'right'
        ? imgH - size
        : Math.floor((imgH - size) / 2);
  return { sx: 0, sy, size };
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to create PNG blob'));
      },
      'image/png',
    );
  });
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function wrapTextLines(
  measureText: (s: string) => number,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';
  let idx = 0;

  while (idx < chars.length) {
    const ch = chars[idx]!;
    const next = current + ch;
    if (measureText(next) <= maxWidth) {
      current = next;
      idx += 1;
    } else if (current.length > 0) {
      lines.push(current.trimEnd());
      current = ch === ' ' ? '' : ch;
      idx += 1;
      if (lines.length === maxLines) {
        break;
      }
    } else {
      lines.push(ch);
      idx += 1;
      if (lines.length === maxLines) {
        break;
      }
    }
  }

  if (lines.length < maxLines && current.trim()) {
    lines.push(current.trimEnd());
    current = '';
  }

  const remaining = chars.slice(idx).join('').trim();
  const hasOverflow = remaining.length > 0 || current.trim().length > 0;
  if (hasOverflow && lines.length === maxLines) {
    const arr = Array.from(lines[maxLines - 1]!);
    while (arr.length > 0 && measureText(`${arr.join('').trimEnd()}…`) > maxWidth) {
      arr.pop();
    }
    lines[maxLines - 1] = `${arr.join('').trimEnd()}…`;
  }

  return lines;
}

export async function exportSingleSublinkPng(
  model: NaverAdModel,
  index: 0 | 1 | 2,
  slug: string,
): Promise<string> {
  const slot = model.sublinks[index];
  const img = await loadImage(photoUrl(slot.photo));
  const { sx, sy, size } = computeSquareCropRect(img.naturalWidth, img.naturalHeight, slot.crop);

  const canvas = document.createElement('canvas');
  canvas.width = 214;
  canvas.height = 214;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Pure 214x214 photographic crop with zero text, zero borders, and zero logos per Naver ad guidelines.
  ctx.drawImage(img, sx, sy, size, size, 0, 0, 214, 214);
  const blob = await canvasToBlob(canvas);
  const filename = `${slug}-naver-214-${index + 1}.png`;
  triggerDownload(blob, filename);
  return filename;
}

export async function exportNaverSublinkPngs(
  model: NaverAdModel,
  slug: string,
): Promise<string[]> {
  const results: string[] = [];
  for (const idx of [0, 1, 2] as const) {
    const file = await exportSingleSublinkPng(model, idx, slug);
    results.push(file);
    if (idx < 2) {
      await new Promise((r) => window.setTimeout(r, 180));
    }
  }
  return results;
}

export async function exportNaverAdPreviewPng(
  model: NaverAdModel,
  slug: string,
): Promise<string> {
  const W = 920;
  const H = 416;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');
  ctx.scale(scale, scale);

  const fontStack = '"Pretendard Variable", "Pretendard", "Malgun Gothic", sans-serif';

  // Outer backdrop
  ctx.fillStyle = '#F4F6F8';
  ctx.fillRect(0, 0, W, H);

  // Top Naver-style search bar
  roundRectPath(ctx, 28, 22, W - 56, 54, 27);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#03C75A';
  ctx.stroke();

  ctx.font = `900 22px ${fontStack}`;
  ctx.fillStyle = '#03C75A';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', 52, 50);

  const measure = (s: string) => ctx.measureText(s).width;

  ctx.font = `700 18px ${fontStack}`;
  ctx.fillStyle = '#111827';
  const clampedQuery = wrapTextLines(measure, model.searchQuery, W - 180, 1)[0] ?? model.searchQuery;
  ctx.fillText(clampedQuery, 88, 50);

  // Search magnifier glyph
  ctx.strokeStyle = '#03C75A';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(W - 60, 47, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(W - 54, 53);
  ctx.lineTo(W - 47, 60);
  ctx.stroke();

  // Main Powerlink white card
  const cardX = 28;
  const cardY = 96;
  const cardW = W - 56;
  const cardH = 274;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 14);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#E5E7EB';
  ctx.stroke();

  // Card header
  ctx.font = `700 15px ${fontStack}`;
  ctx.fillStyle = '#111827';
  ctx.textBaseline = 'top';
  const compactQuery = model.searchQuery.replace(/\s+/g, '');
  ctx.fillText(`${compactQuery} 관련 광고`, cardX + 26, cardY + 20);

  ctx.font = `500 12px ${fontStack}`;
  ctx.fillStyle = '#6B7280';
  ctx.textAlign = 'right';
  ctx.fillText('등록 안내', cardX + cardW - 26, cardY + 22);
  ctx.textAlign = 'left';

  // Header divider
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(cardX + 26, cardY + 50, cardW - 52, 1);

  // Left ad content column
  const contentX = cardX + 26;
  const contentY = cardY + 68;
  const leftColW = model.imageSublinkAllowed ? 426 : cardW - 52;

  // Circular badge icon
  ctx.beginPath();
  ctx.arc(contentX + 18, contentY + 18, 18, 0, Math.PI * 2);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.font = `800 14px ${fontStack}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const initialChar = Array.from(model.businessName.trim())[0] ?? 'N';
  ctx.fillText(initialChar, contentX + 18, contentY + 19);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  // Business name + 광고 badge
  ctx.font = `700 14px ${fontStack}`;
  ctx.fillStyle = '#111827';
  const clampedBizName =
    wrapTextLines(measure, model.businessName, Math.max(120, leftColW - 104), 1)[0] ??
    model.businessName;
  ctx.fillText(clampedBizName, contentX + 46, contentY + 2);
  const nameW = ctx.measureText(clampedBizName).width;

  roundRectPath(ctx, contentX + 54 + nameW, contentY + 2, 34, 18, 4);
  ctx.fillStyle = '#F3F4F6';
  ctx.fill();
  ctx.strokeStyle = '#D1D5DB';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.font = `600 10px ${fontStack}`;
  ctx.fillStyle = '#4B5563';
  ctx.textAlign = 'center';
  ctx.fillText('광고', contentX + 54 + nameW + 17, contentY + 6);
  ctx.textAlign = 'left';

  ctx.font = `500 12px ${fontStack}`;
  ctx.fillStyle = '#6B7280';
  ctx.fillText(model.displayDomain, contentX + 46, contentY + 22);

  // Blue Powerlink headline
  ctx.font = `700 17px ${fontStack}`;
  ctx.fillStyle = '#0068C3';
  const headlineLines = wrapTextLines(measure, model.headline, leftColW, 1);
  ctx.fillText(headlineLines[0] ?? model.headline, contentX, contentY + 54);

  // 2-line description
  ctx.font = `400 13.5px ${fontStack}`;
  ctx.fillStyle = '#374151';
  const descLines = wrapTextLines(measure, model.description, leftColW, 2);
  descLines.forEach((line, i) => {
    ctx.fillText(line, contentX, contentY + 84 + i * 21);
  });

  // Callout pill
  const calloutY = contentY + 136;
  ctx.font = `600 12.5px ${fontStack}`;
  const rawPillText = `📢  ${model.callout}`;
  const pillText =
    wrapTextLines(measure, rawPillText, Math.max(120, leftColW - 44), 1)[0] ?? rawPillText;
  const pillW = Math.min(leftColW, ctx.measureText(pillText).width + 42);
  roundRectPath(ctx, contentX, calloutY, pillW, 38, 8);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#1F2937';
  ctx.textBaseline = 'middle';
  ctx.fillText(pillText, contentX + 14, calloutY + 19);
  ctx.fillStyle = '#9CA3AF';
  ctx.textAlign = 'right';
  ctx.fillText('>', contentX + pillW - 14, calloutY + 19);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  if (model.imageSublinkAllowed) {
    // Load and draw 3 real square-cropped photos
    const loadedImgs = await Promise.all(
      model.sublinks.map((s) => loadImage(photoUrl(s.photo))),
    );
    const thumbSize = 112;
    const gap = 12;
    const startX = cardX + cardW - 26 - (thumbSize * 3 + gap * 2);
    const thumbY = contentY + 10;

    model.sublinks.forEach((slot, idx) => {
      const img = loadedImgs[idx]!;
      const tx = startX + idx * (thumbSize + gap);
      const { sx, sy, size } = computeSquareCropRect(
        img.naturalWidth,
        img.naturalHeight,
        slot.crop,
      );

      ctx.save();
      roundRectPath(ctx, tx, thumbY, thumbSize, thumbSize, 10);
      ctx.clip();
      ctx.drawImage(img, sx, sy, size, size, tx, thumbY, thumbSize, thumbSize);
      ctx.restore();

      ctx.font = `600 13px ${fontStack}`;
      ctx.fillStyle = '#1F2937';
      ctx.textAlign = 'center';
      ctx.fillText(slot.label, tx + thumbSize / 2, thumbY + thumbSize + 10);
      ctx.textAlign = 'left';
    });
  } else {
    // Policy-accurate text-only sublink row for medical clinics
    const linkY = contentY + 186;
    ctx.font = `600 12.5px ${fontStack}`;
    ctx.fillStyle = '#0068C3';
    const joined = model.sublinks.map((s) => s.label).join('   ·   ');
    ctx.fillText(joined, contentX, linkY);
  }

  // Subtle disclaimer footer
  ctx.font = `500 11px ${fontStack}`;
  ctx.fillStyle = '#6B7280';
  ctx.textAlign = 'center';
  ctx.fillText(
    '※ 네이버 파워링크 + 모바일 홈페이지 연동 시 노출 예시 시안 (광고비 별도 · 사장님 본인 계정 직접 충전)',
    W / 2,
    H - 26,
  );
  ctx.textAlign = 'left';

  const blob = await canvasToBlob(canvas);
  const filename = `${slug}-naver-ad-preview.png`;
  triggerDownload(blob, filename);
  return filename;
}
