# test


## 라운지 임시 UI 검수

- [홈페이지](https://minsukong.github.io/buildTest/website/preview/)
- [WebView](https://minsukong.github.io/buildTest/webview/preview/)
- [Storybook](https://minsukong.github.io/buildTest/storybook/)

GitHub Pages는 main 브랜치 루트에서 제공합니다. 이 저장소에는 정적 빌드 결과만 게시합니다.
원본은 `lounge-docs/front-end`에서 관리합니다. 홈페이지와 WebView는 같은 Next.js 앱을 사용합니다.
`npm run build:preview`를 실행할 때 `LOUNGE_PREVIEW_BASE_PATH`를 `/buildTest/website`와 `/buildTest/webview`로 각각 지정합니다.
각 빌드의 `web/dist/preview`를 해당 폴더에 배치하고, `npm run build-storybook`으로 생성한 Storybook을 `storybook/`에 배치합니다.
.nojekyll과 루트 index.html을 유지합니다. 이 화면은 운영 회원·결제 서비스가 아닙니다.
