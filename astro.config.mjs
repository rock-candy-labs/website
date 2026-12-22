import { defineConfig } from 'astro/config';

// The address of the site lives only here. On Vercel it is the production
// domain of the project; SITE overrides it, for the domain of our own.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export default defineConfig({
  site: process.env.SITE ?? (vercel ? `https://${vercel}` : 'http://localhost:4321'),
  base: '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
