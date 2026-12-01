# judehome · 주드네

테크와 리빙을 다루는 독립 블로그입니다. 글 작성, 이미지, 화면 및 발행 기준은 [주드네 운영·제작 가이드](docs/judehome-guide.md)에 정리했습니다.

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


## GitHub Pages

저장소의 Settings → Pages에서 Source를 GitHub Actions로 선택합니다.
`main`에 변경이 올라가면 배포 워크플로가 정적 사이트를 빌드합니다.

## 댓글

기사별 댓글은 별도 Cloudflare Worker에서 처리합니다. 번역본은 같은 댓글 스레드를 공유합니다.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2Fhnjnkm%2Fblog%2Ftree%2Fmain%2Fcomments)

버튼을 열고 Cloudflare에 로그인한 뒤 안내에 따라 배포합니다. Cloudflare는 댓글 서버 코드만 새 GitHub 저장소로 복사합니다. 배포 완료 후 Worker의 공개 HTTPS 주소를 복사합니다.

기존 블로그를 연결하려면 GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables**에 Worker 주소를 `PUBLIC_COMMENTS_API`로 등록하고 **Actions → Deploy to GitHub Pages → Run workflow**를 실행합니다. 주소 끝에 `/comments`를 붙이지 않습니다.

CLI에서 기존 저장소로 직접 배포하려면 저장소 루트에서 `npx wrangler deploy --config comments/wrangler.jsonc`를 실행합니다. Worker의 `CUSTOM_ORIGIN`은 `https://juderoom.com`이고, `ALLOWED_ORIGIN`은 기존 GitHub Pages 주소를 허용합니다. 댓글 비밀번호는 8자 이상이며 원문은 저장하지 않습니다.
