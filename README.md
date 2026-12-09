# 괴이현상해결사무소 — 설정집

호러·오컬트·괴담 시뮬레이션 《괴이현상해결사무소》의 설정집 페이지입니다.

## GitHub Pages로 올리는 법

1. 새 저장소를 만들고, 이 폴더의 **내용물 전체**를 저장소 최상단에 올립니다.
   (`index.html`이 저장소 맨 위에 있어야 합니다.)
2. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`,
   Branch를 `main` / `/ (root)`로 지정하고 저장합니다.
3. 1~2분 뒤 `https://<계정명>.github.io/<저장소명>/` 주소로 열립니다.

## 파일 구성

| 경로 | 내용 |
| --- | --- |
| `index.html` | 페이지 본문 (세계관·노선 등급·괴이도감·승차권·시스템·업무폰·이용 안내) |
| `data.js` | 인물 12명 데이터 (사무소 6 · 괴이 6) — 문구 수정은 여기서 |
| `bestiary.js` | 괴이도감 30종 데이터 — 종 추가·수정은 여기서 |
| `app.js` | 카드 생성, 인물·도감 열람 창, 등급 서랍 필터, 스포일러 장막, 태그 복사 |
| `ui.css` | 봇 화면 미리보기 스타일 (상태창 · 연락 창 · 의뢰 카드) — 봇 정규식과 같은 디자인 |
| `style.css` | 디자인 |
| `assets/img/` | 표지, 로고, 인물 이미지 (생성 정보 제거된 WebP) |
| `.nojekyll` | GitHub Pages가 파일을 가공하지 않게 하는 빈 파일 (지우지 마세요) |

## 인물 추가·수정

`data.js`의 `OFFICE`(사무소) 또는 `ANOMALIES`(괴이) 배열에 항목을 추가하고,
`assets/img/chars/`에 `번호_영문id_portrait.webp`, `번호_영문id_full.webp` 두 장을 넣으면 됩니다.

## 링크

인물 기록 창과 도감 카드는 주소로 바로 열 수 있습니다. 예: `…/#p-jinwon`, `…/#a-keeper`, `…/#b-26`

## 괴이도감 추가·수정

`bestiary.js`의 `BESTIARY` 배열에 항목을 추가합니다. `r0`(평소 등급)·`r1`(노선 변경 후 등급)은
`platform` `local` `express` `limited` `terminus` `oos` 중 하나이고, `omens`는 꼭 세 개여야 합니다.
`turn`·`omens`·`change`·`master`·`secret`은 열람 창의 기밀 장막 안에 들어갑니다.
