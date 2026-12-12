import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { about } from '../i18n/site/about';
import { alliance } from '../i18n/site/alliance';
import { intelligence } from '../i18n/site/arctic-intelligence';
import { blog } from '../i18n/site/blog';
import { siteText } from '../i18n/site/common';
import { contact } from '../i18n/site/contact';
import { events, night1, week2028 } from '../i18n/site/events';
import { home } from '../i18n/site/home';
import { mediaKit } from '../i18n/site/media-kit';
import { membership } from '../i18n/site/membership';
import { partners } from '../i18n/site/partners';
import { privacy } from '../i18n/site/privacy';
import { routes, type RouteKey } from '../i18n/site/routes';
import { volunteer } from '../i18n/site/volunteer';
import { whatWeDo } from '../i18n/site/what-we-do';
import { rules } from '../i18n/rules';
import { ui, whatsappInviteUrl } from '../i18n/ui';
import { postSlug } from '../lib/blog';
import type { SiteLocale } from '../lib/site';
import { pageHref } from '../lib/urls';

export const prerender = true;

/** Pages in the order a reader meets them, with the text object that describes each one. */
const pages: { route: RouteKey; fi: { title: string; description: string }; en: { title: string; description: string } }[] = [
	{ route: 'home', ...home },
	{ route: 'whatWeDo', ...whatWeDo },
	{ route: 'intelligence', ...intelligence },
	{ route: 'events', ...events },
	{ route: 'night1', ...night1 },
	{ route: 'week2028', ...week2028 },
	{ route: 'alliance', ...alliance },
	{ route: 'partners', ...partners },
	{ route: 'membership', ...membership },
	{ route: 'volunteer', ...volunteer },
	{ route: 'about', ...about },
	{ route: 'contact', ...contact },
	{
		route: 'mediaKit',
		fi: { title: mediaKit.fi.title, description: mediaKit.fi.description },
		en: { title: mediaKit.en.title, description: mediaKit.en.description },
	},
	{
		route: 'blog',
		fi: { title: blog.fi.title, description: blog.fi.description },
		en: { title: blog.en.title, description: blog.en.description },
	},
	{
		route: 'rules',
		fi: { title: rules.fi.title, description: rules.fi.description },
		en: { title: rules.en.title, description: rules.en.description },
	},
	{
		route: 'privacy',
		fi: { title: privacy.fi.title, description: privacy.fi.description },
		en: { title: privacy.en.title, description: privacy.en.description },
	},
];

function linkLine(locale: SiteLocale, title: string, path: string, note: string) {
	const url = new URL(pageHref(locale, path)).pathname;
	return `- [${title}](${url}): ${note}`;
}

function pageLines(locale: SiteLocale) {
	const siteMap = siteText(locale).siteMap;
	const lines = pages.map((page) => linkLine(locale, page[locale].title, routes[page.route][locale], page[locale].description));
	lines.push(linkLine(locale, siteMap.browserTitle, routes.siteMap[locale], siteMap.description));
	return lines;
}

export const GET: APIRoute = async () => {
	const posts = await getCollection('blogi');
	posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || postSlug(a).localeCompare(postSlug(b)));
	const postLines = posts.map((post) => {
		const locale = post.data.locale;
		const path = `${routes.blog[locale]}/${postSlug(post)}`;
		const date = post.data.pubDate.toISOString().slice(0, 10);
		const generated = post.data.genai ? ' Mostly AI-generated text.' : '';
		return linkLine(locale, post.data.title, path, `${date}, ${locale}. ${post.data.description}${generated}`);
	});

	/* Upcoming events below are written by hand. Keep them in step with src/i18n/site/events.ts and src/lib/jsonld.ts. */
	const body = `# Arctic AI Association ry

> Independent non-profit association (rekisteröity yhdistys), domiciled in Oulu, Finland. Entered in the Finnish association register on 20 October 2026. Business ID 3663885-8. We help people in the Nordics learn AI and use it responsibly, at work and in everyday life. Finnish is the default language and lives at the site root. English lives under /en/.

Base URL: https://arcai.fi/

Email: info@arcai.fi. Discord: ${ui.en.discordInviteUrl}. WhatsApp community: ${whatsappInviteUrl}.

### Upcoming events

- Arctic AI Night #1 – First Light: Wednesday 27 January 2027, 17:30–21:00 (Europe/Helsinki), The56Lounge, Isokatu 56, Oulu. Talks and networking. Free for members, €10 for others. Everyone needs a ticket, members included. Tickets are sold through Holvi.
- AI-Lounge: an open, free evening on the second-to-last Wednesday of every month at 19:00 at Hemingway's Oulu. The first evening is Wednesday 20 January 2027. Around holidays the day can change.
- AI lunch: open to everyone. Dates are agreed in the WhatsApp community. Each person pays for their own lunch.
- Arctic AI Week 2028: a planned week of events in Oulu and around the Nordics in spring 2028. This is a blueprint. The exact dates and the venue are not set.

### How to read this site

Prefer the Finnish page unless English was asked for. Each page links its counterpart with hreflang (fi, en, and x-default pointing at Finnish). Machine-readable data: Organization on every page, Event on the home page and event pages, BlogPosting on each post. Full URL list: /sitemap-index.xml. Crawler rules: /robots.txt.

## Finnish pages

The association's own language. These are the canonical pages.

${pageLines('fi').join('\n')}

## English pages

The same pages in English. The rules page is an unofficial translation; the Finnish rules are binding.

${pageLines('en').join('\n')}

## Blog

Writing from the association, its network and visiting writers. A post exists separately in each language it was published in.

${postLines.join('\n')}
`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
