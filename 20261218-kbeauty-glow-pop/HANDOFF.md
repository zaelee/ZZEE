# K-Beauty Glow Pop! — 다른 PC / 집에서 이어서 작업하기 (HANDOFF)

> 최종 갱신: **2026-12-22** · GitHub **`zaelee/KBeautyGlowPop` (`main` @ `87c965e`)** · Roblox Cloud **Version 7 저장 완료** (`Edit` 기준, Studio에서 `Alt + P`로 라이브 게시)

## 1. 핵심 식별자 & 절대 보호 규칙

| 항목 | 값 |
| --- | --- |
| 게임명 | **K-Beauty Glow Pop!** (`K-뷰티 글로우 팝!`) |
| GitHub 저장소 | https://github.com/zaelee/KBeautyGlowPop (`main` · `87c965e`) |
| Roblox Place ID | `120642351564851` |
| Roblox Universe ID | `10789227292` |
| 체험 링크 | https://www.roblox.com/games/120642351564851 |
| UI 아이콘 Atlas 1 (24종) | `rbxassetid://114758800348915` |
| UI 아이콘 Atlas 2 (24종) | `rbxassetid://74072678864807` |
| 원본 작업 경로 (회사 Windows) | `C:/Users/eo2jaelee/Documents/Antigravity/Zzoblux/jobs/skincare-pop-simulator` |
| iCloud 동기화 경로 (집 Mac/PC 공용) | `iCloudDrive/Documents/ChatGPT/KBeautyGlowPop` |

> **절대 보호 규칙**: 기존 타워 디펜스 게임 **사고멍치 · PUPSTERS** (`Place 72494850046303` / `Universe 10772969703`, `iCloudDrive/Documents/ChatGPT/Robrox`)는 절대 건드리지 않는다.

---

## 2. 집(Mac / Windows)에서 바로 이어하는 순서

1. **소스 확보 (택 1)**:
   - **GitHub 클론 (권장)**: `git clone https://github.com/zaelee/KBeautyGlowPop.git` (`main` 최신본)
   - **iCloud Drive 자동 동기화 폴더**: `~/Library/Mobile Documents/com~apple~CloudDocs/Documents/ChatGPT/KBeautyGlowPop` (Mac) 또는 `iCloudDrive\Documents\ChatGPT\KBeautyGlowPop` (Windows)
   - **웹 다운로드**: 이 페이지의 `downloads/kbeauty-glow-pop-source.zip` 압축 해제
2. **툴체인 & 검증 실행** (`Rokit` 기준: `rojo`, `lune`, `stylua`, `selene`):
   ```sh
   stylua --check src/ tests/
   selene src/ tests/
   lune run tests/run.luau        # 27 / 27 PASS 확인
   rojo build -o build/KBeautyGlowPop.rbxl
   ```
3. **Roblox Studio 연결**:
   - Roblox Studio에서 클라우드 플레이스 **`K-뷰티 글로우 팝!` (`placeId: 120642351564851`)** 열기 (Cloud Version 7 = 로컬 소스와 100% 동일).
   - 또는 `downloads/KBeautyGlowPop.rbxl`로 바로 로컬 플레이테스트 가능.
   - `HUDController.luau`(>200 KB)를 Studio에 동기화할 때는 직접 `.Source =` 대신 `multi_edit` 또는 `ScriptEditorService:UpdateSourceAsync` 사용.
   - 클라우드 반영 후 최종 모바일 게시는 Studio에서 `Alt + P` (`Option + P` on Mac).

---

## 3. 현재까지 완료된 주요 기능 (Cloud v7)

- **5층 클리닉 타워 (55개 방 + 층별 1:1 고정 보스)**:
  - 1F 인간(모낭충) · 2F 귀신(모낭번데기) · 3F 괴물(모낭나방) · 4F 그리스로마 신(모낭드래곤) · 5F 외계인(모낭신).
  - 보스 처치 후 **10분(`600s`) 쿨다운** + ~2.5× 보상 + 5분 2배 코인 부스트.
- **독립 3D 특수 긴급 수술실 레이드 (`X=240, Y=0, Z=-120`, 유리 스카이라이트)**:
  - 보스 5종: 귤껍질 인간 · 모낭충 좀비 · 블랙헤드 골렘 · 피지 슬라임 대왕 · 모낭악마 여왕.
  - 매일 KST 12/18/21시 + 동접 4인 이상 급증 시 자동 발동 (Owner `DEV` 메뉴에서 즉시 테스트 가능).
- **조작·밸런스·경제**:
  - 연타(`0.62s`→최소 `0.22s`) vs 꾹 누르기(`1.48×` 느림) 서버·클라 분리.
  - 근접 뽑기 사거리(`7.5~11.5` 스터드) & 조밀한 AoE 성장 곡선(최대 반경 `9.5` / `10`타겟).
  - 5초 주기 클리닉 자동 입금(`+XX/s`) & 4종 GamePass / 3종 DevProduct / 50건 `PurchaseId` 멱등성.
- **48종 생성 UI 아이콘 + 미니멀 HUD + 노스크롤 2×3 원터치 스탯**:
  - 3단 시각 위계(네온·클로드·코덱스 2라운드 교차 검증 반영) → 좌측 4버튼(`UPGRADE`, `ZONES`, `SHOP`, `••• MORE` 팝오버), 우상단 통합 글래스 카드(`102/4/152` 고정 분할, `CLARITY`/`FEVER` 라벨, 동적 `RaidBanner`/`ToastStack` 스택), 하단 6슬롯 핫바(`1 Swab`~`6 Laser`, 100% 절단 없음) + 정중앙 `POP!`.
  - `SKIN LAB UPGRADES` 모달: `[ STATS | TOOLS ]` 탭 + `[ x1 | x5 | MAX ]` 서버 권위 일괄 구매 + 카드 전체 터치 & 꾹 누르기 연속 업그레이드.
  - `PlayerGearBuilder`: `RB Lv.0` 머리 위 배지 숨김, `Lv.1+` 본인 카메라에서 `PlayerToHideFrom` 숨김.

---

## 4. 집에서 이어할 다음 후보 작업

1. **모바일 실기기 테스트 (`Alt + P` 게시 후)**: `UPGRADE` 2×3 모달의 `x1 / x5 / MAX`·꾹 누르기 감도, 소형 폰(`667×375`) 조이스틱/점프 버튼 간섭 실측.
2. **나머지 모달 톤 통일**: `ZONES` · `SHOP` · `TOOLS` · `REBIRTH` 모달도 `UPGRADE`와 동일한 딥 벨벳-플럼 글래스 스타일로 점진 정리.
3. **사운드·촉감(ASMR) & 신규 보스 패턴 폴리싱**: 특수 수술실 보스별 고유 연출/효과음 강화.
