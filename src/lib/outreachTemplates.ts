import { formatKrw, type AgencyConfig } from '../config/agency';
import { buildNaverAdModel } from '../data/naverAdPresets';
import type { ProspectConfig } from '../types/prospect';

export interface OutreachBundle {
  naverMessenger: string;
  phoneThenSms: string;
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
  const ad = buildNaverAdModel(prospect);
  const issueBullets = prospect.detectedIssues
    .slice(0, 3)
    .map((issue, idx) => `${idx + 1}. ${issue.before}`)
    .join('\n');

  const adAssetText = ad.imageSublinkAllowed
    ? '이미지형 서브링크 3장(214×214 규격) + 홍보문구'
    : '텍스트 확장소재(홍보문구·서브링크)';

  const naverMessenger = `안녕하세요, ${name} 대표님!
네이버에서 "${ad.searchQuery}" 검색 화면을 보다가 바로 쓰실 수 있는 모바일 홈페이지 시안과 파워링크 노출 예시를 먼저 만들어 보았습니다.

👇 스마트폰으로 5초 만에 확인하기
${previewUrl}

■ 함께 세팅해 드리는 구성
- 모바일 전환형 홈페이지 (호스팅 유지비 0원)
- 네이버 파워링크 키워드 + ${adAssetText} 세팅
- 광고비는 대행사 마진 없이 사장님 본인 계정에 직접 충전해 네이버 5% 환급 쿠폰도 그대로 챙기실 수 있습니다.

기존 화면에서 아쉬웠던 부분(${prospect.detectedIssues[0]?.before ?? '모바일 가독성과 상담 버튼 위치'})도 개선해 두었습니다.
첨부드린 검색 노출 예시 이미지도 함께 봐주시고, 마음에 안 드시면 편하게 넘기셔도 됩니다!
실제 적용을 원하시면 포트폴리오 특가(${earlyBird}, 정가 ${regular})로 도메인 연결까지 도와드리겠습니다.`;

  const phoneThenSms = `[15초 육성 통화 멘트 — 사전 수신 동의 확보]
"사장님 안녕하세요, 네이버 지도에서 ${name} 보고 연락드렸습니다.
'${ad.searchQuery}' 검색했을 때 잘 보이도록 모바일 홈페이지 무료 시안이랑 광고 노출 예시를 먼저 만들어 뒀는데, 필요 없으시면 안 하셔도 됩니다.
링크만 문자로 한 통 보내드려도 될까요?"

----------------------------------------

[구두 동의 직후 발송 문자(LMS)]
안녕하세요, ${name} 대표님! 방금 통화드린 ${agency.agencyName}입니다.
"${ad.searchQuery}" 검색 연동용 무료 리뉴얼 시안 공유드립니다.

▶ 시안 바로 보기: ${previewUrl}

- 광고비는 대행사 수수료 없이 사장님 본인 계정에 직접 충전(네이버 5% 환급 쿠폰 유지)
- 홈페이지 제작 + ${adAssetText} 초기 세팅 원스톱 진행
- 보시고 마음에 드실 때만 포트폴리오 특가 ${earlyBird} (정가 ${regular})로 진행하시면 됩니다.

편하실 때 천천히 보시고 수정 원하시는 문구가 있으면 답장 주세요!`;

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
    naverMessenger,
    phoneThenSms,
    instagramDm,
    kakaoOrEmail,
    followUpDay3,
    followUpDay6,
  };
}
