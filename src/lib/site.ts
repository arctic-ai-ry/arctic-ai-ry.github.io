import { getRelativeLocaleUrl } from 'astro:i18n';
import { routes, type RouteKey } from '../i18n/site/routes';
import type { Link, Section } from '../i18n/site/types';

export type SiteLocale = 'fi' | 'en';

/**
 * The language of the page being drawn; give it the page's `Astro`. Finnish is the site's own language,
 * so every page outside /en/ is Finnish, page not found included.
 */
export function pageLocale(astro: { currentLocale?: string }): SiteLocale {
	return astro.currentLocale === 'en' ? 'en' : 'fi';
}

/** The address of a page in the given language, with an optional anchor. */
export function routeUrl(to: RouteKey, locale: SiteLocale, hash?: string) {
	const url = getRelativeLocaleUrl(locale, routes[to][locale] || undefined);
	return hash ? `${url}#${hash}` : url;
}

/** The address of a blog post. */
export function postUrl(slug: string, locale: SiteLocale) {
	return getRelativeLocaleUrl(locale, `${routes.blog[locale]}/${slug}`);
}

/** The path of a page in the given language, after the language: 'blogi/some-post'. Empty for the front page. */
export function routePath(route: RouteKey, locale: SiteLocale, rest?: string) {
	return [routes[route][locale], rest].filter(Boolean).join('/');
}

/** The Finnish page a page corresponds to. */
export function finnishUrl(route: RouteKey, rest?: string) {
	return getRelativeLocaleUrl('fi', routePath(route, 'fi', rest) || undefined);
}

/** Where a link goes. `external` links open in a new tab. An empty href means the address is not known yet. */
export function linkTarget(link: Link, locale: SiteLocale) {
	if (link.to) return { href: routeUrl(link.to, locale, link.hash), external: false };
	const href = link.href ?? '';
	return { href, external: /^https?:/.test(href) };
}

/** The sections of a page that are shown today. */
export function shownSections(sections: Section[], today = new Date()) {
	const day = today.toISOString().slice(0, 10);
	return sections.filter((section) => !section.hidden && (!section.until || day <= section.until));
}
