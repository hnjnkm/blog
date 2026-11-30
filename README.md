# judehome · 주드네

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

본문 이미지 캡션은 모바일에서 한 줄에 읽을 수 있도록 핵심만 짧게 씁니다.

### 썸네일 제작 기준과 재사용 프롬프트

```text
주드네의 확정된 컬러 카드 스타일로 [글 주제]의 썸네일을 만들어줘.

- 16:9 CSS 카드로 만들고 사이트의 기존 카드 곡률과 스무딩을 사용해. 카드 중앙은 단색으로 칠하고, 가장자리 색이 안쪽으로 부드럽게 번지도록 이너 섀도를 넣어.
- 팔레트는 현재 사이트와 동일하게 써. 테크는 하늘색 #8FC9DF에 분홍 #DF8FB5, 리빙은 연두 #BFE481에 코발트 #3C60BD야. 중앙색은 카테고리별로 고정해. 가장자리 색은 주제별로 `coverGlow`에 지정할 수 있어. 힉스필드는 분홍, 챗GPT는 노랑 #F3E656을 사용해.
- 글의 핵심만 짧은 영어 소문자로 적어. 가운데 정렬하고 반드시 2~3줄로 나눠. 예를 들어 higgsfield / pricing은 두 줄, desk / lamp / guide는 세 줄이야.
- 사이트의 굴림체(GulimChe)를 사용해. 굵기는 500, 자간은 −0.065em로 하고 큰 글자를 좁은 행간에 쌓아. 현재 SVG 640 × 360 기준 글자 크기는 73.6, 줄 간격은 62야.
- 검은 글자에는 스트로크를 주지 마. 글자의 채움 마스크를 확장해 뒤에 하나로 이어지는 흰 도형을 만들고, 모서리를 부드럽게 다듬어. i의 점 주변이나 줄 사이의 작은 틈을 메워서 배경색이 새지 않게 하고, 검은 글자는 마지막에 올려.
- 썸네일 요소는 컬러 카드와 제목만 써. 이미지, 아이콘, 격자 점은 넣지 마.
```

사이트에 추가할 때는 `coverStyle: color-card`를 사용합니다. 영어판 글의 `coverTitle`에 줄바꿈을 넣으면 모든 언어 페이지가 같은 썸네일 문구를 사용합니다.

```yaml
coverStyle: color-card
coverTitle: "higgsfield\npricing"
```
