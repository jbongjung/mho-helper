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

- 숙제·이벤트·티어·장비·삽화: 2026-12-17 확인 (GameWith 무기별 최강 장비 12/12 업데이트 등)
- 과금 효율표: [MHO 과금 플래너](https://grasscat1204.github.io/MHO-calculator/) 2026-11-30 업데이트 기준
- 출처 링크는 페이지 하단에 표기되어 있습니다. 시즌이 바뀌면 `data.js`를 갱신하세요.
