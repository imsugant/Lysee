export type Discount = {
  amount: number;
  percentage: number;
};

export type Product = {
  id: number;
  title: string;
  srcUrl: string;
  gallery?: string[];
  price: number;
  discount: Discount;
  rating: number;

  // Optional apparel properties for Phase 2 preparation
  fabric?: string;
  gsm?: number;
  fit?: string;
  neck?: string;
  sleeve?: string;
  pattern?: string;
  material?: string;
  printType?: string;
  washCare?: string;
  countryOfOrigin?: string;
  manufacturer?: string;
  hsn?: string;
  returnWindow?: number;
  weight?: number;
  gender?: "men" | "women" | "unisex";
  season?: string;
  collection?: string;
  availableSizes?: string[];
  availableColors?: string[];
  sku?: string;
  stock?: number;
  barcode?: string;
  isNewArrival?: boolean;
  isLimitedEdition?: boolean;

  // New LYSEE catalog properties
  slug?: string;
  name?: string;
  shortDescription?: string;
  description?: string;
  category?: string;
  subcategory?: string;
  compareAtPrice?: number;
  reviewCount?: number;
  badge?: string;
  isNew?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isReadyToShip?: boolean;
  colors?: string[];
  sizes?: string[];
  printingMethod?: string;
  images?: string[];
};

