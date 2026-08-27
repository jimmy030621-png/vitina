export type ProductCategory =
  | 'folding'          // 折叠车
  | 'city'             // 城市通勤
  | 'fat-tire'         // 胖胎车
  | 'mountain'         // 山地车
  | 'high-performance' // 高性能
  | 'dual-motor';      // 双电机

export interface ProductColor {
  name: string;
  value: string; // hex color
  imageIndex?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  currency: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  shortDescription: string;
  featured: boolean;
  badges: string[]; // e.g. ['Best Seller', 'Long Range']
  images: string[];
  colors: ProductColor[];

  // Technical specs
  battery: string;
  motor: string;
  peakPower: string;
  range: string;
  rangeMinKm: number;
  rangeMaxKm: number;
  brakes: string;
  suspension: string;
  gears: string;
  tires: string;
  tireSize: string; // e.g. "20 x 4" for filtering
  display: string;
  payload: string;
  motorPowerW: number; // nominal power in watts for filtering
  batteryVoltage: number; // e.g. 48 for filtering
  batteryCapacityAh: number; // e.g. 20 for filtering

  highlights: string[];
  bestFor: string[]; // usage scenarios

  faq: { question: string; answer: string }[];
}

export interface CartItem {
  productId: string;
  productSlug: string;
  name: string;
  price: number;
  quantity: number;
  color: string;
  image: string;
}

export interface FilterState {
  priceRange: [number, number];
  categories: ProductCategory[];
  motorPowers: string[]; // '500W', '750W', '1000W', '2000W'
  batteryVoltages: string[]; // '48V', '52V'
  rangeMin: number;
  tireSizes: string[];
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'range-desc'
  | 'power-desc';
