import { ui } from '../ui';
import { discord, facebook, github, linkedin, whatsapp } from './links';
import type { RouteKey } from './routes';
import type { Link, Status } from './types';

export interface MenuItem {
	label: string;
	to: RouteKey;
	sub?: { label: string; to: RouteKey }[];
}

/** Text that is on every page: menu, footer, cookie banner, page not found, status labels. */
export const site = {
	en: {
		locale: 'en' as const,
		htmlLang: 'en',
		ogLocale: 'en_GB',
		name: 'Arctic AI Association ry',
		skip: ui.en.skip,
		navLabel: ui.en.navLabel,
		menuLabel: ui.en.menuLabel,
		languageLabel: ui.en.languageLabel,
		homeLabel: ui.en.homeLabel,
		newTab: ui.en.opensInNewTab,
		menu: [
			{ label: 'What we do', to: 'whatWeDo', sub: [{ label: 'Arctic Intelligence', to: 'intelligence' }] },
			{
				label: 'Events',
				to: 'events',
				sub: [
					{ label: 'Arctic AI Night #1 – First Light', to: 'night1' },
					{ label: 'Arctic AI Week 2028', to: 'week2028' },
				],
			},
			{ label: 'Alliance', to: 'alliance' },
			{ label: 'Partners', to: 'partners' },
			{ label: 'Volunteer', to: 'volunteer' },
			{ label: 'About', to: 'about' },
			{ label: 'Blog', to: 'blog' },
		] as MenuItem[],
		join: { label: 'Join as a member', to: 'membership' } as Link,
		footer: {
			businessId: 'Business ID 3663885-8',
			tagline: 'Arctic intelligence – Connecting people and ideas.',
			contact: 'Contact',
			email: 'info@arcai.fi',
			channels: 'Channels',
			channelLinks: [discord, whatsapp, linkedin, facebook, github],
			links: 'Links',
			pageLinks: [
				{ label: 'Contact and media', to: 'contact' },
				{ label: 'Rules', to: 'rules' },
				{ label: 'Privacy', to: 'privacy' },
				{ label: 'Site map', to: 'siteMap' },
			] as Link[],
			cookieSettings: 'Cookie settings',
		},
		cookies: {
			heading: 'Cookies',
			text: 'We would like to use Google Analytics to see how this site is used. It sets cookies only if you agree, and nothing is measured before that.',
			accept: 'Accept',
			decline: 'Decline',
			privacy: { label: 'Privacy', to: 'privacy' } as Link,
		},
		notFound: {
			browserTitle: 'Page not found – Arctic AI Association',
			title: ['Page', 'not found'],
			text: 'The page you were looking for does not exist or has moved.',
			links: [
				{ label: 'Home', to: 'home' },
				{ label: 'Events', to: 'events' },
				{ label: 'Site map', to: 'siteMap' },
			] as Link[],
		},
		/* The site map: every page by its name, sub-pages under their parent. */
		siteMap: {
			browserTitle: 'Site map – Arctic AI Association',
			description: 'Every page of the Arctic AI Association website in one place.',
			title: ['Site map'],
			pages: [
				{ label: 'Home', to: 'home' },
				{ label: 'What we do', to: 'whatWeDo', sub: [{ label: 'Arctic Intelligence', to: 'intelligence' }] },
				{
					label: 'Events',
					to: 'events',
					sub: [
						{ label: 'Arctic AI Night #1 – First Light', to: 'night1' },
						{ label: 'Arctic AI Week 2028', to: 'week2028' },
					],
				},
				{ label: 'Arctic AI Alliance', to: 'alliance' },
				{ label: 'Partners', to: 'partners' },
				{ label: 'Membership', to: 'membership' },
				{ label: 'Volunteer', to: 'volunteer' },
				{ label: 'About', to: 'about' },
				{ label: 'Contact and media', to: 'contact' },
				{ label: 'Blog', to: 'blog' },
				{ label: 'Rules', to: 'rules' },
				{ label: 'Privacy', to: 'privacy' },
			] as MenuItem[],
		},
		status: {
			running: 'Running',
			starting: 'Starting',
			prep: 'In preparation',
			planned: 'Planned',
			blueprint: 'Blueprint',
		} as Record<Status, string>,
	},
};

/** The cookie consent banner is built but stays off until Google Analytics is added. */
export const cookieBannerOn = false;

export type SiteText = (typeof site)['en'];

/** The site-wide text for a language. Only English exists so far. */
export function siteText(_locale?: string): SiteText {
	return site.en;
}
