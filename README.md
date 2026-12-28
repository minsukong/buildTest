# 더라운지 UI 검수

- [메인 · 여정 등록 후](https://minsukong.github.io/buildTest/)
- [Storybook](https://minsukong.github.io/buildTest/storybook/)

메인 화면은 Storybook과 같은 예시 데이터를 사용합니다. 실제 회원·결제·항공편 서비스는 연결하지 않았습니다.

원본은 lounge-docs의 front-end에서 관리합니다. 정적 검수 빌드 시 LOUNGE_PREVIEW_BASE_PATH를 /buildTest로 지정하고 web/dist/preview의 내용을 루트에, Storybook 빌드 결과를 storybook/에 게시합니다.

lounge-docs main에 push하면 `.github/workflows/publish.yml`이 자동으로 빌드·게시합니다. 게시된 원본 커밋은 [review-version.txt](https://minsukong.github.io/buildTest/review-version.txt)에서 확인합니다. 수동 실행은 Actions의 Publish from lounge-docs에서 Run workflow를 누릅니다.
