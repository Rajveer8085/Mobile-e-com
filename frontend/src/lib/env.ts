/** Public site URL — used for canonical links, sitemap and OG metadata. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

/** API base URL used in the browser (RTK Query). */
export const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

/** API base URL used during server-side rendering. Falls back to the public one. */
export const SERVER_API_URL = process.env.API_URL ?? PUBLIC_API_URL;

export const SITE_NAME = 'CoverKart';
export const SITE_TAGLINE = 'Premium mobile covers & cases';
