/**
 * Static Data Provider
 *
 * Reads product, festival, and site configuration data from JSON files
 * in the content/ directory. Uses Astro-compatible import.meta.glob for
 * build-time resolution.
 *
 * For the future Odoo-backed provider, see ./odoo-provider.ts
 */

import type {
  Product,
  ProductCategory,
  Festival,
  SiteConfig,
  DataProvider,
} from "./types";
import { CATEGORY_DISPLAY_NAMES } from "./types";

// ---------------------------------------------------------------------------
// Glob imports — Astro resolves these at build time
// ---------------------------------------------------------------------------

const productFiles = import.meta.glob<Product>("../../content/products/*.json", {
  eager: true,
  import: "default",
});

const festivalFiles = import.meta.glob<Festival>(
  "../../content/festivals/*.json",
  { eager: true, import: "default" }
);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function loadProducts(): Product[] {
  return Object.values(productFiles);
}

function loadFestivals(): Festival[] {
  return Object.values(festivalFiles);
}

// ---------------------------------------------------------------------------
// DataProvider implementation
// ---------------------------------------------------------------------------

/** Return all products sorted alphabetically by name. */
export async function getProducts(): Promise<Product[]> {
  return loadProducts().sort((a, b) => a.name.localeCompare(b.name));
}

/** Find a single product by its URL slug. */
export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  return loadProducts().find((p) => p.slug === slug) ?? null;
}

/** Return products filtered to a specific category. */
export async function getProductsByCategory(
  category: ProductCategory
): Promise<Product[]> {
  return loadProducts()
    .filter((p) => p.category === category)
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Return only products marked as featured. */
export async function getFeaturedProducts(): Promise<Product[]> {
  return loadProducts().filter((p) => p.featured);
}

/** Return all festivals sorted by start date. */
export async function getFestivals(): Promise<Festival[]> {
  return loadFestivals().sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
}

/**
 * Return the next N upcoming festivals relative to today.
 * Festivals whose endDate has already passed are excluded.
 */
export async function getUpcomingFestivals(
  limit?: number
): Promise<Festival[]> {
  const now = new Date();
  const upcoming = loadFestivals()
    .filter((f) => new Date(f.endDate) >= now)
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  return limit ? upcoming.slice(0, limit) : upcoming;
}

/** Read the site-wide configuration. */
export async function getSiteConfig(): Promise<SiteConfig> {
  // Direct import for single file — resolved at build time
  const config: SiteConfig = (
    await import("../../content/site-config.json")
  ).default;
  return config;
}

/**
 * Return all unique product categories that have at least one product,
 * paired with their human-readable display names.
 */
export async function getAllCategories(): Promise<
  { slug: ProductCategory; name: string }[]
> {
  const products = loadProducts();
  const seen = new Set<ProductCategory>();
  for (const p of products) {
    seen.add(p.category);
  }
  return Array.from(seen)
    .sort()
    .map((slug) => ({
      slug,
      name: CATEGORY_DISPLAY_NAMES[slug] ?? slug,
    }));
}

// ---------------------------------------------------------------------------
// Convenience: bundle everything as a DataProvider object
// ---------------------------------------------------------------------------

export const staticProvider: DataProvider = {
  getProducts,
  getProductBySlug,
  getProductsByCategory,
  getFeaturedProducts,
  getFestivals,
  getUpcomingFestivals,
  getSiteConfig,
};
