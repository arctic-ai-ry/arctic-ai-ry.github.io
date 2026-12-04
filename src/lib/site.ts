import { getRelativeLocaleUrl } from 'astro:i18n';
import { routes, type RouteKey } from '../i18n/site/routes';
import type { Link, Section } from '../i18n/site/types';

/** The address of a page of the new site, with an optional anchor. */
export function routeUrl(to: RouteKey, hash?: string) {
	const url = getRelativeLocaleUrl('en', routes[to].en || undefined);
	return hash ? `${url}#${hash}` : url;
}

/** The address of a blog post. */
export function postUrl(slug: string) {
	return getRelativeLocaleUrl('en', `${routes.blog.en}/${slug}`);
}

/** The Finnish page a page corresponds to, or the Finnish front page when there is none yet. */
export function finnishUrl(route: RouteKey, rest?: string) {
	const page = routes[route] as { en: string; fi?: string };
	if (page.fi === undefined) return getRelativeLocaleUrl('fi');
	const path = [page.fi, rest].filter(Boolean).join('/');
	return getRelativeLocaleUrl('fi', path || undefined);
}

/** Where a link goes. `external` links open in a new tab. An empty href means the address is not known yet. */
export function linkTarget(link: Link) {
	if (link.to) return { href: routeUrl(link.to, link.hash), external: false };
	const href = link.href ?? '';
	return { href, external: /^https?:/.test(href) };
}

/** The sections of a page that are shown today. */
export function shownSections(sections: Section[], today = new Date()) {
	const day = today.toISOString().slice(0, 10);
	return sections.filter((section) => !section.hidden && (!section.until || day <= section.until));
}
