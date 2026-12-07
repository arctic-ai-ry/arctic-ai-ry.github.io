// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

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
    '/en/palvelut': '/en/services',
    '/en/blogi': '/en/blog',
    '/en/blogi/[slug]': '/en/blog/[slug]',
    // The media page became part of Contact and media.
    '/en/media': '/en/contact',
    '/fi/medialle': '/fi/yhteystiedot',
  },
  i18n: {
    defaultLocale: 'fi',
    locales: ['fi', 'en'],
    routing: {
      prefixDefaultLocale: true,
      // Astro's built-in root redirect is a meta refresh with a 2 second wait.
      // src/pages/index.astro sends / to /fi/ immediately instead.
      redirectToDefaultLocale: false,
    },
  },
  // Page not found is not a page for search engines, in either language.
  // The service directory is still only "Coming soon", so the sitemap leaves it out too.
  integrations: [
    mdx(),
    icon(),
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') && !page.endsWith('/fi/palvelut/') && !page.endsWith('/en/services/'),
    }),
  ]
});
