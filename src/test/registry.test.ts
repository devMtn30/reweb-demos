import { describe, expect, it } from 'vitest';
import { CLIENT_PROSPECTS, getProspectBySlug } from '../data/registry';

describe('client prospect registry', () => {
  it('loads all 13 flagship and field industry demos with complete required fields', () => {
    expect(CLIENT_PROSPECTS).toHaveLength(13);
    const industries = new Set(CLIENT_PROSPECTS.map((p) => p.industry));
    expect(industries).toEqual(
      new Set([
        'interior',
        'tax-legal',
        'fitness',
        'academy',
        'clinic-b2b',
        'demolition',
        'scrap-metal',
        'plumbing-leak',
        'waste-disposal',
        'moving-cargo',
        'aircon-hvac',
        'waterproofing-exterior',
        'signage-exterior',
      ]),
    );
    for (const p of CLIENT_PROSPECTS) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      expect(p.businessName.length).toBeGreaterThan(0);
      expect(p.detectedIssues.length).toBeGreaterThanOrEqual(3);
      expect(p.services.length).toBeGreaterThanOrEqual(3);
      expect(getProspectBySlug(p.slug)?.businessName).toBe(p.businessName);
    }
  });
});
