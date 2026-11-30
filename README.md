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

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2Fhnjnkm%2Fblog%2Ftree%2Fmain%2Fcomments)

버튼을 열고 Cloudflare에 로그인한 뒤 안내에 따라 배포합니다. Cloudflare는 댓글 서버 코드만 새 GitHub 저장소로 복사합니다. 배포 완료 후 Worker의 공개 HTTPS 주소를 복사합니다.

기존 블로그를 연결하려면 GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables**에 Worker 주소를 `PUBLIC_COMMENTS_API`로 등록하고 **Actions → Deploy to GitHub Pages → Run workflow**를 실행합니다. 주소 끝에 `/comments`를 붙이지 않습니다.

CLI에서 기존 저장소로 직접 배포하려면 저장소 루트에서 `npx wrangler deploy --config comments/wrangler.jsonc`를 실행합니다. Worker의 `ALLOWED_ORIGIN`에는 사이트의 오리진을 설정합니다. 댓글 비밀번호는 8자 이상이며 원문은 저장하지 않습니다.

### 썸네일 제작 기준

- 1280 × 720px(16:9) WebP로 저장하고, 같은 주제의 글과 번역본에는 같은 썸네일을 사용합니다.
- 연한 하늘색 배경과 파란 선을 공통으로 사용합니다.
- 로고나 제품 하나를 정돈된 기하 형태로 중앙에 배치하고, 얇은 윤곽선과 사선 해칭으로 표현합니다.
- 점선 기준선과 작은 앵커 점을 더해 작도 느낌을 살립니다. 텍스트가 필요한 경우에만 영어를 사용하고, 홈페이지와 동일한 GulimChe(굴림체)로 조판합니다.
- 배경 팔레트는 아이스 블루(#EFF8FC–#E7F2FC), 선은 중간 밝기의 파란색으로 맞춥니다. 주제가 바뀌어도 색 체계를 공유합니다.
- 피사체는 화면 중앙에 높이의 약 절반 크기로 배치합니다. 주변에 얇은 사각 가이드와 앵커 점을 두고, 축과 대각선은 옅은 점선으로 그립니다. 사선 해칭은 피사체 윤곽 안에만 넣습니다.
- 다음 썸네일의 기준 이미지로 [힉스필드](public/images/covers/higgsfield-blueprint.webp)와 [책상 조명](public/images/covers/desk-lamp-blueprint.webp)을 사용합니다.
- 작도 썸네일은 `coverStyle: blueprint`로 지정합니다. 사이트에서 검은 사각 점을 3열 × 2행 격자(좌우 여백과 점 사이 가로 간격 동일)에 자동 배치하므로, 원본 이미지에 해당 점을 중복해서 넣지 않습니다.
