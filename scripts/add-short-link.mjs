import fs from 'node:fs';
import path from 'node:path';

const INDUSTRY_PREFIX = new Map([
  ['interior', 'in'],
  ['tax-legal', 'tx'],
  ['fitness', 'ft'],
  ['academy', 'ac'],
  ['clinic-b2b', 'cl'],
  ['demolition', 'dm'],
  ['scrap-metal', 'sm'],
  ['plumbing-leak', 'pl'],
  ['waste-disposal', 'ws'],
  ['moving-cargo', 'mv'],
  ['aircon-hvac', 'hv'],
  ['waterproofing-exterior', 'wp'],
  ['signage-exterior', 'sg'],
]);

const RESERVED = new Set(['builder', 'demo', 'photos', 'assets', 'index', '404']);

function fnv1a32(input) {
  const bytes = new TextEncoder().encode(input);
  let hash = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i += 1) {
    hash ^= bytes[i] ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function computeShortCode(industry, businessName, region) {
  const prefix = INDUSTRY_PREFIX.get(industry) ?? 'rw';
  const normalized = `${industry}|${businessName.trim()}|${region.trim()}`;
  const rawHash = fnv1a32(normalized).toString(36).padStart(6, '0').slice(-6);
  const hashPart = /\d/.test(rawHash) ? rawHash : `${rawHash.slice(0, 5)}7`;
  return `${prefix}${hashPart}`;
}

function getArg(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return undefined;
  return process.argv[idx + 1];
}

const industry = (getArg('--industry') || '').trim();
const businessName = (getArg('--name') || '').trim();
const region = (getArg('--region') || '').trim();
const phone = (getArg('--phone') || '').trim();
const track = (getArg('--track') || '').trim();
const isSample = process.argv.includes('--sample');
const currentSiteUrl = (getArg('--url') || '').trim();
const searchKeyword = (getArg('--keyword') || '').trim();
const spendRaw = Number(getArg('--spend') || '');
const issuesRaw = (getArg('--issues') || '').trim();

if (!INDUSTRY_PREFIX.has(industry) || !businessName || !region) {
  console.log('Usage:');
  console.log(
    '  npm run short-link -- --industry <key> --name "<업체명>" --region "<지역>" [--track track1|track2] [--sample] [--phone "..."] [--url "..."] [--keyword "..."] [--spend 100] [--issues "문제1,문제2,문제3"]',
  );
  process.exit(1);
}

const code = computeShortCode(industry, businessName, region);
if (!/^(?=.*\d)[a-z0-9]{8}$/.test(code) || RESERVED.has(code)) {
  throw new Error(`Generated invalid/reserved short code: ${code}`);
}

const filePath = path.resolve('src/data/shortLinks.json');
const existing = fs.existsSync(filePath)
  ? JSON.parse(fs.readFileSync(filePath, 'utf8'))
  : {};

const entry = {
  industry,
  businessName,
  region,
  ...(track === 'track1' || track === 'track2' ? { track } : {}),
  ...(isSample ? { isSample: true } : {}),
  ...(phone ? { phone } : {}),
  ...(currentSiteUrl ? { currentSiteUrl } : {}),
  ...(searchKeyword ? { searchKeyword } : {}),
  ...(Number.isFinite(spendRaw) && spendRaw >= 10 ? { defaultAdSpendManwon: Math.round(spendRaw) } : {}),
  ...(issuesRaw
    ? {
        customIssues: (issuesRaw.includes('\n')
          ? issuesRaw.split(/\r?\n/)
          : issuesRaw.split(/(?<!\d),|,(?!\d)/)
        )
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 4),
      }
    : {}),
};

existing[code] = entry;
fs.writeFileSync(filePath, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');

const siteUrl = (process.env.VITE_SITE_URL || 'https://devmtn30.github.io/reweb-demos').replace(
  /\/+$/,
  '',
);
console.log(`Registered ${code} -> ${businessName}`);
console.log(`Short URL: ${siteUrl}/${code}`);
