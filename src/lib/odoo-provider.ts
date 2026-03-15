/**
 * Odoo Data Provider (Stub)
 *
 * This module mirrors the DataProvider interface from ./types.ts but is
 * intended to fetch data from an Odoo 17 instance via JSON-RPC instead of
 * reading static JSON files.
 *
 * Activation: set the DATA_SOURCE environment variable to "odoo" and
 * configure the connection variables below.
 *
 * Required env vars when DATA_SOURCE=odoo:
 *   ODOO_URL      — Base URL of the Odoo instance (e.g. https://odoo.example.com)
 *   ODOO_DB       — Database name
 *   ODOO_USER     — Username / email
 *   ODOO_PASSWORD — Password or API key
 *
 * JSON-RPC endpoints used:
 *   POST /jsonrpc
 *     - "call" service, method "authenticate"       → session auth
 *     - "object", method "execute_kw"               → CRUD on models
 *
 * Odoo models mapped:
 *   product.template  → Product
 *   event.event       → Festival
 *   website           → SiteConfig (or res.config.settings)
 *
 * Until this provider is fully implemented every method logs a warning and
 * falls back to the static data provider so the site keeps working.
 */

import type {
  Product,
  ProductCategory,
  Festival,
  SiteConfig,
  DataProvider,
} from "./types";

import { staticProvider } from "./data";

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const ODOO_URL = import.meta.env.ODOO_URL ?? "";
const ODOO_DB = import.meta.env.ODOO_DB ?? "";
const ODOO_USER = import.meta.env.ODOO_USER ?? "";
const ODOO_PASSWORD = import.meta.env.ODOO_PASSWORD ?? "";

const isConfigured =
  ODOO_URL !== "" &&
  ODOO_DB !== "" &&
  ODOO_USER !== "" &&
  ODOO_PASSWORD !== "";

// ---------------------------------------------------------------------------
// Helpers (stubs)
// ---------------------------------------------------------------------------

function warn(method: string): void {
  console.warn(
    `[odoo-provider] ${method}: Odoo integration is not yet implemented. ` +
      (isConfigured
        ? "Credentials found but client code is pending."
        : "Missing ODOO_URL / ODOO_DB / ODOO_USER / ODOO_PASSWORD env vars.") +
      " Falling back to static data."
  );
}

// ---------------------------------------------------------------------------
// DataProvider implementation — delegates to static for now
// ---------------------------------------------------------------------------

export async function getProducts(): Promise<Product[]> {
  warn("getProducts");
  return staticProvider.getProducts();
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  warn("getProductBySlug");
  return staticProvider.getProductBySlug(slug);
}

export async function getProductsByCategory(
  category: ProductCategory
): Promise<Product[]> {
  warn("getProductsByCategory");
  return staticProvider.getProductsByCategory(category);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  warn("getFeaturedProducts");
  return staticProvider.getFeaturedProducts();
}

export async function getFestivals(): Promise<Festival[]> {
  warn("getFestivals");
  return staticProvider.getFestivals();
}

export async function getUpcomingFestivals(
  limit?: number
): Promise<Festival[]> {
  warn("getUpcomingFestivals");
  return staticProvider.getUpcomingFestivals(limit);
}

export async function getSiteConfig(): Promise<SiteConfig> {
  warn("getSiteConfig");
  return staticProvider.getSiteConfig();
}

// ---------------------------------------------------------------------------
// Bundled provider object
// ---------------------------------------------------------------------------

export const odooProvider: DataProvider = {
  getProducts,
  getProductBySlug,
  getProductsByCategory,
  getFeaturedProducts,
  getFestivals,
  getUpcomingFestivals,
  getSiteConfig,
};
