/**
 * Data Layer — Public API
 *
 * Consumers should import from here:
 *   import { getProducts, getFestivals } from "../lib";
 *
 * The active provider is selected by the DATA_SOURCE env var:
 *   - "odoo"  → Odoo JSON-RPC provider (stub, falls back to static)
 *   - default → Static JSON provider
 */

export type {
  Product,
  ProductCategory,
  ProductImage,
  ProductCustomization,
  CrestOption,
  Festival,
  SiteConfig,
  DataProvider,
} from "./types";

export { CATEGORY_DISPLAY_NAMES } from "./types";

// Re-export all data functions from the active provider
const dataSource = import.meta.env.DATA_SOURCE ?? "static";

if (dataSource === "odoo") {
  console.info("[data] Using Odoo provider (stub — falls back to static)");
}

// We always export the static provider functions directly so that
// tree-shaking works in Astro's static build. The Odoo provider is
// opt-in and imported dynamically when needed.
export {
  getProducts,
  getProductBySlug,
  getProductsByCategory,
  getFeaturedProducts,
  getFestivals,
  getUpcomingFestivals,
  getSiteConfig,
  getAllCategories,
} from "./data";

export { staticProvider } from "./data";
export { odooProvider } from "./odoo-provider";
