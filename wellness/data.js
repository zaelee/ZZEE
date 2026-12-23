(function (globalScope) {
  "use strict";

  const SUPPLEMENTS = [
  {
    "id": "creatine",
    "name": "크레아틴 파우더",
    "shortName": "크레아틴",
    "code": "CR",
    "tier": "essential",
    "tierLabel": "필수",
    "tierBadge": "★ 필수 1순위",
    "timeSlot": "evening",
    "timeSub": "운동전",
    "timeLabel": "저녁 식후 · 운동 1–2시간 전",
    "shortTime": "저녁 · 운동전",
    "dose": "3 g",
    "doseShort": "3 g",
    "restCycle": "✓ 계속",
    "dailyCost": 95,
    "dailyCostLabel": "약 95원",
    "bottlePrice": 31777,
    "regularPrice": 39721,
    "daysPerBottle": 333,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "근력·파워·회복 임상 근거 1위(ISSN 최상위). 운동하지 않는 날도 매일 유지하며 시간보다 꾸준한 섭취가 핵심이다.",
    "labelCriteria": "100% 크레아틴 모노하이드레이트, 무향·무첨가, 1회 3–5 g",
    "avoid": "모노하이드레이트보다 우수하다고 광고하는 고가의 에틸에스터·버퍼드 형태",
    "caution": "운동 쉬는 날도 매일 3 g 꾸준한 섭취가 핵심. 신장 질환이 있으면 복용 전 의료진 상담.",
    "products": [
      {
        "primary": true,
        "name": "California Gold Nutrition 순수 크레아틴 일수화물 · 1 kg",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/california-gold-nutrition-sport-pure-creatine-monohydrate-unflavored-2-2-lbs-1-kg/143718",
        "price": 31777,
        "regularPrice": 39721,
        "priceText": "블프 31,777원 (정가 39,721원) · 3 g 약 95원",
        "days": 333,
        "note": "100% 모노하이드레이트 단일 분말 · 제3자 검사 · 리뷰 4.4만+. 근력운동 최우선 1픽."
      },
      {
        "primary": false,
        "name": "Micro Ingredients 크레아틴 모노하이드레이트 · 1 kg",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/micro-ingredients-creatine-monohydrate-powder-unflavored-2-2-lb-1-kg/146523",
        "price": 26769,
        "priceText": "블프 26,769원 · 3 g 80원",
        "days": 333,
        "note": "더 저렴한 1 kg 대안"
      }
    ],
    "source": {
      "label": "NIH ODS 운동·수행력 (크레아틴) · ISSN 입장문",
      "url": "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-Consumer/"
    }
  },
  {
    "id": "omega3",
    "name": "오메가3",
    "shortName": "오메가3",
    "code": "Ω3",
    "tier": "essential",
    "tierLabel": "필수",
    "tierBadge": "★ 필수",
    "timeSlot": "morning",
    "timeSub": "식후",
    "timeLabel": "아침 식후",
    "shortTime": "아침 식후",
    "dose": "1정 (또는 1–2정) · EPA+DHA 약 1 g",
    "doseShort": "1정 (~1 g)",
    "restCycle": "✓ 계속",
    "dailyCost": 249,
    "dailyCostLabel": "약 249원",
    "bottlePrice": 44850,
    "regularPrice": 44850,
    "daysPerBottle": 180,
    "store": "coupang",
    "storeLabel": "쿠팡 직구",
    "countsForCustoms": true,
    "evidenceSummary": "중성지방 감소·운동 후 염증 완화에 검증됨. ‘어유 1,000 mg’이 아니라 실제 EPA+DHA 합계를 보고 식사와 함께 먹는다.",
    "labelCriteria": "1회분당 EPA mg + DHA mg가 각각 명시된 rTG 어유/조류유, IFOS·MSC 등 품질검사",
    "avoid": "EPA·DHA 없이 ‘Fish oil 1,000 mg’만 크게 표시한 저농축 제품, 1년 이상 과다 쟁여두기",
    "caution": "항응고제 복용·수술 예정 시 의료진 상담. 유지류는 산패 방지를 위해 6개월 내 소진할 1개씩 구매 권장.",
    "products": [
      {
        "primary": true,
        "name": "쿠팡 로켓직구 · Sports Research 알래스카 오메가3 1,040 mg · 180정 (1개)",
        "store": "쿠팡 로켓직구",
        "url": "",
        "price": 44850,
        "regularPrice": 44850,
        "priceText": "쿠팡 44,850원 (와우 무료배송) · 1정 약 249원",
        "days": 180,
        "note": "rTG · 단일 알래스카 명태(MSC) · 1정 EPA 690+DHA 260=950 mg. 아이허브 블프 대비 EPA+DHA 1 g당 약 16.5% 저렴. 산패 방지를 위해 1개(6개월치)씩 구매 권장."
      },
      {
        "primary": false,
        "name": "Sports Research 트리플 스트렝스 120정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/sports-research-omega-3-fish-oil-triple-strength-120-softgels/109322",
        "price": 37692,
        "priceText": "블프 37,692원 · 1정 314원",
        "days": 120,
        "note": "아이허브 대안"
      }
    ],
    "source": {
      "label": "NIH ODS 오메가3 전문가 가이드",
      "url": "https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/"
    }
  },
  {
    "id": "magnesium",
    "name": "마그네슘",
    "shortName": "마그네슘",
    "code": "Mg",
    "tier": "essential",
    "tierLabel": "필수",
    "tierBadge": "★ 필수 (운동인)",
    "timeSlot": "evening",
    "timeSub": "운동전",
    "timeLabel": "저녁 식후 · 운동 1–2시간 전",
    "shortTime": "저녁 · 운동전",
    "dose": "원소 200–300 mg*",
    "doseShort": "200–300 mg",
    "restCycle": "○ 쉬어도 됨",
    "dailyCost": 99,
    "dailyCostLabel": "약 99원",
    "bottlePrice": 15918,
    "regularPrice": 22739,
    "daysPerBottle": 160,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "운동량이 많으면 땀·대사로 배설·소모가 늘어 결핍 보충 가치가 높다. 라벨의 ‘원소 마그네슘’ 기준 보충제 상한 350 mg 이내로 맞춘다.",
    "labelCriteria": "원소 마그네슘 mg가 명확한 구연산염(citrate) 또는 글리시네이트(TRAACS 등 킬레이트)",
    "avoid": "화합물 총중량만 크게 쓰고 원소량을 찾기 어려운 제품, 흡수율 낮은 산화마그네슘 위주",
    "caution": "*원본 표는 300–400 mg이었으나 성인 보충제·의약품 마그네슘 상한이 하루 350 mg이므로 원소 200–300 mg 선에서 조절한다. 항생제·골다공증약·신장 질환 시 상담.",
    "products": [
      {
        "primary": true,
        "name": "Vitacost 마그네슘시트레이트 · 1정당 원소 200 mg · 240정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/vitacost-everyday-magnesium-citrate-240-tablets-200-mg-per-tablet/159050",
        "price": 15918,
        "regularPrice": 22739,
        "priceText": "블프 15,918원 (정가 22,739원) · 300 mg 약 99원",
        "days": 160,
        "note": "구연산염 초가성비(블프 30%). 2정(400 mg)은 상한 350 mg 초과이므로 1정(200 mg) 또는 1.5정(300 mg)으로 조절. 설사 민감 시 Doctor's Best 추천."
      },
      {
        "primary": false,
        "name": "Doctor's Best TRAACS 킬레이트 마그네슘 · 100 mg · 240정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/doctor-s-best-high-absorption-magnesium-lysinate-glycinate-chelated-albion-traacs-240-tablets-100-mg-per-tablet/16567",
        "price": 21020,
        "priceText": "블프 21,020원 · 300 mg 263원 (+5,102원)",
        "days": 80,
        "note": "위장 편안 · 100 mg 단위 조절 대안"
      }
    ],
    "source": {
      "label": "NIH ODS 마그네슘 소비자 가이드",
      "url": "https://ods.od.nih.gov/factsheets/Magnesium-Consumer/"
    }
  },
  {
    "id": "multivitamin",
    "name": "종합비타민",
    "shortName": "종합비타민",
    "code": "MV",
    "tier": "essential",
    "tierLabel": "필수",
    "tierBadge": "★ 필수 (식단 보험)",
    "timeSlot": "morning",
    "timeSub": "식후",
    "timeLabel": "아침 식후",
    "shortTime": "아침 식후",
    "dose": "1정",
    "doseShort": "1정",
    "restCycle": "✓ 계속",
    "dailyCost": 127,
    "dailyCostLabel": "약 127원",
    "bottlePrice": 15196,
    "regularPrice": 20261,
    "daysPerBottle": 120,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "질병 예방보다 불규칙·단조로운 식단이나 감량 시 미량영양소 결핍 보험용. 아연 10 mg이 들어 있어 별도 아연을 중복하지 않는다.",
    "labelCriteria": "1일 1정 기본형, 대부분 100% DV 안팎, 연령·성별에 맞는 구성(필요시 철분 무함유)",
    "avoid": "메가도스, 허브 혼합, 별도 아연과 중복되는 고함량 제품",
    "caution": "종합비타민에 들어 있는 아연·마그네슘·비타민 A까지 별도 보충제와 반드시 합산해 상한을 확인한다.",
    "products": [
      {
        "primary": true,
        "name": "NOW Foods Daily Vits · 철분 무함유 · 베지캡슐 120정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/now-foods-daily-vits-multi-vitamin-mineral-120-veg-capsules/86755",
        "price": 15196,
        "regularPrice": 20261,
        "priceText": "블프 15,196원 (정가 20,261원) · 하루 약 127원",
        "days": 120,
        "note": "1일 1정 기본형(~100% DV). 아연 10 mg(TRAACS)·구리 1 mg 포함이라 별도 아연을 생략할 수 있다."
      }
    ],
    "source": {
      "label": "NIH ODS 종합비타민 · USPSTF 권고",
      "url": "https://ods.od.nih.gov/factsheets/MVMS-Consumer/"
    }
  },
  {
    "id": "probiotics",
    "name": "유산균",
    "shortName": "유산균",
    "code": "PB",
    "tier": "optional",
    "tierLabel": "선택",
    "tierBadge": "◎ 조건부 선택",
    "timeSlot": "morning",
    "timeSub": "공복",
    "timeLabel": "아침 공복",
    "shortTime": "아침 공복",
    "dose": "10억–100억 CFU",
    "doseShort": "10–100억",
    "restCycle": "✓ 계속",
    "dailyCost": 135,
    "dailyCostLabel": "약 135원",
    "bottlePrice": 16215,
    "regularPrice": 23163,
    "daysPerBottle": 120,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "건강한 성인이 예방용으로 매일 챙길 근거는 부족하다. 고단백 식단으로 속이 불편하거나 변비·설사·잦은 감기가 있을 때만 추가한다.",
    "labelCriteria": "속·종·균주번호까지 표시, 유통기한까지 CFU 보장, 냉장 여부 명시",
    "avoid": "균주 정보 없이 ‘1000억’ 숫자만 강조한 제품, 증상 없는데 습관적 장기 복용",
    "caution": "평소 장 불편이 없으면 생략 가능. 균주명·유통기한 CFU 보장·보관법을 확인한다.",
    "products": [
      {
        "primary": true,
        "name": "California Gold Nutrition LactoBif 5 · 50억 CFU · 120정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/california-gold-nutrition-lactobif-5-probiotics-5-billion-cfu-120-veggie-capsules/143852",
        "price": 16215,
        "regularPrice": 23163,
        "priceText": "블프 16,215원 (정가 23,163원) · 하루 약 135원",
        "days": 120,
        "note": "장 증상·고단백 소화 불편 시 추가. LactoBif 5는 실온·블리스터·유통기한 CFU 보장이지만 라벨에 균주번호 미표기. 균주번호 기준을 엄격히 보려면 Jarrow EPS 선택."
      },
      {
        "primary": false,
        "name": "Jarrow Jarro-Dophilus EPS · 50억 CFU · 120정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/jarrow-formulas-jarro-dophilus-eps-120-veggie-capsules-5-billion-cfu-per-capsule/7006",
        "price": 39203,
        "priceText": "블프 39,203원 · 1정 327원",
        "days": 120,
        "note": "균주번호 8종 명시 대안"
      }
    ],
    "source": {
      "label": "NIH ODS 유산균 · AGA 프로바이오틱스 지침",
      "url": "https://ods.od.nih.gov/factsheets/Probiotics-Consumer/"
    }
  },
  {
    "id": "zinc",
    "name": "아연 (단독)",
    "shortName": "아연",
    "code": "Zn",
    "tier": "exclude",
    "tierLabel": "제외",
    "tierBadge": "✕ 제외 (중복)",
    "timeSlot": "evening",
    "timeSub": "운동전",
    "timeLabel": "저녁 식후 · 운동 1–2시간 전",
    "shortTime": "저녁 · 운동전",
    "dose": "15 mg",
    "doseShort": "15 mg",
    "restCycle": "○ 쉬어도 됨",
    "dailyCost": 64,
    "dailyCostLabel": "약 64원",
    "bottlePrice": 5796,
    "regularPrice": 5796,
    "daysPerBottle": 90,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "종합비타민(10 mg)+육류·계란 식사로 충분해 성분 중복이다. 종합비타민을 안 먹거나 결핍 진단 시에만 단독 고려한다.",
    "labelCriteria": "단독 필요 시 원소 아연 15 mg 단일 성분, 제3자 품질검사(ISURA 등)",
    "avoid": "종합비타민(10 mg)과 중복 구매, 50 mg 고함량 매일 복용",
    "caution": "성인 아연 하루 총 상한은 40 mg(식사·종합비타민 합산). 중복 섭취를 피한다.",
    "products": [
      {
        "primary": true,
        "name": "Natural Factors 시트르산아연 · 원소 15 mg · 90정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/natural-factors-zinc-citrate-15-mg-90-tablets/2670",
        "price": 5796,
        "regularPrice": 5796,
        "priceText": "5,796원 (블프 코드 제외) · 하루 약 64원",
        "days": 90,
        "note": "단일 성분 + ISURA 제3자 인증. 종합비타민 복용 중에는 중복이므로 제외하고, 단독 필요 시에만 구매."
      }
    ],
    "source": {
      "label": "NIH ODS 아연 소비자 가이드",
      "url": "https://ods.od.nih.gov/factsheets/Zinc-Consumer/"
    }
  },
  {
    "id": "arginine",
    "name": "아르기닌 파우더",
    "shortName": "아르기닌",
    "code": "Arg",
    "tier": "exclude",
    "tierLabel": "제외",
    "tierBadge": "✕ 제외 (근거 약함)",
    "timeSlot": "evening",
    "timeSub": "운동전",
    "timeLabel": "저녁 식후 · 운동 1–2시간 전",
    "shortTime": "저녁 · 운동전",
    "dose": "3 g",
    "doseShort": "3 g",
    "restCycle": "○ 쉬어도 됨",
    "dailyCost": 126,
    "dailyCostLabel": "약 126원",
    "bottlePrice": 21041,
    "regularPrice": 28054,
    "daysPerBottle": 167,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "경구 복용 시 장·간 초회 대사 손실이 커 숙련 운동인의 수행력 개선 근거가 매우 약하다. 혈압을 소폭 낮출 수 있다.",
    "labelCriteria": "굳이 살 경우 HCl 염산염이 아닌 100% 유리형 L-아르기닌 단일 파우더",
    "avoid": "함량 비공개 프리워크아웃 블렌드, 순수 아르기닌 함량이 낮은 HCl 혼동",
    "caution": "혈압약 복용 시 혈압 저하 가능성을 의료진·약사와 확인한다.",
    "products": [
      {
        "primary": true,
        "name": "Nutricost L-아르기닌 · 무맛 유리형 · 500 g",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/nutricost-l-arginine-unflavored-17-9-oz-500-g/148199",
        "price": 21041,
        "regularPrice": 28054,
        "priceText": "블프 21,041원 (정가 28,054원) · 3 g 약 126원",
        "days": 167,
        "note": "100% 유리형 단일 분말이지만 운동 수행력 근거가 약해 제외 2순위."
      }
    ],
    "source": {
      "label": "NIH ODS 운동·수행력 (아르기닌)",
      "url": "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-Consumer/"
    }
  },
  {
    "id": "silymarin",
    "name": "실리마린",
    "shortName": "실리마린",
    "code": "Sil",
    "tier": "exclude",
    "tierLabel": "제외",
    "tierBadge": "✕ 제외 (근거 최약)",
    "timeSlot": "evening",
    "timeSub": "운동전",
    "timeLabel": "저녁 식후 · 운동 1–2시간 전",
    "shortTime": "저녁 · 운동전",
    "dose": "200–400 mg",
    "doseShort": "200–400 mg",
    "restCycle": "○ 쉬어도 됨",
    "dailyCost": 139,
    "dailyCostLabel": "약 139원",
    "bottlePrice": 16684,
    "regularPrice": 22245,
    "daysPerBottle": 120,
    "store": "iherb",
    "storeLabel": "아이허브",
    "countsForCustoms": true,
    "evidenceSummary": "건강한 성인의 간 해독·예방·피로 회복에 대한 일관된 임상 근거가 가장 약하다. 질환·복용 약이 있으면 의료진 상담이 우선이다.",
    "labelCriteria": "굳이 살 경우 단일 성분, 실리마린 80% 표준화 실제 mg 명시, 제3자 품질검사",
    "avoid": "‘간 해독·간 치료’를 보장하는 복합 제품, 표준화 비율 없는 단순 추출물",
    "caution": "간 질환·복용 약이 있으면 보충제 대신 의료진 상담이 우선이다.",
    "products": [
      {
        "primary": true,
        "name": "Nutricost 밀크시슬 추출물 · 300 mg (실리마린 80%) · 120정",
        "store": "아이허브",
        "url": "https://kr.iherb.com/pr/nutricost-milk-thistle-300-mg-120-capsules/147394",
        "price": 16684,
        "regularPrice": 22245,
        "priceText": "블프 16,684원 (정가 22,245원) · 하루 약 139원",
        "days": 120,
        "note": "단일 성분·실리마린 240 mg 표준화·제3자 검사 충족. 다만 건강한 성인 대상 임상 근거가 가장 약해 제외 1순위."
      }
    ],
    "source": {
      "label": "NCCIH 밀크시슬(실리마린) 근거",
      "url": "https://www.nccih.nih.gov/health/milk-thistle"
    }
  }
];

  const SUPPLEMENT_META = {
  "updated": "2026-11-23",
  "customsLimitBottles": 6,
  "priceBasis": "2026-11-23 아이허브 한국(블프 NOVAPAC26 실검증가) · 쿠팡 로켓직구 와우가 기준. 행사·환율·재고에 따라 변동.",
  "recommendedBundleNote": "핵심 4종(4병 약 107,741원): 오메가3 쿠팡 직구 1개(44,850원) + 아이허브 크레아틴·마그네슘·종합비타민 3종(62,891원). 유산균 추가 시 5병 123,956원(동일 입항 6병·관세 안전).",
  "beforeChecklist": [
    {
      "title": "전체 성분을 한 번에 합산",
      "body": "종합비타민에 들어 있는 아연·마그네슘·비타민 A까지 별도 제품과 더한다."
    },
    {
      "title": "약과 질환 확인",
      "body": "항응고제·혈압약·항생제·골다공증약 복용, 신장·간 질환, 수술 예정이면 의사나 약사에게 목록을 보여준다."
    },
    {
      "title": "처음에는 한 종류씩",
      "body": "여러 제품을 동시에 시작하지 말고 위장 불편·발진·어지럼 같은 반응을 확인한다."
    },
    {
      "title": "상한을 넘기지 않기",
      "body": "성인 아연은 하루 총 40 mg, 보충제·의약품 마그네슘은 하루 350 mg을 기준으로 확인한다."
    }
  ],
  "restCycleNote": "2개월 섭취 / 1개월 휴식은 개인 관리 방식이지 모든 영양제에 필요한 의학적 주기는 아니다. 제품 라벨과 의료진의 지시가 우선한다.",
  "buyChecklist": [
    {
      "title": "Supplement Facts의 1회분",
      "body": "앞면의 큰 숫자 대신 1회 섭취량과 실제 유효성분 mg·CFU를 본다."
    },
    {
      "title": "단일 성분 우선",
      "body": "함량을 숨긴 proprietary blend, ‘디톡스·치료·완치’ 표현, 불필요한 자극제 혼합은 피한다."
    },
    {
      "title": "제3자 품질검사",
      "body": "가능하면 USP·NSF·IFOS·ISURA·ConsumerLab 등의 품질검사를 확인한다. 품질 표시는 효과를 보장한다는 뜻은 아니다."
    },
    {
      "title": "유통기한·산패·통관 한도",
      "body": "오메가3 같은 유지류는 6개월 내 소진할 용량을 사고, 해외직구는 1회 6병·관세 한도(미화 150달러 안팎)를 확인한다."
    }
  ],
  "sources": [
    {
      "label": "NIH ODS 품질검사 안내",
      "url": "https://ods.od.nih.gov/HealthInformation/ODS_Frequently_Asked_Questions/"
    },
    {
      "label": "유산균",
      "url": "https://ods.od.nih.gov/factsheets/Probiotics-Consumer/"
    },
    {
      "label": "종합비타민",
      "url": "https://ods.od.nih.gov/factsheets/MVMS-Consumer/"
    },
    {
      "label": "오메가3",
      "url": "https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/"
    },
    {
      "label": "실리마린",
      "url": "https://www.nccih.nih.gov/health/milk-thistle"
    },
    {
      "label": "아연",
      "url": "https://ods.od.nih.gov/factsheets/Zinc-Consumer/"
    },
    {
      "label": "아르기닌·크레아틴",
      "url": "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-Consumer/"
    },
    {
      "label": "마그네슘",
      "url": "https://ods.od.nih.gov/factsheets/Magnesium-Consumer/"
    }
  ],
  "sourceFootnote": "ISSN 스포츠영양 입장문 · USPSTF 종합비타민 권고 · AGA 프로바이오틱스 지침 참고. 개인 체크용 정리이며 진단·치료 지시가 아니다."
};

  const PREP_DATA = {
  "priceBasis": "2026-12-23 쿠팡 공개 상품·검색 시작값. 옵션·회원 할인·배송비에 따라 달라지므로 실제 가격으로 수정 가능.",
  "nutritionDisclaimer": "영양값은 일반 식품 100g 기준값을 재료 사용량에 곱해 1회 조리 기준(5~6등분)으로 나눈 추정치(밥·선택 킥 제외)입니다. 실제 제품 라벨과 손질·조리 수율에 따라 달라집니다.",
  "measureStandard": "계량 기준: 1큰술 = 15ml · 1작은술 = 5ml · 종이컵 1컵 = 180ml",
  "presets": [
    {
      "id": "pork-ragu-jeyuk",
      "label": "🐷 다짐육 2kg (라구 + 제육)",
      "recipes": [
        "ragu-pasta",
        "pork"
      ]
    },
    {
      "id": "pork-ragu-kaprao",
      "label": "🐷 다짐육 2kg (라구 + 팟카파오)",
      "recipes": [
        "ragu-pasta",
        "thai-kaprao"
      ]
    },
    {
      "id": "chicken-oil-curry",
      "label": "🐔 닭안심 2kg (오일 + 카레)",
      "recipes": [
        "oil-pasta",
        "curry"
      ]
    },
    {
      "id": "chicken-oil-gomtang",
      "label": "🐔 닭안심 2kg (오일 + 닭곰탕)",
      "recipes": [
        "oil-pasta",
        "chicken-gomtang"
      ]
    },
    {
      "id": "all",
      "label": "전체 포함 (7종)",
      "recipes": null
    }
  ],
  "categories": [
    "고기",
    "면·파스타",
    "채소",
    "양념·건식"
  ],
  "pastaGuide": {
    "title": "숏파스타 밀프렙 핵심 규칙 · 오일=아르벨라 푸실리 / 라구=아르벨라 펜네",
    "subtitle": "5끼 배치 = 건면 500g(1끼 100g) + 고기 1kg(1끼 200g) · 물 3L+소금 30g(1%)에서 정확히 2분 덜 삶기",
    "tips": [
      {
        "label": "01 용도별 면 고정 · 정확히 2분 덜 삶기",
        "text": "오일 파스타=아르벨라 푸실리 500g(나선형 홈 유화 최적) / 라구 토마토=아르벨라 펜네 500g(속이 비어 고기 소스 포집). 둘 다 표기 시간보다 정확히 2분 덜 삶기!"
      },
      {
        "label": "02 1kg = 5끼 (1끼 생육 200g 통일)",
        "text": "오일=생 닭안심 1kg(단백질 ~60g) 소금 6g·후추 3g·오일 15ml·맛술 15ml 밑간 팬구이 / 라구=돼지고기 다짐육 1kg 먼저 볶고 통째로 간 양파 1개+마늘 10알 투하!"
      },
      {
        "label": "03 간 공식 & 면 불음 방지 보관",
        "text": "오일=면수 150~200ml + 치킨스톡(또는 참치액) 15ml 유화 / 라구=용기 바닥에 소스 먼저 붓고 오일 15ml 코팅된 펜네를 위에 따로 올려 불음 방지! 데울 땐 물 15ml + 2분~2분 30초."
      }
    ]
  },
  "nutritionPer100": {
    "chicken-breast": {
      "kcal": 120,
      "protein": 22.5,
      "carbs": 0,
      "fat": 2.6
    },
    "chicken-tenderloin": {
      "kcal": 110,
      "protein": 23,
      "carbs": 0,
      "fat": 1.5
    },
    "chicken-thigh": {
      "kcal": 150,
      "protein": 19,
      "carbs": 0,
      "fat": 8
    },
    "diced-onion": {
      "kcal": 40,
      "protein": 1.1,
      "carbs": 9.3,
      "fat": 0.1
    },
    "curry-powder": {
      "kcal": 325,
      "protein": 12,
      "carbs": 58,
      "fat": 10
    },
    "whole-pepper": {
      "kcal": 251,
      "protein": 10.4,
      "carbs": 64,
      "fat": 3.3
    },
    "pork-neck": {
      "kcal": 250,
      "protein": 17,
      "carbs": 0,
      "fat": 20
    },
    "pork-front-leg": {
      "kcal": 170,
      "protein": 20,
      "carbs": 0,
      "fat": 9.5
    },
    "green-onion": {
      "kcal": 32,
      "protein": 1.8,
      "carbs": 7.3,
      "fat": 0.2
    },
    "soy-sauce": {
      "kcal": 53,
      "protein": 8.1,
      "carbs": 4.9,
      "fat": 0.6
    },
    "oyster-sauce": {
      "kcal": 117,
      "protein": 3.5,
      "carbs": 23.6,
      "fat": 0.3
    },
    "chili-powder": {
      "kcal": 282,
      "protein": 12,
      "carbs": 50,
      "fat": 14
    },
    "lao-gan-ma": {
      "kcal": 650,
      "protein": 6,
      "carbs": 12,
      "fat": 64
    },
    "garlic": {
      "kcal": 149,
      "protein": 6.4,
      "carbs": 33.1,
      "fat": 0.5
    },
    "cooking-wine": {
      "kcal": 80,
      "protein": 0,
      "carbs": 10,
      "fat": 0
    },
    "allulose": {
      "kcal": 0,
      "protein": 0,
      "carbs": 0,
      "fat": 0
    },
    "yeondoo": {
      "kcal": 60,
      "protein": 5,
      "carbs": 8,
      "fat": 0
    },
    "miso": {
      "kcal": 199,
      "protein": 12,
      "carbs": 26,
      "fat": 6
    },
    "sesame-oil": {
      "kcal": 884,
      "protein": 0,
      "carbs": 0,
      "fat": 100
    },
    "kimchi": {
      "kcal": 23,
      "protein": 1.7,
      "carbs": 4.2,
      "fat": 0.5
    },
    "gochujang": {
      "kcal": 206,
      "protein": 5,
      "carbs": 45,
      "fat": 2.3
    },
    "brown-sugar": {
      "kcal": 380,
      "protein": 0,
      "carbs": 98,
      "fat": 0
    },
    "short-pasta-fusilli": {
      "kcal": 355,
      "protein": 12.5,
      "carbs": 71,
      "fat": 1.8
    },
    "short-pasta-penne": {
      "kcal": 355,
      "protein": 12.5,
      "carbs": 71,
      "fat": 1.8
    },
    "pork-minced": {
      "kcal": 190,
      "protein": 19.5,
      "carbs": 0,
      "fat": 12
    },
    "minced-mix": {
      "kcal": 215,
      "protein": 18.5,
      "carbs": 0,
      "fat": 15.5
    },
    "pork-hind-leg": {
      "kcal": 135,
      "protein": 21.5,
      "carbs": 0,
      "fat": 5.2
    },
    "smoked-chicken-cube": {
      "kcal": 130,
      "protein": 23,
      "carbs": 2.5,
      "fat": 2.8
    },
    "chickpea-ham-combo": {
      "kcal": 145,
      "protein": 10.5,
      "carbs": 17.5,
      "fat": 3.2
    },
    "tomato-sauce": {
      "kcal": 62,
      "protein": 1.8,
      "carbs": 9.8,
      "fat": 1.6
    },
    "olive-oil": {
      "kcal": 884,
      "protein": 0,
      "carbs": 0,
      "fat": 100
    },
    "frozen-broccoli": {
      "kcal": 34,
      "protein": 2.8,
      "carbs": 6.6,
      "fat": 0.4
    },
    "radish-daikon": {
      "kcal": 18,
      "protein": 0.7,
      "carbs": 4.1,
      "fat": 0.1
    },
    "ginger": {
      "kcal": 80,
      "protein": 1.8,
      "carbs": 17.8,
      "fat": 0.8
    },
    "dried-kelp": {
      "kcal": 145,
      "protein": 8.2,
      "carbs": 54,
      "fat": 1.1
    },
    "dried-shiitake": {
      "kcal": 296,
      "protein": 9.6,
      "carbs": 75,
      "fat": 1
    },
    "tuna-liquid": {
      "kcal": 65,
      "protein": 11.5,
      "carbs": 4.5,
      "fat": 0.2
    },
    "chicken-stock-liquid": {
      "kcal": 70,
      "protein": 9,
      "carbs": 6,
      "fat": 0.5
    },
    "garlic-scapes": {
      "kcal": 42,
      "protein": 2.5,
      "carbs": 9,
      "fat": 0.3
    },
    "cheongyang-chili": {
      "kcal": 30,
      "protein": 2,
      "carbs": 6.5,
      "fat": 0.3
    },
    "fish-sauce": {
      "kcal": 35,
      "protein": 5,
      "carbs": 3.5,
      "fat": 0
    }
  },
  "products": [
    {
      "id": "chicken-breast",
      "name": "닭가슴살",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1팩",
      "price": 11200,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8B%AD%EA%B0%80%EC%8A%B4%EC%82%B4%201kg%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "chicken-tenderloin",
      "name": "닭안심",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1팩",
      "price": 8590,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8B%AD%EC%95%88%EC%8B%AC%201kg%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "chicken-thigh",
      "name": "닭다리살 정육",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1팩",
      "price": 21800,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8B%AD%EB%8B%A4%EB%A6%AC%EC%82%B4%20%EC%A0%95%EC%9C%A1%201kg%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "diced-onion",
      "name": "양파",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1봉",
      "price": 3400,
      "category": "채소",
      "url": "https://www.coupang.com/np/search?q=%EC%96%91%ED%8C%8C%201kg%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "curry-powder",
      "name": "오뚜기 카레 약간매운맛",
      "packAmount": 100,
      "unit": "g",
      "packLabel": "100g × 1개",
      "price": 2380,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/7038377875"
    },
    {
      "id": "stock-ring",
      "name": "코인육수·육수링",
      "packAmount": 20,
      "unit": "개",
      "packLabel": "20개입 × 1봉",
      "price": 8900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%BD%94%EC%9D%B8%EC%9C%A1%EC%88%98%20%EC%9C%A1%EC%88%98%EB%A7%81%2020%EA%B0%9C"
    },
    {
      "id": "bay-leaf",
      "name": "월계수잎",
      "packAmount": 40,
      "unit": "장",
      "packLabel": "약 40장 × 1봉",
      "price": 4900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%9B%94%EA%B3%84%EC%88%98%EC%9E%8E%2020g"
    },
    {
      "id": "whole-pepper",
      "name": "통후추",
      "packAmount": 200,
      "unit": "g",
      "packLabel": "200g × 1통",
      "price": 7900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%ED%86%B5%ED%9B%84%EC%B6%94%20200g"
    },
    {
      "id": "stock-bag",
      "name": "육수 다시팩",
      "packAmount": 50,
      "unit": "매",
      "packLabel": "50매 × 1팩",
      "price": 4900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%9C%A1%EC%88%98%20%EB%8B%A4%EC%8B%9C%ED%8C%A9%2050%EB%A7%A4"
    },
    {
      "id": "pork-neck",
      "name": "대패 목전지",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1팩",
      "price": 12900,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8C%80%ED%8C%A8%20%EB%AA%A9%EC%A0%84%EC%A7%80%201kg"
    },
    {
      "id": "pork-front-leg",
      "name": "대패 앞다리살",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1팩",
      "price": 13240,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8C%80%ED%8C%A8%20%EC%95%9E%EB%8B%A4%EB%A6%AC%EC%82%B4%201kg%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "green-onion",
      "name": "대파",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1단",
      "price": 2790,
      "category": "채소",
      "url": "https://www.coupang.com/np/search?q=%EB%8C%80%ED%8C%8C%201kg%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "soy-sauce",
      "name": "샘표 진간장 금F3",
      "packAmount": 500,
      "unit": "ml",
      "packLabel": "500ml × 1병",
      "price": 4030,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/7235302196"
    },
    {
      "id": "oyster-sauce",
      "name": "이금기 팬더 굴소스",
      "packAmount": 510,
      "unit": "g",
      "packLabel": "510g × 1병",
      "price": 4060,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/8202544905"
    },
    {
      "id": "chili-powder",
      "name": "국산 고춧가루",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1봉",
      "price": 16900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EA%B5%AD%EC%82%B0%20%EA%B3%A0%EC%B6%A7%EA%B0%80%EB%A3%A8%20500g"
    },
    {
      "id": "lao-gan-ma",
      "name": "라오깐마 라조장",
      "packAmount": 280,
      "unit": "g",
      "packLabel": "280g × 1병",
      "price": 3290,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EB%9D%BC%EC%98%A4%EA%B9%90%EB%A7%88%20%EB%9D%BC%EC%A1%B0%EC%9E%A5%20280g"
    },
    {
      "id": "garlic",
      "name": "곰곰 국산 다진마늘",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1통",
      "price": 7930,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EA%B3%B0%EA%B3%B0%20%EA%B5%AD%EC%82%B0%20%EB%8B%A4%EC%A7%84%EB%A7%88%EB%8A%98%20500g"
    },
    {
      "id": "cooking-wine",
      "name": "청정원 맛술",
      "packAmount": 830,
      "unit": "ml",
      "packLabel": "830ml × 1병",
      "price": 4400,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%B2%AD%EC%A0%95%EC%9B%90%20%EB%A7%9B%EC%88%A0%20830ml"
    },
    {
      "id": "allulose",
      "name": "트루스위트 알룰로스",
      "packAmount": 700,
      "unit": "g",
      "packLabel": "700g × 1병",
      "price": 6980,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%ED%8A%B8%EB%A3%A8%EC%8A%A4%EC%9C%84%ED%8A%B8%20%EC%95%8C%EB%A3%B0%EB%A1%9C%EC%8A%A4%20700g"
    },
    {
      "id": "yeondoo",
      "name": "샘표 연두",
      "packAmount": 275,
      "unit": "ml",
      "packLabel": "275ml × 1병",
      "price": 5980,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%83%98%ED%91%9C%20%EC%97%B0%EB%91%90%20275ml"
    },
    {
      "id": "miso",
      "name": "샘표 미소된장",
      "packAmount": 450,
      "unit": "g",
      "packLabel": "450g × 1통",
      "price": 6980,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/6135465622"
    },
    {
      "id": "sesame-oil",
      "name": "청정원 건강생각 참기름",
      "packAmount": 160,
      "unit": "ml",
      "packLabel": "160ml × 1병",
      "price": 5170,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/7851919651"
    },
    {
      "id": "kimchi",
      "name": "종가 본연의 깊은 맛 묵은지",
      "packAmount": 900,
      "unit": "g",
      "packLabel": "900g × 1팩",
      "price": 11900,
      "category": "채소",
      "url": "https://www.coupang.com/vp/products/6285183170"
    },
    {
      "id": "gochujang",
      "name": "청정원 현미 태양초 찰고추장",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1통",
      "price": 5700,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%B2%AD%EC%A0%95%EC%9B%90%20%ED%98%84%EB%AF%B8%20%ED%83%9C%EC%96%91%EC%B4%88%20%EC%B0%B0%EA%B3%A0%EC%B6%94%EC%9E%A5%20500g"
    },
    {
      "id": "brown-sugar",
      "name": "백설 갈색설탕",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1kg × 1봉",
      "price": 2620,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EB%B0%B1%EC%84%A4%20%EA%B0%88%EC%83%89%EC%84%A4%ED%83%95%201kg"
    },
    {
      "id": "short-pasta-fusilli",
      "name": "아르벨라 푸실리 500g (오일용 · 6봉 9,420원)",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1봉 (6봉 9,420원)",
      "price": 1570,
      "category": "면·파스타",
      "url": "https://www.coupang.com/vp/products/7929469981"
    },
    {
      "id": "short-pasta-penne",
      "name": "아르벨라 펜네 500g (라구용 · 1봉 1,570원)",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1봉 (6봉 9,420원)",
      "price": 1570,
      "category": "면·파스타",
      "url": "https://www.coupang.com/vp/products/8989294131"
    },
    {
      "id": "pork-minced",
      "name": "돼지고기 다짐육",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1팩",
      "price": 5500,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8F%BC%EC%A7%80%EA%B3%A0%EA%B8%B0%20%EB%8B%A4%EC%A7%90%EC%9C%A1%20500g%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "minced-mix",
      "name": "돼지·소 다짐육 가성비 믹스",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1팩",
      "price": 7500,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8B%A4%EC%A7%90%EC%9C%A1%20500g%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "smoked-chicken-cube",
      "name": "훈제·스팀 염지 닭가슴살(안심) 큐브",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "100g × 5팩",
      "price": 7500,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%ED%9B%88%EC%A0%9C%20%EB%8B%AD%EA%B0%80%EC%8A%B4%EC%82%B4%20100g"
    },
    {
      "id": "chickpea-ham-combo",
      "name": "병아리콩 통조림 + 저지방 스모크햄",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g 기준(칙피+햄)",
      "price": 5200,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%B3%91%EC%95%84%EB%A6%AC%EC%BD%A9%20%ED%86%B5%EC%A1%B0%EB%A6%BC%20400g"
    },
    {
      "id": "pork-hind-leg",
      "name": "저지방 돼지 뒷다리살·안심",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1팩",
      "price": 4200,
      "category": "고기",
      "url": "https://www.coupang.com/np/search?q=%EB%8F%BC%EC%A7%80%20%EB%92%B7%EB%8B%A4%EB%A6%AC%EC%82%B4%20500g%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "frozen-broccoli",
      "name": "냉동 브로콜리 (또는 시금치)",
      "packAmount": 500,
      "unit": "g",
      "packLabel": "500g × 1봉",
      "price": 4500,
      "category": "채소",
      "url": "https://www.coupang.com/np/search?q=%EB%83%89%EB%8F%99%20%EB%B8%8C%EB%A1%9C%EC%BD%9C%EB%A6%AC%20500g%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "tomato-sauce",
      "name": "디벨라 토마토 퓨레 (허브 0%)",
      "packAmount": 680,
      "unit": "g",
      "packLabel": "680g × 1병",
      "price": 3690,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/256658696"
    },
    {
      "id": "olive-oil",
      "name": "올리타리아 엑스트라버진 올리브유",
      "packAmount": 500,
      "unit": "ml",
      "packLabel": "500ml × 1병",
      "price": 13280,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/9385934106"
    },
    {
      "id": "peperoncino",
      "name": "foodi 페페로치노 홀",
      "packAmount": 100,
      "unit": "개",
      "packLabel": "약 100개입 (50g) × 1통",
      "price": 7500,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/5844020642"
    },
    {
      "id": "italian-herb",
      "name": "이탈리안 허브믹스·오레가노",
      "packAmount": 30,
      "unit": "g",
      "packLabel": "30g × 1통",
      "price": 3200,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%9D%B4%ED%83%88%EB%A6%AC%EC%95%88%20%ED%97%88%EB%B8%8C%EB%AF%B9%EC%8A%A4"
    },
    {
      "id": "radish-daikon",
      "name": "무 (국물·육수용)",
      "packAmount": 1000,
      "unit": "g",
      "packLabel": "1개 (약 1kg)",
      "price": 2900,
      "category": "채소",
      "url": "https://www.coupang.com/np/search?q=%EA%B5%AD%EC%82%B0%20%EB%AC%B4%201%EA%B0%9C%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "ginger",
      "name": "생강 (통생강·슬라이스)",
      "packAmount": 200,
      "unit": "g",
      "packLabel": "200g × 1봉",
      "price": 3800,
      "category": "채소",
      "url": "https://www.coupang.com/np/search?q=%EA%B5%AD%EC%82%B0%20%EC%83%9D%EA%B0%95%20200g%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "dried-kelp",
      "name": "국물용 다시마 (글루탐산 우마미)",
      "packAmount": 100,
      "unit": "g",
      "packLabel": "100g × 1봉",
      "price": 4900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EC%99%84%EB%8F%84%20%EC%9E%90%EB%A5%B8%20%EB%8B%A4%EC%8B%9C%EB%A7%88%20100g"
    },
    {
      "id": "dried-shiitake",
      "name": "건표고버섯·표고가루 (구아닐산 우마미)",
      "packAmount": 100,
      "unit": "g",
      "packLabel": "100g × 1봉",
      "price": 6900,
      "category": "양념·건식",
      "url": "https://www.coupang.com/np/search?q=%EA%B1%B4%ED%91%9C%EA%B3%A0%EB%B2%84%EC%84%AF%20%EC%8A%AC%EB%9D%BC%EC%9D%B4%EC%8A%A4%20100g"
    },
    {
      "id": "tuna-liquid",
      "name": "사조 참치액",
      "packAmount": 900,
      "unit": "ml",
      "packLabel": "900g × 1병",
      "price": 5750,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/1463018080"
    },
    {
      "id": "chicken-stock-liquid",
      "name": "청정원 쉐프의 치킨스톡",
      "packAmount": 465,
      "unit": "ml",
      "packLabel": "465g × 1병",
      "price": 5770,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/7144295508"
    },
    {
      "id": "garlic-scapes",
      "name": "중국산 신선마늘쫑",
      "packAmount": 250,
      "unit": "g",
      "packLabel": "250g × 1봉",
      "price": 2990,
      "category": "채소",
      "url": "https://www.coupang.com/vp/products/4927219151"
    },
    {
      "id": "cheongyang-chili",
      "name": "청양고추 (홍고추 혼합 가능)",
      "packAmount": 100,
      "unit": "g",
      "packLabel": "100g (약 10개) × 1봉",
      "price": 2900,
      "category": "채소",
      "url": "https://www.coupang.com/np/search?q=%EC%B2%AD%EC%96%91%EA%B3%A0%EC%B6%94%20100g%20%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C"
    },
    {
      "id": "fish-sauce",
      "name": "티파로스 피쉬소스",
      "packAmount": 700,
      "unit": "ml",
      "packLabel": "700ml × 1병",
      "price": 2960,
      "category": "양념·건식",
      "url": "https://www.coupang.com/vp/products/8636312976"
    }
  ],
  "recipes": [
    {
      "id": "curry",
      "no": "01",
      "name": "저칼로리 갈은 양파 치킨 카레",
      "title": [
        "저칼로리 갈은 양파",
        "치킨 카레"
      ],
      "label": "STOVETOP LIGHT CURRY · 1KG",
      "shortTag": "CURRY",
      "proteinType": "chicken",
      "accent": "curry",
      "mealsPerBatch": 5,
      "description": "생 닭안심 1kg(1끼 200g · 단백질 ~48g) + 양파 1~2개·통마늘 5알 통갈기! 밥솥 없이 기름 5ml와 순수 카레가루 50g으로 20분 만에 끝내는 5끼 저칼로리 카레.",
      "yieldNote": "밥 제외 · 1끼 닭안심 200g (단백질 ~48g) · 5팩 소분",
      "scienceBox": {
        "title": "🔬 저칼로리 갈은 양파 카레 과학 (밥솥 X · 닭안심 1kg = 5끼)",
        "points": [
          {
            "label": "양파 300g + 통마늘 5알 10초 믹서 통갈기",
            "text": "채 썰어 30분 볶는 대신 양파 1~2개(300g)와 통마늘 5알(25g)을 물 100ml와 통째로 갈아 기름 5ml(1작은술)로 8분 수분만 날리면 밀가루·기름 고형 루 없이 양파 퓨레 자체가 자연 점도를 만듭니다!"
          },
          {
            "label": "고형 루 X · 순수 분말 50g 저칼로리 배합",
            "text": "기름·밀가루 덩어리인 고형 루 대신 순수 분말 카레가루 50g + 토마토퓨레/케첩 15ml(1큰술) + 굴소스 15ml(1큰술) + 닭 육수 400ml로 1팩 약 305kcal · 단백질 48g의 초고단백 저칼로리 카레 완성!"
          },
          {
            "label": "닭안심 2kg 반반 장보기 (오일 푸실리 1kg + 카레 1kg)",
            "text": "생 닭안심 2kg을 사서 절반(1kg)은 05 알리오·오일 푸실리, 나머지 절반(1kg)은 이 카레(또는 06 농축 닭곰탕)로 돌리면 딱 10끼 완성!"
          }
        ]
      },
      "ingredients": [
        {
          "id": "curry-chicken-1kg",
          "name": "생 닭안심 (1kg · 1끼 200g)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g)",
          "group": "메인 재료",
          "productId": "chicken-tenderloin",
          "productOptions": [
            {
              "productId": "chicken-tenderloin",
              "label": "생 닭안심 1kg (1끼 200g · 추천)"
            },
            {
              "productId": "chicken-breast",
              "label": "생 닭가슴살 1kg (1끼 200g)"
            }
          ]
        },
        {
          "id": "curry-onion",
          "name": "양파 (마늘과 믹서 통갈기)",
          "amount": 300,
          "unit": "g",
          "displayAmount": "300g (1~2개 + 물 100ml)",
          "group": "채소 (통갈기)",
          "productId": "diced-onion"
        },
        {
          "id": "curry-garlic",
          "name": "통마늘 (양파와 믹서 통갈기)",
          "amount": 25,
          "unit": "g",
          "displayAmount": "25g (5알)",
          "group": "채소 (통갈기)",
          "productId": "garlic"
        },
        {
          "id": "curry-wine",
          "name": "청주 · 미림 (안심 삶기 잡내 제거)",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술 · 삶는 물 1,000ml)",
          "group": "양념 · 간",
          "productId": "cooking-wine"
        },
        {
          "id": "curry-powder",
          "name": "순수 분말 카레가루 (고형 루 X)",
          "amount": 50,
          "unit": "g",
          "displayAmount": "50g (약 4~5큰술)",
          "group": "양념 · 간",
          "productId": "curry-powder"
        },
        {
          "id": "curry-tomato",
          "name": "토마토퓨레 · 케첩",
          "amount": 15,
          "unit": "g",
          "displayAmount": "15ml (1큰술)",
          "group": "양념 · 간",
          "productId": "tomato-sauce"
        },
        {
          "id": "curry-oyster",
          "name": "굴소스 · 우스터소스",
          "amount": 15,
          "unit": "g",
          "displayAmount": "15ml (1큰술 · 감칠맛 킥)",
          "group": "양념 · 간",
          "productId": "oyster-sauce"
        },
        {
          "id": "curry-oil",
          "name": "올리브오일 · 식용유",
          "amount": 5,
          "unit": "ml",
          "displayAmount": "5ml (1작은술 · 최소 기름)",
          "group": "양념 · 간",
          "productId": "olive-oil"
        },
        {
          "id": "curry-water",
          "name": "닭안심 삶은 육수 (또는 물)",
          "amount": 400,
          "unit": "ml",
          "displayAmount": "400ml (종이컵 약 2.2컵)",
          "group": "양념 · 간"
        },
        {
          "id": "curry-yogurt",
          "name": "저지방 우유 또는 그릭요거트",
          "amount": 20,
          "unit": "g",
          "displayAmount": "15~20ml (1큰술 · 불 끈 뒤)",
          "group": "선택 킥"
        }
      ],
      "steps": [
        {
          "title": "닭안심 1kg 약불 8~10분 삶아 찢기 (또는 밑간 팬구이)",
          "body": "물 1,000ml(1L) + 청주·미림 30ml(2큰술)가 끓어오르면 약불로 낮춰 생 닭안심 1,000g을 8~10분만 삶아 건져 결대로 찢어둡니다(또는 소금·후추 밑간 팬구이 가능). 삶은 육수 400ml는 카레용으로 남겨둡니다."
        },
        {
          "title": "양파 300g + 통마늘 5알 통갈기 → 기름 5ml로 8분 수분 날리기",
          "body": "양파 1~2개(300g)와 통마늘 5알(25g)을 물 100ml와 믹서에 통째로 10초 곱게 갑니다. 냄비에 올리브오일 5ml(1작은술)와 갈은 양파·마늘을 넣고 중불에서 8분 저어가며 수분을 날려 달큼한 퓨레 상태로 만듭니다."
        },
        {
          "title": "분말 카레가루 50g + 토마토 15ml + 굴소스 15ml 1분 볶기",
          "body": "순수 분말 카레가루 50g, 토마토퓨레(또는 케첩) 15ml(1큰술), 굴소스 15ml(1큰술)를 넣고 약불에서 1분 볶아 향신료 향을 깨웁니다."
        },
        {
          "title": "육수 400ml + 찢은 닭안심 1kg 넣고 5분 끓여 5팩 소분",
          "body": "남겨둔 육수(또는 물) 400ml를 부어 잘 푼 뒤, 찢은 닭안심 1,000g을 넣고 약불에서 5분만 살짝 끓여 불을 끕니다. 기호에 따라 저지방 우유·그릭요거트 15~20ml(1큰술)를 섞어 5팩(1끼 생육 200g) 균등 소분합니다."
        }
      ],
      "note": {
        "label": "칼로리·재가열 팁",
        "body": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 냄비/팬에 물 30ml 둘러 살짝 끓여 드세요! 1팩 약 303kcal · 단백질 48g."
      },
      "containerRule": {
        "kind": "plastic",
        "badge": "🥡 말랑핏 · 해동 후 팬 조리",
        "detail": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬/냄비에 직접 볶아·끓여 드세요."
      }
    },
    {
      "id": "pork",
      "no": "02",
      "name": "다짐육 제육 (라오간마 피니시)",
      "title": [
        "다짐육 제육",
        "(라오간마 피니시)"
      ],
      "label": "MINCED PORK · LAO GAN MA",
      "shortTag": "PORK",
      "proteinType": "pork",
      "accent": "pork",
      "mealsPerBatch": 5,
      "description": "돼지고기 다짐육 1kg + 다진 대파·양파·마늘 + 제육 양념을 한 번에 재워 천천히 볶고, 마지막 1분에 라오간마로 화끈하게 마무리하는 5끼 고단백 덮밥 제육.",
      "yieldNote": "밥 제외 · 1끼 생육 200g (단백질 ~43g) · 5팩 소분",
      "ingredients": [
        {
          "id": "pork-minced-1kg",
          "name": "돼지고기 다짐육 (고정)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g)",
          "group": "메인 재료",
          "productId": "pork-minced",
          "productOptions": [
            {
              "productId": "pork-minced",
              "label": "돼지고기 다짐육 1kg (기본)"
            },
            {
              "productId": "pork-hind-leg",
              "label": "돼지 뒷다리살 다짐육 1kg (저지방)"
            }
          ]
        },
        {
          "id": "pork-green-onion",
          "name": "대파 (잘게 다지기)",
          "amount": 100,
          "unit": "g",
          "displayAmount": "100g (1대 · 잘게 다짐)",
          "group": "다진 채소 (차퍼·칼)",
          "productId": "green-onion"
        },
        {
          "id": "pork-onion",
          "name": "양파 (잘게 다지기)",
          "amount": 200,
          "unit": "g",
          "displayAmount": "200g (중 1개 · 잘게 다짐)",
          "group": "다진 채소 (차퍼·칼)",
          "productId": "diced-onion"
        },
        {
          "id": "pork-garlic",
          "name": "통마늘 (잘게 다지기)",
          "amount": 50,
          "unit": "g",
          "displayAmount": "50g (10알 · 잘게 다짐)",
          "group": "다진 채소 (차퍼·칼)",
          "productId": "garlic"
        },
        {
          "id": "pork-gochujang",
          "name": "고추장",
          "amount": 45,
          "unit": "g",
          "displayAmount": "45g (3큰술 = 45ml)",
          "group": "양념 (한 번에 재우기)",
          "productId": "gochujang"
        },
        {
          "id": "pork-chili",
          "name": "고춧가루",
          "amount": 20,
          "unit": "g",
          "displayAmount": "20g (2큰술)",
          "group": "양념 (한 번에 재우기)",
          "productId": "chili-powder"
        },
        {
          "id": "pork-soy",
          "name": "진간장",
          "amount": 45,
          "unit": "ml",
          "displayAmount": "45ml (3큰술)",
          "group": "양념 (한 번에 재우기)",
          "productId": "soy-sauce"
        },
        {
          "id": "pork-wine",
          "name": "맛술 · 청주",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술)",
          "group": "양념 (한 번에 재우기)",
          "productId": "cooking-wine"
        },
        {
          "id": "pork-allulose",
          "name": "알룰로스 (또는 설탕)",
          "amount": 30,
          "unit": "g",
          "displayAmount": "30ml (2큰술)",
          "group": "양념 (한 번에 재우기)",
          "productId": "allulose"
        },
        {
          "id": "pork-pepper",
          "name": "흑후추",
          "amount": 3,
          "unit": "g",
          "displayAmount": "3g (1/2작은술)",
          "group": "양념 (한 번에 재우기)",
          "productId": "whole-pepper"
        },
        {
          "id": "pork-lao-gan-ma",
          "name": "라오간마 (라오깐마 라조장 · 피니시)",
          "amount": 40,
          "unit": "g",
          "displayAmount": "30~45ml (2~3큰술 · 마지막 1분 투입)",
          "group": "마지막 피니시",
          "productId": "lao-gan-ma"
        }
      ],
      "steps": [
        {
          "title": "다짐육 1kg + 다진 채소 + 양념 한 번에 버무려 15~20분 재우기",
          "body": "대파 1대(100g), 양파 1개(200g), 통마늘 10알(50g)을 모두 잘게 다집니다(차퍼 활용 추천). 큰 볼에 돼지고기 다짐육 1,000g, 다진 채소, 고추장 45g(3큰술), 고춧가루 20g(2큰술), 진간장 45ml(3큰술), 맛술·청주 30ml(2큰술), 알룰로스 30ml(2큰술), 흑후추 3g을 한 번에 넣고 골고루 버무려 15~20분 재워둡니다."
        },
        {
          "title": "중약불~중불에서 수분 날리며 12~15분 천천히 볶기",
          "body": "넓은 팬에 재워둔 다짐육을 모두 넣고 중약불~중불에서 12~15분간 천천히 볶습니다. 주걱으로 뭉친 고기를 풀어가며 수분이 날아가고 윤기가 돌 때까지 고슬고슬하게 익힙니다."
        },
        {
          "title": "★ 마지막 1분 라오간마 30~45ml(2~3큰술) 투입 & 코팅",
          "body": "불을 끄기 직전(마지막 1분)에 라오간마(라오깐마 라조장) 30~45ml(2~3큰술)를 넣고 빠르게 섞어 화끈한 중화풍 고추기름 향을 입힌 뒤 바로 불을 끕니다."
        },
        {
          "title": "1끼 생육 200g 기준 5팩 균등 소분",
          "body": "한 김 식힌 뒤 용기 5개에 똑같이 나눠 담아 냉동합니다. 다짐육이라 숟가락으로 밥에 슥슥 비벼 먹기 최고입니다!"
        }
      ],
      "note": {
        "label": "먹을 때",
        "body": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬에 1~2분 볶아 밥 위에 얹어 드세요! 반숙 계란후라이·김가루 추가 추천."
      },
      "containerRule": {
        "kind": "plastic",
        "badge": "🥡 말랑핏 · 해동 후 팬 조리",
        "detail": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬/냄비에 직접 볶아·끓여 드세요."
      }
    },
    {
      "id": "kimchi-pork",
      "no": "03",
      "name": "다짐육 김치제육",
      "title": [
        "다짐육",
        "김치제육"
      ],
      "label": "MINCED PORK KIMCHI · 1KG",
      "shortTag": "KIMCHI",
      "proteinType": "pork",
      "accent": "kimchi",
      "mealsPerBatch": 5,
      "description": "돼지고기 다짐육 1kg + 잘게 썬 신김치 400g + 다진 양파·대파·마늘 + 양념을 한 번에 재워 중약불에서 천천히 수분 날려 볶는 5끼 고단백 김치제육.",
      "yieldNote": "밥 제외 · 1끼 생육 200g (단백질 ~44g) · 5팩 소분",
      "ingredients": [
        {
          "id": "kimchi-pork-minced-1kg",
          "name": "돼지고기 다짐육 (고정)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g)",
          "group": "메인 재료",
          "productId": "pork-minced",
          "productOptions": [
            {
              "productId": "pork-minced",
              "label": "돼지고기 다짐육 1kg (기본)"
            },
            {
              "productId": "pork-hind-leg",
              "label": "돼지 뒷다리살 다짐육 1kg (저지방)"
            }
          ]
        },
        {
          "id": "kimchi-pork-kimchi",
          "name": "잘게 썬 신김치",
          "amount": 400,
          "unit": "g",
          "displayAmount": "400g (가위로 잘게 썰기)",
          "group": "메인 재료",
          "productId": "kimchi"
        },
        {
          "id": "kimchi-pork-onion",
          "name": "양파 (잘게 다지기)",
          "amount": 200,
          "unit": "g",
          "displayAmount": "200g (중 1개 · 잘게 다짐)",
          "group": "다진 채소 (차퍼·칼)",
          "productId": "diced-onion"
        },
        {
          "id": "kimchi-pork-green-onion",
          "name": "대파 (잘게 다지기)",
          "amount": 100,
          "unit": "g",
          "displayAmount": "100g (1대 · 잘게 다짐)",
          "group": "다진 채소 (차퍼·칼)",
          "productId": "green-onion"
        },
        {
          "id": "kimchi-pork-garlic",
          "name": "통마늘 (잘게 다지기)",
          "amount": 50,
          "unit": "g",
          "displayAmount": "50g (10알 · 잘게 다짐)",
          "group": "다진 채소 (차퍼·칼)",
          "productId": "garlic"
        },
        {
          "id": "kimchi-pork-gochujang",
          "name": "고추장",
          "amount": 30,
          "unit": "g",
          "displayAmount": "30g (2큰술 = 30ml)",
          "group": "양념 (김치 염도 고려)",
          "productId": "gochujang"
        },
        {
          "id": "kimchi-pork-chili",
          "name": "고춧가루",
          "amount": 20,
          "unit": "g",
          "displayAmount": "20g (2큰술)",
          "group": "양념 (김치 염도 고려)",
          "productId": "chili-powder"
        },
        {
          "id": "kimchi-pork-soy",
          "name": "진간장",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술 · 김치 짜면 20ml)",
          "group": "양념 (김치 염도 고려)",
          "productId": "soy-sauce"
        },
        {
          "id": "kimchi-pork-wine",
          "name": "맛술 · 청주",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술)",
          "group": "양념 (김치 염도 고려)",
          "productId": "cooking-wine"
        },
        {
          "id": "kimchi-pork-allulose",
          "name": "알룰로스 (또는 설탕)",
          "amount": 30,
          "unit": "g",
          "displayAmount": "30ml (2큰술 · 신맛 중화)",
          "group": "양념 (김치 염도 고려)",
          "productId": "allulose"
        },
        {
          "id": "kimchi-pork-pepper",
          "name": "흑후추",
          "amount": 3,
          "unit": "g",
          "displayAmount": "3g (1/2작은술)",
          "group": "양념 (김치 염도 고려)",
          "productId": "whole-pepper"
        },
        {
          "id": "kimchi-pork-laoganma-opt",
          "name": "라오간마 (마지막 1분 선택 킥)",
          "amount": 20,
          "unit": "g",
          "displayAmount": "15~30ml (1~2큰술 · 선택)",
          "group": "선택 킥",
          "productId": "lao-gan-ma"
        }
      ],
      "steps": [
        {
          "title": "신김치 400g 잘게 썰기 + 채소 다지기 + 한 번에 재우기",
          "body": "신김치 400g을 가위로 잘게 썰고, 양파 1개(200g)·대파 1대(100g)·통마늘 10알(50g)을 잘게 다집니다. 큰 볼에 돼지고기 다짐육 1,000g, 썬 신김치, 다진 채소, 고추장 30g(2큰술), 고춧가루 20g(2큰술), 진간장 30ml(2큰술), 맛술 30ml(2큰술), 알룰로스 30ml(2큰술), 흑후추 3g을 한 번에 버무려 15분 재웁니다."
        },
        {
          "title": "중약불~중불에서 수분 날리며 15분 천천히 볶기",
          "body": "넓은 팬에 재워둔 다짐육과 신김치를 모두 넣고 중약불~중불에서 12~15분간 천천히 볶습니다. 김치와 고기 수분이 충분히 날아가고 윤기가 돌 때까지 주걱으로 풀어가며 익힙니다."
        },
        {
          "title": "(선택) 불 끄기 직전 라오간마 15~30ml 피니시",
          "body": "매콤한 중화풍 감칠맛을 원하면 불 끄기 직전 마지막 1분에 라오간마 15~30ml(1~2큰술)를 넣고 빠르게 섞어 코팅합니다. (김치 염도에 따라 싱거우면 간장 10ml 추가)"
        },
        {
          "title": "1끼 생육 200g 기준 5팩 균등 소분",
          "body": "한 김 식힌 뒤 용기 5개에 똑같이 나눠 담아 냉동합니다. 다짐육+잘게 썬 신김치라 밥에 비벼 먹거나 김치볶음밥 베이스로도 최고입니다!"
        }
      ],
      "note": {
        "label": "먹을 때",
        "body": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬에 볶아 밥과 비벼 드세요! 돼지 다짐육 2kg(04 라구 1kg + 03 김치제육 1kg) 반반 조합도 딱 맞습니다."
      },
      "containerRule": {
        "kind": "plastic",
        "badge": "🥡 말랑핏 · 해동 후 팬 조리",
        "detail": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬/냄비에 직접 볶아·끓여 드세요."
      }
    },
    {
      "id": "ragu-pasta",
      "no": "04",
      "name": "원팬 라구 토마토 펜네",
      "title": [
        "원팬 라구",
        "토마토 펜네"
      ],
      "label": "ONE-PAN RAGU PENNE · 1KG",
      "shortTag": "RAGU",
      "proteinType": "pasta",
      "accent": "ragu",
      "mealsPerBatch": 5,
      "description": "아르벨라 펜네 500g(1끼 100g) + 돼지고기 다짐육 1kg(1끼 200g · 허브 X)! 양파 1개+마늘 10알 통갈기 → 홀토마토 중불 졸이기 → 소스 바닥·코팅 펜네 위 분리 소분하는 5끼 고단백 밀프렙.",
      "yieldNote": "완성 1끼 기준 (펜네 100g + 돼지다짐육 200g · 단백질 ~55g) · 5팩 소분",
      "scienceBox": {
        "title": "🍝 라구 펜네 핵심 3원칙 (다짐육 1kg · 통째로 갈기 · 레이어링 소분)",
        "points": [
          {
            "label": "돼지 다짐육 2kg 반반 시스템 (라구 1kg + 제육/팟카파오 1kg)",
            "text": "기본 고기량을 1,000g(1끼 200g · 단백질 ~55g)으로 통일해 돼지고기 다짐육 2kg을 사면 라구 5끼 + 제육(또는 팟카파오·김치제육) 5끼 = 총 10끼가 잔여 없이 딱 떨어집니다. (가볍게 먹고 싶으면 고기만 500g으로 반감 가능!)"
          },
          {
            "label": "아르벨라 펜네 500g + 정확히 2분 덜 삶기",
            "text": "속이 빈 관 모양 펜네가 진한 고기 라구 소스를 안팎으로 가둬줍니다. 물 3,000ml(3L) + 소금 30g(2큰술=30ml, 1% 염도)에서 봉지 표기 시간보다 정확히 2분 덜 삶고 올리브오일 15ml(1큰술)로 코팅해 둡니다."
          },
          {
            "label": "★ 면 불음 방지 분리 소분 (소스 아래 · 코팅 펜네 위)",
            "text": "소스와 면을 미리 섞어 보관하면 펜네가 수분을 빨아들여 불어터집니다. 용기 바닥에 라구 소스부터 붓고, 오일 코팅된 펜네를 위에 따로 올려 보관한 뒤 데우고 비벼 드세요!"
          }
        ]
      },
      "ingredients": [
        {
          "id": "ragu-pork-minced-1kg",
          "name": "돼지고기 다짐육 (1kg 고정)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g · 라이트 시 500g)",
          "group": "메인 재료",
          "productId": "pork-minced",
          "productOptions": [
            {
              "productId": "pork-minced",
              "label": "돼지고기 다짐육 1kg (기본)"
            },
            {
              "productId": "pork-hind-leg",
              "label": "돼지 뒷다리살 다짐육 1kg (저지방)"
            }
          ]
        },
        {
          "id": "ragu-pasta",
          "name": "아르벨라 펜네 (라구 고정 면)",
          "amount": 500,
          "unit": "g",
          "displayAmount": "500g (1봉 · 1끼 100g)",
          "group": "메인 재료",
          "productId": "short-pasta-penne"
        },
        {
          "id": "ragu-onion",
          "name": "양파 (마늘과 통째로 믹서 갈기)",
          "amount": 200,
          "unit": "g",
          "displayAmount": "1개 (약 200g)",
          "group": "채소 (통째로 갈기)",
          "productId": "diced-onion"
        },
        {
          "id": "ragu-garlic",
          "name": "통마늘 (양파와 통째로 믹서 갈기)",
          "amount": 50,
          "unit": "g",
          "displayAmount": "10알 (약 50g)",
          "group": "채소 (통째로 갈기)",
          "productId": "garlic"
        },
        {
          "id": "ragu-tomato",
          "name": "홀토마토 · 토마토소스 (허브 X)",
          "amount": 680,
          "unit": "g",
          "displayAmount": "680g (1병 또는 캔 400g×2)",
          "group": "양념 · 간",
          "productId": "tomato-sauce"
        },
        {
          "id": "ragu-oil",
          "name": "엑스트라버진 올리브오일",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술 · 고기 15ml + 면 코팅 15ml)",
          "group": "양념 · 간",
          "productId": "olive-oil"
        },
        {
          "id": "ragu-boil-salt",
          "name": "면 삶는 물 + 굵은소금 (1% 염도)",
          "amount": 30,
          "unit": "g",
          "displayAmount": "물 3,000ml(3L) + 소금 30g (2큰술=30ml)",
          "group": "양념 · 간"
        },
        {
          "id": "ragu-pepper",
          "name": "흑후추 · 소금 (고기 밑간 + 마무리 간)",
          "amount": 3,
          "unit": "g",
          "displayAmount": "후추 3g + 밑간 소금 6g(1작은술) · 마무리 3~5g",
          "group": "양념 · 간",
          "productId": "whole-pepper"
        },
        {
          "id": "ragu-umami-opt",
          "name": "굴소스 또는 액상 치킨스톡 (간 부족 시)",
          "amount": 15,
          "unit": "ml",
          "displayAmount": "15ml (1큰술 · 감칠맛 조절)",
          "group": "선택 킥",
          "productId": "oyster-sauce"
        }
      ],
      "steps": [
        {
          "title": "아르벨라 펜네 500g 정확히 '2분 덜 삶기' + 올리브오일 15ml 코팅",
          "body": "물 3,000ml(3L)에 굵은소금 30g(2큰술=30ml, 약 1% 염도)을 넣고 끓인 뒤 아르벨라 펜네 500g을 봉지 표기 시간보다 정확히 2분 덜 삶습니다. 물기를 빼고 올리브오일 15ml(1큰술)로 코팅해 따로 둡니다(소스와 미리 섞지 않음!)."
        },
        {
          "title": "돼지고기 다짐육 1,000g부터 먼저 볶기",
          "body": "깊은 팬에 올리브오일 15ml(1큰술)를 두르고 돼지고기 다짐육 1,000g을 먼저 넣어 소금 6g(1작은술=5ml)·흑후추 3g으로 간한 뒤, 핏기가 사라지고 어느 정도 다 익을 때까지 중강불에서 6~7분 볶습니다."
        },
        {
          "title": "통째로 간 양파 1개+마늘 10알 투하 → 홀토마토 넣고 중불 수분 날리기",
          "body": "고기가 어느 정도 익으면 믹서에 통째로 갈아둔 양파 1개(200g)+통마늘 10알(50g)을 넣어 함께 3분 볶습니다. 홀토마토 소스 680g(또는 400g 캔×2)을 붓고 중불에서 수분을 날리며 걸쭉하게 10~12분 졸입니다. 간이 부족하면 소금 3~5g이나 굴소스·치킨스톡 15ml(1큰술)로 맞춥니다(이탈리안허브·오레가노 생략!)."
        },
        {
          "title": "★ 면 불음 방지 분리 소분 (소스 바닥 → 코팅 펜네 위)",
          "body": "한 김 식힌 뒤 용기 5개의 바닥에 라구 소스부터 먼저 붓고, 그 위에 올리브오일 15ml로 코팅해 둔 아르벨라 펜네를 따로 올립니다. 섞어 보관하면 면이 불어나므로 분리 소분하세요!"
        }
      ],
      "note": {
        "label": "재가열 & 먹기 팁",
        "body": "내열유리+실리콘 용기(바닥 소스 · 위 오일 코팅 펜네)에 합포장 보관 → 먹을 때 뚜껑 스팀홀 열고 물 15ml(1큰술) 둘러 전자레인지 2분~2분 30초 그대로 데워 비벼 드세요!"
      },
      "containerRule": {
        "kind": "glass",
        "badge": "🫙 유리+실리콘 · 렌지 직가열",
        "detail": "면+소스 합포장 → 내열유리+실리콘 용기에 담아 뚜껑 스팀홀 열고 물 15ml 둘러 전자레인지 2분~2분 30초 바로 데워 드세요."
      }
    },
    {
      "id": "oil-pasta",
      "no": "05",
      "name": "알리오·오일 닭안심 푸실리",
      "title": [
        "알리오·오일",
        "닭안심 푸실리"
      ],
      "label": "SEARED TENDERLOIN OIL FUSILLI",
      "shortTag": "OIL",
      "proteinType": "pasta",
      "accent": "oil",
      "mealsPerBatch": 5,
      "description": "아르벨라 푸실리 500g(1끼 100g) + 생 닭안심 1kg(1끼 200g) 밑간 마이야르 팬구이! 브로콜리 없이 통마늘 20알·페페론치노 10개·면수+치킨스톡 유화로 완성하는 고단백 5끼 오일 파스타.",
      "yieldNote": "완성 1끼 기준 (푸실리 100g + 닭안심 200g · 단백질 ~60g) · 5팩 소분",
      "scienceBox": {
        "title": "🍝 왜 '아르벨라 푸실리 + 생 닭안심 팬구이 + 면수 유화'인가?",
        "points": [
          {
            "label": "아르벨라 푸실리 500g 고정 (1끼 100g)",
            "text": "나선형 홈이 마늘·올리브오일·면수 유화 소스를 가장 잘 붙잡고 전자레인지 재가열 시 떡짐이 가장 적습니다. 물 3,000ml(3L) + 소금 30g(1% 염도)에서 봉지 표기 시간보다 정확히 2분 덜 삶아야 재가열해도 탱탱합니다."
          },
          {
            "label": "생 닭안심 1kg 밑간 시어링 (1끼 200g)",
            "text": "소금 6g(1작은술=5ml) + 흑후추 3g + 올리브오일 15ml + 맛술 15ml로 10분 밑간 후 중강불 팬에 겉면을 노릇하게 구우면 마이야르 반응으로 감칠맛이 올라가고 재가열 비린내가 차단됩니다."
          },
          {
            "label": "누락 없는 2단계 간 공식",
            "text": "① 면수 1% 염도(물 3L + 소금 30g)로 면 속까지 기본 간 → ② 팬에 면수 150~200ml(종이컵 약 1컵) + 치킨스톡 액상(또는 참치액·굴소스) 15ml(1큰술)로 30초 유화 → ③ 간 보고 부족하면 소금 2~3g 추가!"
          }
        ]
      },
      "ingredients": [
        {
          "id": "oil-chicken-1kg",
          "name": "생 닭안심 (밑간 팬구이)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g)",
          "group": "메인 재료",
          "productId": "chicken-tenderloin",
          "productOptions": [
            {
              "productId": "chicken-tenderloin",
              "label": "생 닭안심 1kg (1끼 200g · 추천)"
            },
            {
              "productId": "chicken-breast",
              "label": "생 닭가슴살 1kg (1끼 200g)"
            }
          ]
        },
        {
          "id": "oil-pasta-noodle",
          "name": "아르벨라 푸실리 (오일 최적 나선형)",
          "amount": 500,
          "unit": "g",
          "displayAmount": "500g (1봉 · 1끼 100g)",
          "group": "메인 재료",
          "productId": "short-pasta-fusilli"
        },
        {
          "id": "oil-chicken-salt-pepper",
          "name": "밑간 소금 · 흑후추",
          "amount": 3,
          "unit": "g",
          "displayAmount": "소금 6g(1작은술=5ml) + 흑후추 3g(1/2작은술)",
          "group": "닭안심 밑간 (1kg)",
          "productId": "whole-pepper"
        },
        {
          "id": "oil-chicken-wine",
          "name": "맛술 · 청주 (또는 식초)",
          "amount": 15,
          "unit": "ml",
          "displayAmount": "15ml (1큰술 · 잡내 제거)",
          "group": "닭안심 밑간 (1kg)",
          "productId": "cooking-wine"
        },
        {
          "id": "oil-garlic",
          "name": "통마늘",
          "amount": 100,
          "unit": "g",
          "displayAmount": "20알 (약 100g · 10알 편썰기 + 10알 다지기)",
          "group": "향미 · 오일",
          "productId": "garlic"
        },
        {
          "id": "oil-peperoncino",
          "name": "페페론치노 홀",
          "amount": 10,
          "unit": "개",
          "displayAmount": "10개 (반 부수기 · 덜 맵게 6~7개)",
          "group": "향미 · 오일",
          "productId": "peperoncino"
        },
        {
          "id": "oil-evoo",
          "name": "엑스트라버진 올리브오일",
          "amount": 75,
          "unit": "ml",
          "displayAmount": "75ml (5큰술 · 닭 굽기 15ml + 마늘 60ml)",
          "group": "향미 · 오일",
          "productId": "olive-oil"
        },
        {
          "id": "oil-boil-salt",
          "name": "면 삶는 물 + 굵은소금 (1% 염도)",
          "amount": 30,
          "unit": "g",
          "displayAmount": "물 3,000ml(3L) + 소금 30g (2큰술=30ml)",
          "group": "간 · 면수 유화"
        },
        {
          "id": "oil-seasoning-stock",
          "name": "최종 소스 간 (1큰술 선택)",
          "amount": 15,
          "unit": "ml",
          "displayAmount": "15ml (1큰술 · 5끼 합산)",
          "group": "간 · 면수 유화",
          "productId": "chicken-stock-liquid",
          "productOptions": [
            {
              "productId": "chicken-stock-liquid",
              "label": "액상 치킨스톡 15ml"
            },
            {
              "productId": "tuna-liquid",
              "label": "참치액 15ml"
            },
            {
              "productId": "oyster-sauce",
              "label": "굴소스 15ml"
            }
          ]
        },
        {
          "id": "oil-pasta-water",
          "name": "면수 (유화 필수) + 마무리 소금",
          "amount": 200,
          "unit": "ml",
          "displayAmount": "면수 150~200ml (종이컵 1컵) + 소금 2~3g",
          "group": "간 · 면수 유화"
        }
      ],
      "steps": [
        {
          "title": "생 닭안심 1kg 밑간 (10분) + 중강불 마이야르 팬구이",
          "body": "생 닭안심 1,000g을 한입 크기로 썰어 소금 6g(1작은술=5ml), 흑후추 3g(1/2작은술), 올리브오일 15ml(1큰술), 맛술·청주(또는 식초) 15ml(1큰술)로 10분 밑간합니다. 중강불 팬에 겉면이 노릇해지도록 구워(마이야르 시어링으로 재가열 잡내 차단) 그릇에 잠시 뺍니다."
        },
        {
          "title": "아르벨라 푸실리 500g 정확히 '2분 덜 삶기' + 면수 200ml 확보",
          "body": "물 3,000ml(3L)에 굵은소금 30g(2큰술=30ml, 약 1% 염도)을 넣고 끓인 뒤 아르벨라 푸실리 500g을 봉지 표기 시간보다 정확히 2분 덜 삶습니다(예: 9~10분 표기 → 7~8분). 면을 건지기 직전 면수 200ml(종이컵 약 1컵)를 반드시 떠둡니다."
        },
        {
          "title": "약불 통마늘 20알 + 페페론치노 10개 향미 오일 내기",
          "body": "닭을 구운 팬에 올리브오일 60ml(4큰술)를 두르고 통마늘 20알(10알 편썰기 + 10알 다지기)과 손으로 반 부순 페페론치노 10개(덜 맵게 원하면 6~7개)를 넣어 약불에서 2~3분 천천히 향을 냅니다."
        },
        {
          "title": "면수+치킨스톡 15ml 30초 유화 간 맞추기 + 5팩 소분",
          "body": "삶은 푸실리 500g, 구운 닭안심 1kg, 면수 150~200ml(종이컵 약 1컵), 선택한 치킨스톡 액상(또는 참치액·굴소스) 15ml(1큰술)를 넣고 중강불에서 30초 빠르게 저어 뽀얗게 유화시킵니다. 간을 보고 부족하면 소금 2~3g을 더해 마무리한 뒤 식혀 5팩 소분합니다."
        }
      ],
      "note": {
        "label": "재가열 팁",
        "body": "내열유리+실리콘 용기에 면+구운 닭안심 합포장 보관 → 먹을 때 뚜껑 스팀홀 열고 물 15ml(1큰술) 둘러 전자레인지 2분~2분 30초 그대로 데워 드세요!"
      },
      "containerRule": {
        "kind": "glass",
        "badge": "🫙 유리+실리콘 · 렌지 직가열",
        "detail": "면+소스 합포장 → 내열유리+실리콘 용기에 담아 뚜껑 스팀홀 열고 물 15ml 둘러 전자레인지 2분~2분 30초 바로 데워 드세요."
      }
    },
    {
      "id": "chicken-gomtang",
      "no": "06",
      "name": "농축 닭안심 닭곰탕 (최소물 냉동)",
      "title": [
        "농축 닭안심",
        "닭곰탕"
      ],
      "label": "CONCENTRATED CHICKEN GOMTANG",
      "shortTag": "GOMTANG",
      "proteinType": "chicken",
      "accent": "gomtang",
      "mealsPerBatch": 5,
      "description": "다시마·표고·양파 없이 생 닭안심 1kg + 최소 물(1~1.2L) + 통마늘 5알·청주·참치액·국간장으로 진하게 농축 냉동! 먹을 때 끓는 물 1컵 부어 3분 복원하는 5끼 고단백 닭곰탕.",
      "yieldNote": "밥 제외 · 1끼 닭안심 200g(단백질 ~47g) · 농축 5팩 냉동",
      "scienceBox": {
        "title": "🔬 최소물 농축 냉동 & 참치액·국간장 감칠맛 과학",
        "points": [
          {
            "label": "최소 물량 1,000~1,200ml (냉동 부피 절반 이하)",
            "text": "닭안심 1kg이 냄비에 딱 자작하게 잠기는 최소 물량(종이컵 약 6컵)으로 끓이면 일반 2.5L 대비 부피가 절반 이하로 줄어 600ml 냉동 용기에 콤팩트하게 들어가고 육수 농도도 진해집니다."
          },
          {
            "label": "잡내 제거 & 퍽퍽함 방지 (약불 8~10분)",
            "text": "통마늘 5알(알리신) + 청주·미림 30ml(2큰술, 알코올 공비 잡내 증발)로 깔끔하게 삶되, 안심은 지방이 적고 근섬유가 짧아 100°C 오래 끓이면 70°C+ 액틴 수축으로 퍽퍽해집니다. 약불 8~10분만 삶아 바로 건져 찢으세요!"
          },
          {
            "label": "심플 농축 감칠맛 (참치액 30ml + 국간장 15ml)",
            "text": "다시마·표고·양파 없이도 참치액(발효 이노신산·아미노산) 30ml + 국간장 15ml가 닭 육수의 이노신산과 만나 깔끔하고 깊은 감칠맛을 냅니다. 농축 베이스라 끓였을 때 짭짤한 게 정상이며 먹을 때 끓는 물 150~200ml(종이컵 1컵)로 간을 맞춥니다."
          }
        ]
      },
      "ingredients": [
        {
          "id": "gomtang-chicken-1kg",
          "name": "생 닭안심 (1kg 풀 투입)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g)",
          "group": "메인 재료",
          "productId": "chicken-tenderloin",
          "productOptions": [
            {
              "productId": "chicken-tenderloin",
              "label": "생 닭안심 1kg (1끼 200g · 추천)"
            },
            {
              "productId": "chicken-breast",
              "label": "생 닭가슴살 1kg (1끼 200g)"
            }
          ]
        },
        {
          "id": "gomtang-water",
          "name": "최소 물량 (고기 자작하게 잠기는 양)",
          "amount": 1100,
          "unit": "ml",
          "displayAmount": "1,000~1,200ml (종이컵 약 6컵)",
          "group": "메인 재료"
        },
        {
          "id": "gomtang-garlic",
          "name": "통마늘 (잡내 제거)",
          "amount": 25,
          "unit": "g",
          "displayAmount": "5알 (약 25g)",
          "group": "잡내 제거",
          "productId": "garlic"
        },
        {
          "id": "gomtang-wine",
          "name": "청주 · 미림",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술 · 잡내 공비 증발)",
          "group": "잡내 제거",
          "productId": "cooking-wine"
        },
        {
          "id": "gomtang-tuna",
          "name": "참치액 (농축 감칠맛)",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술)",
          "group": "농축 감칠맛 간",
          "productId": "tuna-liquid"
        },
        {
          "id": "gomtang-soy",
          "name": "국간장",
          "amount": 15,
          "unit": "ml",
          "displayAmount": "15ml (1큰술)",
          "group": "농축 감칠맛 간",
          "productId": "soy-sauce"
        },
        {
          "id": "gomtang-pepper",
          "name": "흑후추 · (선택) 소금",
          "amount": 2,
          "unit": "g",
          "displayAmount": "후추 2g · 기호에 따라 소금 2~3g 가감",
          "group": "농축 감칠맛 간",
          "productId": "whole-pepper"
        }
      ],
      "steps": [
        {
          "title": "최소 물 1,000~1,200ml + 통마늘 5알 + 청주·미림 30ml 끓이기",
          "body": "냄비에 닭안심 1kg이 딱 자작하게 잠길 최소 물량 1,000~1,200ml(종이컵 약 6컵), 통마늘 5알(25g), 청주·미림 30ml(2큰술)를 넣고 끓입니다."
        },
        {
          "title": "생 닭안심 1,000g 약불 8~10분만 삶아 건져 찢기 (퍽퍽함 방지)",
          "body": "물이 끓어오르면 약불로 낮추고 생 닭안심 1,000g을 넣어 뚜껑을 열고 8~10분만 삶습니다. 오래 끓이면 퍽퍽해지므로 바로 건져 한 김 식힌 뒤 결대로 찢어둡니다."
        },
        {
          "title": "남은 진한 육수에 참치액 30ml + 국간장 15ml + 후추 2g 농축 간",
          "body": "고기를 건진 진한 육수에 참치액 30ml(2큰술), 국간장 15ml(1큰술), 흑후추 2g을 넣고 2분만 한소끔 끓여 농축 베이스를 완성합니다. (먹을 때 물을 타므로 짭짤한 게 정상 · 기호에 따라 소금 2~3g 가감)"
        },
        {
          "title": "★ 최소 부피 냉동 소분 & 먹을 때 끓는 물 1컵 복원",
          "body": "용기 5개(600ml 냉동 용기 OK)에 찢은 안심 200g + 농축 육수 약 180~200ml씩 담아 식힌 뒤 냉동합니다. 먹을 때는 끓는 물 150~200ml(종이컵 1컵)를 부어 전자레인지 3분 돌리면 간 딱 맞는 1인분(~380ml) 완성!"
        }
      ],
      "note": {
        "label": "농축 복원 공식",
        "body": "플라스틱 용기(말랑핏) 소분 냉동 → 해동 후 냄비에 끓는 물 150~200ml(종이컵 1컵) 부어 한소끔 끓여 드세요! 1팩 단백질 47g."
      },
      "containerRule": {
        "kind": "plastic",
        "badge": "🥡 말랑핏 · 해동 후 팬 조리",
        "detail": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬/냄비에 직접 볶아·끓여 드세요."
      }
    },
    {
      "id": "thai-kaprao",
      "no": "07",
      "name": "태국식 마늘쫑·고추 다짐육 볶음 (팟카파오 무쌉)",
      "title": [
        "태국식 마늘쫑·고추",
        "팟카파오 무쌉"
      ],
      "label": "THAI PAD KRA PAO · 1KG",
      "shortTag": "THAI",
      "proteinType": "pork",
      "accent": "thai",
      "mealsPerBatch": 5,
      "description": "돼지고기 다짐육 1kg + 아삭한 마늘쫑 200g + 청양고추 6개 + 통마늘 10알! 한국 마트 재료로 만드는 태국식 매콤 짭짤 다짐육 덮밥(냉동·재가열 물 안 생김 최강!).",
      "yieldNote": "밥 제외 · 1끼 생육 200g (단백질 ~44g) · 5팩 소분",
      "scienceBox": {
        "title": "🌶️ 왜 '마늘쫑 팟카파오 무쌉'이 밀프렙 최강인가?",
        "points": [
          {
            "label": "마늘쫑 1cm 송송 썰기 (재가열 물 ZERO)",
            "text": "태국 바질 대신 한국 마트 마늘쫑 200g을 쓰면 볶아도 아삭한 식감이 살아있고, 냉동 후 전자레인지로 재가열해도 채소에서 물이 거의 나오지 않습니다!"
          },
          {
            "label": "황금 팟카파오 소스 (굴소스 3 : 진간장 2 : 피시소스/참치액 2)",
            "text": "굴소스 45ml(3큰술) + 진간장 30ml(2큰술) + 피시소스(또는 참치액·멸치액젓) 30ml(2큰술) + 알룰로스 25ml(약 1.5큰술) 조합으로 태국 현지 노점 특유의 감칠맛·불향을 완벽 재현합니다."
          },
          {
            "label": "돼지 다짐육 2kg 반반 장보기 (라구 1kg + 팟카파오 1kg)",
            "text": "돼지고기 다짐육 2kg을 사서 절반은 04 라구 토마토 펜네, 나머지 절반은 이 팟카파오 무쌉으로 돌리면 서양식·동남아식 10끼 로테이션 완성!"
          }
        ]
      },
      "ingredients": [
        {
          "id": "kaprao-pork-1kg",
          "name": "돼지고기 다짐육 (1kg 고정)",
          "amount": 1000,
          "unit": "g",
          "displayAmount": "1,000g (1kg · 1끼 200g)",
          "group": "메인 재료",
          "productId": "pork-minced",
          "productOptions": [
            {
              "productId": "pork-minced",
              "label": "돼지고기 다짐육 1kg (기본)"
            },
            {
              "productId": "pork-hind-leg",
              "label": "돼지 뒷다리살 다짐육 1kg (저지방)"
            }
          ]
        },
        {
          "id": "kaprao-scapes",
          "name": "마늘쫑 (1cm 송송 썰기)",
          "amount": 200,
          "unit": "g",
          "displayAmount": "200g (1단/1줌 · 1cm 송송)",
          "group": "메인 채소",
          "productId": "garlic-scapes"
        },
        {
          "id": "kaprao-chili",
          "name": "청양고추 (+ 홍고추 2개 선택)",
          "amount": 60,
          "unit": "g",
          "displayAmount": "6개 (약 60g · 잘게 다지기)",
          "group": "향미 채소",
          "productId": "cheongyang-chili"
        },
        {
          "id": "kaprao-garlic",
          "name": "통마늘",
          "amount": 50,
          "unit": "g",
          "displayAmount": "10알 (약 50g · 잘게 다지기)",
          "group": "향미 채소",
          "productId": "garlic"
        },
        {
          "id": "kaprao-oyster",
          "name": "굴소스",
          "amount": 45,
          "unit": "g",
          "displayAmount": "45ml (3큰술)",
          "group": "팟카파오 소스",
          "productId": "oyster-sauce"
        },
        {
          "id": "kaprao-soy",
          "name": "진간장",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술)",
          "group": "팟카파오 소스",
          "productId": "soy-sauce"
        },
        {
          "id": "kaprao-fish-sauce",
          "name": "피시소스 (또는 참치액·멸치액젓)",
          "amount": 30,
          "unit": "ml",
          "displayAmount": "30ml (2큰술 · 선택 전환)",
          "group": "팟카파오 소스",
          "productId": "fish-sauce",
          "productOptions": [
            {
              "productId": "fish-sauce",
              "label": "피시소스 · 멸치액젓 30ml"
            },
            {
              "productId": "tuna-liquid",
              "label": "참치액 30ml (06 닭곰탕 공용)"
            }
          ]
        },
        {
          "id": "kaprao-allulose",
          "name": "알룰로스 (또는 설탕)",
          "amount": 25,
          "unit": "g",
          "displayAmount": "25ml (약 1.5큰술)",
          "group": "팟카파오 소스",
          "productId": "allulose"
        },
        {
          "id": "kaprao-pepper",
          "name": "흑후추",
          "amount": 3,
          "unit": "g",
          "displayAmount": "3g (1/2작은술)",
          "group": "팟카파오 소스",
          "productId": "whole-pepper"
        },
        {
          "id": "kaprao-oil",
          "name": "식용유 · 올리브오일",
          "amount": 15,
          "unit": "ml",
          "displayAmount": "15ml (1큰술)",
          "group": "팟카파오 소스",
          "productId": "olive-oil"
        }
      ],
      "steps": [
        {
          "title": "기름 15ml에 다진 마늘 10알 + 다진 청양고추 6개 향 내기",
          "body": "마늘쫑 200g은 1cm 길이로 송송 썰고, 통마늘 10알(50g)과 청양고추 6개(홍고추 2개 선택)는 잘게 다집니다. 팬에 기름 15ml(1큰술)를 두르고 다진 마늘·고추를 중약불에서 1분 볶아 매콤한 향을 냅니다."
        },
        {
          "title": "돼지고기 다짐육 1,000g 넣고 수분 날리며 고슬고슬 볶기",
          "body": "돼지고기 다짐육 1,000g을 넣고 중강불에서 주걱으로 풀어가며 핏기와 수분이 날아가고 고슬고슬해질 때까지 6~7분 볶습니다."
        },
        {
          "title": "마늘쫑 200g 넣고 2분 아삭하게 볶기",
          "body": "송송 썬 마늘쫑 200g을 넣고 중강불에서 2분간 아삭한 식감이 살아있도록 빠르게 볶습니다."
        },
        {
          "title": "팟카파오 소스 한 번에 붓고 강불 1~2분 윤기 코팅 → 5팩 소분",
          "body": "미리 섞어둔 굴소스 45ml(3큰술), 진간장 30ml(2큰술), 피시소스(또는 참치액) 30ml(2큰술), 알룰로스 25ml(약 1.5큰술), 흑후추 3g을 한 번에 붓고 강불에서 1~2분 수분을 날려 윤기 나게 코팅한 뒤 식혀 5팩 소분합니다."
        }
      ],
      "note": {
        "label": "먹을 때 강력 추천",
        "body": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬에 1분 볶아 밥 위에 얹고, 기름 넉넉히 튀긴 반숙 계란후라이 1개 올려 드세요!"
      },
      "containerRule": {
        "kind": "plastic",
        "badge": "🥡 말랑핏 · 해동 후 팬 조리",
        "detail": "플라스틱 용기(말랑핏) 소분 냉동 → 전자레인지 해동만 한 뒤 팬/냄비에 직접 볶아·끓여 드세요."
      }
    }
  ],
  "chickenScienceGuide": {
    "title": "2kg 반반 장보기 · 1kg=5끼 (1끼 생육 200g) 핵심 요약",
    "subtitle": "돼지 다짐육 2kg(라구+제육/김치제육/팟카파오) · 생 닭안심 2kg(오일+카레/닭곰탕) — 상단 프리셋 1클릭으로 10끼 장바구니 완성!",
    "cards": [
      {
        "tag": "01 🐷 돼지 다짐육 2kg (10끼)",
        "title": "04 라구 1kg + 02 제육 · 03 김치 · 07 팟카파오 1kg",
        "body": "다짐육 2kg만 사면 절반은 아르벨라 펜네 라구(5끼), 절반은 라오간마 제육·김치제육·태국식 마늘쫑 팟카파오 중 택1(5끼)로 잔여 재료 없이 딱 떨어집니다!"
      },
      {
        "tag": "02 🐔 생 닭안심 2kg (10끼)",
        "title": "05 오일 푸실리 1kg + 01 카레 · 06 닭곰탕 1kg",
        "body": "절반은 밑간 팬구이 알리오·오일 푸실리(단백질 60g/팩), 절반은 갈은 양파 저칼로리 카레(303kcal · P48g) 또는 최소물 농축 닭곰탕(239kcal · P47g)!"
      },
      {
        "tag": "03 🔬 식감 & 농축 보관 과학",
        "title": "안심 8~10분 · 숏파스타 2분 덜 삶기 · 최소물 냉동",
        "body": "안심은 약불 8~10분 먼저 건져 퍽퍽함 차단! 닭곰탕은 물 1~1.2L 농축 냉동 후 끓는 물 1컵 복원, 라구는 소스 바닥·코팅 펜네 위 분리 소분으로 불음 방지!"
      }
    ]
  },
  "containerRules": [
    {
      "kind": "plastic",
      "tag": "밥 반찬 · 덮밥 5종 (01·02·03·06·07)",
      "title": "플라스틱 용기(말랑핏) 소분 → 전자레인지 해동만 후 팬 직접 조리",
      "desc": "카레 · 다짐육 제육 · 김치제육 · 농축 닭곰탕 · 팟카파오 무쌉은 말랑핏에 소분 냉동 → 해동만 살짝 한 뒤 팬/냄비에 볶거나 끓여 최상 식감으로 식사!"
    },
    {
      "kind": "glass",
      "tag": "파스타 원팩 2종 (04·05)",
      "title": "유리+실리콘 용기 합포장 → 전자레인지 그대로 데우기",
      "desc": "라구 토마토 펜네 · 알리오·오일 푸실리는 면+소스 합포장(라구는 바닥 소스·위 코팅 면) → 내열유리+실리콘 용기(훈맹정음 900ml 등) 뚜껑 스팀홀 열고 바로 렌지 가열!"
    }
  ],
  "cartV2": {
    "version": "2.0",
    "updatedAt": "2026-12-23",
    "activeRecipes": [
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07"
    ],
    "removedRecipes": [
      {
        "code": "03",
        "name": "닭다리살 미소된장 조림",
        "reason": "사용자 요청으로 레시피·장바구니(닭다리살·미소된장)에서 제외"
      }
    ],
    "excludedItemsPolicy": {
      "basicSaucesExcluded": [
        "진간장",
        "고추장",
        "고춧가루",
        "맛술",
        "후추",
        "참기름",
        "알룰로스"
      ],
      "movedToOfflineStaples": [
        "청양고추(냉동)",
        "대파",
        "마늘",
        "배추"
      ],
      "lemonJuiceVerdict": {
        "status": "excluded_recommended_stop",
        "badge": "레몬즙 20ml 중단 추천 → 브로콜리·차전자피 대체",
        "reason": "채소 대체 0점(식이섬유 0.06g · 칼륨 21mg · 비타민K 0mcg) + 현재 NOW 종합비타민(비타민C 60mg·엽산 680mcg)·마그네슘시트레이트(구연산)와 100% 중복 + 저녁 식후 치아 부식(pH 2.0~2.6)·야간 역류 부담.",
        "alternatives": [
          "cp-alt-broccoli",
          "cp-alt-psyllium"
        ]
      }
    },
    "tabs": [
      {
        "id": "coupang",
        "label": "쿠팡",
        "count": 21
      },
      {
        "id": "naver",
        "label": "네이버쇼핑",
        "count": 4
      },
      {
        "id": "offline",
        "label": "오프라인 구매",
        "count": 5
      }
    ],
    "thumbsBaseDir": "thumbs/",
    "items": [
      {
        "id": "naver-pork-a",
        "channel": "naver",
        "group": "돼지 다짐육",
        "optionTag": "A안",
        "optionLabel": "밸런스 · 2kg 반반 가성비",
        "name": "엄지 농수산 한돈 1등급 다짐육 1kg × 2 (뒷다리+모듬)",
        "spec": "2kg (뒷다리 1kg + 모듬 1kg · 급속냉동)",
        "price": 16900,
        "itemPrice": 6700,
        "shippingFee": 3500,
        "unitPrice": "100g당 845원 (배송비 포함)",
        "priceSource": "네이버 스마트스토어 실페이지 검증 (2026-12-23)",
        "rating": 4.87,
        "reviewCount": 1462,
        "url": "https://smartstore.naver.com/the_homme/products/12789236507",
        "thumbFile": "naver_pork_a_umji.jpg",
        "recipes": [
          "02",
          "03",
          "04",
          "07"
        ],
        "note": "뒷다리살 85~90:10~15 원육 + 모듬육 ~80:20 동일가(6,700원/kg). 2kg 반반 주문 시 퍽퍽함·비계과다 모두 방지, 핏물·잡내 적음."
      },
      {
        "id": "naver-pork-b",
        "channel": "naver",
        "group": "돼지 다짐육",
        "optionTag": "B안",
        "optionLabel": "냉장 배송 · 즉시 프렙",
        "name": "삼형제고기 공식 한돈 돼지고기 다짐육 1kg × 2 (냉장)",
        "spec": "2kg (1kg × 2팩 · 냉장 생고기 · N배송)",
        "price": 17300,
        "itemPrice": 6900,
        "shippingFee": 3500,
        "unitPrice": "100g당 865원 (배송비 포함)",
        "priceSource": "네이버 브랜드스토어 실페이지 검증 (2026-12-23)",
        "rating": 4.86,
        "reviewCount": 3842,
        "url": "https://brand.naver.com/3bgogi/products/340430466",
        "thumbFile": "naver_pork_b_samhyungje.jpg",
        "recipes": [
          "02",
          "03",
          "04",
          "07"
        ],
        "note": "냉장 생고기 배송이라 해동 대기 없이 도착 당일 바로 2kg 프렙 가능. 네이버 리뷰 상위 태그 '비율이 좋아요 · 기름기가 적어요' (약 85:15)."
      },
      {
        "id": "naver-chicken-a",
        "channel": "naver",
        "group": "생 닭안심",
        "optionTag": "A안",
        "optionLabel": "냉장 2kg · 즉시 프렙",
        "name": "대한민국맛집 국내산 생 닭안심 1kg × 2 (냉장)",
        "spec": "2kg (냉장 1kg × 2팩 · +200원 옵션 포함)",
        "price": 15300,
        "itemPrice": 5900,
        "shippingFee": 3500,
        "unitPrice": "100g당 765원 (배송비 포함)",
        "priceSource": "네이버 스마트스토어 실페이지 검증 (2026-12-23)",
        "rating": 4.84,
        "reviewCount": 7141,
        "url": "https://smartstore.naver.com/food_4u/products/4849713164",
        "thumbFile": "naver_chicken_a_food4u.jpg",
        "recipes": [
          "01",
          "05",
          "06"
        ],
        "note": "최근 6개월 ★4.91 · 하림 등 대형 도계장 원육, 손질 깔끔·잡내 0 실후기 다수. (초저가 대안: G마트 두메산골 냉장 2kg 14,860원 / 100g당 743원)"
      },
      {
        "id": "naver-chicken-b",
        "channel": "naver",
        "group": "생 닭안심",
        "optionTag": "B안",
        "optionLabel": "5kg 무료배송 · 최저단가",
        "name": "닭장사 국내산 냉동 생 닭안심살 5kg (1kg × 5팩)",
        "spec": "5kg (1kg × 5팩 개별소분 · 무료배송)",
        "price": 30900,
        "itemPrice": 30900,
        "shippingFee": 0,
        "unitPrice": "100g당 618원 (무료배송)",
        "priceSource": "네이버 스마트스토어 실페이지 검증 (2026-12-23)",
        "rating": 4.86,
        "reviewCount": 742,
        "url": "https://smartstore.naver.com/dakjangsa/products/13264732431",
        "thumbFile": "naver_chicken_b_dakjangsa.jpg",
        "recipes": [
          "01",
          "05",
          "06"
        ],
        "note": "냉동실 여유 있으면 100g당 618원 압도적 단가(1kg씩 5팩 소분). 10kg은 60,500원(100g당 605원)."
      },
      {
        "id": "cp-mackerel-gasi",
        "channel": "coupang",
        "group": "신규 단백질 · 음료",
        "optionTag": "필수 브랜드",
        "name": "가시제거연구소 고등어밥상 오렌지라벨 노르웨이 순살 고등어 (냉동)",
        "spec": "550g (4~5입 · 1팩) · 로켓프레시",
        "price": 18900,
        "unitPrice": "100g당 3,436원 (1토막 ~3,780원)",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓프레시",
        "reviewCount": 23725,
        "url": "https://www.coupang.com/vp/products/7923609064",
        "thumbFile": "cp_new_mackerel_gasi.jpg",
        "recipes": [
          "단독구이"
        ],
        "note": "지정 브랜드 가시제거연구소 노르웨이산 순살(BEST AWARDS · 리뷰 2.3만+). 2개 묶음 37,800원."
      },
      {
        "id": "cp-smoked-duck",
        "channel": "coupang",
        "group": "신규 단백질 · 음료",
        "optionTag": "소분팩 승리",
        "name": "다향오리 슬라이스 훈제오리 200g × 10팩 (총 2kg 소분)",
        "spec": "2kg (200g × 10팩 개별소분 · 무료배송)",
        "price": 22860,
        "unitPrice": "100g당 1,143원 (1팩 2,286원)",
        "priceSource": "다나와→쿠팡 실시간 연동가 검증 (2026-12-23 · 쿠팡 직접열람 제한으로 링크는 검색/다나와 병기)",
        "shippingType": "로켓프레시/무료배송",
        "reviewCount": 999,
        "url": "https://www.coupang.com/np/search?q=%EB%8B%A4%ED%96%A5+%ED%9B%88%EC%A0%9C%EC%98%A4%EB%A6%AC+200g+10%EA%B0%9C",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=17734313",
        "thumbFile": "cp_new_smoked_duck.jpg",
        "recipes": [
          "단독구이"
        ],
        "note": "1kg 벌크(진심오리 쿠팡 2kg 37,000원=1,850원/100g, 다향 600g 13,000원=2,167원/100g)보다 200g×10 소분팩(1,143원/100g)이 무려 38% 더 저렴! 국내산 100% HACCP."
      },
      {
        "id": "cp-pork-neck",
        "channel": "coupang",
        "group": "신규 단백질 · 음료",
        "optionTag": "가성비 구이",
        "name": "도감푸드 듀록 흑돼지 목살 1kg (대안: 도드람한돈 칼집 목심 1kg)",
        "spec": "1kg × 1팩 (구이용 · 쿠팡 14,500원 + 배송 3,500원)",
        "price": 18000,
        "itemPrice": 14500,
        "shippingFee": 3500,
        "unitPrice": "100g당 1,800원 (상품가 1,450원 · 한돈 도드람 2,490원)",
        "priceSource": "다나와→쿠팡 실시간 연동가 검증 (2026-12-23)",
        "shippingType": "쿠팡/로켓프레시",
        "reviewCount": 999,
        "url": "https://www.coupang.com/np/search?q=%EB%8F%BC%EC%A7%80+%EB%AA%A9%EC%82%B4+1kg+%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=13262081",
        "thumbFile": "cp_new_pork_neck.jpg",
        "recipes": [
          "단독구이"
        ],
        "note": "수입 듀록 목살 1kg(★4.7 · 리뷰 999+)이 14,500원(+배송 3,500원)으로 가성비 우수. 한돈 냉장은 도드람한돈 칼집 목심 1kg 24,900원대 참고."
      },
      {
        "id": "cp-pork-mokjeonji",
        "channel": "coupang",
        "group": "신규 단백질 · 음료",
        "optionTag": "대패/구이",
        "name": "피에이미트마켓 왕목살(목전지) 500g × 2 (1kg · 대패/구이)",
        "spec": "1kg (500g × 2팩 · 쿠팡 9,780원 + 배송 3,500원)",
        "price": 13280,
        "itemPrice": 9780,
        "shippingFee": 3500,
        "unitPrice": "100g당 1,328원 (2kg 묶음 시 1,153원)",
        "priceSource": "다나와→쿠팡 실시간 연동가 검증 (2026-12-23)",
        "shippingType": "쿠팡/로켓프레시",
        "reviewCount": 999,
        "url": "https://www.coupang.com/np/search?q=%EB%8C%80%ED%8C%A8+%EB%AA%A9%EC%A0%84%EC%A7%80+1kg+%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=13186025",
        "thumbFile": "cp_new_mokjeonji.jpg",
        "recipes": [
          "단독구이",
          "02"
        ],
        "note": "목살+앞다리(목전지) 500g 2팩 소분 구성(★4.6 · 리뷰 999+). 쿠팡 로켓프레시 대패 목전지 1kg 기준가(~12,900원)와 동일 구간."
      },
      {
        "id": "cp-victoria-plain",
        "channel": "coupang",
        "group": "신규 단백질 · 음료",
        "optionTag": "박스 최저가",
        "name": "웅진식품 더 빅토리아 탄산수 플레인 500ml × 40개",
        "spec": "500ml × 40병 (2박스 · 플레인 단일)",
        "price": 18800,
        "unitPrice": "1병당 470원 (100ml당 94원)",
        "priceSource": "다나와→쿠팡 실시간 연동가 검증 (2026-12-23 · 다나와 최저 18,620원)",
        "shippingType": "로켓배송",
        "reviewCount": 533,
        "url": "https://www.coupang.com/np/search?q=%EB%B9%85%ED%86%A0%EB%A6%AC%EC%95%84+%ED%83%84%EC%82%B0%EC%88%98+%ED%94%8C%EB%A0%88%EC%9D%B8+500ml+40%EA%B0%9C",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=4201030",
        "thumbFile": "cp_new_victoria_plain.jpg",
        "recipes": [
          "상시음료"
        ],
        "note": "0kcal · 무당 플레인 단일 40병 기준 병당 470원(20병은 ~9,900~10,900원). 1병 460~470원대면 최저가 구간."
      },
      {
        "id": "cp-soymilk-protein",
        "channel": "coupang",
        "group": "신규 단백질 · 음료",
        "optionTag": "특가 모니터링",
        "name": "정식품 베지밀 고단백 두유 플레인(제로슈거) / 검은콩 190ml",
        "spec": "190ml × 48팩(플레인) / 96팩(검은콩 쿠팡 53,550원)",
        "price": 26690,
        "unitPrice": "1팩당 556~558원 (단백질 12g/팩)",
        "priceSource": "다나와→쿠팡 실시간 연동가 검증 (2026-12-23 · 검은콩 96팩 쿠팡 53,550원 무배)",
        "shippingType": "로켓배송/무료배송",
        "reviewCount": 999,
        "url": "https://www.coupang.com/np/search?q=%EB%B2%A0%EC%A7%80%EB%B0%80+%EA%B3%A0%EB%8B%A8%EB%B0%B1+%EB%91%90%EC%9C%A0+%ED%94%8C%EB%A0%88%EC%9D%B8+190ml",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=95105627",
        "thumbFile": "cp_new_soymilk_protein.jpg",
        "recipes": [
          "상시음료"
        ],
        "note": "특가 기준선: 1팩당 550~580원 이하 시 매수(플레인 제로슈거 105kcal·당류 1.5g 추천, 쿠팡 검은콩 96팩 53,550원=558원/팩)."
      },
      {
        "id": "short-pasta-penne",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "아르벨라 펜네, 500g, 3개",
        "spec": "1,500g (500g × 3봉)",
        "price": 4710,
        "unitPrice": "100g당 314원 (1봉 1,570원)",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 1666,
        "url": "https://www.coupang.com/vp/products/8989294131",
        "thumbFile": "cp_penne.jpg",
        "recipes": [
          "04"
        ],
        "note": "라구 토마토 펜네 전용 · 1배치(5끼)당 500g 1봉 = 1,570원."
      },
      {
        "id": "short-pasta-fusilli",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "아르벨라 푸질리, 500g, 6개",
        "spec": "3,000g (500g × 6봉)",
        "price": 9420,
        "unitPrice": "100g당 314원 (1봉 1,570원)",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 1741,
        "url": "https://www.coupang.com/vp/products/7929469981",
        "thumbFile": "cp_fusilli.jpg",
        "recipes": [
          "05"
        ],
        "note": "알리오·오일 닭안심 푸실리 전용 · 1배치(5끼)당 500g 1봉 = 1,570원."
      },
      {
        "id": "tomato-sauce",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": "허브 0%",
        "name": "디벨라 토마토 퓨레, 680g, 1개",
        "spec": "680g × 1병 (토마토 99.8% · 허브 무첨가)",
        "price": 3690,
        "unitPrice": "100g당 543원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 33995,
        "url": "https://www.coupang.com/vp/products/256658696",
        "thumbFile": "cp_tomato_puree.jpg",
        "recipes": [
          "01",
          "04"
        ],
        "note": "허브 0% 이탈리아 순수 파사타 · 라구 1배치에 1병 딱 맞음."
      },
      {
        "id": "curry-powder",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": "분말",
        "name": "오뚜기 카레 과립형 약간매운맛, 100g, 1개",
        "spec": "100g × 1봉 (고형 루 X)",
        "price": 2380,
        "unitPrice": "100g당 2,380원 (3입 5,770원)",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 17880,
        "url": "https://www.coupang.com/vp/products/7038377875",
        "thumbFile": "cp_curry_powder.jpg",
        "recipes": [
          "01"
        ],
        "note": "저칼로리 갈은 양파 치킨 카레 전용 · 1봉으로 2배치(10끼)."
      },
      {
        "id": "lao-gan-ma",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "천미방 라오깐마 유라조 라조장 275g + 즈마장 225g 세트",
        "spec": "500g 세트 (라조장 275g 포함)",
        "price": 7840,
        "unitPrice": "100g당 1,568원 (라조장 환산 ~4,310원)",
        "priceSource": "쿠팡 실검색 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 134,
        "url": "https://www.coupang.com/vp/products/9715421923",
        "thumbFile": "cp_laoganma.jpg",
        "recipes": [
          "02",
          "03"
        ],
        "note": "02 다짐육 제육 마지막 1분 피니시 핵심 · 단품 280g은 3천원대."
      },
      {
        "id": "oyster-sauce",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "이금기 팬더 굴소스, 510g, 1개",
        "spec": "510g × 1병",
        "price": 4060,
        "unitPrice": "100g당 796원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 113348,
        "url": "https://www.coupang.com/vp/products/8202544905",
        "thumbFile": "cp_oyster_sauce.jpg",
        "recipes": [
          "01",
          "04",
          "05",
          "07"
        ],
        "note": "07 팟카파오 메인 + 01·04·05 감칠맛 공용."
      },
      {
        "id": "chicken-stock-liquid",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "청정원 쉐프의 치킨스톡, 465g, 1개",
        "spec": "465g × 1병",
        "price": 5770,
        "unitPrice": "100g당 1,241원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 83622,
        "url": "https://www.coupang.com/vp/products/7144295508",
        "thumbFile": "cp_chicken_stock.jpg",
        "recipes": [
          "04",
          "05"
        ],
        "note": "05 알리오·오일 푸실리 면수 유화 감칠맛 추천."
      },
      {
        "id": "tuna-liquid",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "사조 참치액, 900g, 1개",
        "spec": "900g × 1병",
        "price": 5750,
        "unitPrice": "100g당 639원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 207612,
        "url": "https://www.coupang.com/vp/products/1463018080",
        "thumbFile": "cp_tuna_liquid.jpg",
        "recipes": [
          "05",
          "06",
          "07"
        ],
        "note": "06 농축 닭곰탕 메인 · 07 피시소스 대체 공용 가능."
      },
      {
        "id": "fish-sauce",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "티파로스 피쉬소스, 700ml, 1개",
        "spec": "700ml × 1병",
        "price": 2960,
        "unitPrice": "100ml당 423원",
        "priceSource": "쿠팡 실검색 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 329,
        "url": "https://www.coupang.com/vp/products/8636312976",
        "thumbFile": "cp_fish_sauce.jpg",
        "recipes": [
          "07"
        ],
        "note": "태국 현지 오리지널 팟카파오 풍미 (참치액과 선택 전환 가능)."
      },
      {
        "id": "peperoncino",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "foodi 페페로치노 홀, 50g, 1개",
        "spec": "50g × 1통 (약 100개+)",
        "price": 7500,
        "unitPrice": "10g당 1,500원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 2508,
        "url": "https://www.coupang.com/vp/products/5844020642",
        "thumbFile": "cp_peperoncino.jpg",
        "recipes": [
          "05"
        ],
        "note": "05 알리오·오일 푸실리 1배치당 10개 사용 (대표 페페론치노 홀 썸네일 적용)."
      },
      {
        "id": "olive-oil",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "올리타리아 엑스트라버진 올리브유, 500ml, 1개",
        "spec": "500ml × 1병",
        "price": 13280,
        "unitPrice": "100ml당 2,656원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓배송",
        "reviewCount": 153405,
        "url": "https://www.coupang.com/vp/products/9385934106",
        "thumbFile": "cp_olive_oil.jpg",
        "recipes": [
          "01",
          "04",
          "05",
          "07"
        ],
        "note": "4개 레시피 공용 · 05 오일 푸실리 핵심."
      },
      {
        "id": "kimchi",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "종가 본연의 깊은 맛 묵은지, 900g, 1개",
        "spec": "900g × 1팩 (2팩 15,900원)",
        "price": 11900,
        "unitPrice": "100g당 1,322원 (2팩 883원)",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓프레시",
        "reviewCount": 17203,
        "url": "https://www.coupang.com/vp/products/6285183170",
        "thumbFile": "cp_kimchi.jpg",
        "recipes": [
          "03"
        ],
        "note": "03 다짐육 김치제육 400g 기준 1팩으로 2배치 가능."
      },
      {
        "id": "garlic-scapes",
        "channel": "coupang",
        "group": "프렙 특화 재료",
        "optionTag": null,
        "name": "중국산 신선마늘쫑, 250g, 1개",
        "spec": "250g × 1봉 (400g 4,680원)",
        "price": 2990,
        "unitPrice": "100g당 1,196원",
        "priceSource": "쿠팡 실페이지 직접 검증 (2026-12-23)",
        "shippingType": "로켓프레시",
        "reviewCount": 21723,
        "url": "https://www.coupang.com/vp/products/4927219151",
        "thumbFile": "cp_garlic_scapes.jpg",
        "recipes": [
          "07"
        ],
        "note": "07 태국식 팟카파오 200g 투입에 250g 1봉이 남김없이 딱 맞음."
      },
      {
        "id": "cp-alt-broccoli",
        "channel": "coupang",
        "group": "레몬즙 대체 · 채소 보충",
        "optionTag": "레몬즙 대체 1픽",
        "name": "바른씨 냉동 브로콜리 1kg (전자레인지 90초)",
        "spec": "1kg × 1봉 (약 10회분)",
        "price": 6770,
        "itemPrice": 3970,
        "shippingFee": 2800,
        "unitPrice": "100g당 ~677원 (로켓프레시 1kg ~4,500~6,900원대)",
        "priceSource": "다나와 기준가 (2026-12-23 · 로켓프레시 합배송 시 더 저렴)",
        "shippingType": "로켓프레시",
        "reviewCount": 168,
        "url": "https://www.coupang.com/np/search?q=%EB%83%89%EB%8F%99+%EB%B8%8C%EB%A1%9C%EC%BD%9C%EB%A6%AC+1kg+%EB%A1%9C%EC%BC%93%ED%94%84%EB%A0%88%EC%8B%9C",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=117690362",
        "thumbFile": "cp_alt_broccoli.jpg",
        "recipes": [
          "채소보충"
        ],
        "note": "레몬즙 20ml 대비 식이섬유 50배(3.0g)·칼륨 7~10배·비타민C 5~7배. 프렙 도시락 데울 때 한 줌 올려 90초."
      },
      {
        "id": "cp-alt-psyllium",
        "channel": "coupang",
        "group": "레몬즙 대체 · 채소 보충",
        "optionTag": "레몬즙 대체 2픽",
        "name": "헬로우그린 차전자피 분말 500g (식이섬유 10초 보충)",
        "spec": "500g × 1봉 (약 100회분 · 1회 5g)",
        "price": 11370,
        "itemPrice": 8870,
        "shippingFee": 2500,
        "unitPrice": "1회(5g)당 약 114원",
        "priceSource": "다나와→쿠팡 실시간 연동가 검증 (2026-12-23 · 쿠팡 8,870원+배송 2,500원)",
        "shippingType": "로켓배송/쿠팡",
        "reviewCount": 26,
        "url": "https://www.coupang.com/np/search?q=%EC%B0%A8%EC%A0%84%EC%9E%90%ED%94%BC+%EB%B6%84%EB%A7%90+500g+%EB%A1%9C%EC%BC%93%EB%B0%B0%EC%86%A1",
        "referenceUrl": "https://prod.danawa.com/info/?pcode=17987771",
        "thumbFile": "cp_alt_psyllium.jpg",
        "recipes": [
          "채소보충"
        ],
        "note": "레몬즙 20ml 대비 식이섬유 80배(4~5g) · 치아 부식·야간 역류 0% · 채소 귀찮은 날 물 250ml에 1스푼."
      },
      {
        "id": "offline-blueberry",
        "channel": "offline",
        "group": "집앞 마트 구매",
        "optionTag": "오프라인 전용",
        "name": "냉동 블루베리 (집앞 마트 구매)",
        "spec": "1kg 내외 · 냉동 상태 그대로 귀가",
        "price": null,
        "unitPrice": "마트 시세 (~10,000~14,000원/kg)",
        "priceSource": "오프라인 마트 구매 원칙",
        "url": null,
        "thumbFile": "offline_blueberry.jpg",
        "recipes": [
          "식전과일"
        ],
        "note": "택배 해동·재냉동 뭉침 방지를 위해 집앞 마트에서 바로 구매. 식전 과일/항산화 루틴 · 탱글한 냉동 상태 유지."
      },
      {
        "id": "offline-staple-cheongyang",
        "channel": "offline",
        "group": "집 상비 채소",
        "optionTag": "항상 구비",
        "name": "청양고추 (냉동 소분 상비)",
        "spec": "집앞 마트 · 썰어 냉동 보관",
        "price": null,
        "unitPrice": "오프라인 상비",
        "url": null,
        "thumbFile": null,
        "recipes": [
          "07"
        ],
        "note": "쿠팡 장바구니 제외 · 상시 냉동 구비."
      },
      {
        "id": "offline-staple-green-onion",
        "channel": "offline",
        "group": "집 상비 채소",
        "optionTag": "항상 구비",
        "name": "대파 (송송 썰어 냉동 상비)",
        "spec": "집앞 마트 · 1단 구매 후 소분",
        "price": null,
        "unitPrice": "오프라인 상비",
        "url": null,
        "thumbFile": null,
        "recipes": [
          "02",
          "03"
        ],
        "note": "쿠팡 장바구니 제외 · 상시 구비."
      },
      {
        "id": "offline-staple-garlic",
        "channel": "offline",
        "group": "집 상비 채소",
        "optionTag": "항상 구비",
        "name": "마늘 (깐마늘/다진마늘 상비)",
        "spec": "집앞 마트 · 상시 구비",
        "price": null,
        "unitPrice": "오프라인 상비",
        "url": null,
        "thumbFile": null,
        "recipes": [
          "01",
          "02",
          "03",
          "04",
          "05",
          "06",
          "07"
        ],
        "note": "쿠팡 장바구니 제외 · 7종 레시피 상시 사용."
      },
      {
        "id": "offline-staple-cabbage",
        "channel": "offline",
        "group": "집 상비 채소",
        "optionTag": "항상 구비",
        "name": "배추 (상비 채소)",
        "spec": "집앞 마트 · 상시 구비",
        "price": null,
        "unitPrice": "오프라인 상비",
        "url": null,
        "thumbFile": null,
        "recipes": [
          "상비채소"
        ],
        "note": "쿠팡 장바구니 제외 · 국·볶음·쌈 상시 활용."
      }
    ],
    "failedThumbnails": []
  }
};

  const payload = {
    SUPPLEMENTS,
    SUPPLEMENT_META,
    PREP_DATA,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = payload;
  }
  if (globalScope) {
    globalScope.ZZEE_WELLNESS_DATA = payload;
  }
})(typeof window !== "undefined" ? window : globalThis);
