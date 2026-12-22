export type Currency = 'EUR' | 'USD';
export type MeasureUnit = 'cm' | 'in';
export type ProductCategory = 'Seating' | 'Tables' | 'Lighting' | 'Storage';

export interface MaterialFinish {
  id: string;
  name: string;
  materialGroup: string;
  swatchHex: string;
  secondaryHex?: string;
  priceDeltaEur: number;
  imageOverride?: string;
}

export interface ProductDimensions {
  widthCm: number;
  depthCm: number;
  heightCm: number;
  seatHeightCm?: number;
  weightKg: number;
  flatPackBoxes: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  designer: string;
  year: number;
  basePriceEur: number;
  featuredSpan?: 'wide' | 'standard';
  inStock: boolean;
  leadTimeText: string;
  primaryImage: string;
  secondaryImage: string;
  summary: string;
  editorialNote: string;
  careNote: string;
  repairabilityCode: string;
  dimensions: ProductDimensions;
  finishes: MaterialFinish[];
}

export interface RoomHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  productId: string;
  calloutNote: string;
}

export interface RoomScene {
  id: string;
  title: string;
  location: string;
  architectNote: string;
  image: string;
  hotspots: RoomHotspot[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  designer: string;
  finishName: string;
  swatchHex: string;
  unitPriceEur: number;
  quantity: number;
  image: string;
  leadTimeText: string;
  customMeta?: string;
}

export interface SpecItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  finishName: string;
  dimensionsTextCm: string;
  dimensionsTextIn: string;
  unitPriceEur: number;
  roomZone: 'Living space' | 'Dining area' | 'Work studio' | 'Bedroom';
  quantity: number;
  image: string;
}
