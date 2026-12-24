import type { IndustryKey } from '../types/prospect';

interface IndustryArtworkProps {
  industry: IndustryKey;
  businessName: string;
}

export function IndustryArtwork({ industry, businessName }: IndustryArtworkProps) {
  if (industry === 'interior') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#DDD4C5] bg-gradient-to-br from-[#FBF9F5] via-[#EFE7DA] to-[#E5D7C3] p-6 shadow-xl">
        <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`${businessName} 공간 설계 일러스트`}>
          <rect x="18" y="18" width="384" height="264" rx="20" fill="#FFFFFF" stroke="#D6C7B2" strokeWidth="2" />
          {/* Architectural floorplan grid */}
          <path d="M48 64 H250 V180 H180 V248 H48 Z" fill="#F6F1E8" stroke="#B45309" strokeWidth="2.5" />
          <path d="M250 64 H372 V248 H180 V180 H250 Z" fill="#EFE8DD" stroke="#78716C" strokeWidth="1.5" strokeDasharray="6 4" />
          <rect x="74" y="88" width="84" height="44" rx="6" fill="#D97706" fillOpacity="0.2" stroke="#B45309" strokeWidth="1.5" />
          <rect x="278" y="96" width="66" height="58" rx="8" fill="#1C1917" fillOpacity="0.08" stroke="#57534E" strokeWidth="1.5" />
          <circle cx="116" cy="196" r="22" fill="#B45309" fillOpacity="0.16" stroke="#B45309" strokeWidth="1.5" />
          <rect x="220" y="200" width="120" height="24" rx="4" fill="#B45309" />
          <text x="280" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">3D TURNKEY PLAN</text>
          <text x="64" y="50" fill="#57534E" fontSize="11" fontWeight="700">LIVING / 42PY</text>
          <text x="272" y="50" fill="#57534E" fontSize="11" fontWeight="700">SUITE / OFFICE</text>
        </svg>
      </div>
    );
  }

  if (industry === 'tax-legal') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-br from-[#0F1B30] to-[#09101D] p-6 shadow-2xl">
        <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`${businessName} 절세 리포트 일러스트`}>
          <rect x="18" y="18" width="384" height="264" rx="20" fill="#111D33" stroke="#334155" strokeWidth="1.5" />
          <text x="44" y="56" fill="#94A3B8" fontSize="11" fontWeight="700">MONTHLY TAX REPORT</text>
          <text x="44" y="88" fill="#F8FAFC" fontSize="26" fontWeight="800">-38.4% Tax Load</text>
          <rect x="44" y="110" width="104" height="24" rx="12" fill="#38BDF8" fillOpacity="0.16" />
          <text x="96" y="126" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">VERIFIED AUDIT</text>
          {/* Bars */}
          {[
            { x: 52, h: 64, c: '#334155' },
            { x: 102, h: 82, c: '#334155' },
            { x: 152, h: 74, c: '#334155' },
            { x: 202, h: 108, c: '#0284C7' },
            { x: 252, h: 98, c: '#0EA5E9' },
            { x: 302, h: 132, c: '#38BDF8' },
          ].map((b) => (
            <rect key={b.x} x={b.x} y={258 - b.h} width="32" height={b.h} rx="6" fill={b.c} />
          ))}
        </svg>
      </div>
    );
  }

  if (industry === 'fitness') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#CEDBD3] bg-gradient-to-br from-[#FFFFFF] via-[#EAF4EE] to-[#D8EBE0] p-6 shadow-xl">
        <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`${businessName} 필라테스 스튜디오 일러스트`}>
          <rect x="18" y="18" width="384" height="264" rx="20" fill="#FFFFFF" stroke="#C6D9CE" strokeWidth="1.5" />
          <path d="M110 264 V156 A100 100 0 0 1 310 156 V264 Z" fill="#D1FAE5" fillOpacity="0.65" />
          <circle cx="210" cy="146" r="56" fill="#059669" fillOpacity="0.16" />
          <circle cx="210" cy="146" r="32" fill="#059669" />
          <path d="M196 146 L206 156 L226 136" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="210" y="238" textAnchor="middle" fill="#132A20" fontSize="14" fontWeight="800">BALANCE · CORE · CARE</text>
          <text x="210" y="256" textAnchor="middle" fill="#4A6357" fontSize="11" fontWeight="600">50 MIN PRIVATE SESSION</text>
        </svg>
      </div>
    );
  }

  if (industry === 'academy') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#D6DDF5] bg-gradient-to-br from-[#FFFFFF] via-[#EEF2FF] to-[#E0E7FF] p-6 shadow-xl">
        <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`${businessName} 성적 향상 일러스트`}>
          <rect x="18" y="18" width="384" height="264" rx="20" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.5" />
          <text x="44" y="56" fill="#4F46E5" fontSize="11" fontWeight="800">GRADE PROGRESSION</text>
          <text x="44" y="88" fill="#0F172A" fontSize="26" fontWeight="900">+1.8 Grades Avg.</text>
          <path d="M52 232 L126 206 L196 184 L268 142 L352 108" fill="none" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [52, 232],
            [126, 206],
            [196, 184],
            [268, 142],
            [352, 108],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="4" />
          ))}
          <rect x="244" y="218" width="126" height="36" rx="10" fill="#4F46E5" />
          <text x="307" y="241" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">2026 PASS 47</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#C5DEDE] bg-gradient-to-br from-[#FFFFFF] via-[#E8F6F7] to-[#D4ECEE] p-6 shadow-xl">
      <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`${businessName} 디지털 정밀 진료 일러스트`}>
        <rect x="18" y="18" width="384" height="264" rx="20" fill="#FFFFFF" stroke="#B6D8DA" strokeWidth="1.5" />
        <circle cx="210" cy="138" r="76" fill="#CFFAFE" fillOpacity="0.65" stroke="#0E7490" strokeWidth="2" strokeDasharray="8 5" />
        <circle cx="210" cy="138" r="46" fill="#0E7490" fillOpacity="0.14" stroke="#0E7490" strokeWidth="2.5" />
        <path d="M188 138 H232 M210 116 V160" stroke="#0E7490" strokeWidth="8" strokeLinecap="round" />
        <rect x="112" y="232" width="196" height="28" rx="14" fill="#0E7490" />
        <text x="210" y="250" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">3D DIGITAL DIAGNOSTICS</text>
      </svg>
    </div>
  );
}
