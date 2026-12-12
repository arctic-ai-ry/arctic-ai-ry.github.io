/** Absolute addresses for pages. The build emits directory URLs, so every page ends with a slash. */

export const SITE_ORIGIN = 'https://arcai.fi';

export function absolutePageUrl(pathname: string, site?: URL | string) {
	const url = new URL(pathname, site ?? SITE_ORIGIN);
	if (!url.pathname.endsWith('/')) url.pathname += '/';
	url.hash = '';
	url.search = '';
	return url;
}

/** A page address in one language. Finnish lives at the root; English lives under /en/. */
export function pageHref(locale: 'fi' | 'en', path = '') {
	const cleaned = path.replace(/^\/|\/$/g, '');
	const suffix = cleaned ? `${cleaned}/` : '';
	const pathname = locale === 'en' ? `/en/${suffix}` : `/${suffix}`;
	return absolutePageUrl(pathname).href;
}
