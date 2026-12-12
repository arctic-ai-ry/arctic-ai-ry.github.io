import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { SitemapItem } from '@astrojs/sitemap';
import { routes, type RouteKey } from '../i18n/site/routes';
import { pageHref } from './urls';

const blogSlugs = {
	fi: slugsIn('fi'),
	en: slugsIn('en'),
};

function slugsIn(locale: 'fi' | 'en') {
	const dir = fileURLToPath(new URL(`../content/blogi/${locale}/`, import.meta.url));
	return new Set(
		readdirSync(dir)
			.filter((name) => /\.mdx?$/.test(name))
			.map((name) => name.replace(/\.mdx?$/, '')),
	);
}

function barePath(href: string) {
	const path = new URL(href).pathname;
	return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/** Finnish and English addresses of the same page, when both exist. */
function languagePair(pathname: string): { fi: string; en: string } | undefined {
	const blogFi = pathname.match(/^\/blogi\/([^/]+)$/);
	const blogEn = pathname.match(/^\/en\/blog\/([^/]+)$/);
	const slug = blogFi?.[1] ?? blogEn?.[1];
	if (slug) {
		if (!blogSlugs.fi.has(slug) || !blogSlugs.en.has(slug)) return undefined;
		return { fi: pageHref('fi', `blogi/${slug}`), en: pageHref('en', `blog/${slug}`) };
	}

	for (const key of Object.keys(routes) as RouteKey[]) {
		const route = routes[key];
		const fi = pageHref('fi', route.fi);
		const en = pageHref('en', route.en);
		if (pathname === barePath(fi) || pathname === barePath(en)) return { fi, en };
	}
	return undefined;
}

/**
 * hreflang alternates for the sitemap. Page slugs differ by language, so the
 * integration's own i18n pairing (same path under a locale prefix) would miss them.
 */
export function withLanguageLinks(item: SitemapItem): SitemapItem {
	const pair = languagePair(barePath(item.url));
	if (!pair) return item;
	item.links = [
		{ lang: 'fi', url: pair.fi },
		{ lang: 'en', url: pair.en },
		{ lang: 'x-default', url: pair.fi },
	];
	return item;
}
