# ZZEE

개인적으로 만든 정적 웹 프로젝트를 한곳에서 관리하는 GitHub Pages 저장소입니다.

## Projects

- `20261218-kbeauty-glow-pop/`: **K-Beauty Glow Pop! (Roblox)** — 5층 55방 클리닉 타워·3D 특수 수술실 레이드·48종 아이콘·4버튼 HUD·2×3 일괄 스탯(Cloud v7), GitHub(`zaelee/KBeautyGlowPop`) 연동 및 집 이어하기 허브
- `3z-creator/`: **3Z Creator** — Bambu Lab A1 mini(180mm · Non-AMS)용 베드·브림 SVG 검사기, 공차 계산·실측 기록, 비-AMS 색상별 플레이트 준비표, `print-spec.md` 생성기 및 기초 세팅 가이드
- [사고멍치 2D 최신 작업본](20261026-pupsters-2d/README.md): 강아지 6종·몹 9종·UI 10개 화면·선 두께 기준과 이어서 작업할 메모

- `20261217-crossfit-makers-proposal/`: 건대 크로스핏 메이커스 운영·시설·브랜딩 7대 발전 제안서 및 공유용 카드뉴스 갤러리 (`cardnews/gallery.html`)
- `20261201-moving-plan/`: 이사 36·주방 25·위시 9·캠핑 33(총 103종) 통합 인벤토리·실측 평면도·3D 뷰어·Bambu A1 mini 설치 가이드 ([주방 인수인계](20261201-moving-plan/kitchen-archive/HANDOFF.md))
- `wellness/`: 영양제 루틴 8종(타임라인·통관 계산) · 프렙노트 4레시피·쿠팡 장바구니 통합 보드
- 레거시 리다이렉트: `camping-inventory/` → `20261201-moving-plan/#camping`, `wellness/supplement-routine/` → `wellness/#supplements`, `prep-note/` → `wellness/#prep`
- `zerune-studio/`: 콘셉트에서 음악·이미지 프롬프트를 만드는 원격 작업 스튜디오
- `haidilao/`: 하이디라오 이용 가이드
- `design-effects/`: 13개 디자인·모션·WebGL 효과 실행 갤러리
- `index.html`: 프로젝트 허브

## Local check

Node 버전은 `mise`로 고정합니다.

```sh
mise install
npm run check
```

의존성이 없는 정적 사이트라 빌드 단계는 없습니다. `npm run check`는 JavaScript 구문, 로컬 링크, Zerune Studio 프롬프트 엔진, 데이터 스키마, 장소 매칭 유틸리티, 음식 지도 런타임을 검사합니다.
