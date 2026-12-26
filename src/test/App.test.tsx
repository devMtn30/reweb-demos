import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { ProspectSite } from '../components/ProspectSite';
import { CLIENT_PROSPECTS } from '../data/registry';

describe('ReWeb Studio App', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    delete window.__REWEB_INITIAL_ROUTE__;
  });

  it('renders portfolio home with all 13 demos and category filters', () => {
    render(<App />);
    expect(screen.getByText('아틀리에 공간 인테리어')).toBeInTheDocument();
    expect(screen.getByText('세무법인 바른')).toBeInTheDocument();
    expect(screen.getByText('루미나 필라테스')).toBeInTheDocument();
    expect(screen.getByText('프라임 입시·영어학원')).toBeInTheDocument();
    expect(screen.getByText('클리어 치과의원')).toBeInTheDocument();
    expect(screen.getByText('태산 직영 철거·원상복구')).toBeInTheDocument();
    expect(screen.getByText('한빛 자원·비철금속')).toBeInTheDocument();
    expect(screen.getByText('한울 정밀 누수탐지·배관설비')).toBeInTheDocument();
    expect(screen.getByText('청솔 환경·폐기물 정식처리')).toBeInTheDocument();
    expect(screen.getByText('바로 용달·기업화물 익스프레스')).toBeInTheDocument();
    expect(screen.getByText('쿨테크 냉난방·시스템에어컨')).toBeInTheDocument();
    expect(screen.getByText('금강 방수·외벽 코킹 전문')).toBeInTheDocument();
    expect(screen.getByText('빛마루 간판·LED 사인 디자인')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: '현장·시공 (8)' }));
    expect(screen.getByText('한울 정밀 누수탐지·배관설비')).toBeInTheDocument();
    expect(screen.queryByText('아틀리에 공간 인테리어')).toBeNull();

    fireEvent.click(screen.getByRole('tab', { name: '전문직·매장 (5)' }));
    expect(screen.getByText('아틀리에 공간 인테리어')).toBeInTheDocument();
    expect(screen.queryByText('한울 정밀 누수탐지·배관설비')).toBeNull();
  });

  it('supports interactive widgets across all 6 new field industry templates', () => {
    render(<App />);

    // 1. Plumbing leak
    fireEvent.click(screen.getByText('한울 정밀 누수탐지·배관설비').closest('button')!);
    fireEvent.click(screen.getByRole('button', { name: /보일러 압력 저하/ }));
    expect(screen.getByText(/난방 분배기 밸브 누수/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));

    // 2. Waste disposal
    fireEvent.click(screen.getByText('청솔 환경·폐기물 정식처리').closest('button')!);
    fireEvent.click(screen.getByRole('button', { name: '2.5톤 트럭' }));
    expect(screen.getByText('60~95만 원 선')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));

    // 3. Moving cargo
    fireEvent.click(screen.getByText('바로 용달·기업화물 익스프레스').closest('button')!);
    fireEvent.click(screen.getByRole('tab', { name: '기업화물 · 단품 운송' }));
    fireEvent.click(screen.getByRole('button', { name: '계단 · 사다리차' }));
    expect(screen.getByText(/유압 리프트 차량 \+ 2인 안전 운반/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));

    // 4. Aircon HVAC
    fireEvent.click(screen.getByText('쿨테크 냉난방·시스템에어컨').closest('button')!);
    fireEvent.click(screen.getByRole('tab', { name: '벽걸이 · 스탠드' }));
    expect(screen.getByText('투인원 (스탠드+벽걸이)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));

    // 5. Waterproofing
    fireEvent.click(screen.getByText('금강 방수·외벽 코킹 전문').closest('button')!);
    fireEvent.click(screen.getByRole('tab', { name: '외벽 · 창틀 코킹' }));
    expect(screen.getByText('노후 실리콘 완전 제거')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));

    // 6. Signage
    fireEvent.click(screen.getByText('빛마루 간판·LED 사인 디자인').closest('button')!);
    fireEvent.click(screen.getByRole('tab', { name: '티타늄 · 스텐' }));
    expect(screen.getByText('티타늄 골드 · 헤어라인 사인')).toBeInTheDocument();
    expect(screen.queryByText('전광 에폭시 / LED 채널')).toBeNull();
  });

  it('supports interactive demolition area calculator and scrap-metal category tabs', () => {
    render(<App />);
    fireEvent.click(screen.getByText('태산 직영 철거·원상복구').closest('button')!);
    expect(screen.getByText(/30평 기준 참고치/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '식당 · 주방' }));
    fireEvent.click(screen.getByRole('button', { name: '80평' }));
    expect(screen.getByText(/식당 · 주방 · 80평 기준 참고치/)).toBeInTheDocument();
    expect(screen.getByText(/1,120~1,680만/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));
    fireEvent.click(screen.getByText('한빛 자원·비철금속').closest('button')!);
    expect(screen.getByText('A동 (박피 구리)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: '고철' }));
    expect(screen.getByText('중량철 · H빔')).toBeInTheDocument();
    expect(screen.queryByText('A동 (박피 구리)')).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: /폐전선/ }));
    expect(screen.getByText('피복 폐전선 (CV·IV)')).toBeInTheDocument();
  });

  it('opens demo site, toggles audit drawer, opens offer modal and closes on Escape', async () => {
    render(<App />);
    fireEvent.click(screen.getByText('아틀리에 공간 인테리어').closest('button')!);

    // Verify interior archive filter works
    fireEvent.click(screen.getByRole('button', { name: '상업 공간' }));
    expect(screen.getByText('청담 에이치 쇼룸')).toBeInTheDocument();
    expect(screen.queryByText('압구정 현대 42평')).toBeNull();

    const auditBtn = screen.getByRole('button', { name: /개선 포인트/i });
    fireEvent.click(auditBtn);
    expect(screen.getAllByText(/BEFORE · 불편 요소/i)).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: '적용 문의하기' }));
    const dialog = await screen.findByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog.textContent).not.toContain('docs/');

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    fireEvent.click(screen.getByRole('button', { name: '배너 숨기기' }));
    expect(screen.getByRole('button', { name: '시안 바 보기' })).toBeInTheDocument();
  });

  it('generates custom live preview from /builder/ and submits consult demo modal', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '30초 시안 생성기' }));

    // Switch to temporary #p= link mode and open preview
    fireEvent.click(screen.getByRole('button', { name: /미배포 임시 링크/ }));
    const nameInput = screen.getByLabelText('업체명');
    fireEvent.change(nameInput, { target: { value: '연남 공간 랩' } });
    fireEvent.click(screen.getByRole('button', { name: '미리보기 열기' }));

    expect(screen.getAllByText(/연남 공간 랩/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getAllByRole('button', { name: '무료 상담 · 예약 신청' })[0]!);
    fireEvent.change(screen.getByPlaceholderText('홍길동'), { target: { value: '김테스트' } });
    fireEvent.change(screen.getByPlaceholderText('010-0000-0000'), {
      target: { value: '010-1234-5678' },
    });
    fireEvent.click(screen.getByRole('button', { name: '무료 상담 접수하기' }));

    expect(await screen.findByText('상담 신청 시연 완료!')).toBeInTheDocument();
  });

  it('ignores prerendered __REWEB_INITIAL_ROUTE__ on popstate back/forward navigation', () => {
    window.__REWEB_INITIAL_ROUTE__ = { view: 'demo', slug: 'hanul-leak' };
    window.history.replaceState(null, '', '/demo/hanul-leak/');

    render(<App />);
    expect(screen.getAllByText('한울 정밀 누수탐지·배관설비').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));
    expect(screen.getByText('청솔 환경·폐기물 정식처리')).toBeInTheDocument();

    fireEvent.click(screen.getByText('청솔 환경·폐기물 정식처리').closest('button')!);
    expect(screen.getByText('적재 톤수별 차량 매칭 계산기')).toBeInTheDocument();

    // Simulate browser back to /
    act(() => {
      window.history.replaceState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getByText('아틀리에 공간 인테리어')).toBeInTheDocument();
    expect(screen.queryByText('증상별 10초 자가진단 & 보험 안내')).toBeNull();

    // Simulate browser back to /demo/hanul-leak/
    act(() => {
      window.history.replaceState(null, '', '/demo/hanul-leak/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getByText('증상별 10초 자가진단 & 보험 안내')).toBeInTheDocument();
  });

  it('preserves #preview= custom preview when clicking section anchors', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '30초 시안 생성기' }));
    fireEvent.change(screen.getByLabelText('업체명'), { target: { value: '테스트 누수 랩' } });
    fireEvent.click(screen.getByRole('button', { name: '미리보기 열기' }));

    expect(screen.getAllByText(/테스트 누수 랩/).length).toBeGreaterThan(0);

    // Simulate in-page section anchor click (#diagnose) triggering popstate
    act(() => {
      window.history.pushState(null, '', '/#diagnose');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getAllByText(/테스트 누수 랩/).length).toBeGreaterThan(0);
    expect(screen.queryByText('30초 맞춤 시안 & 영업 문구 생성기')).toBeNull();

    // Simulate browser back to /builder/
    act(() => {
      window.history.replaceState(null, '', '/builder/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getByText('30초 맞춤 시안 & 영업 문구 생성기')).toBeInTheDocument();
  });

  it('renders Naver Powerlink simulator, enforces clinic restriction, and switches Track 1/Track 2 tabs', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '30초 시안 생성기' }));

    expect(screen.getByText('네이버 최상단 파워링크 · 이미지형 서브링크 미리보기')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '메신저용 시안 PNG 저장' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '214×214 3장 저장' })).toBeInTheDocument();

    // Switch to demolition and confirm keyword & labels update
    fireEvent.click(screen.getByRole('button', { name: '철거·원상복구' }));
    expect(screen.getByLabelText('네이버 검색 키워드')).toHaveValue('서울 마포 철거');
    expect(screen.getByLabelText('서브링크 1 라벨')).toHaveValue('무료방문견적');

    // Switch to clinic and confirm Naver policy notice & hidden 214x214 bulk button
    fireEvent.click(screen.getByRole('button', { name: '치과·의원' }));
    expect(screen.getByText(/병·의원 업종은 이미지형 서브링크가 제한됩니다/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '214×214 3장 저장' })).toBeNull();

    // Track 2 default tab hides know-how and switches cleanly to Track 1 tabs
    expect(screen.getByText(/저희 자체 저단가 노출 구조 전환 방식/)).toBeInTheDocument();
    expect(screen.getByLabelText('추정 월 광고비 (만 원)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /트랙 1 · 광고 미집행 업체/ }));
    expect(screen.queryByLabelText('추정 월 광고비 (만 원)')).toBeNull();
    expect(screen.getByText(/네이버 5% 환급 쿠폰/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '15초통화+문자' }));
    expect(screen.getByText(/15초 육성 통화 멘트/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '문자 앱 열기' })).toBeInTheDocument();
  });

  it('defaults to Track 2 8-char short link, supports 5+5 track quick-loads and ad-spend updates, and keeps #p= fallback', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '30초 시안 생성기' }));

    // Default Track 2 shows 5 real existing-advertiser targets + 8-char short link (47 chars)
    expect(screen.getByText(/트랙 2 타깃 \(5곳\)/)).toBeInTheDocument();
    expect(screen.getByText(/https:\/\/devmtn30\.github\.io\/reweb-demos\/in8zyiil/)).toBeInTheDocument();
    expect(screen.getByText('47자')).toBeInTheDocument();
    expect(screen.getByText('등록됨 · 바로 열림')).toBeInTheDocument();

    // Quick-load real target (공간철거) and verify spend math updates
    fireEvent.click(screen.getByRole('button', { name: /공간철거/ }));
    expect(screen.getByText(/https:\/\/devmtn30\.github\.io\/reweb-demos\/dmmnmng7/)).toBeInTheDocument();
    expect(screen.getByText(/월 150만 원대/)).toBeInTheDocument();
    expect(screen.getByText(/월 약 60~105만 원/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('추정 월 광고비 (만 원)'), { target: { value: '200' } });
    fireEvent.click(screen.getByRole('button', { name: '40~60%' }));
    expect(screen.getByText(/월 약 80~120만 원/)).toBeInTheDocument();

    // Switch to Track 1 and verify 5 real non-advertiser targets
    fireEvent.click(screen.getByRole('button', { name: /트랙 1 · 광고 미집행 업체/ }));
    expect(screen.getByText(/트랙 1 타깃 \(5곳\)/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /양지고물상/ }));
    expect(screen.getByText(/https:\/\/devmtn30\.github\.io\/reweb-demos\/smtsf0rv/)).toBeInTheDocument();

    // Switch to fallback #p= link and confirm anchor guard still works
    fireEvent.click(screen.getByRole('button', { name: /미배포 임시 링크/ }));
    expect(
      screen.getByText(/https:\/\/devmtn30\.github\.io\/reweb-demos\/#p=/),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '미리보기 열기' }));
    expect(window.location.hash.startsWith('#p=')).toBe(true);
    expect(window.location.hash.length).toBeLessThan(700);

    act(() => {
      window.history.pushState(null, '', '/#portfolio');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getAllByText(/양지고물상/).length).toBeGreaterThan(0);
    expect(screen.queryByText('30초 맞춤 시안 & 영업 문구 생성기')).toBeNull();
  });

  it('resolves direct 8-char /<code>/ route, ignores initial hint on popstate, and preserves #section anchors', () => {
    window.__REWEB_INITIAL_ROUTE__ = { view: 'short', code: 'dmmnmng7' };
    window.history.replaceState(null, '', '/dmmnmng7/');

    render(<App />);
    expect(screen.getAllByText(/공간철거/).length).toBeGreaterThan(0);

    // Clicking an in-page section anchor keeps the 8-char prospect view
    act(() => {
      window.history.pushState(null, '', '/dmmnmng7/#estimate');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getAllByText(/공간철거/).length).toBeGreaterThan(0);

    // Navigating home and back ignores __REWEB_INITIAL_ROUTE__
    fireEvent.click(screen.getByRole('button', { name: '포트폴리오 홈' }));
    expect(screen.getByText('아틀리에 공간 인테리어')).toBeInTheDocument();

    act(() => {
      window.history.replaceState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getByText('아틀리에 공간 인테리어')).toBeInTheDocument();
  });

  it('clears searchKeyword on industry/region change and supports manual editing in /builder/', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '30초 시안 생성기' }));

    fireEvent.click(screen.getByRole('button', { name: /공간철거/ }));
    const keywordInput = screen.getByLabelText('검색 키워드 (비우면 업종·지역 자동)');
    expect(keywordInput).toHaveValue('서울 철거');
    expect(screen.getByText(/"서울 철거"/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '치과·의원' }));
    expect(keywordInput).toHaveValue('');
    expect(screen.queryByText(/"서울 철거"/)).toBeNull();

    fireEvent.change(keywordInput, { target: { value: '송파 임플란트 치과' } });
    expect(screen.getByText(/"송파 임플란트 치과"/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('지역'), { target: { value: '부산 해운대구' } });
    expect(keywordInput).toHaveValue('');
    expect(screen.queryByText(/"송파 임플란트 치과"/)).toBeNull();
  });

  it('falls back non-numeric short-link phone CTAs to consultation modal instead of empty tel:', async () => {
    for (const [code, bizName, ctaRegex] of [
      ['dmmnmng7', '공간철거', /직통 전화 상담/],
      ['plp6qc1k', '우동누수설비', /24시 긴급 전화/],
    ] as const) {
      window.__REWEB_INITIAL_ROUTE__ = { view: 'short', code };
      window.history.replaceState(null, '', `/${code}/`);
      const { unmount } = render(<App />);

      expect(screen.getAllByText(new RegExp(bizName)).length).toBeGreaterThan(0);
      expect(document.querySelectorAll('a[href="tel:"]').length).toBe(0);

      fireEvent.click(screen.getByRole('button', { name: ctaRegex }));
      expect(await screen.findByRole('button', { name: '무료 상담 접수하기' })).toBeInTheDocument();
      unmount();
    }
  });

  it('renders zero empty href="tel:" links across all 13 industry templates with non-numeric phone', () => {
    for (const demo of CLIENT_PROSPECTS) {
      const { unmount } = render(
        <ProspectSite
          prospect={{ ...demo, phone: '상담 대표번호 (기존 채널 연결)' }}
          onGoHome={() => undefined}
        />,
      );
      expect(document.querySelectorAll('a[href="tel:"]').length).toBe(0);
      unmount();
    }
  });

  it('preserves numeric thousand-separator commas in customIssues for wpjg6ad2 and single-line input', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '30초 시안 생성기' }));

    // 1. Quick-load 주식회사솔경 (/wpjg6ad2) and verify 2,500건 stays intact in #p= preview
    fireEvent.click(screen.getByRole('button', { name: /주식회사솔경/ }));
    fireEvent.click(screen.getByRole('button', { name: /미배포 임시 링크/ }));
    fireEvent.click(screen.getByRole('button', { name: '미리보기 열기' }));

    fireEvent.click(screen.getByRole('button', { name: /개선 포인트/i }));
    expect(screen.getAllByText(/BEFORE · 불편 요소/i)).toHaveLength(3);
    expect(screen.getByText(/2,500건 시공 신뢰가 약화됩니다/)).toBeInTheDocument();

    // 2. Navigate back to /builder/ and verify single-line comma input keeps 2,500건 intact
    act(() => {
      window.history.replaceState(null, '', '/builder/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    const issuesTextarea = screen.getByLabelText(/발견한 기존 사이트 문제점/);
    fireEvent.change(issuesTextarea, {
      target: { value: '문제 1, 2,500건 시공 신뢰, 문제 3' },
    });
    fireEvent.click(screen.getByRole('button', { name: /미배포 임시 링크/ }));
    fireEvent.click(screen.getByRole('button', { name: '미리보기 열기' }));

    fireEvent.click(screen.getByRole('button', { name: /개선 포인트/i }));
    expect(screen.getAllByText(/BEFORE · 불편 요소/i)).toHaveLength(3);
    expect(screen.getByText('2,500건 시공 신뢰')).toBeInTheDocument();
  });
});
