import type { CollectionEntry } from 'astro:content';
import { night1, week2028 } from '../i18n/site/events';
import { forms } from '../i18n/site/links';
import { home } from '../i18n/site/home';
import { routes, type RouteKey } from '../i18n/site/routes';
import { siteText } from '../i18n/site/common';
import { facebookUrl, githubUrl, linkedinUrl } from '../i18n/ui';
import type { SiteLocale } from './site';
import { pageHref } from './urls';

export const ORG_ID = 'https://arcai.fi/#organization';

/** JSON-LD for a script tag. `<` is escaped so a title cannot break out of the script. */
export function jsonLd(data: unknown) {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}

const organizer = { '@id': ORG_ID };

export function organizationLd(locale: SiteLocale) {
	const t = siteText(locale);
	return {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': ORG_ID,
		name: t.name,
		legalName: t.name,
		alternateName: 'Arctic AI',
		url: 'https://arcai.fi/',
		logo: 'https://arcai.fi/brand/arctic-ai-logo.svg',
		description: home[locale].description,
		email: t.footer.email,
		foundingDate: '2026-10-20',
		foundingLocation: {
			'@type': 'Place',
			name: 'Oulu',
			address: { '@type': 'PostalAddress', addressLocality: 'Oulu', addressCountry: 'FI' },
		},
		identifier: { '@type': 'PropertyValue', propertyID: 'Y-tunnus', value: '3663885-8' },
		address: { '@type': 'PostalAddress', addressLocality: 'Oulu', addressCountry: 'FI' },
		areaServed: { '@type': 'Place', name: 'Nordic countries' },
		inLanguage: ['fi', 'en'],
		sameAs: [githubUrl, linkedinUrl, facebookUrl],
	};
}

/** Dates, place, and prices must match `events.ts` and the Upcoming events list in `llms.txt.ts`. */
function nightEvent(locale: SiteLocale, withProgramme: boolean) {
	const page = night1[locale];
	const schedule = page.sections.find((section) => section.kind === 'schedule');
	const subEvent =
		withProgramme && schedule?.kind === 'schedule'
			? schedule.rows.flatMap((row) => {
					if (!row.talk) return [];
					const [hours, minutes] = row.time.replace('.', ':').split(':');
					return [
						{
							'@type': 'Event',
							name: row.talk.title,
							description: row.talk.about,
							startDate: `2027-01-27T${hours.padStart(2, '0')}:${minutes}:00+02:00`,
							inLanguage: row.talk.spoken,
							...(row.who
								? { performer: { '@type': 'Person', name: row.who, ...(row.whoHref ? { url: row.whoHref } : {}) } }
								: {}),
						},
					];
				})
			: [];

	return {
		'@type': 'Event',
		name: 'Arctic AI Night #1 – First Light',
		description: page.description,
		startDate: '2027-01-27T17:30:00+02:00',
		endDate: '2027-01-27T21:00:00+02:00',
		eventStatus: 'https://schema.org/EventScheduled',
		eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
		inLanguage: ['fi', 'en'],
		url: pageHref(locale, routes.night1[locale]),
		location: {
			'@type': 'Place',
			name: 'The56Lounge',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Isokatu 56',
				addressLocality: 'Oulu',
				addressCountry: 'FI',
			},
		},
		organizer,
		offers: [
			{
				'@type': 'Offer',
				name: locale === 'fi' ? 'Jäsenhinta' : 'Member price',
				price: '0',
				priceCurrency: 'EUR',
				availability: 'https://schema.org/InStock',
				url: forms[locale].night1Tickets,
			},
			{
				'@type': 'Offer',
				name: locale === 'fi' ? 'Normaalihinta' : 'Standard price',
				price: '10',
				priceCurrency: 'EUR',
				availability: 'https://schema.org/InStock',
				url: forms[locale].night1Tickets,
			},
		],
		...(subEvent.length ? { subEvent } : {}),
	};
}

function loungeEvent(locale: SiteLocale) {
	return {
		'@type': 'Event',
		name: 'AI-Lounge',
		description:
			locale === 'fi'
				? "Avoin ja maksuton ilta joka kuukauden toiseksi viimeisenä keskiviikkona klo 19.00 Hemingway's Oulussa. Ensimmäinen ilta on ke 20. tammikuuta 2027. Juhlapyhien aikaan päivä voi muuttua."
				: "An open, free evening on the second-to-last Wednesday of every month at 19:00 at Hemingway's Oulu. The first one is on Wednesday 20 January 2027. Around holidays the day can change.",
		startDate: '2027-01-20T19:00:00+02:00',
		eventStatus: 'https://schema.org/EventScheduled',
		eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
		isAccessibleForFree: true,
		inLanguage: ['fi', 'en'],
		url: `${pageHref(locale, routes.events[locale])}#ai-lounge`,
		location: {
			'@type': 'Place',
			name: "Hemingway's Oulu",
			address: { '@type': 'PostalAddress', addressLocality: 'Oulu', addressCountry: 'FI' },
		},
		organizer,
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'EUR',
			availability: 'https://schema.org/InStock',
			url: `${pageHref(locale, routes.events[locale])}#ai-lounge`,
		},
		eventSchedule: {
			'@type': 'Schedule',
			repeatFrequency: 'P1M',
			byDay: 'https://schema.org/Wednesday',
			startTime: '19:00:00',
			scheduleTimezone: 'Europe/Helsinki',
		},
	};
}

function weekEvent(locale: SiteLocale) {
	return {
		'@type': 'Event',
		name: 'Arctic AI Week 2028',
		description: week2028[locale].description,
		disambiguatingDescription:
			locale === 'fi'
				? 'Luonnos. Tähtäämme kevääseen 2028. Tarkkoja päivämääriä ja tapahtumapaikkaa ei ole lyöty lukkoon.'
				: 'Blueprint. Aimed at spring 2028. The exact dates and the venue are not set.',
		startDate: '2028',
		eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
		inLanguage: ['fi', 'en'],
		url: pageHref(locale, routes.week2028[locale]),
		location: {
			'@type': 'Place',
			name: 'Oulu',
			address: { '@type': 'PostalAddress', addressLocality: 'Oulu', addressCountry: 'FI' },
		},
		organizer,
	};
}

/** Event data for pages that actually show these events. */
export function eventGraphLd(route: RouteKey, locale: SiteLocale) {
	const events =
		route === 'night1'
			? [nightEvent(locale, true)]
			: route === 'week2028'
				? [weekEvent(locale)]
				: route === 'events'
					? [nightEvent(locale, false), loungeEvent(locale), weekEvent(locale)]
					: route === 'home'
						? [nightEvent(locale, false), loungeEvent(locale)]
						: [];
	if (events.length === 0) return undefined;
	return jsonLd({ '@context': 'https://schema.org', '@graph': events });
}

export function blogPostingLd(post: CollectionEntry<'blogi'>, locale: SiteLocale, url: string) {
	const author =
		post.data.kind === 'partner'
			? { '@type': 'Organization', name: post.data.partner, ...(post.data.partnerUrl ? { url: post.data.partnerUrl } : {}) }
			: post.data.kind === 'visitor'
				? { '@type': 'Person', name: post.data.writer }
				: { '@id': ORG_ID, '@type': 'Organization', name: 'Arctic AI Association ry', url: 'https://arcai.fi/' };

	return jsonLd({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.data.title,
		description: post.data.description,
		datePublished: post.data.pubDate.toISOString().slice(0, 10),
		inLanguage: locale,
		url,
		mainEntityOfPage: { '@type': 'WebPage', '@id': url },
		author,
		publisher: { '@id': ORG_ID, '@type': 'Organization', name: 'Arctic AI Association ry', url: 'https://arcai.fi/' },
	});
}
