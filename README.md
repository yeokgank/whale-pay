# Whale 디자인 색상 레퍼런스

네이버 웨일(Whale) 브라우저 공식 사이트에서 실제로 쓰는 디자인 토큰을 정리한 문서입니다.

> **출처와 주의사항**
> - 웨일 전용 공식 브랜드 가이드는 공개되어 있지 않습니다. 아래 값은 공식 사이트 CSS에서 추출했습니다.
>   - https://whale.naver.com/ko/
>   - https://shared-whale.pstatic.net/home2/assets/index-JBR-7Y91.css
> - 추출일: 2026-12-11. 사이트가 개편되면 값이 바뀔 수 있습니다.
> - 토큰 하나에 값이 두 개 정의된 경우는 명도를 보고 라이트/다크 쌍으로 판단했습니다. 테마 범위(scope)는 따로 확인하지 않았습니다.

---

## 1. 배경 (Surface)

| 용도 | 토큰 | Light | Dark |
|---|---|---|---|
| 페이지와 툴바 기본 배경 | `--skin-toolbar-type-2-surface` | `#FFFFFF` | - |
| 검색창 배경 | `--skin-toolbar-type-2-search-surface` | `#E9EDF3` | - |
| 검색창 라운드 버튼 | `--skin-toolbar-type-2-search-roundbtn` | `#FFFFFF` | - |
| 푸터 배경 | `--landing-footer-bg` | `#F5F5F5` | - |
| 스크롤 시 헤더 | `--landing-header-scrolled-bg` | `rgba(255,255,255,.72)` | - |
| 다크 카드 배경 | `--landing-security-card-back-bg` | - | `#1A1A1A` |
| 모바일 보조 표면 | `--color-system-surface-variant-mobile` | `#F3F5F6` | `#0F0F0F` |
| AI 표면 | `--color-ai-surface` | `#FFFFFF` | `#202020` |
| AI 입력창 표면 | `--color-ai-inputbox-surface` | `#F2F3F4` | `#2C2C2C` |
| AI 검색바 | `--color-ai-searchbar` | `#EAECF2` | `#363638` |
| 오버레이 | `--landing-overlay` | `rgba(0,0,0,.4)` | - |
| Hover 배경 | `--landing-hover-bg` | `rgba(0,0,0,.06)` | - |

**요약:** 기본 배경은 흰색 `#FFFFFF`입니다. 검색창 같은 강조 영역에는 차가운 회색 `#E9EDF3`을 쓰고, 다크 모드는 `#0F0F0F`~`#202020` 계열을 씁니다.

---

## 2. Primary Blue (포인트 컬러)

CTA 버튼, 링크, 선택 상태에 쓰입니다. CSS에서 가장 많이 쓰인 유채색입니다.

| 단계 | 값 | 비고 |
|---|---|---|
| primary-10 | `#001551` | |
| primary-30 | `#0039B4` | |
| primary-40 | `#0B4EE6` | 링크 텍스트 (라이트) |
| primary-45 | `#275CF3` | |
| **primary-50** | **`#3869FF`** | **메인 CTA (다운로드 버튼)** |
| primary-55 | `#537AFF` | |
| primary-60 | `#5E8FEB` | |

| 용도 | 토큰 | 값 |
|---|---|---|
| 다운로드 버튼 배경 | `--landing-primary-download-bg` | `#3869FF` |
| 다운로드 버튼 hover | `--landing-primary-download-hover` | `#2D5AE0` |
| 다운로드 버튼 텍스트 | `--landing-primary-download-on` | `#FFFFFF` |
| 링크 (Light / Dark) | `--color-ai-link-text` | `#0B4EE6` / `#5782FF` |
| 검색 선택 라인 | `--skin-toolbar-type-2-search-dual-selected-line` | `#386AFF` |
| 검색 선택 배경 | `--skin-toolbar-type-2-search-dual-selected` | `#386AFF26` |

---

## 3. Whale Green (브랜드 고유 팔레트)

네이버 그린(`#03C75A`)과는 다른 청록 계열입니다.

| 단계 | 값 |
|---|---|
| whalegreen-10 | `#003731` |
| whalegreen-30 | `#006B5F` |
| whalegreen-40 | `#008678` |
| whalegreen-45 | `#009485` |
| **whalegreen-50** | **`#00A392`** |
| whalegreen-55 | `#26B09F` |

Opacity 변형: `#00A39219` (10%), `#00A39233` (20%), `#00A39260` (38%), `#00A3927F` (50%)

---

## 4. 텍스트 (On Surface)

| 용도 | 토큰 | 값 |
|---|---|---|
| 본문 텍스트 | `--landing-on-surface` | `#1A1A1A` |
| 보조 텍스트 | `--landing-on-surface-variant` | `#555555` |
| 법적 고지와 비활성 | `--landing-legal-muted` | `#777777` |
| 저작권 표기 | `--landing-copyright-muted` | `#AAAAAA` |
| 툴바 아이콘 | `--skin-toolbar-type-2-on-surface-icon` | `#3E3E40` |
| AI 텍스트 (Light / Dark) | `--color-ai-on-surface` | `#131414` / `#FFFFFFF4` |
| 구분선 | `--landing-separator` | `rgba(0,0,0,.08)` |
| 툴바 라인 | `--skin-toolbar-type-2-line` | `#0000002E` |

---

## 5. Neutral 스케일

| 단계 | 값 | 단계 | 값 |
|---|---|---|---|
| neutral-0 | `#000000` | neutral-45 | `#6A6A6A` |
| neutral-4 | `#0F0F0F` | neutral-65 | `#9E9E9E` |
| neutral-9 | `#191919` | neutral-70 | `#ABABAB` |
| neutral-12 | `#1F1F1F` | neutral-78 | `#C1C1C1` |
| neutral-14 | `#242424` | neutral-80 | `#C6C6C6` |
| neutral-15 | `#262626` | neutral-90 | `#E2E2E2` |
| neutral-18 | `#2C2C2C` | neutral-92 | `#E9E9E9` |
| neutral-21 | `#333333` | neutral-95 | `#F0F0F0` |
| neutral-24 | `#393939` | neutral-97 | `#F7F7F7` |
| neutral-29 | `#444444` | neutral-98 | `#FAFAFA` |
| neutral-34 | `#505050` | neutral-100 | `#FFFFFF` |

---

## 6. 시맨틱 컬러

| 의미 | 10 | 30 | 40 | 45 | **50** | 55 |
|---|---|---|---|---|---|---|
| Error | `#410002` | `#93000A` | `#BC1217` | `#CF2322` | **`#E1322D`** | `#F33F38` |
| Warning | `#6A3B00` | `#AF6500` | `#D47B00` | `#E78600` | **`#FA9200`** | `#FFA444` |
| Positive | `#002109` | `#005322` | `#006E2F` | `#007E37` | **`#008A3D`** | `#1F9748` |

---

## 7. 기능별 컬러

| 기능 | 30 | 40 | 45 | **50** | 55 |
|---|---|---|---|---|---|
| Bookmark (북마크) | `#BA7C00` | `#DD9400` | `#EEA100` | **`#FFAE17`** | `#FFC165` |
| Scrapbook (스크랩북) | `#B7202C` | `#DA3B41` | `#EC484D` | **`#FF5659`** | `#FF706F` |
| Toolbox (도구모음) | `#0054B3` | `#1E6CDA` | `#3279E7` | **`#4285F4`** | `#5894FF` |
| Secret (시크릿 모드) | `#00061E` | `#0D1E44` | `#19284F` | **`#25345B`** | `#303F66` |
| Purple | - | `#6A39DF` | - | **`#7E58FA`** | - |

참고 단계: bookmark-10 `#784F00`, scrapbook-10 `#68000F`, secret-60 `#364468`

---

## 8. 참고: 네이버 기업 컬러

| 이름 | 값 | 비고 |
|---|---|---|
| NAVER Green | `#03C75A` | 네이버 공식 브랜드 가이드 기준 (RGB 3 199 90, PANTONE 2270C) |

웨일 CSS에서는 `--color-point-search-engine-naver` (검색엔진 포인트 색)로만 쓰이고, 웨일 UI의 주색은 아닙니다.
출처: https://navercorp.com/company/brandGuide

---

## 9. CSS 변수 스니펫 (핵심 토큰)

```css
:root {
  /* Surface */
  --whale-surface: #FFFFFF;
  --whale-surface-search: #E9EDF3;
  --whale-surface-footer: #F5F5F5;
  --whale-surface-dark: #1A1A1A;

  /* Primary */
  --whale-primary: #3869FF;
  --whale-primary-hover: #2D5AE0;
  --whale-primary-link: #0B4EE6;
  --whale-on-primary: #FFFFFF;

  /* Brand */
  --whale-green: #00A392;

  /* Text */
  --whale-on-surface: #1A1A1A;
  --whale-on-surface-variant: #555555;
  --whale-muted: #777777;
  --whale-separator: rgba(0, 0, 0, .08);

  /* Semantic */
  --whale-error: #E1322D;
  --whale-warning: #FA9200;
  --whale-positive: #008A3D;
}

@media (prefers-color-scheme: dark) {
  :root {
    --whale-surface: #202020;
    --whale-surface-search: #363638;
    --whale-primary-link: #5782FF;
    --whale-on-surface: #FFFFFFF4;
  }
}
```

> 다크 모드 블록은 위에서 확인한 라이트/다크 쌍 토큰을 조합한 예시입니다. 웨일 사이트의 다크 테마를 그대로 옮긴 값은 아닙니다.

### 사이트에서 추가로 쓴 웨일 토큰

README 표에는 없지만 웨일 사이트 CSS에 실제로 있는 토큰입니다.

| 값 | 웨일 사이트 토큰 | 사이트 용도 |
|---|---|---|
| `#E7EDFF` | `--color-ai-chip-primary` (Light) | 이용 단계 카드, 정보 카드, 칩 배경 |
| `#3869FF0F` | `--color-ai-hovered-primary` | Primary 옅은 배경 |
| `#3869FF26` | `--color-ref-primary-opacity-15` | 입력창 포커스 링 |
| `#FFF8E1` | `--landing-security-clean-start` | 혜택 카드(노랑), 안내 박스 배경 |
| `#FFFFFFCC` | `--color-ref-white-opacity-80` | 어두운 배경 위 보조 텍스트 |

---

## 10. 정적 사이트 (`site/`)

위 색상 토큰을 적용한 웨일페이 정적 웹사이트입니다. 기능 없이 HTML/CSS로만 만들었습니다.

| 파일 | 페이지 |
|---|---|
| `index.html` | 홈 (데스크톱: 좌측 서비스 소개 패널 + 480px 앱 컬럼) |
| `info.html` | 이용안내 (7단계 절차 + FAQ 요약) |
| `faq.html` | 자주 묻는 질문 (카테고리 아코디언) |
| `notice.html` | 공지사항 목록 |
| `brand.html` / `company.html` | 브랜드소개 / 회사소개 |
| `partnership.html` | 제휴문의 폼 (전송 기능 없음) |
| `required-documents.html` | 비용유형별 구비서류 |
| `terms.html` / `personal.html` / `third-party.html` | 약관류 (조항 골격만, 본문 OOO) |
| `menu.html` / `login.html` | 전체 메뉴 / 로그인 화면 |
| `css/style.css` | 공통 스타일 (Whale 토큰) |
| `js/main.js` | 홈 롤링 요소 (배너 자동 롤링, 영상 Q&A 이동, 혜택 카드 버튼, 후기 무한 흐름) |
| `css/promo.css` / `js/promo.js` | 좌측 서비스 소개 패널 (1280px 이상) 스타일과 롤링 (대표 문구 키워드 순환, 이용 단계 자동 하이라이트) |

- 실행: `cd site && python3 -m http.server 8000` 후 http://localhost:8000
- 좌측 패널은 화면 높이에 고정되고 패널 안에서 따로 스크롤됩니다. 7개 섹션: 대표 문구, 포인트, 대화형 활용 예, 인터뷰 영상, 이용 단계, 가이드 카드, 자금 흐름.
- 좌측 패널 대표 비주얼 사진은 `site/images/hero/visual01.jpg` ~ `visual05.jpg` 에 넣으면 자동으로 표시됩니다 (세로형, 약 340×640px 권장). 파일이 없으면 그린 배경과 설명 글자가 보입니다.

  | 파일 | 장면 | 함께 바뀌는 계약 카드 / 비용 유형 |
  |---|---|---|
  | `visual01.jpg` | 상가 건물 외관 | OO상가 101호 임대료 / 임대·관리 |
  | `visual02.jpg` | 매장 인테리어 공사 | 매장 인테리어 잔금 / 공사·이사 |
  | `visual03.jpg` | 직원과 함께 일하는 매장 | 12월 직원 급여 / 인건비 |
  | `visual04.jpg` | 물류·매입 창고 | OO상사 매입대금 / 거래대금 |
  | `visual05.jpg` | 학원 강의실 | OO학원 수강료 / 교육 |

  휴대폰(250×530)은 CSS로 그린 최신 스마트폰 모양입니다: 메탈 프레임(`.pa-phone`), 측면 버튼(`::before/::after`), 검은 베젤(`.pa-phone-screen`), 다이내믹 아일랜드(`.pa-island`), 9:41 상태 표시줄(`.pa-status`), 홈 인디케이터(`.pa-home`). 사진은 세로 비율이라 기존 680×1280 파일이 그대로 맞습니다.
  휴대폰 화면 위쪽에는 장면마다 웨일페이 푸시 알림(`.pa-push`)이 사진이 바뀐 뒤 약 0.5초 늦게 위에서 내려옵니다. 알림 문구는 `index.html` 의 `.pa-push` 5개에서 고칩니다.

  사진은 직접 촬영했거나 상업적 사용이 허용된 것만 쓰세요. 다른 회사 사이트의 이미지는 쓰지 않습니다.

  현재 들어간 사진 (Unsplash 무료 라이선스, 2026-12-11 내려받음, 680×1280 크롭):

  | 파일 | 작가 | 원본 |
  |---|---|---|
  | `visual01.jpg` | Phil Desforges | https://unsplash.com/photos/ow1mML1sOi0 |
  | `visual02.jpg` | Steffen Lemmerzahl | https://unsplash.com/photos/QhPvnuMvtEE |
  | `visual03.jpg` | Brent Gorwin | https://unsplash.com/photos/vhQUnmnOLys |
  | `visual04.jpg` | Ruchindra Gunasekara | https://unsplash.com/photos/GK8x_XCcDZg |
  | `visual05.jpg` | Rubén Rodriguez | https://unsplash.com/photos/IXTvnOOSTyU |

- 홈 메인은 **결제 시연 히어로**(`css/demo.css`, `js/demo.js`)입니다. 짙은 그린 → 민트 배경 위에 헤드라인 "사업 고정비, 카드 한 장으로"와 시작 버튼, 그 아래 유리 카드 안에서 결제 과정이 자동 재생됩니다.
  - 장면: 비용 선택(터치 표시가 눌러 줌) → 금액 타이핑 + 결제 방법 선택 → 결제 완료 + 송금 완료 푸시. 확대/줌 아웃 카메라가 따라갑니다. 임대료 → 인건비 → 매입대금 순으로 반복(한 바퀴 약 10초).
  - 시나리오는 `js/demo.js` 의 `SCENARIOS` 배열에서 바꿉니다. 탭이 숨겨지면 멈추고, 모션 줄이기 설정이면 금액 입력 장면만 멈춰 보입니다.
  - 연출 구조만 참고했고(제품을 직접 쓰는 장면을 크게 보여 주는 히어로), 화면·문구·색은 모두 웨일페이용으로 새로 만들었습니다.
  - 이전 로고 인트로(`css/intro.css`, `js/intro.js`)는 파일만 남아 있고 홈에서는 쓰지 않습니다.
  - 아래 표의 배너 사진 4장은 현재 화면에 쓰이지 않지만 파일은 남겨 두었습니다.
- 홈 배너와 인터뷰 영상 썸네일도 사진입니다 (Unsplash 무료 라이선스, 2026-12-11 내려받음). 사진 위에는 어두운 막(`.ph.photo::before`)을 깔아 흰 글자가 읽히게 했고, 썸네일의 재생 버튼은 모양만 있습니다.

  | 파일 | 자리 | 작가 | 원본 |
  |---|---|---|---|
  | `images/banner/banner-transfer.jpg` | 배너 1 · 365일 당일 송금 | Emiliano Cicero | https://unsplash.com/photos/H8vNrTpzReM |
  | `images/banner/banner-points.jpg` | 배너 2 · 이용료 적립 | Towfiqu barbhuiya | https://unsplash.com/photos/HNPrWOH2Z8U |
  | `images/banner/banner-review.jpg` | 배너 3 · 빠른 심사 | 2H Media | https://unsplash.com/photos/3q4V539j_bw |
  | `images/banner/banner-chat.jpg` | 배너 4 · 챗봇 상담 | Gilles Lambert | https://unsplash.com/photos/pb_lF8VWaPU |
  | `images/interview.jpg` | 인터뷰 영상 썸네일 (2곳) | Ellicia | https://unsplash.com/photos/24HcJhf0u6M |
- 롤링은 마우스를 올리거나 터치하면 멈추고, OS에서 '동작 줄이기'를 켜면 자동 롤링과 후기 흐름이 꺼집니다.
- 이미지 자리는 모두 자리표시자(`.ph`)입니다. 실제 이미지로 바꿔 넣으면 됩니다.
- 회사 정보, 이용료율, 외부 상표(앱스토어, 소셜 로그인, 메신저, 수상 로고)는 `OOO`로 비워 두었습니다.
- 홈 후기 카드는 레이아웃 확인용 예시입니다. 실제 후기를 받기 전에는 공개하지 마세요.

### 색상 적용 규칙

| 역할 | 색상 | 적용 위치 |
|---|---|---|
| 브랜드 면적 | Whale Green `#008678` → `#006B5F` / `#003731` 그라디언트 | 이용안내·회사소개 상단 배너, 브랜드 로고 박스 |
| 브랜드 포인트 | `#00A392` (로고, 인디케이터), `#008678` (흰 글씨가 올라가는 바·번호) | 로고, 영상 Q&A 바, 단계 번호, 페이지네이션, 탭바 선택 |
| 브랜드 옅은 배경 | `#00A39219`, `#00A39233` | 이미지 자리표시자, 단계 카드, 정보 카드, 서류 칩 |
| 행동 유도 (CTA) | Primary Blue `#3869FF` / hover `#2D5AE0` | 버튼, 입력창 포커스 (웨일 사이트와 같은 규칙) |

- `#00A392` 위의 흰 글씨는 대비가 3.16:1이라 큰 글씨에만 씁니다. 작은 흰 글씨 배경에는 `#008678`(4.49:1)이나 `#006B5F`(6.43:1)를 씁니다.

## 10-1. "이럴 때 쓰는 웨일페이" 노트북 장면

좌측 패널 3번 섹션은 노트북 장면입니다(`css/scene.css`, CSS만 사용).

- 구성: pa-hero 와 같은 연한 그린·블루 배경, 밝은 받침대(흰 윗면·결·옅은 그린 대각선 그림자), 노트북(베젤·카메라·힌지 받침)
- 화면 안에는 웨일페이 페이지(상단 바 + 제목 + 대화 말풍선)를 92%로 축소해 넣고, 18초 주기로 천천히 끝까지 내려갔다가 다시 올라옵니다. 마우스를 올리면 멈춥니다.
- 대화 문구는 `index.html` 의 `.pa-screen-page` 안 말풍선에서 고칩니다. 내용 길이가 바뀌어도 끝까지 스크롤됩니다.
- 화면 크기는 `.pa-stage` 의 `--screen-w`, `--screen-h`, 축소율은 `--zoom` 으로 조절합니다.
- 모션 줄이기 설정이면 자동 스크롤 대신 화면 안을 직접 스크롤할 수 있습니다.
- 참고 영상(외부 Vimeo)은 다른 회사 사이트가 담긴 영상이라 넣지 않고, 연출만 참고해 새로 그렸습니다.

## 10-2. 홈 비용 유형 메뉴

홈의 비용 유형 11종은 "대표 카드 + 작은 아이콘(벤토)" 레이아웃입니다 (`.pay-types`).

- 머리말: "어떤 비용을 카드로 낼까요?" + 오른쪽 "받는 분은 현금으로 받아요" 알약
- 대표 카드(`.tile-feature`): 임대료. "가장 많이 결제해요", "결제하기 ›"
- 중간 카드(`.tile-mid`): 인건비, 관리비
- 작은 아이콘(`.tile`) 8개: 파스텔 동그라미 아이콘. 색은 결제 성격: 매달 = 그린(`t-green`), 한 번 = 블루(`t-blue`), 필요할 때 = 옐로(`t-yellow`)
- 아래 "비용별 구비서류 전체 보기 ›" 링크
- 마우스를 올리면 아이콘이 살짝 기울며 튀어 오릅니다 (모션 줄이기 설정이면 없음)

## 11. 웨일 아이콘

사이트의 이모지는 모두 웨일페이 전용 아이콘 세트로 바꿨습니다. 37종이 `site/images/icons.svg` 한 파일(SVG 스프라이트)에 들어 있고, 전체 목록은 브랜드 소개 페이지(`brand.html`)에서 볼 수 있습니다.

| 규칙 | 값 |
|---|---|
| 그리드 | 24×24 |
| 외곽선 | 1.8px, 둥근 끝, `currentColor` (기본 `--whale-green-deep`) |
| 면 | `--wi-fill` (기본 `--whale-green-tint-strong`) |
| 표식 | 오른쪽 위 파란 물방울 `--wi-accent` (기본 `--primary`): 고래가 뿜는 물줄기. 고래 아이콘만 머리 위에 둠 |
| 크기 | `1em`: 감싼 요소의 `font-size` 를 따름 |

사용법:

```html
<svg class="wi" aria-hidden="true"><use href="images/icons.svg#wi-card"/></svg>
```

- 색은 감싼 요소에서 `color`, `--wi-fill`, `--wi-accent`, `--wi-bg` 로 바꿉니다 (예: `.brand-hero .ph .wi`).
- 아이콘 추가와 수정은 `site/images/build_icons.py` 의 `ICONS` 에서 한 뒤 `python3 site/images/build_icons.py site/images/icons.svg` 로 다시 만듭니다.
- 리뷰 별점(★)은 의미가 다른 기호라 그대로 두었습니다.
- 스프라이트를 외부 파일로 참조하므로 `file://` 로 직접 열면 아이콘이 보이지 않습니다. 로컬 서버로 여세요.

## 12. 색 테마 (그린 ↔ 웨일 나이트)

모든 페이지 왼쪽 아래(모바일은 탭바 위)에 **테마** 전환 버튼이 있습니다. 고른 테마는 브라우저에 기억되어 다른 페이지에서도 유지됩니다.

| 토큰 자리 | 그린 (기본) | 웨일 나이트 |
|---|---|---|
| 브랜드 `--whale-green` | `#00A392` | `#2F5BFF` 일렉트릭 블루 |
| 브랜드 진한색 `--whale-green-deep` | `#006B5F` | `#1A2FA8` |
| 가장 어두운색 `--whale-green-darkest` | `#003731` | `#03061F` 밤하늘 남색 |
| 보조 `--primary` | `#3869FF` | `#12A4FF` 스카이 |
| 보조 연한 배경 `--surface-primary-tint` | `#E7EDFF` | `#E4F4FF` |

- 웨일 나이트는 웨일 브라우저 소개 영상의 색 흐름(검은 남색 → 일렉트릭 블루 → 하늘빛 흰색)을 웨일페이 토큰에 대입한 것입니다. 홈 결제 시연 히어로 배경도 그 흐름대로 바뀝니다.
- 파일: `css/theme.css`(웨일 나이트 값과 버튼 모양), `js/theme.js`(전환과 기억, head 에서 먼저 실행해 깜빡임 없음).
- 그림자 색도 테마를 따르도록 `--brand-rgb`, `--brand-dark-rgb` 변수로 바꿨습니다.
- 테마를 하나 더 늘리려면 `theme.css` 에 `html[data-theme="이름"]` 블록을 만들고 `theme.js` 의 `THEMES` 배열에 추가합니다.

## 13. v4 PC 시안 (`site/v4/pc/`)

v3 PC 의 배치(칸 위치와 크기)는 그대로 두고, 계산기 아래의 큰 아이콘을 사진·동영상으로 바꾸고 새 CI(웨일즈페이)를 적용한 시안입니다. 모바일은 아직 없습니다.

- 새 CI: `images/logo.svg`(가로 로고), `images/symbol.svg`(고래 심벌, 파비콘 겸용). 원본 AI 파일의 벡터를 그대로 옮겼습니다.
- 기본 색은 CI 에 맞춰 웨일 나이트(파랑)입니다(`<html data-default-theme="night">`). 방문자가 직접 고른 테마가 있으면 그것이 먼저입니다.
- 동영상: `index.html` 의 `.video-card` 에서 `data-video`(파일), `<img>`(대표 사진), 문구를 바꿉니다. 지금 파일 `video/payment-flow.mp4` 는 v1 홈의 결제 시연 화면을 녹화한 것(23초, 소리 없음)입니다.
- 사진은 10절에 출처를 적은 기존 사진을 다시 썼습니다.
- 후기는 자리 확인용 예시입니다. 실제 후기를 받으면 `.voice-slide` 문구를 바꾸고 '후기 예시' 표시를 지웁니다.
- 사진·동영상 스타일은 `css/media.css`, 계산기·배너 넘김·서류 창은 `site/v3/common/` 을 함께 씁니다. v3 공용 파일을 고치면 v4 에도 반영됩니다.

## 14. v5 PC 시안 (`site/v5/pc/`)

v4 에서 1단(메인 배너, 비용 박스)을 바꾼 시안입니다. 모바일은 `site/v5/mobile/` 에 따로 있고, 휴대폰으로 PC 주소를 열면 모바일로 보냅니다.

- CI: `images/logo.svg`(W 와 고래 꼬리, 헤더에서 높이 64px), `images/symbol.svg`(파비콘, 휴대폰 알림). `261216whalespay_cmyk_최종.ai` 의 벡터에서 뽑고 음영은 그라데이션으로 다시 그렸습니다. v4 는 이전 CI 그대로입니다.
- 1단 높이는 브라우저 화면에 맞춰 꽉 찹니다(최소 560px). 값은 `css/hero.css` 의 `--hero-h` 입니다.
- 비용 박스는 임대료 한 줄과 2열 타일(`.cost-list`)이 남는 높이를 나눠 채웁니다. 배치 후보 3개는 `site/v5/pick/` 에 있습니다(A 채택).
- 비용 박스 아래에 **결제하기** 버튼이 있습니다.
- 배너 순서: 1 여러 대의 휴대폰(v4 와 같음), 2 v1 홈의 큰 휴대폰과 카드(`js/big-phone.js`, 모양은 `site/css/promo.css`), 3 휴대폰 속 파도 영상(`video/wave.mp4` 30.5초 반복, `js/banner-video.js`), 4·5 실사 사진.
- 비용 아이콘은 `images/icons/<비용 id>.png`(192px 3D 아이콘)입니다. 같은 이름으로 덮어쓰면 비용 박스, 계산기, 서류 창, 배너 휴대폰에 함께 바뀝니다. 임대료(상가)는 같은 스타일로 직접 렌더링한 것이고 512px 원본과 다른 후보는 `site/v5/rent/` 에 있습니다.
- 비용 외 이모지 12개(`contract, review, card, send, faq, chat, partner, secure, bank, no-interest, receipt, fast`)도 같은 폴더의 3D 아이콘입니다. 메뉴·화살표·닫기·재생·별점은 선 아이콘 그대로입니다.
- 3D 아이콘 시안은 `design/v5-icons3d/index.html` 에 있습니다(A 채택). 512px 원본은 `img/`, 쓰지 않은 버튼 아이콘 6개도 함께 있습니다. 다시 그릴 때는 `render/` 에서 `npm i` → `npx esbuild main.js --bundle --minify --outfile=b.js` → `node go.mjs <크롬 경로> 1024 260 card` 순서로 실행합니다.
- 나머지 구역은 `site/v4/pc/` 의 css, js, 영상을 함께 씁니다. v4 파일을 고치면 v5 에도 반영됩니다.

### v5 모바일 (`site/v5/mobile/`)

- 내용은 v5 PC 와 같고 배치만 다릅니다. 헤더·계산기·푸터 모양은 `site/v3/mobile/css/mobile.css`, 바뀐 구역은 `css/mobile.css` 입니다.
- 배너는 첫 화면을 채우되 다음 구역 제목이 살짝 보이게 `--hero-peek` 만큼 남깁니다.
- 비용 아이콘(`site/v5/pc/images/icons/`), 큰 휴대폰(`big-phone.js`, `big-phone.css`), 파도 영상(`banner-video.js`, `banner-video.css`)은 PC 와 같은 파일을 씁니다.
- 로고와 심벌은 `pc/images/` 와 `mobile/images/` 두 곳에 있습니다. 바꿀 때 둘 다 바꿉니다.

## 15. v6 시안 (`site/v6/`)

v5 에서 PC 1단 크기와 배너 순서만 바꾼 시안입니다. css, js, 그림, 영상은 `site/v5/` 를 함께 쓰므로 v5 파일을 고치면 v6 에도 반영됩니다.

- PC 1단 높이는 v4 와 같은 462px 이고, 화면이 낮으면 390px 까지 줄어듭니다(`pc/css/hero.css` 의 `--hero-h`). 첫 화면에 계산기 제목과 "보낼 금액만 넣으면…" 안내까지 보이게 맞춘 값이며, 창 높이 약 710px 이상에서 보입니다.
- PC 헤더 로고는 높이 40px(v5 는 64px)이고 메뉴는 화면 가운데에 둡니다.
- 배너 순서(PC·모바일): 1 파도 영상, 2 여러 대의 휴대폰, 3 큰 휴대폰과 카드, 4·5 실사 사진.
- `images/logo.svg`, `images/symbol.svg` 는 v4 의 공용 js 가 페이지 기준 경로로 읽어서 폴더마다 하나씩 둡니다.
