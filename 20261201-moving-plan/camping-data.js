// Camping Inventory dataset (33 base items) migrated losslessly from camping-inventory/index.html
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
      'https://baseec-img-mng.akamaized.net/images/item/origin/f2f4d17b2c226c3d089e2cb144290ce6.jpg?im=Resize%2Cwidth%3D1280%2Ctype%3Dnormal&imformat=generic&q=90',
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
    'Tierra Alpine Rocket Burner TYB-0402':
      'https://shopping-phinf.pstatic.net/main_8189359/81893594894.jpg?type=f300',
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
    ['Shared Gear', 'Chair', 'Helinox', 'Helinox Chair Zero (Sand)', '510g', '₩180,000', 'Owned'],
    ['Shared Gear', 'Table', 'Helinox', 'Helinox Table One', '690g', '₩170,000', 'Owned'],
    [
      'Shared Gear',
      'Table',
      'Slow Outdoor Factory',
      'Slow Outdoor BPL Backpacking Table (White Danpla)',
      'TBD',
      'KRW 11,900',
      'Owned',
      1,
      'https://search.naver.com/search.naver?query=%EC%8A%AC%EB%A1%9C%EC%9A%B0%EC%95%84%EC%9B%83%EB%8F%84%EC%96%B4%20%EB%B0%B1%ED%8C%A8%ED%82%B9%20%ED%85%8C%EC%9D%B4%EB%B8%94%20%EC%B4%88%EA%B2%BD%EB%9F%89%20BPL',
    ],
    ['Shared Gear', 'Trekking Pole', 'LEKI', 'LEKI Trekking Poles', '500g', '-', 'Owned'],
    ['Shared Gear', 'Lantern', 'Goal Zero', 'Goal Zero Lighthouse Micro Flash', '204g', '-', 'Owned', 3],
    ['Shared Gear', 'Headlamp', 'Claymore', 'Claymore HEADY2', '72g', '₩60,000', 'Wishlist'],
    ['Shared Gear', 'Power Bank', 'Nitecore', 'Nitecore NB10000 Gen3', '150g', '₩100,000', 'Wishlist'],
    ['Shared Gear', 'Bluetooth Speaker', 'QCY', 'QCY SP2 Mini', '210g', '₩20,000', 'Wishlist'],
    ['Backpacking', 'Backpack', 'Mystery Ranch', 'Mystery Ranch Terraplane 82', '2700g', '-', 'Owned'],
    ['Backpacking', 'Backpack', 'Gregory', 'Gregory Focal 48', '1270g', '₩280,000', 'Wishlist'],
    ['Backpacking', 'Backpack', 'Yamatomichi', 'Yamatomichi MINI2', '470g', '₩420,000', 'Dream Gear'],
    ['Backpacking', 'Shelter', 'Naturehike', 'Naturehike Mongar UL 1P', '1480g', '-', 'Owned'],
    ['Backpacking', 'Sleep System', 'Naturehike', 'Naturehike LD350 Sleeping Bag', '760g', '-', 'Owned'],
    ['Backpacking', 'Sleep System', 'Naturehike', 'Naturehike 280 Down Sleeping Bag', '560g', '₩150,000', 'Wishlist'],
    ['Backpacking', 'Sleep System', 'Comet by Coupang', 'Comet Foam Pad', '340g', '-', 'Owned'],
    ['Backpacking', 'Sleep System', 'PUROMONTE', 'PUROMONTE Short Self Inflating Pad', '390g', '₩150,000', 'Wishlist'],
    ['Backpacking', 'Sleep System', 'NEMO', 'NEMO Ora Short Mummy', '375g', '₩150,000', 'Wishlist'],
    ['Backpacking', 'Cooking', 'Barocook', 'Barocook 850ml', '230g', '₩35,000', 'Wishlist'],
    ['Backpacking', 'Tools', 'SUSA', 'SUSA MH-1 Peg Hammer', '285g', '₩15,000', 'Wishlist'],
    [
      'Backpacking',
      'Tools',
      'Breeze Moon',
      'Breeze Moon Steel Carabiner 4mm',
      'TBD',
      'TBD',
      'Owned',
      5,
      'https://search.naver.com/search.naver?query=%EB%B8%8C%EB%A6%AC%EC%A6%88%EB%AC%B8%20%EC%B9%B4%EB%9D%BC%EB%B9%84%EB%84%88%20%EA%B0%95%EC%B2%A0%204mm',
    ],
    [
      'Backpacking',
      'Tools',
      'Breeze Moon',
      'Breeze Moon 50m Roll Cord (4mm)',
      'TBD',
      'KRW 12,800',
      'Owned',
      1,
      'https://shopping.naver.com/logistics/products/11117613882',
    ],
    [
      'Backpacking',
      'Tools',
      'Breeze Moon',
      'Breeze Moon Forged Peg 20cm',
      'TBD',
      'KRW 1,200',
      'Owned',
      10,
      'https://shopping.naver.com/logistics/products/6914729131',
    ],
    ['Auto Camping', 'Furniture', 'Helinox', 'Helinox Sunset Chair (Black)', '1450g', '₩210,000', 'Wishlist'],
    ['Auto Camping', 'Furniture', 'Snow Peak', 'Snow Peak Entry IGT', '6500g', '₩250,000', 'Dream Gear'],
    ['Auto Camping', 'Kitchen', 'Snow Peak', 'Snow Peak Home & Camp Burner', '1400g', '₩160,000', 'Wishlist'],
    ['Auto Camping', 'Kitchen', 'Snow Peak', 'Snow Peak Trek 900', '175g', '₩65,000', 'Wishlist'],
    ['Auto Camping', 'Kitchen', 'Stanley', 'Stanley Adventure Cook Set', '440g', '₩60,000', 'Wishlist'],
    ['Auto Camping', 'Cooler', 'Dometic', 'Dometic Patrol 20', '8300g', '₩280,000', 'Dream Gear'],
    ['Auto Camping', 'Lighting', 'Claymore', 'Claymore ULTRA3.0 M', '860g', '₩130,000', 'Wishlist'],
    ['Auto Camping', 'Fire', 'Snow Peak', 'Snow Peak Pack & Carry Fireplace S', '1800g', '₩180,000', 'Dream Gear'],
    ['Auto Camping', 'Wagon', 'Coleman', 'Coleman Outdoor Wagon', '11000g', '₩140,000', 'Wishlist'],
    [
      'Shared Gear',
      'Cooking',
      'Tierra',
      'Tierra Alpine Rocket Burner TYB-0402',
      '97g',
      'KRW 35,000',
      'Wishlist',
      1,
      'https://search.naver.com/search.naver?query=%ED%8B%B0%EC%97%90%EB%9D%BC%20%EC%95%8C%ED%8C%8C%EC%9D%B8%20%EB%A1%9C%EC%BC%93%EB%B2%84%EB%84%88%20TYB-0402',
    ],
    [
      'Shared Gear',
      'Cooking',
      'Snow Peak',
      'Snow Peak Tableware Set L (TW-021K)',
      '440g',
      'KRW 62,000',
      'Wishlist',
      1,
      'https://www.snowpeak.co.kr/products/detail?godCd=TW-021K',
    ],
  ];

  // Keep exact ID generation from camping-inventory/index.html for 100% localStorage key compatibility
  const items = rawRows.map(
    ([section, category, brand, item, weight, price, status, quantity = 1, purchaseLink = ''], index) => ({
      id: `base-${index}-${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      section,
      category,
      brand,
      item,
      weight,
      price,
      status,
      quantity,
      image: productImageByItem[item] || localFallbackSvgByItem[item] || '',
      fallbackImage: localFallbackSvgByItem[item] || '',
      purchaseLink,
    })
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
    updatedAt: '2026-07-09',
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
