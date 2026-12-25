import { formatKrw, type AgencyConfig } from '../config/agency';
import type { ProspectConfig } from '../types/prospect';

export interface OutreachBundle {
  instagramDm: string;
  kakaoOrEmail: string;
  followUpDay3: string;
  followUpDay6: string;
}

export function generateOutreachBundle(
  prospect: ProspectConfig,
  previewUrl: string,
  agency: AgencyConfig,
): OutreachBundle {
  const name = prospect.businessName;
  const earlyBird = formatKrw(agency.offerEarlyBirdKrw);
  const regular = formatKrw(agency.offerRegularKrw);
  const issueBullets = prospect.detectedIssues
    .slice(0, 3)
    .map((issue, idx) => `${idx + 1}. ${issue.before}`)
    .join('\n');

  const instagramDm = `안녕하세요, ${name} 대표님!
${prospect.region} 지역 업체 모바일 홈페이지를 둘러보다가 바로 적용해 보실 수 있는 무료 리뉴얼 시안을 먼저 만들어 보았습니다.

👇 스마트폰으로 5초 만에 확인하기
${previewUrl}

기존 화면에서 아쉬웠던 부분(${prospect.detectedIssues[0]?.before ?? '모바일 가독성과 상담 버튼 위치'})을 개선해 두었습니다.
마음에 안 드시면 그냥 편하게 넘기셔도 되고, 실제 적용을 원하시면 포트폴리오 특가(${earlyBird}, 정가 ${regular})로 도메인 연결까지 도와드리겠습니다!`;

  const kakaoOrEmail = `[제목] ${name} 모바일 홈페이지 무료 리뉴얼 시안 공유드립니다

안녕하세요, ${name} 대표님.
웹 리뉴얼 스튜디오 ${agency.agencyName}입니다.

${name}의 서비스 강점에 비해 현재 온라인 첫 화면이 다소 아쉽게 느껴져, 사전 허락 없이 **무료 모바일 리뉴얼 시안**을 먼저 제작해 공유드립니다.

■ 라이브 시안 링크 (PC / 모바일 바로 확인)
${previewUrl}

■ 기존 화면 대비 핵심 개선 포인트
${issueBullets}

■ 진행 안내 (거절 부담 ZERO)
- 시안 확인 및 거절은 100% 무료입니다.
- 보시고 마음에 드실 경우에만 기존 도메인 연결 + 무료 호스팅 세팅까지 포함해
  초기 포트폴리오 특가 **${earlyBird}** (정가 ${regular})로 진행해 드립니다.
- 시안 우하단의 [이 시안 적용 문의] 버튼 또는 이 메시지로 편하게 회신 주세요.

감사합니다.
${agency.agencyName} 드림`;

  const followUpDay3 = `대표님, 안녕하세요! 3일 전 공유드린 ${name} 무료 리뉴얼 시안 혹시 보셨을까요?
혹시 수정 원하시는 문구나 사진이 있으면 무료로 1회 반영해 다시 보내드릴 수 있습니다 :)
${previewUrl}`;

  const followUpDay6 = `안녕하세요, ${name} 대표님! 지난번 제작한 ${name} 무료 시안 링크는 서버 정리를 위해 내일 종료될 예정입니다.
적용이나 소장(소스/도메인 연결)을 원하시면 오늘 중 편하게 답장 주세요. 항상 번창하시길 응원합니다!
${previewUrl}`;

  return {
    instagramDm,
    kakaoOrEmail,
    followUpDay3,
    followUpDay6,
  };
}
