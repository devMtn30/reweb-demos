import { useEffect, useState } from 'react';
import { PortfolioHome } from './components/PortfolioHome';
import { ProspectBuilder } from './components/ProspectBuilder';
import { ProspectSite } from './components/ProspectSite';
import { getAgencyConfig } from './config/agency';
import { getFallbackProspect, getProspectBySlug } from './data/registry';
import { getShortLinkProspect, isValidShortCode } from './data/shortLinks';
import { decodeProspectPreview, encodeProspectPreview, isPreviewHash } from './lib/previewCodec';
import type { AppRoute, ProspectConfig } from './types/prospect';

declare global {
  interface Window {
    __REWEB_INITIAL_ROUTE__?:
      | { view: 'home' }
      | { view: 'builder' }
      | { view: 'demo'; slug: string }
      | { view: 'short'; code: string };
  }
}

function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function resolveRoute(allowInitialHint: boolean): { route: AppRoute; notice?: string } {
  const fallback = getFallbackProspect();

  if (window.location.hash && isPreviewHash(window.location.hash)) {
    const decoded = decodeProspectPreview(window.location.hash, fallback);
    if (decoded.valid) {
      return { route: { view: 'preview', prospect: decoded.prospect } };
    }
    return {
      route: { view: 'home' },
      notice: '미리보기 링크 형식이 올바르지 않아 포트폴리오 홈으로 이동했습니다.',
    };
  }

  const params = new URLSearchParams(window.location.search);
  const queryShort = params.get('s');
  if (queryShort && getShortLinkProspect(queryShort)) {
    return { route: { view: 'short', code: queryShort.trim().toLowerCase() } };
  }
  const queryDemo = params.get('demo');
  if (queryDemo && getProspectBySlug(queryDemo)) {
    return { route: { view: 'demo', slug: queryDemo } };
  }

  if (allowInitialHint && window.__REWEB_INITIAL_ROUTE__) {
    const init = window.__REWEB_INITIAL_ROUTE__;
    if (init.view === 'builder') return { route: { view: 'builder' } };
    if (init.view === 'short' && getShortLinkProspect(init.code)) {
      return { route: { view: 'short', code: init.code.trim().toLowerCase() } };
    }
    if (init.view === 'demo' && getProspectBySlug(init.slug)) {
      return { route: { view: 'demo', slug: init.slug } };
    }
    return { route: { view: 'home' } };
  }

  const pathname = window.location.pathname;
  if (/\/builder\/?$/.test(pathname)) {
    return { route: { view: 'builder' } };
  }
  const demoMatch = pathname.match(/\/demo\/([a-z0-9-]+)\/?$/);
  if (demoMatch?.[1] && getProspectBySlug(demoMatch[1])) {
    return { route: { view: 'demo', slug: demoMatch[1] } };
  }
  const shortMatch = pathname.match(/\/([a-z0-9]{8})\/?$/i);
  if (shortMatch?.[1]) {
    const candidate = shortMatch[1].toLowerCase();
    if (isValidShortCode(candidate) && getShortLinkProspect(candidate)) {
      return { route: { view: 'short', code: candidate } };
    }
  }

  return { route: { view: 'home' } };
}

export function App() {
  const agency = getAgencyConfig();
  const [bootstrap] = useState(() => resolveRoute(true));
  const [route, setRoute] = useState<AppRoute>(bootstrap.route);
  const [notice, setNotice] = useState<string>(bootstrap.notice || '');

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(''), 3200);
    return () => window.clearTimeout(id);
  }, [notice]);

  useEffect(() => {
    const onPopState = () => {
      setRoute((prev) => {
        const hash = window.location.hash;
        const pathname = window.location.pathname;
        const basePath = getBasePath();
        const onBasePath = pathname === basePath || `${pathname}/` === basePath;
        if (
          prev.view === 'preview' &&
          onBasePath &&
          hash.length > 1 &&
          !isPreviewHash(hash)
        ) {
          return prev;
        }
        if (prev.view === 'short' && hash.length > 1 && !isPreviewHash(hash)) {
          const shortPathRegex = new RegExp(`/${prev.code}/?$`, 'i');
          if (shortPathRegex.test(pathname)) {
            return prev;
          }
        }
        return resolveRoute(false).route;
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const descMeta = document.querySelector('meta[name="description"]');
    if (route.view === 'home') {
      document.title = `${agency.agencyName} — 노후 홈페이지 선시안 리뉴얼 외주 팩토리`;
      descMeta?.setAttribute(
        'content',
        '인테리어·세무·필라테스·학원·치과부터 철거·고물상·누수·폐기물·용달·에어컨·방수·간판까지 13개 고단가·현장 업종 모바일 리뉴얼 라이브 시안과 30초 맞춤 시안 생성기.',
      );
    } else if (route.view === 'builder') {
      document.title = `30초 맞춤 시안 생성기 | ${agency.agencyName}`;
      descMeta?.setAttribute(
        'content',
        '업체명과 개선 포인트 3가지만 입력하면 즉시 공유 가능한 모바일 리뉴얼 시안 URL과 DM 영업 문구를 생성합니다.',
      );
    } else if (route.view === 'demo') {
      const p = getProspectBySlug(route.slug) ?? getFallbackProspect();
      document.title = `${p.businessName} 모바일 리뉴얼 무료 시안 | ${agency.agencyName}`;
      descMeta?.setAttribute(
        'content',
        `${p.region} ${p.businessName} 고객 전환 중심 모바일 리뉴얼 무료 시안입니다.`,
      );
    } else if (route.view === 'short') {
      const p = getShortLinkProspect(route.code) ?? getFallbackProspect();
      document.title = `${p.businessName} 모바일 리뉴얼 무료 시안 | ${agency.agencyName}`;
      descMeta?.setAttribute(
        'content',
        `${p.region} ${p.businessName} 맞춤형 무료 리뉴얼 시안입니다.`,
      );
    } else {
      document.title = `${route.prospect.businessName} 모바일 리뉴얼 무료 시안 | ${agency.agencyName}`;
      descMeta?.setAttribute(
        'content',
        `${route.prospect.region} ${route.prospect.businessName} 맞춤형 무료 리뉴얼 시안입니다.`,
      );
    }
  }, [agency.agencyName, route]);

  const navigateHome = () => {
    setRoute({ view: 'home' });
    window.history.pushState(null, '', getBasePath());
    window.scrollTo(0, 0);
  };

  const navigateBuilder = () => {
    setRoute({ view: 'builder' });
    window.history.pushState(null, '', `${getBasePath()}builder/`);
    window.scrollTo(0, 0);
  };

  const navigateDemo = (slug: string) => {
    setRoute({ view: 'demo', slug });
    window.history.pushState(null, '', `${getBasePath()}demo/${slug}/`);
    window.scrollTo(0, 0);
  };

  const navigateShort = (code: string) => {
    const clean = code.trim().toLowerCase();
    setRoute({ view: 'short', code: clean });
    window.history.pushState(null, '', `${getBasePath()}${clean}/`);
    window.scrollTo(0, 0);
  };

  const navigatePreview = (prospect: ProspectConfig, customHash?: string) => {
    const hash = customHash || encodeProspectPreview(prospect);
    setRoute({ view: 'preview', prospect });
    window.history.pushState(null, '', `${getBasePath()}${hash}`);
    window.scrollTo(0, 0);
  };

  if (route.view === 'builder') {
    return (
      <ProspectBuilder
        onGoHome={navigateHome}
        onOpenPreview={navigatePreview}
        onOpenShort={navigateShort}
      />
    );
  }

  if (route.view === 'demo') {
    const prospect = getProspectBySlug(route.slug) ?? getFallbackProspect();
    return <ProspectSite prospect={prospect} onGoHome={navigateHome} />;
  }

  if (route.view === 'short') {
    const prospect = getShortLinkProspect(route.code) ?? getFallbackProspect();
    return <ProspectSite prospect={prospect} onGoHome={navigateHome} />;
  }

  if (route.view === 'preview') {
    return <ProspectSite prospect={route.prospect} onGoHome={navigateHome} />;
  }

  return (
    <>
      <PortfolioHome onOpenDemo={navigateDemo} onOpenBuilder={navigateBuilder} />
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-amber-400/30 bg-[#101622]/95 px-4 py-2.5 text-xs font-bold text-amber-200 shadow-2xl"
        >
          {notice}
        </div>
      )}
    </>
  );
}

export default App;
