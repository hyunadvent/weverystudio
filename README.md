# WEVERY STUDIO 홈페이지

1인 게임 스튜디오 WEVERY 의 홈페이지입니다 (https://weverystudio.com/ 에 올릴 예정). Astro 로 만든 정적 사이트입니다.

## 실행

```powershell
npm install
npm run dev
```

http://localhost:4321/ 에서 열립니다. `npm run build` 하면 `dist/` 에 올릴 파일이 생깁니다.

## 고치는 곳

- 프로젝트 소개, 개발 과정, 영상 목록, 사업자 정보, Threads 주소: `src/data/site.ts`
- 디자인 원칙(색, 글꼴, 하지 않는 것): `DESIGN.md`
- 영상과 그림: `public/media/<프로젝트>/`. 메틀리에와 hold & seek 영상은 실제 게임을 녹화한 것이고, 우리쌤·우리습관 영상은 설계서의 화면 시안을 이어 붙인 것입니다.
- 개발 기간(날짜, 기간, 커밋 수)은 사이트에 쓰지 않습니다.

## 배포

`main` 에 push 하면 `.github/workflows/deploy.yml` 이 사이트를 만들어 GitHub Pages 에 올립니다.
저장소 Settings → Pages 에서 Source 는 GitHub Actions, Custom domain 은 `weverystudio.com` 으로 둡니다.
