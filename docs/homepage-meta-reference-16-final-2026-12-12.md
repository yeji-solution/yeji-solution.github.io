# 홈페이지 실제 광고 소재 16장 최종본

- 날짜: 2026-12-12
- 대상: 마케터 페이지 실제 광고 소재 섹션
- 순서: 01 힙시트, 02 드라이넷 등산, 03 강아지 밈, 04 유모차워머, 05 쪽쪽이, 06 방석, 07 햄스터 로션, 08 수면조끼, 09 선글라스, 10 버블클렌저, 11 보관박스, 12 수납박스, 13 우주복, 14 이유식, 15 유산균 재입고, 16 유아베개
- 로고: 대문자 MS LEE, 아래 MARKETER
- 로고 크기는 장마다 조금씩 다르지만 홈페이지에 작게 올리는 용도라 그대로 쓰기로 함
- 03번 강아지 이미지는 검은 테두리 없는 초고화질본으로 교체
- 04번 유모차 엉뜨 문구는 그대로 쓰기로 확정
- 최종본 압축파일은 사용자 메일로 발송 완료
- 적용 상태: 최신 `origin/main` (`97afff3`) 기반의 별도 작업 폴더에서 로컬 교체와 빌드 검증 완료. 이후 사용자 배포 지시에 따라 기존 GitHub Pages 배포 경로인 `main` 브랜치에 반영.

## 프로젝트와 연결 경로

- 저장소: `https://github.com/yeji-solution/yeji-solution.github.io.git`
- 작업 브랜치: `task/homepage-creatives-final-16-20261212`
- 작업 폴더: `C:\Users\User\Documents\m\yeji-homepage-creatives-final-20261212`
- 정적 홈페이지의 `index.html` 안 `#campaigns` 영역에서 이미지의 `src`와 원본 보기 링크의 `href`를 직접 연결합니다. 별도 빌드 과정은 없습니다.
- 기존 소재 경로: `/email-assets/naver/highbudget-20261204-v7/{gfa,meta}-ref-*.jpg`
- 최종 소재 경로: `/email-assets/homepage-reference-16-final/`
- 전달받은 원본 폴더: `C:\Users\User\Documents\m\homepage-reference-16-final\homepage-reference-16-final`

## 최종 분류와 추가 파일 16개

아래 파일은 모두 `email-assets/homepage-reference-16-final/`에 있습니다. 원본을 그대로 복사했으며 리사이즈, 크롭, 재압축을 하지 않았습니다.

| 번호 | 원본 파일 | 홈페이지 파일 | 분류 |
| --- | --- | --- | --- |
| 01 | `01_힙시트.jpg` | `01-hipseat.jpg` | 네이버 GFA |
| 02 | `02_드라이넷_등산.png` | `02-drynet-hiking.png` | 네이버 GFA |
| 03 | `03_강아지_밈.png` | `03-dog-meme.png` | 메타 |
| 04 | `04_유모차워머.jpg` | `04-stroller-warmer.jpg` | 네이버 GFA |
| 05 | `05_쪽쪽이.jpg` | `05-pacifier.jpg` | 네이버 GFA |
| 06 | `06_방석.jpg` | `06-seat-cushion.jpg` | 네이버 GFA |
| 07 | `07_햄스터_로션.jpg` | `07-hamster-lotion.jpg` | 메타 |
| 08 | `08_수면조끼.jpg` | `08-sleep-vest.jpg` | 네이버 GFA |
| 09 | `09_선글라스.jpg` | `09-sunglasses.jpg` | 네이버 GFA |
| 10 | `10_버블클렌저.jpg` | `10-bubble-cleanser.jpg` | 메타 |
| 11 | `11_보관박스.jpg` | `11-storage-box.jpg` | 메타 |
| 12 | `12_수납박스.jpg` | `12-organizer-box.jpg` | 메타 |
| 13 | `13_우주복.jpg` | `13-baby-romper.jpg` | 메타 |
| 14 | `14_이유식.jpg` | `14-baby-food.jpg` | 네이버 GFA |
| 15 | `15_유산균_재입고.png` | `15-probiotics-restock.png` | 메타 |
| 16 | `16_유아베개.png` | `16-baby-pillow.png` | 메타 |

- 네이버 GFA 표시 순서: 01 → 02 → 04 → 05 → 06 → 08 → 09 → 14
- 메타 표시 순서: 03 → 07 → 10 → 11 → 12 → 13 → 15 → 16
- 각 그룹은 처음에 4장씩 표시하고, “나머지 소재 4개 보기”를 누르면 나머지 4장이 펼쳐집니다. 다시 접을 수 있습니다.
- 상세 보기에서는 접힌 소재도 포함해 같은 매체의 8장을 순서대로 볼 수 있습니다.

## 변경 파일 목록

- `index.html`: 기존 광고 소재 마크업을 교체하고 제목, 캡션, 대체 텍스트, 원본 링크를 최종본과 일치시켰습니다. 이미지의 원래 가로세로 비율을 사용하며 이미지 모서리가 잘리지 않도록 링크의 둥근 모서리와 숨김 처리를 해제했습니다.
- `evidence-dialog.js`: 상세 보기의 기존 소재 설명 16개를 최종 소재 설명으로 교체했습니다. 같은 매체의 이전·다음 이동과 좌우 방향키 이동을 지원하며 원본 확대 기능은 제거했습니다.
- `evidence-dialog.css`: 광고 소재 상세 이미지의 크기를 화면의 가로·세로에 맞춥니다. 이전·다음 버튼은 이미지를 가리지 않는 양옆 중앙에 배치하고, 중복 제목과 확대 메뉴를 정리했습니다. 세로 공간이 작은 가로 화면에서는 설명을 숨겨 이미지 공간을 확보합니다.
- `docs/homepage-meta-reference-16-final-2026-12-12.md`: 분류, 변경 파일과 확인 결과를 기록했습니다.
- 추가: 위 표의 최종 이미지 16개.
- 삭제: 아래 기존 광고 소재 16개. 경로는 모두 `email-assets/naver/highbudget-20261204-v7/`입니다.

```text
gfa-ref-air-care.jpg
gfa-ref-essence.jpg
gfa-ref-hair-sale.jpg
gfa-ref-kids.jpg
gfa-ref-pillow.jpg
gfa-ref-snacks.jpg
gfa-ref-supplement.jpg
gfa-ref-water.jpg
meta-ref-bodywash.jpg
meta-ref-cream.jpg
meta-ref-dishwashing.jpg
meta-ref-gadget.jpg
meta-ref-shower.jpg
meta-ref-sun-care.jpg
meta-ref-toilet.jpg
meta-ref-toothbrush.jpg
```

## 로컬 확인 결과

- 미리보기: `http://127.0.0.1:4176/#campaigns`
- Chrome에서 1440×1000, 1366×768, 768×1024, 390×844, 320×568, 844×390, 568×320 화면으로 페이지를 열어 확인했습니다.
- GFA 8장, 메타 8장, 합계 16장이 등록되어 요청한 분류와 순서가 일치합니다. 각 그룹의 기본 표시 4장, 펼친 뒤 8장, 다시 접기 동작을 확인했습니다.
- 16개 파일 모두 원본과 복사본 및 HTTP 응답의 SHA-256이 일치합니다. 서로 중복되는 파일이 없습니다.
- 이미지 16개와 원본 보기 링크가 정상 응답합니다. 기존 소재를 가리키는 참조가 남아 있지 않습니다.
- 이미지 비율 오차는 1px 미만이며, 가로 잘림과 페이지 가로 넘침이 없습니다. 03번의 1277×1232 비율도 유지합니다. 나머지 15개는 1254×1254입니다.
- 7개 화면 크기에서 각 매체 8장씩, 총 112번 상세 이미지를 열어 제목·매체·순서·이전·다음·방향키·닫기를 확인했습니다.
- 상세 이미지 전체와 양옆 중앙 버튼이 한 화면에 들어오며 상세창 스크롤이 발생하지 않습니다. 버튼은 이미지 바깥에 있어 로고와 문구를 가리지 않습니다. 원본 크기 확대 메뉴는 제거했습니다.
- 광고 소재 상세창을 닫은 뒤 운영 사례의 기간 전환도 정상 동작합니다.
- 스크린샷으로 로고와 문구가 잘리지 않는 것을 확인했습니다. 검증용 캡처에서는 기존 고정 내비게이션과 하단 상담 버튼만 일시적으로 숨겨 이미지가 가려지지 않게 했습니다.
- 검증 시 기존 분석 수집 요청(`/collect`)은 테스트 응답으로 대체했습니다. 이미지와 페이지는 실제 로컬 서버에서 불러왔습니다.
- `node --check evidence-dialog.js`, `git diff --check` 통과.
- 검증 자료: `C:\Users\User\Documents\m\.audit\homepage-creative-final-20261212\`의 최초 이미지 무결성 확인 기록 `browser-verification.json`, 최종 레이아웃 확인 기록 `layout-verification.json`, 기본 표시 캡처 `desktop-creatives.png`·`mobile-creatives.png`, 펼친 상태 캡처 2개, 화면 크기별 상세 보기 캡처.
- 최초 작업과 로컬 빌드 단계에서는 배포하지 않았습니다. 이후 사용자 배포 지시에 따라 `main` 브랜치에 푸시하여 기존 GitHub Pages 자동 배포를 사용합니다. 별도 배포 파이프라인은 추가하지 않습니다.
