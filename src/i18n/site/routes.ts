/**
 * Every page of the new site: its address in English, and the Finnish page it corresponds to
 * where one exists today. When the Finnish pages are built, each line gets its `fi` address.
 */
export const routes = {
	home: { en: '', fi: '' },
	whatWeDo: { en: 'what-we-do' },
	intelligence: { en: 'what-we-do/arctic-intelligence' },
	events: { en: 'events' },
	night1: { en: 'events/arctic-ai-night-1' },
	week2028: { en: 'events/arctic-ai-week-2028' },
	alliance: { en: 'alliance' },
	partners: { en: 'partners' },
	membership: { en: 'membership' },
	volunteer: { en: 'volunteers', fi: 'vapaaehtoiset' },
	about: { en: 'about' },
	contact: { en: 'contact', fi: 'medialle' },
	blog: { en: 'blog', fi: 'blogi' },
	rules: { en: 'rules', fi: 'saannot' },
	privacy: { en: 'privacy', fi: 'tietosuoja' },
	siteMap: { en: 'site-map', fi: 'sivukartta' },
	services: { en: 'services', fi: 'palvelut' },
} as const satisfies Record<string, { en: string; fi?: string }>;

export type RouteKey = keyof typeof routes;

/** The menu item a sub-page belongs under. */
export const parentOf: Partial<Record<RouteKey, RouteKey>> = {
	intelligence: 'whatWeDo',
	night1: 'events',
	week2028: 'events',
};
