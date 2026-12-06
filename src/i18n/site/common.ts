import { ui } from '../ui';
import { discord, discordFi, facebook, github, linkedin, whatsapp, whatsappFi } from './links';
import type { RouteKey } from './routes';
import type { Link, Status } from './types';

export interface MenuItem {
	label: string;
	to: RouteKey;
	sub?: { label: string; to: RouteKey }[];
}

/** Text that is on every page, in both languages: menu, footer, cookie banner, page not found, status labels. */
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
				{ label: 'Contact and media', to: 'contact', sub: [{ label: 'Media kit', to: 'mediaKit' }] },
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
		/* The button beside a large email address. */
		copyMail: { label: 'Copy address', done: 'Copied' },
	},
	fi: {
		locale: 'fi' as const,
		htmlLang: 'fi',
		ogLocale: 'fi_FI',
		name: 'Arctic AI Association ry',
		skip: ui.fi.skip,
		navLabel: ui.fi.navLabel,
		menuLabel: ui.fi.menuLabel,
		languageLabel: ui.fi.languageLabel,
		homeLabel: ui.fi.homeLabel,
		newTab: ui.fi.opensInNewTab,
		menu: [
			{ label: 'Mitä teemme', to: 'whatWeDo', sub: [{ label: 'Arktista Älyä', to: 'intelligence' }] },
			{
				label: 'Tapahtumat',
				to: 'events',
				sub: [
					{ label: 'Arctic AI Night #1 – First Light', to: 'night1' },
					{ label: 'Arctic AI Week 2028', to: 'week2028' },
				],
			},
			{ label: 'Allianssi', to: 'alliance' },
			{ label: 'Kumppanit', to: 'partners' },
			{ label: 'Vapaaehtoiseksi', to: 'volunteer' },
			{ label: 'Tietoa meistä', to: 'about' },
			{ label: 'Blogi', to: 'blog' },
		] as MenuItem[],
		join: { label: 'Liity jäseneksi', to: 'membership' } as Link,
		footer: {
			businessId: 'Y-tunnus 3663885-8',
			/* The tagline stays in English on the Finnish pages. */
			tagline: 'Arctic intelligence – Connecting people and ideas.',
			contact: 'Yhteystiedot',
			email: 'info@arcai.fi',
			channels: 'Kanavat',
			channelLinks: [discordFi, whatsappFi, linkedin, facebook, github],
			links: 'Linkit',
			pageLinks: [
				{ label: 'Yhteystiedot ja media', to: 'contact' },
				{ label: 'Säännöt', to: 'rules' },
				{ label: 'Tietosuoja', to: 'privacy' },
				{ label: 'Sivukartta', to: 'siteMap' },
			] as Link[],
			cookieSettings: 'Evästeasetukset',
		},
		cookies: {
			heading: 'Evästeet',
			text: 'Haluaisimme käyttää Google Analyticsia nähdäksemme, miten tätä sivustoa käytetään. Se asettaa evästeitä vain, jos annat suostumuksesi, eikä mitään mitata ennen sitä.',
			accept: 'Hyväksy',
			decline: 'Hylkää',
			privacy: { label: 'Tietosuoja', to: 'privacy' } as Link,
		},
		notFound: {
			browserTitle: 'Sivua ei löytynyt – Arctic AI Association',
			title: ['Sivua', 'ei löytynyt'],
			text: 'Etsimääsi sivua ei ole olemassa tai se on siirretty.',
			links: [
				{ label: 'Etusivu', to: 'home' },
				{ label: 'Tapahtumat', to: 'events' },
				{ label: 'Sivukartta', to: 'siteMap' },
			] as Link[],
		},
		/* The site map: every page by its name, sub-pages under their parent. */
		siteMap: {
			browserTitle: 'Sivukartta – Arctic AI Association',
			description: 'Kaikki Arctic AI Associationin verkkosivuston sivut yhdessä paikassa.',
			title: ['Sivukartta'],
			pages: [
				{ label: 'Etusivu', to: 'home' },
				{ label: 'Mitä teemme', to: 'whatWeDo', sub: [{ label: 'Arktista Älyä', to: 'intelligence' }] },
				{
					label: 'Tapahtumat',
					to: 'events',
					sub: [
						{ label: 'Arctic AI Night #1 – First Light', to: 'night1' },
						{ label: 'Arctic AI Week 2028', to: 'week2028' },
					],
				},
				{ label: 'Arctic AI Alliance', to: 'alliance' },
				{ label: 'Kumppanit', to: 'partners' },
				{ label: 'Jäsenyys', to: 'membership' },
				{ label: 'Vapaaehtoiseksi', to: 'volunteer' },
				{ label: 'Tietoa meistä', to: 'about' },
				{ label: 'Yhteystiedot ja media', to: 'contact', sub: [{ label: 'Mediapaketti', to: 'mediaKit' }] },
				{ label: 'Blogi', to: 'blog' },
				{ label: 'Säännöt', to: 'rules' },
				{ label: 'Tietosuoja', to: 'privacy' },
			] as MenuItem[],
		},
		/* "Luonnos" is the Finnish for Blueprint, so that it cannot be mixed up with "Suunnitteilla" (Planned). */
		status: {
			running: 'Käynnissä',
			starting: 'Alkamassa',
			prep: 'Valmisteilla',
			planned: 'Suunnitteilla',
			blueprint: 'Luonnos',
		} as Record<Status, string>,
		/* The button beside a large email address. */
		copyMail: { label: 'Kopioi osoite', done: 'Kopioitu' },
	},
};

/** The cookie banner and Google Analytics go on together. The tag still loads only after a yes. */
export const cookieBannerOn = true;

export type SiteText = Omit<(typeof site)['en'], 'locale'> & { locale: 'en' | 'fi' };

/** The site-wide text for a language. Anything that is not English is Finnish, the site's own language. */
export function siteText(locale?: string): SiteText {
	return locale === 'en' ? site.en : site.fi;
}
