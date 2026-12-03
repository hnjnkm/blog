---
title: "뱀부랩 H·P·A 시리즈 비교: A1 mini부터 P3C·H3C까지"
description: "뱀부랩 3D 프린터 A·P·H 시리즈의 모델을 정리하고 출력 크기, 챔버, 다색·다재료 출력 방식을 비교합니다."
cardSummary: "A1 mini부터 A2L, P3C, H3C까지. 출력물 크기와 소재, 색을 바꾸는 횟수를 기준으로 각 시리즈를 고르는 방법을 정리했습니다."
topic: bambu-lab-a1
category: tech
type: guide
publishedAt: 2026-11-23
cover: "/images/covers/bambu-lab-series-comparison.webp"
shareImage: "/images/og/covers/bambu-lab-series-comparison.jpg"
coverStyle: "photo"
coverAlt: "작업대 위에 놓인 뱀부랩 P3C와 다색 출력물"
coverCredit: "Bambu Lab"
---

첫 3D 프린터로 A1 mini를 쓰고 있습니다. 작은 부품을 뽑을 때는 이 정도면 충분한데, 30cm짜리 트레이를 한 판으로 뽑거나 색을 여러 번 바꾸는 모델을 만들 때는 고르는 기준이 달라집니다. 이 글에서는 뱀부랩 A·P·H 시리즈에 어떤 모델이 있는지, 출력 크기와 챔버, 필라멘트 교체 방식이 실제 작업에 어떤 차이를 만드는지 정리했습니다. A1 mini 사용 경험을 바탕으로 기준을 잡았고, 나머지 모델은 2026년 12월 1일 기준 제조사 자료로 비교했습니다.

## A·P·H 시리즈는 출력하려는 물건부터 대입해 봅니다.

<figure>
  <img src="../../images/bambu-series/series-overview-typeset.webp" width="1280" height="720" alt="A는 PLA 출력, P는 256mm급 반복 출력, H는 대형 부품과 가열 챔버에 적합합니다." loading="lazy" decoding="async">
  <figcaption>A·P·H 시리즈별 선택 기준</figcaption>
</figure>

| 시리즈 | 모델 | 먼저 볼 조건 |
| --- | --- | --- |
| A | A1 mini, A1, A2L | PLA 중심의 생활 소품과 단색 대형 출력 |
| P | P1P, P1S, P2S, P3C | 256mm급 반복 출력. P1P는 개방형, P3C는 자동 도구 교체 |
| H | H2S, H2D, H2D Pro, H2C, H3C | 대형 출력, 능동 가열 챔버, 다재료 작업 |

A2L은 P2S보다 큰 부품을 출력할 수 있습니다. P3C는 P2S와 비슷한 크기의 부품을 뽑지만, 색이나 재료를 바꿀 때 헤드가 가져오는 도구 자체가 달라집니다. 시리즈 이름만으로 크기와 기능의 순서를 정하면 이런 차이가 가려집니다.

## A 시리즈는 출력물 크기에 맞춰 고릅니다.

### A1 mini는 180mm 안에 들어가는 물건에 충분합니다.

<figure>
  <img src="../../images/bambu-a1/a1-mini.webp" width="1600" height="978" alt="필라멘트 스풀을 장착한 뱀부랩 A1 mini" loading="lazy" decoding="async">
  <figcaption>A1 mini · Bambu Lab 공식 이미지</figcaption>
</figure>

출력 범위는 180 × 180 × 180mm입니다. 케이블 클립이나 손바닥만 한 거치대를 뽑는 데 저는 이 크기로 충분했습니다. 사려는 기계에 맞춰 만들고 싶은 물건을 바꾸기보다, 먼저 Bambu Studio에서 파일을 열어 보고 베드 안에 들어가는지 확인하는 편이 정확합니다. 모델을 돌려 놓을 수 있는지, 바닥 접착을 위해 둘레에 붙이는 브림까지 놓을 자리가 있는지도 같이 봅니다.

### A1은 20cm짜리 부품을 한 판으로 만들 때 차이가 납니다.

<figure>
  <img src="../../images/bambu-a1/a1.webp" width="1600" height="987" alt="뱀부랩 A1의 베드와 개방형 프레임" loading="lazy" decoding="async">
  <figcaption>A1 · Bambu Lab 공식 이미지</figcaption>
</figure>

출력 범위는 256 × 256 × 256mm입니다. 20cm 정사각형 트레이는 A1 mini에 대각선으로 놓아도 들어가지 않지만, A1에는 여유가 있습니다. A1과 A1 mini는 개방형이고 베드가 앞뒤로 움직입니다. 선반에 두려면 프린터 받침이 올라가는지와 함께 베드와 케이블이 앞뒤 벽에 닿지 않는지도 봐야 합니다.

### A2L은 큰 출력물이 필요할 때 볼 모델입니다.

<figure>
  <img src="../../images/bambu-series/a2l.webp" width="1200" height="675" alt="작업대 위에서 출력 중인 개방형 뱀부랩 A2L" loading="lazy" decoding="async">
  <figcaption>A2L · Bambu Lab 공식 이미지</figcaption>
</figure>

330 × 320 × 325mm를 쓸 수 있는 개방형 모델입니다. 30cm짜리 수납 트레이나 큰 외장 부품을 PLA로 출력할 일이 많다면 A2L에서 먼저 해결할 수 있습니다. 베드가 커진 만큼 설치 자리와 작업 중 움직이는 범위를 먼저 재볼 필요가 있습니다. A 시리즈는 밀폐형 챔버가 필요한 재료를 반복해 쓸 때보다 PLA 위주의 작업에 맞습니다.

## P 시리즈는 같은 크기에서도 사용하는 방식이 다릅니다.

### P1P와 P1S는 외장이 다릅니다.

<figure>
  <img src="../../images/bambu-series/p1p.webp" width="1200" height="675" alt="측면과 앞면이 열린 뱀부랩 P1P" loading="lazy" decoding="async">
  <figcaption>P1P · Bambu Lab 공식 이미지</figcaption>
</figure>

<figure>
  <img src="../../images/bambu-series/p1s.webp" width="800" height="800" alt="전면 도어가 닫힌 뱀부랩 P1S" loading="lazy" decoding="async">
  <figcaption>P1S · Robocraze 상품 이미지</figcaption>
</figure>

P1P와 P1S는 모두 256 × 256 × 256mm급 CoreXY입니다. P1P는 개방형이고 제조사가 생산 종료를 공지한 모델이라 중고 매물을 볼 때 만날 수 있습니다. P1S는 밀폐형으로, 출력부 주변의 급격한 온도 변화를 줄이는 데 유리합니다. A1과 같은 256mm급이라도 ABS나 ASA처럼 수축에 민감한 재료를 쓸 계획이라면 이 차이가 중요합니다. 밀폐형 본체를 써도 소재에 맞는 환기는 필요합니다.

### P2S는 256mm급에서 조작과 관리가 편해진 모델입니다.

<figure>
  <img src="../../images/bambu-series/p2s.webp" width="1200" height="675" alt="작업대 위에 놓인 뱀부랩 P2S" loading="lazy" decoding="async">
  <figcaption>P2S · Bambu Lab 공식 이미지</figcaption>
</figure>

출력 범위는 P1S와 같은 256 × 256 × 256mm입니다. P2S에서는 5인치 터치스크린, 1080p 모니터링과 간단히 교체할 수 있는 노즐이 달라집니다. 카메라로 출력을 자주 살피거나 노즐 지름을 바꿔 가며 쓰면 이런 차이가 쌓입니다. 반대로 쓰는 소재와 노즐이 거의 정해져 있고 P1S와 실구매가 차이가 크다면 P1S부터 비교할 만합니다.

### P3C는 한 부품 안에서 색과 소재를 자주 바꿀 때 볼 모델입니다.

<figure>
  <img src="../../images/bambu-series/p3c.webp" width="1200" height="675" alt="자동 도구 교체 방식의 뱀부랩 P3C와 다색 출력물" loading="lazy" decoding="async">
  <figcaption>P3C · Bambu Lab 공식 이미지</figcaption>
</figure>

출력 범위는 256 × 256 × 260mm입니다. 7슬롯 Swaptek 도구 교체 장치를 쓰고 기본 Combo에는 PrintTool 5개가 들어갑니다. P2S처럼 한 노즐에서 필라멘트를 갈아 끼우는 방식과 달리, 미리 재료를 걸어둔 도구로 교체할 수 있습니다. 예를 들어 색이 여러 층에서 교차하는 로고나, 본체와 서포트 접촉면에 서로 다른 소재를 반복해 쓰는 작업이라면 교체 횟수와 퍼지량이 구매 기준이 됩니다. 제조사 발표 구성과 국내 판매 구성은 따로 확인할 항목입니다.

## H 시리즈는 크기만큼 노즐 구성도 중요합니다.

### H2S는 큰 단색 부품을 뽑는 단일 노즐 모델입니다.

<figure>
  <img src="../../images/bambu-series/h2s.webp" width="1179" height="800" alt="필라멘트 공급 장치를 올린 뱀부랩 H2S" loading="lazy" decoding="async">
  <figcaption>H2S · HartSmart Products 상품 이미지</figcaption>
</figure>

340 × 320 × 340mm가 한 노즐의 출력 범위입니다. 65°C 능동 가열 챔버를 갖췄습니다. 높이 33cm의 하우징이나 길이 33cm가 넘는 부품을 한 판에 뽑는 일이 많다면 H 시리즈에서 H2S부터 확인할 만합니다.

### H2D와 H2D Pro는 두 노즐로 서로 다른 재료를 나눠 씁니다.

<figure>
  <img src="../../images/bambu-series/h2d.webp" width="1200" height="600" alt="어두운 배경에 놓인 뱀부랩 H2D 구성 두 가지" loading="lazy" decoding="async">
  <figcaption>H2D · Bambu Lab 공식 이미지</figcaption>
</figure>

<figure>
  <img src="../../images/bambu-series/h2d-pro.webp" width="1200" height="628" alt="필라멘트 공급 장치를 연결한 뱀부랩 H2D Pro" loading="lazy" decoding="async">
  <figcaption>H2D Pro · Bambu Lab 공식 이미지</figcaption>
</figure>

H2D는 기본 노즐을 하나만 쓸 때 325 × 320 × 325mm, 두 노즐이 같은 영역에 닿아야 할 때는 300 × 320 × 325mm입니다. 공칭 350mm 폭은 두 노즐이 각각 도달하는 범위를 합친 수치입니다. 32cm 너비의 부품에 두 소재를 섞을 계획이라면 350mm만 보고 판단하기 어렵습니다. H2D Pro는 같은 듀얼 노즐 계열에서 유선 이더넷과 기업용 네트워크 운용이 필요한 작업장에 맞는 모델입니다.

### H2C는 두 노즐 구조에 교체형 핫엔드를 더했습니다.

<figure>
  <img src="../../images/bambu-series/h2c.webp" width="1200" height="675" alt="필라멘트 공급 장치를 장착한 뱀부랩 H2C" loading="lazy" decoding="async">
  <figcaption>H2C · Bambu Lab 공식 이미지</figcaption>
</figure>

H2C는 한쪽에서 Vortek으로 핫엔드를 교체합니다. 도구에 재료를 따로 배정하면 재료마다 같은 노즐을 비우고 다시 채우는 일을 줄일 수 있습니다. 공식 사양상 단일 노즐 범위는 305 × 320 × 325mm, 두 노즐 공통 범위는 300 × 320 × 325mm입니다. 다재료 출력에는 장점이 있지만, 단색 부품의 최대 폭이 중요하면 H2S와 수치를 나란히 봐야 합니다.

### H3C는 330mm급 출력 공간에 9개 도구를 갖춘 모델입니다.

<figure>
  <img src="../../images/bambu-series/h3c.webp" width="1200" height="763" alt="어두운 스튜디오에 놓인 뱀부랩 H3C" loading="lazy" decoding="async">
  <figcaption>H3C · Bambu Lab 공식 이미지</figcaption>
</figure>

출력 범위는 330 × 320 × 325mm입니다. H2C가 한쪽 핫엔드를 교체하는 구조라면 H3C는 처음부터 Swaptek 도구 교체 방식으로 설계됐습니다. 서로 다른 재료나 노즐을 한 작업 안에서 반복해 쓰는 경우에 의미가 있습니다. 같은 방식을 256mm급 크기에서 쓰는 P3C가 있어, 여러 도구가 필요하더라도 작업물이 작다면 두 모델을 함께 비교할 수 있습니다.

## 색이 몇 개인지보다 출력 중 몇 번 바꾸는지가 중요합니다.

<figure>
  <img src="../../images/bambu-series/material-changes-typeset.webp" width="1280" height="720" alt="색 경계가 한 곳이면 한 번 교체하고, 두 색이 여러 층에서 교차하면 교체가 반복됩니다." loading="lazy" decoding="async">
  <figcaption>두 색을 쓰는 배치에 따른 교체 횟수</figcaption>
</figure>

밑부분은 검정, 윗부분은 흰색인 부품은 출력 중 한 번만 재료를 바꾸면 됩니다. 검정 바탕 위에 흰 글자가 여러 층에 걸쳐 들어가면 같은 두 색을 쓰더라도 매 층에 교체가 일어납니다. 전자처럼 교체 횟수가 적은 작업은 단일 노즐과 AMS로도 충분한 경우가 많고, 후자를 자주 출력한다면 전용 노즐이나 도구에 재료를 나눠 두는 방식이 시간을 줄여줍니다.

Combo라는 이름이 같아도 포함된 장비는 모델마다 다릅니다. AMS는 필라멘트 공급 장치이고, 툴체인저는 실제 출력 도구를 바꾸는 장치입니다. 상품 페이지에서 AMS 종류와 도구 수를 각각 봅니다. 이미 AMS를 갖고 있다면 새 프린터에 그대로 연결할 수 있는지도 제조사 호환표에서 확인하는 편이 좋습니다.

## 국내에서는 본체와 Combo의 구성부터 비교합니다.

<figure>
  <img src="../../images/bambu-series/combo-check-typeset.webp" width="1280" height="720" alt="단품 구성품과 Combo의 AMS 및 도구 수, 국내 입고일과 AS 접수처를 비교합니다." loading="lazy" decoding="async">
  <figcaption>국내 단품·Combo 확인 항목</figcaption>
</figure>

국내 구매가는 단품끼리, 또는 같은 수의 도구와 AMS가 들어 있는 구성끼리 봐야 합니다. A2L처럼 단품과 Combo를 모두 파는 모델은 다색 출력 계획이 없으면 단품부터 비교할 수 있습니다. P3C는 같은 Combo라도 도구가 5개인 기본 구성과 도구가 2개 더 들어 있는 구성이 있습니다. 국내 판매 페이지에서는 구성품, 입고 예정일, AS 접수처를 같이 봅니다. 특히 P1P처럼 생산이 끝난 모델을 중고로 살 때는 본체 가격에 필요한 부품과 보증 조건도 더해 비교하는 편이 좋습니다.

## 처음이라면 바로 뽑고 싶은 파일 하나로 정할 수 있습니다.

<figure>
  <img src="../../images/bambu-series/first-print-typeset.webp" width="1280" height="720" alt="180mm급은 A1 mini, 더 큰 출력은 A1 또는 A2L, 밀폐형이 필요하면 P1S·P2S나 H2S를 비교합니다." loading="lazy" decoding="async">
  <figcaption>첫 출력물에 맞는 프린터 고르기</figcaption>
</figure>

제가 다시 첫 프린터를 산다면 지금 당장 만들고 싶은 파일부터 열어볼 것 같습니다. 작은 생활 소품이 대부분이면 A1 mini, 20cm 넘는 부품이 가끔 있으면 A1, 30cm급 PLA 출력이 반복되면 A2L을 보겠습니다. 256mm급에서 밀폐형이 필요하면 P1S나 P2S, 단일 노즐로 큰 부품과 능동 가열 챔버가 필요하면 H2S부터 볼 수 있습니다. 도구 교체에 돈을 쓰는 건 지금 쓰는 재료 조합과 교체 횟수를 알고 나서도 늦지 않습니다.

<aside class="review-note smoothed" aria-label="함께 읽기">
  <p>A1 mini를 집에 두고 쓰면서 느낀 크기와 설치 공간은 <a href="../bambu-lab-a1-mini-review/">A1 mini 사용 후기</a>에 따로 정리했습니다.</p>
</aside>

## 출처

<div class="article-sources">
  <a class="source-chip card-chip smoothed" href="https://bambulab.com/ko/compare">뱀부랩 공식 모델 비교</a>
  <a class="source-chip card-chip smoothed" href="https://kr.store.bambulab.com/">뱀부랩 한국 공식 스토어</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/bambu-lab-a2l-creative-playground-extra-large/">A2L 사양·사진</a>
  <a class="source-chip card-chip smoothed" href="https://cdn1.bambulab.com/documentation/quick-start-a75adcb1d5d5e/Quick%20Start%20Guide%20for%20A1.pdf">A1 공식 매뉴얼</a>
  <a class="source-chip card-chip smoothed" href="https://bambulab.com/en/a1-mini">A1 mini 공식 사양</a>
  <a class="source-chip card-chip smoothed" href="https://kr.store.bambulab.com/products/p3c">P3C 한국 판매 구성</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/a-farewell-to-p1p/">P1P 생산 종료 공지</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series/">P2S 공식 사양</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/">P3C 사양·사진</a>
  <a class="source-chip card-chip smoothed" href="https://forum.bambulab.com/t/introducing-h2s-your-ultimate-single-nozzle-printer/191661">H2S 공식 출시 안내</a>
  <a class="source-chip card-chip smoothed" href="https://cdn1.bambulab.com/documentation/h2d/en/H2D_Laser_Full_Combo_20250305.pdf#page=34">H2D 공식 매뉴얼</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/bambu-lab-launches-h2d-pro-for-enterprise-manufacturing/">H2D Pro 공식 자료</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/bambu-lab-h2c-where-multi-material-vortek-system-meets-engineering-precision/">H2C 공식 사양</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/tool-changer-game-changer-bambu-lab-presents-h3c-the-defining-new-generation-of-3d-printers/">H3C 사양·사진</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/best-3d-printer-for-beginners/">Bambu Lab A1·A1 mini 이미지</a>
  <a class="source-chip card-chip smoothed" href="https://robocraze.com/products/bambu-lab-p1s-3d-printer">P1S 상품 이미지</a>
  <a class="source-chip card-chip smoothed" href="https://hartsmartproducts.com/products/bambu-lab-h2s-single-nozzle-3d-printer">H2S 상품 이미지</a>
  <a class="source-chip card-chip smoothed" href="https://blog.bambulab.com/bambu-lab-launches-h2d-to-rethink-personal-manufacturing/">H2D 공식 이미지</a>
</div>
