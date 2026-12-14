/** Public facts about the site, kept in one place so changing them is a one-line edit. */
export const SITE = {
  // Set per environment; vite.config.ts fails production builds without it, so a placeholder never ships
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL ?? '',
  hostingProvider: 'Vercel',
  effectiveDate: '12/14/2026',
};
