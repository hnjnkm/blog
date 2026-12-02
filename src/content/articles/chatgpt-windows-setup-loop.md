---
title: "챗GPT ‘Windows 설정이 완료되지 않았습니다’ 무한 반복 해결 방법"
description: "ChatGPT 윈도우 데스크톱 앱에서 Windows 설정이 완료되지 않았습니다 화면이 반복될 때, 기존 Codex 설정 파일을 백업하고 앱을 다시 여는 방법입니다."
cardSummary: "챗GPT 윈도우 앱에서 같은 설정 화면이 계속 떴습니다. 기존 Codex 설정 파일을 백업한 뒤 다시 실행하는 방법을 정리했습니다."
topic: chatgpt
category: tech
type: guide
publishedAt: 2026-12-02
draft: true
cover: "/images/covers/chatgpt-pricing-photo.webp"
coverAlt: "밝은 작업실의 흰 책상 위에 놓인 노트북"
coverStyle: "photo"
shareImage: "/images/og/covers/chatgpt-pricing-photo.jpg"
coverCredit: "Andrew Neel / Unsplash"
---

윈도우에서 챗GPT 데스크톱 앱을 설정하다가 ‘Windows 설정이 완료되지 않았습니다’라는 화면을 만났습니다. 여기서 진행하려고 해도 자꾸 같은 화면으로 돌아왔습니다. 저도 이 오류를 겪다가 해결법을 찾아봤고, 기존 Codex 설정 파일의 이름을 바꿔둔 뒤 앱을 다시 여는 방법을 확인했습니다. 이 글은 챗GPT 앱 안에서 같은 설정 화면이 반복될 때 따라 할 수 있는 절차입니다.

## 1. 챗GPT를 닫고 기존 설정 파일을 확인합니다.

챗GPT를 완전히 종료하고 시작 메뉴에서 PowerShell을 엽니다. 아래 명령을 실행하면 현재 윈도우 사용자 폴더 안의 `.codex\config.toml` 파일이 있는지 확인할 수 있습니다.

```powershell
Test-Path -LiteralPath "$HOME\.codex\config.toml" -PathType Leaf
```

결과가 `True`면 다음 단계로 넘어갑니다. `False`가 나오면 이 위치에 이름을 바꿀 설정 파일이 없으므로 이 방법은 여기서 멈춥니다.

## 2. config.toml의 이름을 바꿔 백업합니다.

같은 PowerShell 창에서 아래 명령을 실행합니다. 원래 파일 뒤에 날짜와 시간을 붙여 보관합니다. 기존 Codex 설정을 따로 바꿔둔 적이 있더라도 필요할 때 원래 파일로 돌아갈 수 있습니다.

```powershell
$backup = "config.toml.backup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
Rename-Item -LiteralPath "$HOME\.codex\config.toml" -NewName $backup
```

## 3. 챗GPT를 다시 열어 설정 화면을 확인합니다.

챗GPT 데스크톱 앱을 다시 엽니다. 참고한 글에서는 기존 설정 파일을 빼둔 상태로 실행하자 반복되던 화면을 지나 앱을 사용할 수 있었다고 합니다. 같은 화면이 계속 뜨면 원인이 다를 수 있습니다.

기존 설정을 되돌리려면 챗GPT를 다시 종료한 뒤 `.codex` 폴더를 엽니다. 새 `config.toml`이 생겼다면 먼저 다른 이름으로 옮겨두고, 앞에서 백업한 파일의 이름을 `config.toml`로 돌려놓으면 됩니다.

## 출처

<div class="article-sources">
  <a class="source-chip card-chip smoothed" href="https://www.thetraffic.co.kr/Blog/?bmode=view&amp;idx=172460041">더트래픽 · 챗GPT Windows 설정 오류 해결 사례</a>
</div>
