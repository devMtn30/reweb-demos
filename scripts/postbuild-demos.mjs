import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const clientsDir = path.resolve('src/clients');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const siteUrl = (process.env.VITE_SITE_URL || 'https://devmtn30.github.io/reweb-demos').replace(
  /\/+$/,
  '',
);

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceOrThrow(html, pattern, replacement, label) {
  const matched = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html);
  if (!matched) {
    throw new Error(`postbuild-demos: failed to match ${label}`);
  }
  return html.replace(pattern, replacement);
}

let baseHtml = fs.readFileSync(indexPath, 'utf8');

// Upgrade OG/Twitter images to absolute URLs for KakaoTalk, Instagram DM & X crawlers
baseHtml = replaceOrThrow(
  baseHtml,
  /<meta\s+property="og:image"\s+content="\.\/og-cover\.svg"\s*\/?>/s,
  `<meta property="og:image" content="${siteUrl}/og-cover.svg" />`,
  'og:image',
);
baseHtml = replaceOrThrow(
  baseHtml,
  /<meta\s+name="twitter:image"\s+content="\.\/og-cover\.svg"\s*\/?>/s,
  `<meta name="twitter:image" content="${siteUrl}/og-cover.svg" />`,
  'twitter:image',
);

const rootHtml = replaceOrThrow(
  baseHtml,
  '</head>',
  `  <link rel="canonical" href="${siteUrl}/" />\n  </head>`,
  'root canonical',
);
fs.writeFileSync(indexPath, rootHtml, 'utf8');
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

// Builder route (/builder/)
const builderDir = path.join(distDir, 'builder');
fs.mkdirSync(builderDir, { recursive: true });
let builderHtml = baseHtml;
builderHtml = replaceOrThrow(
  builderHtml,
  /<title>.*?<\/title>/s,
  '<title>30초 맞춤 시안 생성기 | ReWeb Studio</title>',
  'builder:title',
);
builderHtml = replaceOrThrow(
  builderHtml,
  /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
  '<meta name="description" content="업체명과 개선 포인트 3가지만 입력하면 즉시 공유 가능한 모바일 리뉴얼 시안 URL과 DM 영업 문구를 생성합니다." />',
  'builder:description',
);
builderHtml = replaceOrThrow(
  builderHtml,
  /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
  '<meta property="og:title" content="30초 맞춤 시안 생성기 | ReWeb Studio" />',
  'builder:og:title',
);
builderHtml = replaceOrThrow(
  builderHtml,
  /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
  '<meta property="og:description" content="업체명과 개선 포인트 3가지만 입력하면 즉시 공유 가능한 모바일 리뉴얼 시안 URL과 DM 영업 문구를 생성합니다." />',
  'builder:og:description',
);
builderHtml = replaceOrThrow(
  builderHtml,
  /<link\s+rel="icon"\s+type="image\/svg\+xml"\s+href="\.\/favicon\.svg"\s*\/?>/s,
  '<link rel="icon" type="image/svg+xml" href="../favicon.svg" />',
  'builder:favicon',
);
builderHtml = replaceOrThrow(
  builderHtml,
  '</head>',
  `  <link rel="canonical" href="${siteUrl}/builder/" />\n  <script>window.__REWEB_INITIAL_ROUTE__={view:'builder'};</script>\n  </head>`,
  'builder:head-inject',
);
fs.writeFileSync(path.join(builderDir, 'index.html'), builderHtml, 'utf8');

// Dynamic prospect demo routes (/demo/<slug>/)
const clientFiles = fs
  .readdirSync(clientsDir)
  .filter((f) => f.endsWith('.json'))
  .sort();

const sitemapUrls = [`${siteUrl}/`, `${siteUrl}/builder/`];

for (const file of clientFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(clientsDir, file), 'utf8'));
  const slug = String(data.slug || '').trim();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`Invalid prospect slug in ${file}: ${slug}`);
  }
  const title = `${escapeAttr(data.businessName)} 모바일 리뉴얼 무료 시안 | ReWeb Studio`;
  const description = `${escapeAttr(data.region)} ${escapeAttr(data.businessName)} — 기존 불편 요소를 개선한 무료 모바일 리뉴얼 라이브 시안입니다.`;

  const demoDir = path.join(distDir, 'demo', slug);
  fs.mkdirSync(demoDir, { recursive: true });
  let html = baseHtml;
  html = replaceOrThrow(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, `${slug}:title`);
  html = replaceOrThrow(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="description" content="${description}" />`,
    `${slug}:description`,
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:title" content="${title}" />`,
    `${slug}:og:title`,
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:description" content="${description}" />`,
    `${slug}:og:description`,
  );
  html = replaceOrThrow(
    html,
    /<link\s+rel="icon"\s+type="image\/svg\+xml"\s+href="\.\/favicon\.svg"\s*\/?>/s,
    '<link rel="icon" type="image/svg+xml" href="../../favicon.svg" />',
    `${slug}:favicon`,
  );
  html = replaceOrThrow(
    html,
    '</head>',
    `  <link rel="canonical" href="${siteUrl}/demo/${slug}/" />\n  <script>window.__REWEB_INITIAL_ROUTE__={view:'demo',slug:${JSON.stringify(slug)}};</script>\n  </head>`,
    `${slug}:head-inject`,
  );
  fs.writeFileSync(path.join(demoDir, 'index.html'), html, 'utf8');
  sitemapUrls.push(`${siteUrl}/demo/${slug}/`);
}

// Private 8-char short link routes (/<code>/, intentionally excluded from sitemap.xml)
const shortLinksPath = path.resolve('src/data/shortLinks.json');
const reservedCodes = new Set(['builder', 'demo', 'photos', 'assets', 'index', '404']);
let shortLinkCount = 0;
if (fs.existsSync(shortLinksPath)) {
  const shortLinks = JSON.parse(fs.readFileSync(shortLinksPath, 'utf8'));
  const seenCodes = new Set();
  for (const [rawCode, entry] of Object.entries(shortLinks)) {
    const code = String(rawCode).trim().toLowerCase();
    if (!/^(?=.*\d)[a-z0-9]{8}$/.test(code) || reservedCodes.has(code)) {
      throw new Error(`Invalid or reserved short link code: ${rawCode}`);
    }
    if (seenCodes.has(code)) {
      throw new Error(`Duplicate short link code: ${code}`);
    }
    seenCodes.add(code);
    const title = `${escapeAttr(entry.businessName)} 모바일 리뉴얼 무료 시안 | ReWeb Studio`;
    const description = `${escapeAttr(entry.region)} ${escapeAttr(entry.businessName)} — 고객 전환 중심 모바일 리뉴얼 무료 시안입니다.`;

    const shortDir = path.join(distDir, code);
    fs.mkdirSync(shortDir, { recursive: true });
    let html = baseHtml;
    html = replaceOrThrow(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, `short:${code}:title`);
    html = replaceOrThrow(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${description}" />`,
      `short:${code}:description`,
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${title}" />`,
      `short:${code}:og:title`,
    );
    html = replaceOrThrow(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${description}" />`,
      `short:${code}:og:description`,
    );
    html = replaceOrThrow(
      html,
      /<link\s+rel="icon"\s+type="image\/svg\+xml"\s+href="\.\/favicon\.svg"\s*\/?>/s,
      '<link rel="icon" type="image/svg+xml" href="../favicon.svg" />',
      `short:${code}:favicon`,
    );
    html = replaceOrThrow(
      html,
      '</head>',
      `  <meta name="robots" content="noindex,nofollow" />\n  <link rel="canonical" href="${siteUrl}/${code}/" />\n  <script>window.__REWEB_INITIAL_ROUTE__={view:'short',code:${JSON.stringify(code)}};</script>\n  </head>`,
      `short:${code}:head-inject`,
    );
    fs.writeFileSync(path.join(shortDir, 'index.html'), html, 'utf8');
    shortLinkCount += 1;
  }
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
  .map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq></url>`)
  .join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated dist/404.html, /builder/, ${clientFiles.length} prospect /demo/<slug>/ pages, ${shortLinkCount} short /<code>/ pages, and sitemap.xml.`);
