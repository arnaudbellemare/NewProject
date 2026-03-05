/**
 * Base URL for SEO (canonical, og:url). In production, set via VITE_SITE_URL.
 */
export const SITE_URL =
  import.meta.env.VITE_SITE_URL || "https://managersyndicat.com";

/**
 * App login URLs. In production, set via env vars.
 */
export const APP_URLS = {
  manager: import.meta.env.VITE_MANAGER_URL ?? "http://localhost:5175",
  service: import.meta.env.VITE_SERVICE_URL ?? "http://localhost:5173",
} as const;
