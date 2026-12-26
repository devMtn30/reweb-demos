import { describe, expect, it } from 'vitest';
import { INDUSTRY_LIST } from '../data/industries';
import { buildNaverAdModel, NAVER_AD_PRESETS } from '../data/naverAdPresets';
import { computeSquareCropRect } from '../lib/naverAdExporter';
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
});
