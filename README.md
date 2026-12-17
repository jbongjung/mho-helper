# 몬헌 아웃랜더스 도우미

몬스터헌터 아웃랜더스 일일숙제 · 이벤트 · 과금 효율 · 모험가 장비/삽화 가이드 웹앱.

- 체크리스트, 과금 기록, 모험가 보유 기록은 **각자 브라우저의 localStorage**에만 저장됩니다. 서버로 전송되지 않고, 다른 사람과 공유되지 않습니다.
- 정적 사이트라 GitHub Pages로 그대로 배포됩니다.

## 배포 (GitHub Pages)

1. 이 저장소를 GitHub에 올립니다.
2. 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 선택합니다.
   (포함된 `.github/workflows/pages.yml`이 push마다 자동 배포합니다. Source를 "Deploy from a branch / main / (root)"로 골라도 됩니다.)
3. 배포 주소는 `https://<계정>.github.io/mho-helper/` 입니다.

## 데이터 기준

- 숙제·이벤트·티어·장비·삽화: 2026-12-17 확인 (GameWith 무기별 최강 장비 12/12 업데이트 등). 주인공 헤비보우건 속성 세팅은 디시 개념글(헤보 세팅 정리 no=22878, 융광+속성7 no=21494)로 크로스체크, 다른 무기×속성은 디시 교복 글 미확인으로 기존 출처 유지
- 과금 효율표: [MHO 과금 플래너](https://grasscat1204.github.io/MHO-calculator/) 2026-11-30 업데이트 기준
- 출처 링크는 페이지 하단에 표기되어 있습니다. 시즌이 바뀌면 `data.js`를 갱신하세요.

## 업데이트 구조 (이중)
1. GitHub Actions `daily-update.yml`: 매일 06:35 KST에 `scripts/update_news.py`가 이벤트/모집·도감·모험가/주인공 세팅·과금 소스(GameWith/GameNavi/Game8/MHO 플래너) 접근 여부와 내용 해시를 확인해 `news.json`의 확인 시각·종료 이벤트 플래그·변경 감지(`changed_sources`)를 갱신하고, 디시 개념글 정보·공략 카테고리만 최근 3페이지에서 수집(기존 요약 보존, 추천수 갱신, 날짜순 정렬)해 커밋합니다. 스크래핑이 막힌 소스는 우회하지 않고 상태만 기록하므로, 새 이벤트·도감·세팅 본문이 자동으로 추가되지는 않습니다.
2. Muse 일일 점검(매일 07:30 KST): 변경 감지된 소스와 새 개념글을 확인해 이벤트·모집·뉴스·도감·세팅·팩·쿠폰 본문과 개념글 요약을 `data.js`/`news.json`에 반영합니다.
화면은 종료된 이벤트를 자동으로 접어 숨기고, 데이터 확인 시각을 표시합니다.
