# Living Archive

테크와 리빙을 다루는 독립 매거진 초안입니다. Graphic Archive의 검은 배경, 데스크톱 사이드바, 얇은 구분선과 이미지 목록을 기사 형식에 적용했습니다. 매체명은 가칭입니다.

## 실행

Node.js 24 환경에서 실행합니다.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. Cloudflare 정적 배포에서도 빌드 명령 `npm run build`와 출력 디렉터리 `dist`를 사용할 수 있습니다.

## 기사 작성

`src/content/articles/`에 Markdown 파일을 추가합니다. 파일명은 기사 주소가 됩니다. `category`는 주제, `type`은 기사 유형입니다. 최신 목록과 각 카테고리는 발행일 기준으로 정렬합니다. `draft: true`는 공개 빌드에서 제외합니다.

샘플 기사에는 AI로 제작한 콘셉트 이미지를 사용합니다.

## GitHub Pages

저장소의 Settings → Pages에서 Source를 GitHub Actions로 선택합니다.
`main`에 변경이 올라가면 배포 워크플로가 정적 사이트를 빌드합니다.

## 댓글

기사별 댓글은 별도 Cloudflare Worker에서 처리합니다. 번역본은 같은 댓글 스레드를 공유합니다.

1. Cloudflare에 로그인하고 저장소 루트에서 `npx wrangler deploy --config comments/wrangler.jsonc`를 실행합니다.
2. GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables**에 Worker의 HTTPS 주소를 `PUBLIC_COMMENTS_API`로 등록합니다. 주소 끝에 `/comments`를 붙이지 않습니다.
3. **Actions → Deploy to GitHub Pages → Run workflow**로 다시 배포합니다.

Worker의 `ALLOWED_ORIGIN`에는 사이트의 오리진만 넣습니다(예: `https://hnjnkm.github.io`). 브라우저의 댓글 비밀번호는 기존 서비스 비밀번호와 별개로 8자 이상을 사용합니다. 원문 비밀번호는 저장하지 않습니다.
