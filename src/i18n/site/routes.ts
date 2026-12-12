/**
 * Every page of the site: its address in English and in Finnish.
 * Finnish page files are under src/pages/ at these addresses. English page files are under src/pages/en/.
 */
export const routes = {
	home: { en: '', fi: '' },
	whatWeDo: { en: 'what-we-do', fi: 'mita-teemme' },
	intelligence: { en: 'what-we-do/arctic-intelligence', fi: 'mita-teemme/arktista-alya' },
	events: { en: 'events', fi: 'tapahtumat' },
	night1: { en: 'events/arctic-ai-night-1', fi: 'tapahtumat/arctic-ai-night-1' },
	week2028: { en: 'events/arctic-ai-week-2028', fi: 'tapahtumat/arctic-ai-week-2028' },
	alliance: { en: 'alliance', fi: 'allianssi' },
	partners: { en: 'partners', fi: 'kumppanit' },
	membership: { en: 'membership', fi: 'jasenyys' },
	volunteer: { en: 'volunteers', fi: 'vapaaehtoiset' },
	about: { en: 'about', fi: 'tietoa-meista' },
	contact: { en: 'contact', fi: 'yhteystiedot' },
	mediaKit: { en: 'media-kit', fi: 'mediapaketti' },
	blog: { en: 'blog', fi: 'blogi' },
	rules: { en: 'rules', fi: 'saannot' },
	privacy: { en: 'privacy', fi: 'tietosuoja' },
	siteMap: { en: 'site-map', fi: 'sivukartta' },
} as const satisfies Record<string, { en: string; fi: string }>;

export type RouteKey = keyof typeof routes;

/** The menu item a sub-page belongs under. */
export const parentOf: Partial<Record<RouteKey, RouteKey>> = {
	intelligence: 'whatWeDo',
	night1: 'events',
	week2028: 'events',
};
