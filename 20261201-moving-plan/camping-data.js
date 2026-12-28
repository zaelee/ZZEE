// Camping Inventory dataset (33 base items) migrated losslessly from camping-inventory/index.html
// Updated 2026-12-22: wired all 20 verified direct purchase links, live prices & sourcing notes
// Attaches to window.ZZEE_CAMPING_DATA and window.ZZEE_HOME_DATA.camping
(() => {
  'use strict';

  const productImageByItem = {
    'Helinox Chair Zero (Sand)':
      'https://cdn.shopify.com/s/files/1/0039/1367/8918/files/helinox_chair_zero_l_grey_hero.jpg?v=1754052301',
    'Helinox Table One':
      'https://cdn.shopify.com/s/files/1/0039/1367/8918/files/helinox_table_one_black_hero.png?v=1735805865',
    'LEKI Trekking Poles':
      'https://lekiusa.com/cdn/shop/files/65426801_1_2048x2048.jpg?v=1775838490',
    'Goal Zero Lighthouse Micro Flash':
      'https://dks.scene7.com/is/image/GolfGalaxy/23GZEULGHTHSMCRFLCAC?fit=constrain&fmt=webp&hei=700&op_sharpen=1&qlt=80&wid=700',
    'Claymore HEADY2':
      'https://claymoreoutdoor.com/cdn/shop/files/HEADY__01_5fdacb92-98f8-4b83-9e2b-94d7d37495f4.jpg?crop=center&height=1200&v=1721328930&width=1200',
    'Nitecore NB10000 Gen3':
      'https://en.aventurenordique.com/media/catalog/product/cache/2/image/9df78eab33525d08d6e5fb8d27136e95/b/a/batterie-externe-outdoor-nitecore-nb10000-power-bank-gen4-30.jpg',
    'QCY SP2 Mini':
      'https://qcyturkiye.tsoftstatic.com/sp2-tasinabilir-bluetooth-hoparlor-punch-bass-17-saat-dinleme-rgb-isik-ip67-tf-kart-girisli-hoparlorler-qcy-sp2-199-48-K.jpg',
    'Mystery Ranch Terraplane 82':
      'https://s3-ap-northeast-1.amazonaws.com/aandfjp/mysteryranch/web/product/2016ss/1200/19761666063005.jpg',
    'Gregory Focal 48':
      'https://cdn11.bigcommerce.com/s-xhsipki9fu/images/stencil/640x711/products/867/51185/gregory-focal-48-rucksack__14871.1655337262.jpg?c=1',
    'Yamatomichi MINI2':
      './assets/yamatomichi-mini2-fir-green.jpg',
    'Naturehike Mongar UL 1P':
      'https://www.naturehike.com/cdn/shop/files/naturehike_mongar_ul_1_person_tent_main_moon_sand.jpg?v=1761817287',
    'Naturehike LD350 Sleeping Bag':
      'https://img.myshopline.com/image/store/1660207760542/-8-4.jpeg?h=1000&w=1000',
    'Naturehike 280 Down Sleeping Bag':
      'https://www.naturehike.com/cdn/shop/files/71OosPbNIaL._AC_SX679.jpg?v=1755656194&width=1080',
    'Comet Foam Pad':
      'https://pajaksport.com/2367-large_default/sleep-buddy.jpg',
    'PUROMONTE Short Self Inflating Pad':
      'https://item-shopping.c.yimg.jp/i/n/kyuzo-outdoor_pmt120',
    'NEMO Ora Short Mummy':
      'https://images.hardloop.fr/273324-large_default/nemo-ora-20s-sleeping-pad.jpg?h=auto&q=80&w=auto',
    'Barocook 850ml':
      'https://mgadistribution.ca/cdn/shop/products/BC-003.jpg?v=1638834949',
    'SOTO Fusion Trek SOD-331':
      './assets/camping/soto-fusion-trek-sod331.jpg',
    'SUSA MH-1 Peg Hammer':
      'https://sortdays.com/cdn/shop/files/Vancouver-SORT-Design-33_fa28a452-4ad3-4ecb-be1f-56482b74d009_1946x.jpg?v=1746229132',
    'Breeze Moon Steel Carabiner 4mm':
      'https://shopping-phinf.pstatic.net/main_8628049/86280494951.jpg',
    'Breeze Moon 50m Roll Cord (4mm)':
      'https://shop-phinf.pstatic.net/20241216_223/1734333457286jorgJ_JPEG/49349121851188583_1400385494.jpg?type=m450',
    'Breeze Moon Forged Peg 20cm':
      'https://shop-phinf.pstatic.net/20241101_19/1730443443618KFfe7_JPEG/64576263729951864_705022412.jpg?type=m450',
    'Slow Outdoor BPL Backpacking Table (White Danpla)':
      'https://shopping-phinf.pstatic.net/main_8244113/82441131415.jpg?type=f300',
    'Helinox Sunset Chair (Black)':
      'https://helinox.com/cdn/shop/files/web_sunset_chair_coyote_tan_1_f4205e15-0da0-4e88-89fc-e14fc9be9684.jpg?v=1705682844&width=700',
    'Snow Peak Entry IGT':
      'https://thepremierstore.com/cdn/shop/files/snowpeakentryIGTtable_1500x.jpg?v=1724432557',
    'Snow Peak Home & Camp Burner':
      'https://www.japantrendshop.com/img/products/4655/4655-snow-peak-home-camp-burner-designer-stove-outdoor-1.jpg',
    'Snow Peak Trek 900':
      'https://kream-phinf.pstatic.net/MjAyNTAzMDRfNzAg/MDAxNzQxMDUzMjUyMDcz.SEIZGg_HxYdrmdOp7sFfOWwwmzmmVyq1WNAchqT8p_4g.pTKwYn0279hhMXaCjIZJFhOJx_VBAcV1vnkvqb7j-Cog.PNG/a_94b0294bd1ca46c19359b4841b7a9475.png',
    'Snow Peak Tableware Set L (TW-021K)':
      'https://cnch9bavquum.compat.objectstorage.ap-seoul-1.oraclecloud.com/SPKWEB-PRD-BUCKET1/goods/4b06d113-1639-4eb5-9d40-ef7e3da9c7cc/b2b5cff1-b0a2-4add-bb4a-23a31affdfae.jpg',
    'Stanley Adventure Cook Set':
      'https://www.stanley1913.com/cdn/shop/files/B2B_Web_PNG-AdventureNestingTwoCupCookSet24ozStainlessSteel.png?v=1762181885&width=900',
    'Dometic Patrol 20':
      'https://www.tapir-store.de/media/image/db/6b/04/dometic_kuehlbox_patrol_20l_glow_181838_600x600.webp',
    'Claymore ULTRA3.0 M':
      'https://unby.itembox.cloud/product/061/000000006125/000000006125-01.jpg?size=l&t=20230507181038&w=ODAw',
    'Snow Peak Pack & Carry Fireplace S':
      'https://www.snowpeak.com/cdn/shop/products/pack_and_carry_small_fireplace_st-031r_hero_01.jpg?v=1587495696&width=1067',
    'Coleman Outdoor Wagon':
      'https://newellbrands.imgix.net/ef0bbd9a-7979-3161-bcc7-630bed25ba04/ef0bbd9a-7979-3161-bcc7-630bed25ba04.jpg?auto=format%2Ccompress&h=700&w=700',
  };

  const localFallbackSvgByItem = {
    'Breeze Moon Steel Carabiner 4mm': './assets/camping/black-carabiner.svg',
    'Breeze Moon Forged Peg 20cm': './assets/camping/black-peg.svg',
    'Slow Outdoor BPL Backpacking Table (White Danpla)': './assets/camping/ultralight-table.svg',
  };

  const rawRows = [
    [
      "Shared Gear",
      "Chair",
      "Helinox",
      "Helinox Chair Zero (Sand)",
      "510g",
      "₩180,000",
      "Owned",
      1,
      ""
    ],
    [
      "Shared Gear",
      "Table",
      "Helinox",
      "Helinox Table One",
      "690g",
      "₩170,000",
      "Owned",
      1,
      ""
    ],
    [
      "Shared Gear",
      "Table",
      "Slow Outdoor Factory",
      "Slow Outdoor BPL Backpacking Table (White Danpla)",
      "TBD",
      "KRW 11,900",
      "Owned",
      1,
      "https://search.naver.com/search.naver?query=%EC%8A%AC%EB%A1%9C%EC%9A%B0%EC%95%84%EC%9B%83%EB%8F%84%EC%96%B4%20%EB%B0%B1%ED%8C%A8%ED%82%B9%20%ED%85%8C%EC%9D%B4%EB%B8%94%20%EC%B4%88%EA%B2%BD%EB%9F%89%20BPL"
    ],
    [
      "Shared Gear",
      "Trekking Pole",
      "LEKI",
      "LEKI Trekking Poles",
      "500g",
      "-",
      "Owned",
      1,
      ""
    ],
    [
      "Shared Gear",
      "Lantern",
      "Goal Zero",
      "Goal Zero Lighthouse Micro Flash",
      "204g",
      "-",
      "Owned",
      3,
      ""
    ],
    [
      "Shared Gear",
      "Headlamp",
      "Claymore",
      "Claymore HEADY2",
      "72g",
      "₩59,000",
      "Wishlist",
      1,
      "https://smartstore.naver.com/inthea/products/6135953661"
    ],
    [
      "Shared Gear",
      "Power Bank",
      "Nitecore",
      "Nitecore NB10000 Gen3",
      "150g",
      "₩105,100",
      "Wishlist",
      1,
      "https://smartstore.naver.com/koalatwelve/products/12233036129"
    ],
    [
      "Shared Gear",
      "Bluetooth Speaker",
      "QCY",
      "QCY SP2 Mini",
      "210g",
      "₩19,900",
      "Wishlist",
      1,
      "https://smartstore.naver.com/ylintl/products/12370080520"
    ],
    [
      "Backpacking",
      "Backpack",
      "Mystery Ranch",
      "Mystery Ranch Terraplane 82",
      "2700g",
      "-",
      "Owned",
      1,
      ""
    ],
    [
      "Backpacking",
      "Backpack",
      "Gregory",
      "Gregory Focal 48",
      "1270g",
      "₩343,200",
      "Dream Gear",
      1,
      "https://smartstore.naver.com/camping4rest/products/13099737220"
    ],
    [
      "Backpacking",
      "Backpack",
      "Yamatomichi",
      "Yamatomichi MINI2",
      "470g",
      "₩296,200",
      "Wishlist",
      1,
      "https://www.yamatomichi.com/en/products/mini2"
    ],
    [
      "Backpacking",
      "Shelter",
      "Naturehike",
      "Naturehike Mongar UL 1P",
      "1480g",
      "-",
      "Owned",
      1,
      ""
    ],
    [
      "Backpacking",
      "Sleep System",
      "Naturehike",
      "Naturehike LD350 Sleeping Bag",
      "760g",
      "-",
      "Owned",
      1,
      ""
    ],
    [
      "Backpacking",
      "Sleep System",
      "Naturehike",
      "Naturehike 280 Down Sleeping Bag",
      "560g",
      "₩133,230",
      "Wishlist",
      1,
      "https://smartstore.naver.com/moaheaven7/products/8025543867"
    ],
    [
      "Backpacking",
      "Sleep System",
      "Comet by Coupang",
      "Comet Foam Pad",
      "340g",
      "-",
      "Owned",
      1,
      ""
    ],
    [
      "Backpacking",
      "Sleep System",
      "PUROMONTE",
      "PUROMONTE Short Self Inflating Pad",
      "390g",
      "₩102,000",
      "Wishlist",
      1,
      "https://smartstore.naver.com/brandnewworks/products/13231886654"
    ],
    [
      "Backpacking",
      "Sleep System",
      "NEMO",
      "NEMO Ora Short Mummy",
      "375g",
      "₩124,200",
      "Wishlist",
      1,
      "https://smartstore.naver.com/acegear/products/9880078606"
    ],
    [
      "Backpacking",
      "Cooking",
      "Barocook",
      "Barocook 850ml",
      "230g",
      "₩29,500",
      "Wishlist",
      1,
      "https://smartstore.naver.com/macam/products/5239928796"
    ],
    [
      "Backpacking",
      "Tools",
      "SUSA",
      "SUSA MH-1 Peg Hammer",
      "285g",
      "₩16,600",
      "Wishlist",
      1,
      "https://smartstore.naver.com/0921cokr/products/4849026744"
    ],
    [
      "Backpacking",
      "Tools",
      "Breeze Moon",
      "Breeze Moon Steel Carabiner 4mm",
      "TBD",
      "TBD",
      "Owned",
      5,
      "https://search.naver.com/search.naver?query=%EB%B8%8C%EB%A6%AC%EC%A6%88%EB%AC%B8%20%EC%B9%B4%EB%9D%BC%EB%B9%84%EB%84%88%20%EA%B0%95%EC%B2%A0%204mm"
    ],
    [
      "Backpacking",
      "Tools",
      "Breeze Moon",
      "Breeze Moon 50m Roll Cord (4mm)",
      "TBD",
      "KRW 12,800",
      "Owned",
      1,
      "https://shopping.naver.com/logistics/products/11117613882"
    ],
    [
      "Backpacking",
      "Tools",
      "Breeze Moon",
      "Breeze Moon Forged Peg 20cm",
      "TBD",
      "KRW 1,200",
      "Owned",
      10,
      "https://shopping.naver.com/logistics/products/6914729131"
    ],
    [
      "Auto Camping",
      "Furniture",
      "Helinox",
      "Helinox Sunset Chair (Black)",
      "1450g",
      "₩195,000",
      "Wishlist",
      1,
      "https://brand.naver.com/helinox/products/13005010486"
    ],
    [
      "Auto Camping",
      "Furniture",
      "Snow Peak",
      "Snow Peak Entry IGT",
      "6500g",
      "₩198,000",
      "Dream Gear",
      1,
      "https://brand.naver.com/snowpeak/products/13393548793"
    ],
    [
      "Auto Camping",
      "Kitchen",
      "Snow Peak",
      "Snow Peak Home & Camp Burner",
      "1400g",
      "₩145,000",
      "Wishlist",
      1,
      "https://smartstore.naver.com/campingfree/products/4828977722"
    ],
    [
      "Auto Camping",
      "Kitchen",
      "Snow Peak",
      "Snow Peak Trek 900",
      "175g",
      "₩65,000",
      "Wishlist",
      1,
      "https://smartstore.naver.com/midnightpicnic/products/13647174873"
    ],
    [
      "Auto Camping",
      "Kitchen",
      "Stanley",
      "Stanley Adventure Cook Set",
      "440g",
      "₩34,500",
      "Wishlist",
      1,
      "https://smartstore.naver.com/calibori/products/3156794115"
    ],
    [
      "Auto Camping",
      "Cooler",
      "Dometic",
      "Dometic Patrol 20",
      "8300g",
      "₩140,000",
      "Dream Gear",
      1,
      "https://smartstore.naver.com/swcamping/products/6415230560"
    ],
    [
      "Auto Camping",
      "Lighting",
      "Claymore",
      "Claymore ULTRA3.0 M",
      "860g",
      "₩99,000",
      "Wishlist",
      1,
      "https://brand.naver.com/prismlight/products/7681328659"
    ],
    [
      "Auto Camping",
      "Fire",
      "Snow Peak",
      "Snow Peak Pack & Carry Fireplace S",
      "1800g",
      "₩128,000",
      "Dream Gear",
      1,
      "https://brand.naver.com/snowpeak/products/13393548686"
    ],
    [
      "Auto Camping",
      "Wagon",
      "Coleman",
      "Coleman Outdoor Wagon",
      "11000g",
      "₩121,500",
      "Wishlist",
      1,
      "https://smartstore.naver.com/kineta/products/13919751790"
    ],
    [
      "Shared Gear",
      "Cooking",
      "SOTO",
      "SOTO Fusion Trek SOD-331",
      "182g",
      "₩114,000",
      "Wishlist",
      1,
      "https://smartstore.naver.com/ohseungjapan/products/9423142611"
    ],
    [
      "Shared Gear",
      "Cooking",
      "Snow Peak",
      "Snow Peak Tableware Set L (TW-021K)",
      "440g",
      "KRW 62,000",
      "Wishlist",
      1,
      "https://www.snowpeak.co.kr/products/detail?godCd=TW-021K"
    ]
  ];

  const sourcingMetaById = {
    "base-5-claymore-heady2": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩59,000)",
          "url": "https://smartstore.naver.com/inthea/products/6135953661"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/beom_tools/products/9793651678"
        }
      ],
      "shippingNote": "무료배송 · 오늘출발 (16:00까지 결제 시 오늘 발송, 도착 확률 98%)",
      "sourcingNote": "인디에이 스마트스토어(리뷰 4,967건, 평점 4.88)에서 헤디2 3컬러(블랙/민트그레이/탄) 모두 기본가 59,000원 추가금 없이 실재고 확인(네이버 쇼핑 검색 노출 시 3,000원 쿠폰 적용 56,000원 가능). 참고로 네이버 가격비교 최저가는 쿠팡 53,600원·오픈마켓 50,090원대로 노출되었으나 쿠팡 WAF 차단으로 직링크 미검증하여 네이버 검증 직링크로 등록.",
      "verifiedAt": "2026-12-22"
    },
    "base-6-nitecore-nb10000-gen3": {
      "purchaseLinks": [
        {
          "label": "네이버 Gen3 해외직배송 (₩105,100 무배)",
          "url": "https://smartstore.naver.com/koalatwelve/products/12233036129"
        },
        {
          "label": "★ 후속 Gen4 국내정품 (₩105,000 무배 · 오늘출발 추천)",
          "url": "https://smartstore.naver.com/gooutdoor/products/12315337949"
        }
      ],
      "shippingNote": "해외직배송 무료배송 · 해외 오늘출발 (국내 정품 당일출발은 후속 Gen4 105,000원 무료배송)",
      "sourcingNote": "중요 확인: 국내 공식수입 정품 취급처(고아웃도어 등)는 이미 신형 'NB10000 Gen4'(105,000원 무료배송 오늘출발, 리뷰 46건 5.0, backup_url) 및 'NB10000 Plus'(70,000원 무배, 리뷰 103건)로 세대교체되었고, 기존 nitecore.co.kr 공식몰은 현재 접속 오류 상태. 정확한 Gen3 모델은 네이버 스마트스토어 해외직배송(코알라열둘 105,100원 무배 리뷰 5건 / 대성상사 108,070원 무배: products/13966740458)만 확인됨. 가격이 동일하므로 국내 A/S·KC인증·내일도착을 원하면 backup_url의 Gen4 정품 구매를 강력 권장. 쿠팡은 WAF 차단으로 미조회.",
      "verifiedAt": "2026-12-22"
    },
    "base-7-qcy-sp2-mini": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩19,900)",
          "url": "https://smartstore.naver.com/ylintl/products/12370080520"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://qcystore.co.kr/product/detail.html?product_no=989"
        }
      ],
      "shippingNote": "무료배송 · 오늘출발 (15:00까지 결제 시 오늘 발송, 내일 도착 확률 91%)",
      "sourcingNote": "QCY 국내 공식 총판 '와이엘사이언스' 네이버 스마트스토어 직링크(19,900원 무료배송, 리뷰 777건, 평점 4.88, 국내 정식 A/S 가능). 네이버 가격비교상 쿠팡도 19,900원 동일가였으나 WAF 차단으로 네이버 공식 총판 링크로 확정.",
      "verifiedAt": "2026-12-22"
    },
    "base-31-soto-fusion-trek-sod-331": {
      "displayName": "SOTO Fusion Trek SOD-331 (백패킹 + 보조 화구)",
      "roleBadge": "주력 · 백패킹+보조화구",
      "image": "./assets/camping/soto-fusion-trek-sod331.jpg",
      "fallbackImage": "https://shopping-phinf.pstatic.net/main_8946447/89464474694.2.jpg?type=f640",
      "purchaseLinks": [
        {
          "label": "★ 오승재팬 SOD-331 직링크 (₩114,000 무배)",
          "url": "https://smartstore.naver.com/ohseungjapan/products/9423142611"
        },
        {
          "label": "네이버 최저가 비교 (₩97,500~109,500 무배)",
          "url": "https://search.shopping.naver.com/search/all?query=%EC%86%8C%ED%86%A0+%ED%93%A8%EC%A0%84+%ED%8A%B8%EB%A0%89+SOD-331&sort=price_asc"
        },
        {
          "label": "서브 후보 1 · 소토 윈드마스터 SOD-K310 (87g · ₩115,000 무배)",
          "url": "https://smartstore.naver.com/camping-farm/products/12982603219"
        },
        {
          "label": "서브 후보 2 · 기존 티에라 알파인 로켓 TYB-0402 (107g · ₩40,000)",
          "url": "https://brand.naver.com/tierra/products/4349072866"
        }
      ],
      "shippingNote": "해외직배송 무료배송 (오승재팬 스마트스토어 ₩114,000 실재고 확인 · 네이버 최저가 ₩97,500~109,500대 실시간 변동 · 관부가세 면세 범위)",
      "sourcingNote": "백패킹 + 오토캠핑 테이블 보조 화구 겸용 주력 승격(2026-12-28). 일본 신후지버너(SOTO) 공식 스펙: 본체 182g · 펼침 430×140×H100mm · 수납 110×60×100mm · 발열량 3.5kW(3,000kcal/h) · 내하중 5kg · 오목 300+ 포트 방풍 화구 + 마이크로 레귤레이터. ⚠️ 압전점화 미탑재(라이터/토치 수동 점화 — 고장·습기 불발 리스크 0%, 미니 라이터 동봉 권장). 기존 후보 2종(초경량 직결 윈드마스터 SOD-K310 87g / 가성비 국산 티에라 TYB-0402 107g)은 서브 전환 링크로 보존.",
      "extraResearch": "최종 결승(SOD-331 vs SOD-K310): 오토캠핑 테이블 위 보조 화구로 쓸 때 직결형 윈드마스터(가스 위 ~190mm 고중심·큰 냄비 복사열 가스캔 과열·CB 어댑터 불가) 대비, 호스형 SOD-331은 ① 테이블 위 100mm 초저중심 전복 0%, ② 가스통 옆 분리로 Ø18~22cm 큰 냄비·찌개·프라이팬 복사열 차단, ③ 3,000kcal/h 고화력, ④ 시중 4~5천 원대 이소→CB 부탄 변환 어댑터 연결 시 오토캠핑 일반 부탄 공용 가능(※ SOTO 공식 권장 연료는 OD 이소가스 전용이므로 어댑터 사용 시 평지 거치·가스 누설 확인 필수).",
      "verifiedAt": "2026-12-28"
    },
    "base-17-barocook-850ml": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩29,500)",
          "url": "https://smartstore.naver.com/macam/products/5239928796"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/camping4rest/products/5863432113"
        }
      ],
      "shippingNote": "무료배송 · 오늘출발 (17:00까지 결제 시 오늘 발송, 내일 도착 확률 94%)",
      "sourcingNote": "네이버 스마트스토어 '맥주와 캠핑'(리뷰 2,268건, 평점 4.81)에서 용량 드롭다운 직접 확인 결과 '850ml' 옵션이 추가금 없이 정확히 29,500원 무료배송 실재고 확인(1200ml는 +3,500원). 기존 예상가 35,000원 대비 5,500원 절감. 동일가·오늘출발 백업은 캠핑포레스트(리뷰 2,009건).",
      "verifiedAt": "2026-12-22"
    },
    "base-18-susa-mh-1-peg-hammer": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩16,600)",
          "url": "https://smartstore.naver.com/0921cokr/products/4849026744"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/bestbuytool/products/13532430801"
        }
      ],
      "shippingNote": "즉시발송 국내배송(모레 도착 확률 97%) · 배송비 2,900원 (합계 19,500원) / 최저가 예약구매 13,900원+3,000원",
      "sourcingNote": "즉시 출고 가능한 단일 옵션 재고 기준 공구두일 스마트스토어 16,600원+2,900원(리뷰 19건 4.8, 라이브 검증 완료). 배송 대기(12/28~12/29 발송예정 예약구매) 가능 시 베스트바이툴(backup_url)에서 MH-1 옵션 추가금 없이 13,900원+3,000원=16,900원(리뷰 15건 4.93)으로 2,600원 더 저렴.",
      "verifiedAt": "2026-12-22"
    },
    "base-9-gregory-focal-48": {
      "displayName": "Gregory Focal 48 (예비 · 백업 배낭)",
      "roleBadge": "예비",
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩343,200)",
          "url": "https://smartstore.naver.com/camping4rest/products/13099737220"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/kcroutdoor/products/13157501411"
        }
      ],
      "shippingNote": "[예비 · 백업 배낭] 무료배송 · 국내발송 (모레 도착 확률 95%, 캠핑포레스트 프리미엄 스토어)",
      "sourcingNote": "[예비 배낭 전환] 주력 백패킹 배낭을 Yamatomichi MINI2 (Fir Green)으로 고정함에 따라, 대용량·프레임 배낭이 필요한 경우를 대비한 예비(백업) 후보로 유지하며 Wishlist 예산 중복 합산에서 제외했습니다. 정가 429,000원 대비 20% 할인(343,200원 무료배송), 캠핑포레스트 오존 블랙(Ozone Black) 옵션 재고 확인. 백업: KOUTDOOR 빅파워 350,100원 무배. ※미국(REI)·유럽(Gregory UK)·일본(Gregory JP) 모두 'Ozone Black' 단일 컬러만 출시.",
      "extraResearch": "주력 배낭(Yamatomichi MINI2 Fir Green · 470g · 프레임리스 UL) 대비 48L FreeFloat 통기 프레임 구조(1,270g). 동계 장거리·고하중(10kg+) 패킹 시 예비 백업 옵션으로만 보관.",
      "verifiedAt": "2026-12-22"
    },
    "base-13-naturehike-280-down-sleeping-bag": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩133,230)",
          "url": "https://smartstore.naver.com/moaheaven7/products/8025543867"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/hardcarrymall/products/5905879699"
        }
      ],
      "shippingNote": "무료배송 · 해외직배송 (복만오상점 스마트스토어, 리뷰 2건 평점 5.0)",
      "sourcingNote": "옵션 드롭다운 실사 검증 결과 CW280 3컬러(Cw280-navy, Cw280-검정, Cw280-카키) 모두 추가금 없이 133,230원 무배 재고 보유. ※주의: 네이버 상위 노출되는 하드캐리몰(백업 URL, 103,150원+5,000원)은 실제 옵션 확인 시 CW280은 품절이며 동급 CW295 네이비/그린만 재고 있음(CW295 대안 고려 시 유용).",
      "verifiedAt": "2026-12-22"
    },
    "base-15-puromonte-short-self-inflating-pad": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩102,000)",
          "url": "https://smartstore.naver.com/brandnewworks/products/13231886654"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/selectworld0102/products/13304230891"
        }
      ],
      "shippingNote": "무료배송 · 일본 해외직배송 오늘출발 · 관부가세 면세 범위 (동경살롱 빅파워 스토어)",
      "sourcingNote": "기존 표기 GMT30/31은 단종·구품번이며 현행 프로몬테 공식 쇼트(120cm, 약 390g) 자충식 인플레이터 매트는 PMT120(135cm는 PMT135). 국내 정식 수입처 없이 일본 구매대행 중심 유통이며 동경살롱(빅파워) 단품 102,000원 무배·오늘출발 재고 확인($150 미만 면세). 백업: 셀렉트 월드 104,000원 무배.",
      "verifiedAt": "2026-12-22"
    },
    "base-16-nemo-ora-short-mummy": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩124,200)",
          "url": "https://smartstore.naver.com/acegear/products/9880078606"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/betterweekend/products/10874410423"
        }
      ],
      "shippingNote": "무료배송 · 국내발송 오늘출발/당일발송 (에이스아웃도어 종로점 파워 스토어, 리뷰 3건 평점 4.67)",
      "sourcingNote": "국내 정가 138,000원 대비 10% 할인(124,200원 무배, 당일발송) 재고 확인. 추정 예산(15만 원) 대비 약 2.6만 원 절감. 백업: 베러위켄드 스토어(파워) 동일가 124,200원 무배.",
      "verifiedAt": "2026-12-22"
    },
    "base-22-helinox-sunset-chair-black-": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩195,000)",
          "url": "https://brand.naver.com/helinox/products/13005010486"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/flamoutdoor/products/13010804629"
        }
      ],
      "shippingNote": "무료배송 · 국내발송 평균 2일 이내 도착 확률 98% (헬리녹스 공식 네이버 브랜드스토어)",
      "sourcingNote": "구형 선셋체어 블랙(170,000원, brand.naver.com/helinox/products/11572801366)은 공식몰 품절 상태. 현행 리뉴얼 신형 '선셋체어 (re) 블랙'이 헬리녹스 공식 브랜드스토어에서 195,000원 무배 정상 재고 확인(포레스트 그린만 일시품절, 블랙 구매 가능). 빠른 내일도착 원할 시 백업 플롬아웃도어(빅파워, 리뷰 806건 평점 4.88, 195,000원 무배·오늘출발·내일도착) 추천.",
      "verifiedAt": "2026-12-22"
    },
    "base-24-snow-peak-home-camp-burner": {
      "purchaseLinks": [
        {
          "label": "네이버 국내정품 캠핑프리 (₩145,000 무배)",
          "url": "https://smartstore.naver.com/campingfree/products/4828977722"
        },
        {
          "label": "백업 아라캠프몰 (₩142,000 · 오늘출발)",
          "url": "https://smartstore.naver.com/aracampmall/products/11047159143"
        },
        {
          "label": "일본직구 가성비 대안 (₩77,500 무배)",
          "url": "https://smartstore.naver.com/freejapan/products/13806726771"
        }
      ],
      "shippingNote": "무료배송 · 국내발송 정품 (캠핑프리 스마트스토어)",
      "sourcingNote": "스노우피크코리아 공식 브랜드스토어(148,000원)는 현재 품절. 국내 KC인증·공식 A/S 가능한 국내정품(GS-600BK-KR)은 캠핑프리 145,000원 무배(백업 아라캠프몰 139,000원+3,000원=142,000원 오늘출발) 재고 확인. 국내 A/S가 불필요한 극가성비 일본직구 대안으로는 프리재팬(https://smartstore.naver.com/freejapan/products/13806726771, 77,500원 무배) 재고 확인됨.",
      "verifiedAt": "2026-12-22"
    },
    "base-25-snow-peak-trek-900": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩65,000)",
          "url": "https://smartstore.naver.com/midnightpicnic/products/13647174873"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/ecoshop/products/4883089064"
        }
      ],
      "shippingNote": "배송비 3,000원 (70,000원 이상 무료배송, 총 68,000원) · 국내발송 오늘출발 (미드나잇피크닉 스마트스토어)",
      "sourcingNote": "audit.json 무게(175g)·예산(65,000원) 기준 티타늄 모델(SCS-008T) 매칭. 스노우피크코리아 공식 브랜드스토어(65,000원)는 현재 품절이며 국내 취급점 미드나잇피크닉 정가 65,000원(+배송비 3,000원, 오늘출발) 재고 확인. 일본직구 백업: 도쿄락 53,400원+배송비 8,000원=61,400원(리뷰 263건 평점 4.8).",
      "verifiedAt": "2026-12-22"
    },
    "base-26-stanley-adventure-cook-set": {
      "purchaseLinks": [
        {
          "label": "네이버 캘리보리 직구 (₩34,500 + 배송 10,000)",
          "url": "https://smartstore.naver.com/calibori/products/3156794115"
        },
        {
          "label": "★ SSG 국내공식유통 정품 (₩48,000 무배 추천)",
          "url": "https://www.ssg.com/item/itemView.ssg?itemId=1000065760444&siteNo=6004&salestrNo=6005"
        }
      ],
      "shippingNote": "배송비 10,000원 (총 44,500원) · 미국 해외직배송 (캘리보리 스마트스토어)",
      "sourcingNote": "네이버 스마트스토어 최저가 캘리보리 단품 34,500원+배송비 10,000원=44,500원(옵션 추가금 없음, 재고 확인). 단, 해외배송 대기 없이 국내 공식 유통사(씨앤씨글로벌) 정품을 빠르게 받으려면 백업 링크 SSG.COM([스탠리공식유통사] 어드벤처 컴팩트 캠프 쿡 세트 709ml, 10-01856-023, 48,000원 무료배송 / 카드가 45,600원, CJ대한통운 국내발송, 리뷰 4건)을 강력 추천(실체감가 3,500원 차이).",
      "verifiedAt": "2026-12-22"
    },
    "base-28-claymore-ultra3-0-m": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩99,000)",
          "url": "https://brand.naver.com/prismlight/products/7681328659"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/inthea/products/8966905667"
        }
      ],
      "shippingNote": "무료배송 · 오늘출발 (모레 12/24 도착 확률 98%, 프리즘 PRISM 본사 공식 브랜드스토어)",
      "sourcingNote": "제조사 프리즘(PRISM) 본사 공식 네이버 브랜드스토어 정가 99,000원 무료배송·오늘출발(4점 이상 리뷰 99%) 재고 확인. 백업 인디에이 스마트스토어는 동일가 99,000원 무배·오늘출발 + 명시적 네이버 '도착보장(N배송)' 배지 확인(최저가 대안 캠핑카약 95,960원 무배도 재고 있음).",
      "verifiedAt": "2026-12-22"
    },
    "base-30-coleman-outdoor-wagon": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩121,500)",
          "url": "https://smartstore.naver.com/kineta/products/13919751790"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/happyu/products/13727389749"
        }
      ],
      "shippingNote": "무료배송 · 일본 해외직배송 오늘출발 · 관부가세 미부과 (KINETA 스마트스토어)",
      "sourcingNote": "정통 콜맨 아웃도어 웨건(2000021989, 레드, 약 11kg) 기준 KINETA 스마트스토어 121,500원 무료배송·해외 오늘출발·관부가세 미부과(RED 옵션 추가금 없음) 재고 확인. 국내 빠른배송 가성비 대안으로 백업 해피유통몰 코스트코판 콜맨 접이식 웨건(81,900원+배송비 3,000원=84,900원, 내일도착) 기재(단, 2000021989와 모델 사양 일부 상이).",
      "verifiedAt": "2026-12-22"
    },
    "base-10-yamatomichi-mini2": {
      "displayName": "Yamatomichi MINI2 (Fir Green)",
      "roleBadge": "주력 · Fir Green 고정",
      "image": "./assets/yamatomichi-mini2-fir-green.jpg",
      "fallbackImage": "https://cdn.shopify.com/s/files/1/1655/3085/files/2026_MINI2_FirGreen.jpg?v=1774491853",
      "purchaseLinks": [
        {
          "label": "야마토미치 MINI2 공식몰 · Fir Green (¥36,000 · 한국 EMS 직배송)",
          "url": "https://www.yamatomichi.com/en/products/mini2"
        },
        {
          "label": "야마토미치 MINI 공식몰 (¥36,000 · 비교 참고)",
          "url": "https://www.yamatomichi.com/en/products/mini"
        },
        {
          "label": "네이버 구매대행 TOKYOBAY (₩343,000)",
          "url": "https://smartstore.naver.com/tokyobay/products/12461094090"
        }
      ],
      "shippingNote": "Fir Green 주력 고정 · 일본 공식몰 한국 EMS 직배송 지원 (평일 15:00 JST 이전 당일 출고, EMS 배송비·관부가세 별도 — 총 체감 약 36~39만 원대)",
      "sourcingNote": "주력 백패킹 배낭 확정: MINI2 Fir Green (¥36,000 ≒ ₩296,200 · 공식 글로벌몰 M/L 재고 확인 · 한국 EMS 직배송). Gregory Focal 48은 예비(백업) 배낭으로 전환해 Wishlist 중복 합산을 방지했습니다. 네이버 결제 편의가 필요하면 백업 TOKYOBAY(303,000원+배송비 40,000원=343,000원, 관부가세 별도, 리뷰 2건 5.0) 이용. ※11번가/옥션/쿠팡의 14~16만 원대 초저가 상품은 정가 절반 이하로 가품 위험이 높아 배제.",
      "extraResearch": "확정 컬러: Fir Green (2026 공식 4색 Black / Blue Spruce / Cinnamon / Fir Green 중 Fir Green 고정). 용량 25~35L · 무게 약 470g(M 기준). 공식 글로벌몰에서 M(등판 45~50cm)·L(50~55cm) 사이즈 모두 즉시 주문 가능(ADD TO CART) 및 한국 EMS 직배송 확인 완료.",
      "verifiedAt": "2026-12-22"
    },
    "base-23-snow-peak-entry-igt": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩198,000)",
          "url": "https://brand.naver.com/snowpeak/products/13393548793"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/camperman/products/13685109897"
        }
      ],
      "shippingNote": "무료배송 · 국내발송 평균 2일 이내 도착 확률 98% (스노우피크코리아 공식 브랜드스토어)",
      "sourcingNote": "리뉴얼 신형 CK-080R(대나무 집성재 상판·알루미늄 사이드 프레임). 스노우피크코리아 공식 브랜드스토어 198,000원 무료배송 재고 확인(예산 추정가 25만 원 대비 5.2만 원 절감, 공식 A/S 보장). 가성비 일본직구 백업: LOFTSTORE 167,000원+배송비 9,900원=176,900원(관부가세 포함·해외 오늘출발, 리뷰 7건 평점 4.86).",
      "verifiedAt": "2026-12-22"
    },
    "base-27-dometic-patrol-20": {
      "purchaseLinks": [
        {
          "label": "네이버 성우캠핑 (₩140,000 + 배송 3,500)",
          "url": "https://smartstore.naver.com/swcamping/products/6415230560"
        },
        {
          "label": "★ SSG 공식수입원 특가 (₩99,000 무배)",
          "url": "https://www.ssg.com/item/itemView.ssg?itemId=3000818205412&siteNo=6001&salestrNo=6005"
        },
        {
          "label": "미마인터내셔널 직영 네이버 (₩159,000 무배)",
          "url": "https://smartstore.naver.com/mimaint/products/9601653504"
        }
      ],
      "shippingNote": "배송비 3,500원 (총 143,500원) · 국내발송 모레 12/24 도착 확률 97% (성우캠핑 스마트스토어)",
      "sourcingNote": "네이버 스마트스토어 기준 성우캠핑 140,000원(+배송비 3,500원, 오션/망고/올리브 3색 모두 추가금 없이 재고 확인; 국내 공식 수입원 미마인터내셔널 직영 네이버 스토어 미마전자는 올리브 159,000원 무배 https://smartstore.naver.com/mimaint/products/9601653504). ★초특가 백업: SSG.COM(백업 URL)에서 동일 미마인터내셔널 정품 PATR20 18.8L가 99,000원 무료배송(카드혜택가 94,050원, 옵션 동일가, 재고 1,993개)에 라이브 판매 중 확인!",
      "verifiedAt": "2026-12-22"
    },
    "base-29-snow-peak-pack-carry-fireplace-s": {
      "purchaseLinks": [
        {
          "label": "네이버 직링크 (₩128,000)",
          "url": "https://brand.naver.com/snowpeak/products/13393548686"
        },
        {
          "label": "백업 판매처 보기",
          "url": "https://smartstore.naver.com/ilcamp/products/3439480519"
        }
      ],
      "shippingNote": "무료배송 · 국내발송 평균 2일 이내 도착 확률 98% (스노우피크코리아 공식 브랜드스토어)",
      "sourcingNote": "스노우피크코리아 공식 브랜드스토어 128,000원 무료배송 재고 확인(예산 추정가 18만 원 대비 5.2만 원 절감, 공식 A/S 보장). 오늘출발이 필요하면 백업 아이엘캠핑(스노우피크 공식 대리점, 동일 128,000원 무배·오늘출발, 리뷰 15건 평점 4.8) 이용 가능.",
      "verifiedAt": "2026-12-22"
    }
  };

  // Keep exact ID generation from camping-inventory/index.html for 100% localStorage key compatibility
  const items = rawRows.map(
    ([section, category, brand, item, weight, price, status, quantity = 1, purchaseLink = ''], index) => {
      const id = `base-${index}-${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      const meta = sourcingMetaById[id] || {};
      return {
        id,
        section,
        category,
        brand,
        item: meta.displayName || item,
        roleBadge: meta.roleBadge || '',
        weight,
        price,
        status,
        quantity,
        image: meta.image || productImageByItem[item] || localFallbackSvgByItem[item] || '',
        fallbackImage: meta.fallbackImage || localFallbackSvgByItem[item] || '',
        purchaseLink,
        purchaseLinks: meta.purchaseLinks || [],
        shippingNote: meta.shippingNote || '',
        sourcingNote: meta.sourcingNote || '',
        extraResearch: meta.extraResearch || '',
        verifiedAt: meta.verifiedAt || '',
      };
    }
  );

  const requiredPackCategories = [
    { key: 'Backpack', label: '가방', match: ['Backpack'] },
    { key: 'Shelter', label: '텐트/쉘터', match: ['Shelter'] },
    { key: 'Sleeping Bag', label: '침낭', match: ['Sleep System'] },
    {
      key: 'Sleeping Pad',
      label: '침대/패드',
      items: ['Comet Foam Pad', 'PUROMONTE Short Self Inflating Pad', 'NEMO Ora Short Mummy'],
    },
    { key: 'Lighting', label: '랜턴/조명', match: ['Lantern', 'Headlamp', 'Lighting'] },
    { key: 'Cooking', label: '취사/발열', match: ['Cooking', 'Kitchen'] },
    { key: 'Power', label: '보조배터리', match: ['Power Bank'] },
    { key: 'Tools', label: '툴/팩망치', match: ['Tools', 'Trekking Pole'] },
  ];

  const migratedPackIds = {
    'base-19-breeze-moon-carabiner': 'base-19-breeze-moon-steel-carabiner-4mm',
  };

  const campingPayload = {
    updatedAt: '2026-12-22',
    sections: ['Shared Gear', 'Backpacking', 'Auto Camping'],
    items,
    requiredPackCategories,
    migratedPackIds,
    localFallbackSvgByItem,
  };

  window.ZZEE_CAMPING_DATA = campingPayload;
  if (window.ZZEE_HOME_DATA) {
    window.ZZEE_HOME_DATA.camping = campingPayload;
  }
})();
