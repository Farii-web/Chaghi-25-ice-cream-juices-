export enum MenuCategory {
  ALL = 'ALL',
  ICE_CREAM = 'ICE_CREAM',
  SPECIAL_ICE_CREAM = 'SPECIAL_ICE_CREAM',
  FAMILY_PACKS = 'FAMILY_PACKS',
  SUGAR_FREE = 'SUGAR_FREE',
  FRESH_JUICES = 'FRESH_JUICES',
  MILK_SHAKES = 'MILK_SHAKES',
}

export type ConcreteMenuCategory = Exclude<MenuCategory, MenuCategory.ALL>;

export interface MenuCategoryMeta {
  id: ConcreteMenuCategory;
  label: string;
  shortLabel: string;
  urduLabel: string;
  index: string;
  pricingMode: 'sizes' | 'single';
  summary: string;
  coverImage: string;
}

export interface OfficialMenuItem {
  id: string;
  serial: string;
  name: string;
  urduName: string;
  category: ConcreteMenuCategory;
  price?: number;
  priceNote?: string;
  sizes?: {
    small: number;
    medium: number;
    large: number;
  };
  imageUrl: string;
  flavorNote?: string;
}

export interface CustomMenuItem {
  id: string;
  name: string;
  urduName?: string;
  category: ConcreteMenuCategory;
  price: string;
  description: string;
  imageUrl?: string;
  createdAt: number;
}

export const PARLOR_INFO = {
  name: 'Chaghi 25 Ice Cream & Juices Parlor',
  shortName: 'Chaghi 25',
  tagline: 'Ice Cream & Juices Parlor',
  address: 'C38C+59H, Kotwali Rd، opposite GC university, Santpura Faisalabad, Pakistan',
  addressShort: 'Kotwali Rd, opposite GC University, Santpura',
  city: 'Faisalabad, Pakistan',
  phoneRaw: '0412611225',
  phoneDisplay: '041-2611225',
  whatsappNumber: '92412611225',
  whatsappUrl:
    'https://wa.me/92412611225?text=Assalam-o-Alaikum%20Chaghi%2025%20Ice%20Cream%20%26%20Juices%20Parlor!',
  shopImage: '/assets/aistudio/image_a6909d3f.png',
  familyHallImage: '/src/assets/images/chaghi25_family_hall_clean_1797999882550.jpg',
  seatingBoothImage: '/assets/aistudio/image_003fabcf.png',
  staffHallImage: '/src/assets/images/chaghi25_staff_clean_1798000338177.jpg',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Chaghi%2025%20Ice%20Cream%20%26%20Juices%20Parlor%2C%20C38C%2B59H%2C%20Kotwali%20Rd%2C%20opposite%20GC%20University%2C%20Santpura%20Faisalabad%2C%20Pakistan',
} as const;

// Luxury fancy crystal cups & glasses on sleek reflective glass tables
const IMG = {
  // Fancy Ice Cream Cups (exact flavor-matched on reflective glass tables)
  mangoCup: '/src/assets/images/glass_cup_mango_1798009582284.jpg',
  pistaKulfaCup: '/src/assets/images/glass_cup_pista_kulfa_1798009581135.jpg',
  pistaCup: '/src/assets/images/glass_cup_pista_1798097777346.jpg',
  chocolateCup: '/src/assets/images/glass_cup_chocolate_1798009581758.jpg',
  chocoChipCup: '/src/assets/images/glass_cup_choco_chip_1798097818166.jpg',
  vanillaCup: '/src/assets/images/glass_cup_vanilla_1798097817813.jpg',
  vanillaCookieCup: '/src/assets/images/glass_cup_vanilla_cookie_1798009583773.jpg',
  strawberryCup: '/src/assets/images/glass_cup_strawberry_1798009582573.jpg',
  caramelCup: '/src/assets/images/glass_cup_caramel_butterscotch_1798009582441.jpg',
  caramelSmoothCup: '/src/assets/images/glass_cup_caramel_smooth_1798098738935.jpg',
  specialChaghiCup: '/src/assets/images/glass_cup_special_chaghi_1798009583052.jpg',
  chaghiBigMakeCup: '/src/assets/images/glass_cup_chaghi_big_make_1798098736433.jpg',
  peachMalbaCup: '/src/assets/images/glass_cup_peach_malba_1798097776691.jpg',
  orangeCup: '/src/assets/images/glass_cup_orange_1798097777013.jpg',
  coconutCup: '/src/assets/images/glass_cup_coconut_1798097775029.jpg',
  bananaCup: '/src/assets/images/glass_cup_banana_1798097674088.jpg',
  tuttiFruttiCup: '/src/assets/images/glass_cup_tutti_frutti_1798009655367.jpg',
  almondCup: '/src/assets/images/glass_cup_almond_kaju_date_1798009656894.jpg',
  kajuCup: '/src/assets/images/glass_cup_kaju_1798097816255.jpg',
  dateCup: '/src/assets/images/glass_cup_date_1798097674199.jpg',
  pralineCup: '/src/assets/images/glass_cup_praline_1798097674406.jpg',
  pinaColadaCup: '/src/assets/images/glass_cup_pinacolada_1798097671954.jpg',
  imliCup: '/src/assets/images/glass_cup_imli_1798097671015.jpg',
  pineappleCup: '/src/assets/images/glass_cup_pineapple_1798097671425.jpg',
  coffeeCup: '/src/assets/images/glass_cup_coffee_1798097671499.jpg',
  peppermintCup: '/src/assets/images/glass_cup_peppermint_1798097671039.jpg',
  // Fancy Family Pack Bowls (size-matched on glass tables)
  familyPackTub: '/src/assets/images/glass_family_pack_tub_1798009583315.jpg',
  halfLiterSpecialTub: '/src/assets/images/glass_pack_half_liter_special_1798010505616.jpg',
  oneLiterTub: '/src/assets/images/pretty_bowl_one_liter_1798019858311.jpg',
  oneLiterSpecialTub: '/src/assets/images/pretty_bowl_one_liter_special_1798019859116.jpg',
  fiveLiterTub: '/src/assets/images/pretty_bowl_five_liter_1798019860181.jpg',
  tenLiterTub: '/src/assets/images/pretty_bowl_ten_liter_1798019859854.jpg',
  // Fancy Fresh Juice Glasses (exact fruit-matched)
  cherryJuice: '/src/assets/images/glass_juice_cherry_1798097778483.jpg',
  pineappleJuice: '/src/assets/images/glass_juice_pineapple_tropical_1798009730176.jpg',
  strawberryJuice: '/src/assets/images/glass_juice_strawberry_1798097705887.jpg',
  plumJuice: '/src/assets/images/glass_juice_plum_1798097705115.jpg',
  mangoJuice: '/src/assets/images/glass_juice_mango_1798009659114.jpg',
  appleJuice: '/src/assets/images/glass_juice_apple_1798097778739.jpg',
  falsaJamunJuice: '/src/assets/images/glass_juice_falsa_jamun_1798009732321.jpg',
  mulberryJuice: '/src/assets/images/glass_juice_mulberry_1798097705282.jpg',
  peachJuice: '/src/assets/images/glass_juice_peach_1798097778794.jpg',
  guavaJuice: '/src/assets/images/glass_juice_guava_1798097708241.jpg',
  anarJuice: '/src/assets/images/glass_juice_anar_1798009657092.jpg',
  bedanaPomegranateJuice: '/src/assets/images/glass_juice_bedana_pomegranate_1798098735959.jpg',
  whitePomegranateJuice: '/src/assets/images/glass_juice_white_pomegranate_1798097708003.jpg',
  musamiJuice: '/src/assets/images/glass_juice_musami_1798097706602.jpg',
  orangeJuice: '/src/assets/images/glass_juice_orange_1798009657693.jpg',
  grapefruitJuice: '/src/assets/images/glass_juice_grapefruit_clean_1798097740400.jpg',
  grapesJuice: '/src/assets/images/glass_juice_grapes_1798097709097.jpg',
  // Fancy Milkshake Glasses (exact flavor-matched)
  strawberryShake: '/src/assets/images/glass_shake_strawberry_1798009731457.jpg',
  chicoShake: '/src/assets/images/glass_shake_chico_1798097740082.jpg',
  dateShake: '/src/assets/images/glass_shake_date_1798097741220.jpg',
  mangoShake: '/src/assets/images/glass_shake_mango_1798009733821.jpg',
  caramelShake: '/src/assets/images/glass_shake_caramel_1798097818471.jpg',
  coldCoffeeShake: '/src/assets/images/glass_shake_cold_coffee_1798097778316.jpg',
  pinaColadaShake: '/src/assets/images/glass_shake_pinacolada_1798097818705.jpg',
  signatureShake: '/src/assets/images/glass_shake_creamy_signature_1798009731076.jpg',
  pineappleShake: '/src/assets/images/glass_shake_pineapple_1798097742746.jpg',
  chocoCoffeeShake: '/src/assets/images/glass_shake_chocolate_coffee_1798009732113.jpg',
  coconutShake: '/src/assets/images/glass_shake_coconut_1798097741569.jpg',
  appleBananaShake: '/src/assets/images/glass_shake_apple_banana_1798097740789.jpg',
  appleShake: '/src/assets/images/glass_shake_apple_1798097742991.jpg',
  bananaShake: '/src/assets/images/glass_shake_banana_1798097742976.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: MenuCategory.ICE_CREAM,
    label: 'Ice Cream Flavors',
    shortLabel: 'Ice Cream',
    urduLabel: 'آئس کریم',
    index: '01',
    pricingMode: 'sizes',
    summary: 'All 26 classic flavors in Small (چھوٹا Rs. 140), Medium (درمیانہ Rs. 180), and Large (بڑا Rs. 220).',
    coverImage: IMG.mangoCup,
  },
  {
    id: MenuCategory.SPECIAL_ICE_CREAM,
    label: 'Special Ice Cream',
    shortLabel: 'Special',
    urduLabel: 'اسپیشل آئس کریم',
    index: '02',
    pricingMode: 'single',
    summary: 'Loaded parlor special cups including Chaghi and Chaghi Big Make.',
    coverImage: IMG.specialChaghiCup,
  },
  {
    id: MenuCategory.FAMILY_PACKS,
    label: 'Family Packs & Liters',
    shortLabel: 'Family Packs',
    urduLabel: 'فیملی پیکس',
    index: '03',
    pricingMode: 'single',
    summary: 'Take-home ice cream packs from Half Liter to Ten Liter for families and events.',
    coverImage: IMG.familyPackTub,
  },
  {
    id: MenuCategory.SUGAR_FREE,
    label: 'Sugar Free Ice Cream',
    shortLabel: 'Sugar Free',
    urduLabel: 'شوگر فری آئس کریم',
    index: '04',
    pricingMode: 'sizes',
    summary: 'Sugar free mango option available in Small, Medium, and Large cups.',
    coverImage: IMG.mangoCup,
  },
  {
    id: MenuCategory.FRESH_JUICES,
    label: 'Fresh Juices',
    shortLabel: 'Juices',
    urduLabel: 'فریش جوس',
    index: '05',
    pricingMode: 'single',
    summary: 'Pressed and blended fresh to order from seasonal fruits at Chaghi 25.',
    coverImage: IMG.orangeJuice,
  },
  {
    id: MenuCategory.MILK_SHAKES,
    label: 'Milk Shakes',
    shortLabel: 'Milk Shakes',
    urduLabel: 'ملک شیک',
    index: '06',
    pricingMode: 'single',
    summary: 'Rich creamy blended shakes including Chaghi Shake, Cold Coffee, and Ice Cream Shake.',
    coverImage: IMG.signatureShake,
  },
];

export const CATEGORY_LABEL_MAP: Record<ConcreteMenuCategory, string> = {
  [MenuCategory.ICE_CREAM]: 'Ice Cream Flavors',
  [MenuCategory.SPECIAL_ICE_CREAM]: 'Special Ice Cream',
  [MenuCategory.FAMILY_PACKS]: 'Family Packs & Liters',
  [MenuCategory.SUGAR_FREE]: 'Sugar Free Ice Cream',
  [MenuCategory.FRESH_JUICES]: 'Fresh Juices',
  [MenuCategory.MILK_SHAKES]: 'Milk Shakes',
};

const STANDARD_SIZES = { small: 140, medium: 180, large: 220 };

export const OFFICIAL_MENU_ITEMS: OfficialMenuItem[] = [
  // 01. Ice Cream Flavors (1 - 26) — exact real flavor photographs
  { id: 'ic_1', serial: '1', name: 'Wild Strawberry', urduName: 'وائلڈ اسٹرابیری', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.strawberryCup },
  { id: 'ic_2', serial: '2', name: 'Lahore Kulfa', urduName: 'لاہوری قلفہ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.pistaKulfaCup },
  { id: 'ic_3', serial: '3', name: 'Almond', urduName: 'آلمونڈ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.almondCup },
  { id: 'ic_4', serial: '4', name: 'Mango', urduName: 'مینگو', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.mangoCup },
  { id: 'ic_5', serial: '5', name: 'Pista', urduName: 'پستہ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.pistaCup },
  { id: 'ic_6', serial: '6', name: 'Vanilla VIP', urduName: 'ونیلا وی آئی پی', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.vanillaCup },
  { id: 'ic_7', serial: '7', name: 'Vanilla Cookie', urduName: 'ونیلا کُکی', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.vanillaCookieCup },
  { id: 'ic_8', serial: '8', name: 'Vanilla Crunch', urduName: 'ونیلا کرنچ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.caramelCup },
  { id: 'ic_9', serial: '9', name: 'Peach Malba', urduName: 'پیچ ملبہ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.peachMalbaCup },
  { id: 'ic_10', serial: '10', name: 'Caramel Crunch', urduName: 'کیرامل کرنچ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.caramelCup },
  { id: 'ic_11', serial: '11', name: 'Caramel', urduName: 'کیرامل', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.caramelSmoothCup },
  { id: 'ic_12', serial: '12', name: 'Praline', urduName: 'پیرالائن', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.pralineCup },
  { id: 'ic_13', serial: '13', name: 'Paina Cloveda', urduName: 'پائنا کلوئیڈا', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.pinaColadaCup },
  { id: 'ic_14', serial: '14', name: 'Fruit Cocktail', urduName: 'فروٹ کوکٹیل', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.tuttiFruttiCup },
  { id: 'ic_15', serial: '15', name: 'Coconut', urduName: 'کوکونٹ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.coconutCup },
  { id: 'ic_16', serial: '16', name: 'Chocolate', urduName: 'چاکلیٹ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.chocolateCup },
  { id: 'ic_17', serial: '17', name: 'Chocolate Chip', urduName: 'چاکلیٹ چپ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.chocoChipCup },
  { id: 'ic_18', serial: '18', name: 'Orange Toat', urduName: 'اورنج ٹوٹ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.orangeCup },
  { id: 'ic_19', serial: '19', name: 'Butterscotch', urduName: 'بٹرسکاچ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.caramelCup },
  { id: 'ic_20', serial: '20', name: 'Imli', urduName: 'املی', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.imliCup },
  { id: 'ic_21', serial: '21', name: 'Kaju', urduName: 'کاجو', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.kajuCup },
  { id: 'ic_22', serial: '22', name: 'Pineapples', urduName: 'پائن ایپل', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.pineappleCup },
  { id: 'ic_23', serial: '23', name: 'Coffee', urduName: 'کوفی', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.coffeeCup },
  { id: 'ic_24', serial: '24', name: 'Banana', urduName: 'بنانا', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.bananaCup },
  { id: 'ic_25', serial: '25', name: 'Date', urduName: 'کھجور', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.dateCup },
  { id: 'ic_26', serial: '26', name: 'Pepermint', urduName: 'پیپرمنٹ', category: MenuCategory.ICE_CREAM, sizes: STANDARD_SIZES, imageUrl: IMG.peppermintCup },

  // 02. Special Ice Cream (1 - 8) — exact flavor-matched parlor cups
  { id: 'sp_1', serial: '1', name: 'Tuty Fruity', urduName: 'ٹوٹی فروٹی', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.tuttiFruttiCup },
  { id: 'sp_2', serial: '2', name: 'Pineapple', urduName: 'پائن ایپل', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.pineappleCup },
  { id: 'sp_3', serial: '3', name: 'Chocolate', urduName: 'چاکلیٹ', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.chocolateCup },
  { id: 'sp_4', serial: '4', name: 'Fruit Cocktail', urduName: 'فروٹ کوکٹیل', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.tuttiFruttiCup },
  { id: 'sp_5', serial: '5', name: 'Vanilla Special', urduName: 'ونیلا اسپیشل', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.vanillaCup },
  { id: 'sp_6', serial: '6', name: 'Strawberry', urduName: 'اسٹرابیری', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.strawberryCup },
  { id: 'sp_7', serial: '7', name: 'Chaghi', urduName: 'چاغی', category: MenuCategory.SPECIAL_ICE_CREAM, price: 300, imageUrl: IMG.specialChaghiCup, flavorNote: 'House signature special' },
  { id: 'sp_8', serial: '8', name: 'Chaghi Big Make', urduName: 'چاغی بگ میک', category: MenuCategory.SPECIAL_ICE_CREAM, price: 350, imageUrl: IMG.chaghiBigMakeCup, flavorNote: 'Jumbo family favorite' },

  // 03. Family Packs & Liters (9 - 14) — exact size-matched bowls on glass tables
  { id: 'fp_9', serial: '9', name: 'Half Liter', urduName: 'ہاف لیٹر', category: MenuCategory.FAMILY_PACKS, price: 350, imageUrl: IMG.familyPackTub },
  { id: 'fp_10', serial: '10', name: 'Half Liter Special', urduName: 'ہاف لیٹر اسپیشل', category: MenuCategory.FAMILY_PACKS, price: 500, imageUrl: IMG.halfLiterSpecialTub },
  { id: 'fp_11', serial: '11', name: 'One Liter', urduName: 'ایک لیٹر', category: MenuCategory.FAMILY_PACKS, price: 550, imageUrl: IMG.oneLiterTub },
  { id: 'fp_12', serial: '12', name: 'One Liter Special', urduName: 'ایک لیٹر اسپیشل', category: MenuCategory.FAMILY_PACKS, price: 800, imageUrl: IMG.oneLiterSpecialTub },
  { id: 'fp_14', serial: '14', name: 'Five Liter', urduName: 'پانچ لیٹر', category: MenuCategory.FAMILY_PACKS, price: 1500, imageUrl: IMG.fiveLiterTub },
  { id: 'fp_13', serial: '13', name: 'Ten Liter', urduName: 'دس لیٹر', category: MenuCategory.FAMILY_PACKS, price: 2800, imageUrl: IMG.tenLiterTub },

  // 04. Sugar Free Ice Cream
  { id: 'sf_1', serial: '1', name: 'Mango (Sugar Free)', urduName: 'مینگو (شوگر فری)', category: MenuCategory.SUGAR_FREE, sizes: STANDARD_SIZES, imageUrl: IMG.mangoCup, flavorNote: 'No added sugar' },

  // 05. Fresh Juices (1 - 19) — exact real fruit juice in tall crystal glasses
  { id: 'ju_1', serial: '1', name: 'Cherry', urduName: 'چیری', category: MenuCategory.FRESH_JUICES, price: 400, imageUrl: IMG.cherryJuice },
  { id: 'ju_2', serial: '2', name: 'Pineapple', urduName: 'پائن ایپل', category: MenuCategory.FRESH_JUICES, price: 350, imageUrl: IMG.pineappleJuice },
  { id: 'ju_3', serial: '3', name: 'Strawberry', urduName: 'اسٹرابیری', category: MenuCategory.FRESH_JUICES, price: 350, imageUrl: IMG.strawberryJuice },
  { id: 'ju_4', serial: '4', name: 'Plum', urduName: 'آلو بخارا', category: MenuCategory.FRESH_JUICES, price: 400, imageUrl: IMG.plumJuice },
  { id: 'ju_5', serial: '5', name: 'Chaghi', urduName: 'چاغی', category: MenuCategory.FRESH_JUICES, price: 350, imageUrl: IMG.mangoJuice, flavorNote: 'House special blend' },
  { id: 'ju_6', serial: '6', name: 'Apple', urduName: 'سیب', category: MenuCategory.FRESH_JUICES, price: 350, imageUrl: IMG.appleJuice },
  { id: 'ju_7', serial: '7', name: 'Era (Jamun)', urduName: 'جامن', category: MenuCategory.FRESH_JUICES, price: 350, imageUrl: IMG.falsaJamunJuice },
  { id: 'ju_8', serial: '8', name: 'Mulberry', urduName: 'شہتوت', category: MenuCategory.FRESH_JUICES, price: 350, imageUrl: IMG.mulberryJuice },
  { id: 'ju_9', serial: '9', name: 'Peach', urduName: 'آڑو', category: MenuCategory.FRESH_JUICES, price: 300, imageUrl: IMG.peachJuice },
  { id: 'ju_10', serial: '10', name: 'Falsa', urduName: 'فالسہ', category: MenuCategory.FRESH_JUICES, price: 300, imageUrl: IMG.falsaJamunJuice },
  { id: 'ju_11', serial: '11', name: 'Mango', urduName: 'مینگو', category: MenuCategory.FRESH_JUICES, price: 300, imageUrl: IMG.mangoJuice },
  { id: 'ju_12', serial: '12', name: 'Gawa (Guava)', urduName: 'امرود', category: MenuCategory.FRESH_JUICES, price: 250, imageUrl: IMG.guavaJuice },
  { id: 'ju_13', serial: '13', name: 'Pomegranate Red', urduName: 'انار سرخ', category: MenuCategory.FRESH_JUICES, price: 600, imageUrl: IMG.anarJuice },
  { id: 'ju_14', serial: '14', name: 'Pomegranate White', urduName: 'انار سفید', category: MenuCategory.FRESH_JUICES, price: 450, imageUrl: IMG.whitePomegranateJuice },
  { id: 'ju_15', serial: '15', name: 'Pomegranate (Bedana)', urduName: 'انار بے دانہ', category: MenuCategory.FRESH_JUICES, price: 600, imageUrl: IMG.bedanaPomegranateJuice },
  { id: 'ju_16', serial: '16', name: 'Musami', urduName: 'مسمی', category: MenuCategory.FRESH_JUICES, price: 250, imageUrl: IMG.musamiJuice },
  { id: 'ju_17', serial: '17', name: 'Orange', urduName: 'کینو', category: MenuCategory.FRESH_JUICES, price: 400, imageUrl: IMG.orangeJuice },
  { id: 'ju_18', serial: '18', name: 'Grape Fruit', urduName: 'گریپ فروٹ', category: MenuCategory.FRESH_JUICES, price: 200, imageUrl: IMG.grapefruitJuice },
  { id: 'ju_19', serial: '19', name: 'Grapes', urduName: 'انگور', category: MenuCategory.FRESH_JUICES, priceNote: 'Seasonal', imageUrl: IMG.grapesJuice },

  // 06. Milk Shakes (1 - 16) — exact real milkshakes in tall crystal glasses
  { id: 'ms_1', serial: '1', name: 'Strawberry', urduName: 'اسٹرابیری', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.strawberryShake },
  { id: 'ms_2', serial: '2', name: 'Chico', urduName: 'چیکو', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.chicoShake },
  { id: 'ms_3', serial: '3', name: 'Date', urduName: 'کھجور', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.dateShake },
  { id: 'ms_4', serial: '4', name: 'Gold King', urduName: 'گولڈ کنگ', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.mangoShake },
  { id: 'ms_5', serial: '5', name: 'Caramel', urduName: 'کیرامل', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.caramelShake },
  { id: 'ms_6', serial: '6', name: 'Cold Coffee', urduName: 'کولڈ کافی', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.coldCoffeeShake },
  { id: 'ms_7', serial: '7', name: 'Pina Cloveda', urduName: 'پائنا کلوئیڈا', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.pinaColadaShake },
  { id: 'ms_8', serial: '8', name: 'Ice Cream Shake', urduName: 'آئس کریم شیک', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.signatureShake },
  { id: 'ms_9', serial: '9', name: 'Pineapple', urduName: 'پائن ایپل', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.pineappleShake },
  { id: 'ms_10', serial: '10', name: 'Chocolate', urduName: 'چاکلیٹ', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.chocoCoffeeShake },
  { id: 'ms_11', serial: '11', name: 'Chaghi Shake', urduName: 'چاغی شیک', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.signatureShake, flavorNote: 'House signature shake' },
  { id: 'ms_12', serial: '12', name: 'Coconut', urduName: 'کوکونٹ', category: MenuCategory.MILK_SHAKES, price: 350, imageUrl: IMG.coconutShake },
  { id: 'ms_13', serial: '13', name: 'Apple Banana', urduName: 'سیب کیلا', category: MenuCategory.MILK_SHAKES, price: 300, imageUrl: IMG.appleBananaShake },
  { id: 'ms_14', serial: '14', name: 'Apple', urduName: 'سیب', category: MenuCategory.MILK_SHAKES, price: 300, imageUrl: IMG.appleShake },
  { id: 'ms_15', serial: '15', name: 'Banana', urduName: 'کیلا', category: MenuCategory.MILK_SHAKES, price: 300, imageUrl: IMG.bananaShake },
  { id: 'ms_16', serial: '16', name: 'Mango', urduName: 'مینگو', category: MenuCategory.MILK_SHAKES, price: 300, imageUrl: IMG.mangoShake },
];
