import { describe, expect, it } from 'vitest';
import { INDUSTRY_LIST } from '../data/industries';
import { buildNaverAdModel, NAVER_AD_PRESETS } from '../data/naverAdPresets';
import { computeSquareCropRect, wrapTextLines } from '../lib/naverAdExporter';
import { CLIENT_PROSPECTS } from '../data/registry';

describe('naverAdPresets & exporter crop math', () => {
  it('covers all 13 industries with valid <=6 char unique labels and safe WebP filenames', () => {
    expect(Object.keys(NAVER_AD_PRESETS)).toHaveLength(INDUSTRY_LIST.length);

    for (const industry of INDUSTRY_LIST) {
      const preset = NAVER_AD_PRESETS[industry.key];
      expect(preset).toBeDefined();
      expect(preset.sublinks).toHaveLength(3);

      const labelSet = new Set<string>();
      for (const slot of preset.sublinks) {
        const len = Array.from(slot.label).length;
        expect(len).toBeGreaterThanOrEqual(1);
        expect(len).toBeLessThanOrEqual(6);
        labelSet.add(slot.label);
        expect(slot.photo).toMatch(/^[a-z0-9-]+\.webp$/);
      }
      expect(labelSet.size).toBe(3);

      if (industry.key === 'clinic-b2b') {
        expect(preset.imageSublinkAllowed).toBe(false);
        expect(preset.restrictionNote).toBeTruthy();
      } else {
        expect(preset.imageSublinkAllowed).toBe(true);
      }
    }
  });

  it('clamps custom override labels to 6 characters', () => {
    const demo = CLIENT_PROSPECTS.find((p) => p.industry === 'demolition')!;
    const model = buildNaverAdModel(demo, {
      searchQuery: '강남 철거',
      labels: ['무료방문견적초과', '직영철거', '원상복구'],
    });
    expect(Array.from(model.sublinks[0].label).length).toBeLessThanOrEqual(6);
    expect(model.searchQuery).toBe('강남 철거');
  });

  it('computes safe square crop rects for landscape and portrait dimensions', () => {
    for (const crop of ['left', 'center', 'right'] as const) {
      const land = computeSquareCropRect(1344, 756, crop);
      expect(land.size).toBe(756);
      expect(land.sx).toBeGreaterThanOrEqual(0);
      expect(land.sy).toBe(0);
      expect(land.sx + land.size).toBeLessThanOrEqual(1344);

      const port = computeSquareCropRect(600, 900, crop);
      expect(port.size).toBe(600);
      expect(port.sx).toBe(0);
      expect(port.sy).toBeGreaterThanOrEqual(0);
      expect(port.sy + port.size).toBeLessThanOrEqual(900);
    }
  });

  it('wraps text accurately without false ellipsis and handles surrogate pairs safely', () => {
    const measure10 = (s: string) => Array.from(s).length * 10;

    // Non-overflow 1 line
    expect(wrapTextLines(measure10, '짧은제목', 426, 1)).toEqual(['짧은제목']);

    // Exact-fit 2 lines (20 chars at 10px each, maxWidth=100, maxLines=2)
    expect(wrapTextLines(measure10, '가나다라마바사아자차카타파하가나다라마바', 100, 2)).toEqual([
      '가나다라마바사아자차',
      '카타파하가나다라마바',
    ]);

    // Overflow 1 line & 2 lines
    const over1 = wrapTextLines(measure10, '가나다라마바사아자차', 60, 1);
    expect(over1).toHaveLength(1);
    expect(over1[0]!.endsWith('…')).toBe(true);
    expect(measure10(over1[0]!)).toBeLessThanOrEqual(60);

    const over2 = wrapTextLines(measure10, '가나다라마바사아자차카타파하가나다라마바사', 100, 2);
    expect(over2).toHaveLength(2);
    expect(over2[1]!.endsWith('…')).toBe(true);
    expect(measure10(over2[1]!)).toBeLessThanOrEqual(100);

    // Surrogate-pair emojis stay intact (no lone surrogates)
    const emojiLines = wrapTextLines(measure10, '😀😀😀😀😀😀😀', 40, 1);
    expect(emojiLines).toHaveLength(1);
    expect(emojiLines[0]!.endsWith('…')).toBe(true);
    expect(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(emojiLines[0]!)).toBe(false);
  });
});
