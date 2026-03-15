// Shared Types — Single Source of Truth
// All agents reference these types. Changes require orchestrator approval.

export interface Product {
  slug: string;
  name: string;
  price: number;
  currency: "USD";
  category: ProductCategory;
  description: string;
  shortDescription: string;
  images: ProductImage[];
  customization: ProductCustomization;
  featured: boolean;
  inStock: boolean;
}

export type ProductCategory =
  | "medieval"
  | "cloaks"
  | "musketeer"
  | "complete-outfits"
  | "fantasy";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductCustomization {
  twillColors: string[];
  liningColors: string[];
  embroideryColors: string[];
  crests: CrestOption[];
}

export type CrestOption =
  | "none"
  | "eagle"
  | "double-eagle"
  | "griffon"
  | "dragon"
  | "heraldry"
  | "custom-heraldry";

export interface Festival {
  slug: string;
  name: string;
  location: string;
  state: string;
  startDate: string; // ISO 8601 date
  endDate: string; // ISO 8601 date
  description: string;
  booth?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  year: number;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: Record<string, string>;
}

// Data provider interface — both static and Odoo providers implement this
export interface DataProvider {
  getProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getProductsByCategory(category: ProductCategory): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getFestivals(): Promise<Festival[]>;
  getUpcomingFestivals(limit?: number): Promise<Festival[]>;
  getSiteConfig(): Promise<SiteConfig>;
}
