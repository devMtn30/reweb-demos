# outreach-factory 빠른 실행 가이드 (3분 루틴)

## 방법 1: 브라우저에서 30초 즉시 생성 (코드/배포 불필요)
1. https://devmtn30.github.io/reweb-demos/builder/ 접속
2. 업종·업체명·지역·불편 요소 3줄 입력
3. **[시안 링크 복사]** → 생성된 `#preview=...` URL과 **[인스타 DM / 카톡·이메일]** 문구를 복사해 바로 발송!

## 방법 2: 카톡/DM 전용 미리보기 카드(`/demo/<slug>/`) 생성 CLI
```powershell
cd outreach-factory
npm run new-prospect -- --slug gangnam-room --industry interior --name "강남룸 인테리어" --region "서울 강남구" --phone "02-123-4567" --issues "모바일 사진 잘림,상담 버튼 숨김,가격표 부재" --add-tracker
```
생성된 `src/clients/gangnam-room.json`을 푸시하면 자동으로 `/demo/gangnam-room/` 전용 페이지와 업체명 OG 태그가 빌드됩니다. 영업 스크립트는 `outreach/generated/gangnam-room.md`에 저장됩니다.

## 실전 문서
- 7일 영업 매뉴얼 & 거절 대응: `PLAYBOOK_KR.md`
- 견적서 · 간이 계약 · 0원 호스팅 납품 체크리스트: `ESTIMATE_CONTRACT_KR.md`
- 50곳 영업 트래커(엑셀/구글시트): `tracker.csv`
