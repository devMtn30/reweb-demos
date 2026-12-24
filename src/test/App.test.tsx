import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';

describe('ReWeb Studio App', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    delete window.__REWEB_INITIAL_ROUTE__;
  });

  it('renders portfolio home with all 5 flagship industry demos', () => {
    render(<App />);
    expect(screen.getByText('아틀리에 공간 인테리어')).toBeInTheDocument();
    expect(screen.getByText('세무법인 바른')).toBeInTheDocument();
    expect(screen.getByText('루미나 필라테스')).toBeInTheDocument();
    expect(screen.getByText('프라임 입시·영어학원')).toBeInTheDocument();
    expect(screen.getByText('클리어 치과의원')).toBeInTheDocument();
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
});
