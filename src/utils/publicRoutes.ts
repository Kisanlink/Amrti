/**
 * Public route detection.
 *
 * Centralises the "is this a public route?" logic that decides whether the
 * global login-required modal should be suppressed. Public routes include the
 * home page, the login pages, the Moringa landing page, and the dedicated
 * static product landing pages (`/product/{slug}/{code}`).
 */
import { STATIC_PRODUCT_PATHS } from '../data/staticProductPages';

export const isPublicRoute = (path: string): boolean => {
  if (path === '/' || path === '/home') return true;
  if (path.includes('/login')) return true;
  if (path.includes('/product/moringa/')) return true;
  return STATIC_PRODUCT_PATHS.some((p) => path.includes(p));
};
