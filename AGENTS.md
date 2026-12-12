## This site

Arctic AI Association ry, https://arcai.fi. Finnish pages are at `/`, English pages under `/en/`. Project rules: `.cursor/rules/astro.mdc`.

When a page, event, or blog post changes, keep these in step with the visible text:

- `src/i18n/site/routes.ts` pairs each Finnish address with its English address. The sitemap reads that table. Do not enable `@astrojs/sitemap`'s `i18n` option.
- `src/pages/llms.txt.ts` is the `/llms.txt` brief. Add a new page to its `pages` list. The Upcoming events list is written by hand.
- `src/lib/jsonld.ts` is the Organization, Event, and BlogPosting data. Event facts must match `src/i18n/site/events.ts`, and only facts shown on that page.
- `public/robots.txt` allows search and AI answer crawlers and links `https://arcai.fi/sitemap-index.xml`.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
