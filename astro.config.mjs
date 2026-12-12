// @ts-check
import { defineConfig } from 'astro/config';
import { routes } from './src/i18n/site/routes.ts';
import { withLanguageLinks } from './src/lib/sitemap.ts';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

/**
 * Finnish used to live under /fi/. Each old address redirects to the same page at the root.
 * Status 301 makes the static meta refresh instant. Google treats that as a permanent redirect.
 * @type {NonNullable<import('astro').AstroUserConfig['redirects']>}
 */
const finnishRedirects = {};
for (const { fi } of Object.values(routes)) {
  const from = fi ? `/fi/${fi}` : '/fi';
  finnishRedirects[from] = { status: 301, destination: fi ? `/${fi}` : '/' };
}
finnishRedirects['/fi/blogi/[slug]'] = { status: 301, destination: '/blogi/[slug]' };
// The media page became part of Contact and media.
finnishRedirects['/fi/medialle'] = { status: 301, destination: '/yhteystiedot' };

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  site: 'https://arcai.fi',
  // English pages used to have Finnish names. Old links keep working through these.
  redirects: {
    '/en/vapaaehtoiset': '/en/volunteers',
    '/en/saannot': '/en/rules',
    '/en/tietosuoja': '/en/privacy',
    '/en/blogi': '/en/blog',
    '/en/blogi/[slug]': '/en/blog/[slug]',
    // The media page became part of Contact and media.
    '/en/media': '/en/contact',
    ...finnishRedirects,
  },
  i18n: {
    defaultLocale: 'fi',
    locales: ['fi', 'en'],
    routing: {
      // Finnish is the site's own language, so its addresses have no /fi/ prefix.
      prefixDefaultLocale: false,
    },
  },
  // Page not found is not a page for search engines, in either language.
  integrations: [
    mdx(),
    icon(),
    sitemap({
      // Page-not-found and the language-model brief are not pages to list.
      filter: (page) => !/\/404\/?$/.test(page) && !page.includes('/llms.txt'),
      // Finnish and English slugs differ, so alternates are paired from the route table.
      serialize: (item) => withLanguageLinks(item),
    }),
  ]
});
