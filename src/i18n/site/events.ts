import { forms, whatsapp, whatsappFi } from './links';
import type { DateBlock, Link, Page } from './types';

const night1Date: DateBlock = { day: '27', month: 'Jan 2027', iso: '2027-01-27' };
const ticket: Link = { label: 'Get your ticket', href: forms.en.night1Tickets };
const interested: Link = { label: 'Tell us you are interested', href: forms.en.week2028 };
/* The date box shows the day and a short month, as on the English pages: 27 / tammi 2027. */
const night1DateFi: DateBlock = { day: '27', month: 'tammi 2027', iso: '2027-01-27' };
const ticketFi: Link = { label: 'Hanki lippusi', href: forms.fi.night1Tickets };
const interestedFi: Link = { label: 'Kerro kiinnostuksestasi', href: forms.fi.week2028 };

export const events: { en: Page; fi: Page } = {
	en: {
		route: 'events',
		title: 'Events – Arctic AI Association',
		description:
			'Arctic AI Night, the monthly AI-Lounge and AI lunches. Coming up: AI-Lounge on 20 January and Arctic AI Night #1 on 27 January 2027.',
		sections: [
			{
				kind: 'hero',
				title: ['Events'],
				body: [
					{
						lead: 'We hold regular meetups, evenings with talks, and are planning bigger events. Most of them are open to everyone.',
					},
				],
			},
			{
				kind: 'cards',
				cards: [
					{
						title: 'Arctic AI Night #1 – First Light',
						status: 'starting',
						date: night1Date,
						text: [
							'Wed 27 January 2027, 17:30–21:00, The56Lounge. Talks and networking.',
							'Arctic AI Night is our series of open events. Each one gets a number and a theme.',
						],
						link: { label: 'Programme and tickets', to: 'night1' },
					},
					{
						title: 'Arctic AI Week 2028',
						status: 'blueprint',
						text: [
							'A week of events in Oulu and around the Nordics in spring 2028. We are looking for people and organisations to build it with us.',
						],
						link: { label: 'Arctic AI Week 2028', to: 'week2028' },
					},
				],
			},
			{
				kind: 'split',
				heading: 'Regular meetups',
				blocks: [
					{
						heading: 'AI-Lounge',
						id: 'ai-lounge',
						body: [
							"An open evening on the second-to-last Wednesday of every month, at 19:00 at Hemingway's Oulu. The first one is on Wed 20 January 2027. Around holidays the day can change.",
							'Open to everyone and free. There is always someone from Arctic AI to talk to.',
						],
					},
					{
						heading: 'AI lunch',
						id: 'ai-lunch',
						body: [
							'We meet over lunch and talk about AI. Open to everyone. Pay for your own lunch.',
							'The dates are agreed in our WhatsApp community.',
							{ links: [whatsapp] },
						],
					},
				],
			},
			{
				kind: 'block',
				id: 'tickets',
				heading: 'Tickets and member prices',
				body: [
					"Members get a member price at events that have tickets. Tickets come through Holvi, and the link is on the event's own page.",
					'If your organisation is a member or a Node, Hub or Core partner, your contact person has a code that gives you the member prices.',
					{
						links: [
							{ label: 'Membership', to: 'membership' },
							{ label: 'Partners', to: 'partners' },
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Later in 2027',
				body: ['We are planning an event for spring or autumn 2027. It will appear on this page when it is set.'],
			},
		],
	},
	fi: {
		route: 'events',
		title: 'Tapahtumat – Arctic AI Association',
		description:
			'Arctic AI Night, kuukausittainen AI-Lounge ja AI-lounaat. Tulossa: AI-Lounge 20. tammikuuta ja Arctic AI Night #1 27. tammikuuta 2027.',
		sections: [
			{
				kind: 'hero',
				title: ['Tapahtumat'],
				body: [
					{
						lead: 'Järjestämme säännöllisiä tapaamisia ja puheenvuoroiltoja sekä suunnittelemme suurempia tapahtumia. Suurin osa niistä on avoimia kaikille.',
					},
				],
			},
			{
				kind: 'cards',
				cards: [
					{
						title: 'Arctic AI Night #1 – First Light',
						status: 'starting',
						date: night1DateFi,
						text: [
							'Ke 27. tammikuuta 2027, klo 17.30–21.00, The56Lounge. Puheenvuoroja ja verkostoitumista.',
							'Arctic AI Night on avointen tapahtumiemme sarja. Jokainen tapahtuma saa oman numeron ja teeman.',
						],
						link: { label: 'Ohjelma ja liput', to: 'night1' },
					},
					{
						title: 'Arctic AI Week 2028',
						status: 'blueprint',
						text: [
							'Viikon mittainen tapahtumakokonaisuus Oulussa ja eri puolilla Pohjoismaita keväällä 2028. Etsimme ihmisiä ja organisaatioita rakentamaan sitä kanssamme.',
						],
						link: { label: 'Arctic AI Week 2028', to: 'week2028' },
					},
				],
			},
			{
				kind: 'split',
				heading: 'Säännölliset tapaamiset',
				blocks: [
					{
						heading: 'AI-Lounge',
						id: 'ai-lounge',
						body: [
							"Avoin ilta joka kuukauden toiseksi viimeisenä keskiviikkona klo 19.00 Hemingway's Oulussa. Ensimmäinen järjestetään ke 20. tammikuuta 2027. Juhlapyhien aikaan päivä voi muuttua.",
							'Avoin kaikille ja maksuton. Paikalla on aina joku Arctic AI:lta juttelemassa.',
						],
					},
					{
						heading: 'AI-lounas',
						id: 'ai-lounas',
						body: [
							'Tapaamme lounaan merkeissä ja keskustelemme tekoälystä. Avoin kaikille. Jokainen maksaa oman lounaansa.',
							'Ajankohdat sovitaan WhatsApp-yhteisössämme.',
							{ links: [whatsappFi] },
						],
					},
				],
			},
			{
				kind: 'block',
				id: 'liput',
				heading: 'Liput ja jäsenhinnat',
				body: [
					'Jäsenet saavat jäsenhinnan maksullisiin tapahtumiin. Liput myydään Holvin kautta, ja linkki löytyy kunkin tapahtuman omalta sivulta.',
					'Jos organisaatiosi on jäsen tai Node-, Hub- tai Core-kumppani, organisaatiosi yhteyshenkilöllä on koodi, jolla saat jäsenhinnat.',
					{
						links: [
							{ label: 'Jäsenyys', to: 'membership' },
							{ label: 'Kumppanit', to: 'partners' },
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Myöhemmin vuonna 2027',
				body: ['Suunnittelemme tapahtumaa keväälle tai syksylle 2027. Se lisätään tälle sivulle, kun ajankohta on lyöty lukkoon.'],
			},
		],
	},
};

export const night1: { en: Page; fi: Page } = {
	en: {
		route: 'night1',
		title: 'Arctic AI Night #1 – First Light, 27 January 2027',
		description:
			'An evening of talks and networking at The56Lounge on Wed 27 January 2027, 17:30–21:00. Free for members, €10 for others.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Night #1'],
				sub: 'First Light',
				label: 'Arctic AI Night #1 – First Light',
				body: [{ lead: 'Our first open event: an evening of talks and networking.' }],
				date: night1Date,
				facts: ['Wed 27 January 2027, 17:30–21:00', 'The56Lounge', 'Free for members, €10 for others'],
				after: ['Everyone needs a ticket, members too. Tickets come through Holvi.'],
				actions: [ticket],
				links: [
					{ label: "Member prices for an organisation's people", to: 'events', hash: 'tickets' },
					{ label: 'Become a member', to: 'membership' },
				],
			},
			{
				kind: 'schedule',
				heading: 'Programme',
				rows: [
					{ time: '17:30', text: 'Doors open, networking' },
					{
						time: '18:00',
						who: 'Karoliina Kemppainen',
						whoHref: 'https://www.linkedin.com/in/karoliinakemppainen/',
						text: ', Traficom',
						talk: {
							title: 'Securing the Age of AI: Models, Safety and Sovereignty',
							about:
								'As AI becomes a critical part of our digital infrastructure, ensuring its security, safety and sovereignty is increasingly important. This talk explores security challenges in AI models, emerging threats to AI systems, and the strategic importance of maintaining control, trust and independence in the AI ecosystem.',
							spoken: 'fi',
							slides: 'en',
						},
					},
					{
						time: '18:30',
						who: 'Sirkku Tahvanainen',
						whoHref: 'https://www.linkedin.com/in/sirkku-tahvanainen-735588113/',
						text: '',
						talk: {
							title: 'AI Education in Finnish Schools',
							about:
								'This talk introduces Generation AI, a research project that explores how to teach students about AI’s possibilities, risks and impact on society. The project conducts research and develops free educational apps and learning materials. During the talk, we’ll try out some of the apps together.',
							spoken: 'en',
							slides: 'en',
						},
					},
					{ time: '18:50', text: 'Short break' },
					{
						time: '19:00',
						who: 'Janne Ikola',
						whoHref: 'https://www.linkedin.com/in/janneikola/',
						text: ', Verstos',
						talk: {
							title: 'Programmable Organization',
							about:
								"In this talk, Janne explains how a programmable organization leverages AI through a company's shared knowledge base as well as team- and task-specific skill files. When skill files are developed collaboratively and lessons learned from projects are stored in a shared memory used by AI, organizational learning accelerates and accumulated expertise is immediately available for the next contributors and projects.",
							spoken: 'fi',
							slides: 'en',
						},
					},
					{ time: '19:45', text: 'Short break' },
					{ time: '20:00', who: 'To be confirmed', text: '' },
					{ time: '20:30', text: 'Networking' },
					{ time: '21:00', text: 'The evening ends' },
				],
				talkTags: {
					spoken: { label: 'Talk', tip: { fi: 'The talk is given in Finnish', en: 'The talk is given in English' } },
					slides: { label: 'Slides', tip: { fi: 'The slides are in Finnish', en: 'The slides are in English' } },
				},
				button: ticket,
				networking: 'Networking by',
			},
			{
				kind: 'block',
				heading: 'Venue',
				body: ['The evening is held at The56Lounge, our community partner.', 'Isokatu 56, Oulu', { logos: ['the56'] }],
			},
			{
				kind: 'block',
				heading: 'What comes next',
				body: [
					"The AI-Lounge meets every month at Hemingway's Oulu. The next Arctic AI Night is announced on the Events page.",
					{
						links: [
							{ label: 'AI-Lounge', to: 'events', hash: 'ai-lounge' },
							{ label: 'All events', to: 'events' },
						],
					},
				],
			},
		],
	},
	fi: {
		route: 'night1',
		title: 'Arctic AI Night #1 – First Light, 27. tammikuuta 2027',
		description:
			'Puheenvuorojen ja verkostoitumisen ilta The56Loungessa ke 27. tammikuuta 2027 klo 17.30–21.00. Jäsenille maksuton, muille 10 €.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Night #1'],
				sub: 'First Light',
				label: 'Arctic AI Night #1 – First Light',
				titleLang: 'en',
				body: [{ lead: 'Ensimmäinen avoin tapahtumamme: ilta täynnä puheenvuoroja ja verkostoitumista.' }],
				date: night1DateFi,
				facts: ['Ke 27. tammikuuta 2027, klo 17.30–21.00', 'The56Lounge', 'Jäsenille maksuton, muille 10 €'],
				after: ['Jokainen tarvitsee lipun, myös jäsenet. Liput hankitaan Holvin kautta.'],
				actions: [ticketFi],
				links: [
					{ label: 'Jäsenhinnat organisaation henkilöstölle', to: 'events', hash: 'liput' },
					{ label: 'Liity jäseneksi', to: 'membership' },
				],
			},
			{
				kind: 'schedule',
				heading: 'Ohjelma',
				rows: [
					{ time: '17.30', text: 'Ovet aukeavat, verkostoitumista' },
					{
						time: '18.00',
						who: 'Karoliina Kemppainen',
						whoHref: 'https://www.linkedin.com/in/karoliinakemppainen/',
						text: ', Traficom',
						talk: {
							title: 'Tekoälyn aikakauden turvaaminen: mallit, turvallisuus ja suvereniteetti',
							about:
								'Tekoälystä on tulossa kriittinen osa digitaalista infrastruktuuriamme, minkä vuoksi sen tietoturvan, turvallisuuden ja suvereniteetin varmistaminen on yhä tärkeämpää. Puheenvuorossa käsitellään tekoälymallien tietoturvahaasteita, tekoälyjärjestelmiin kohdistuvia uusia uhkia sekä hallinnan, luottamuksen ja riippumattomuuden ylläpitämisen strategista merkitystä tekoälyekosysteemissä.',
							spoken: 'fi',
							slides: 'en',
						},
					},
					{
						time: '18.30',
						who: 'Sirkku Tahvanainen',
						whoHref: 'https://www.linkedin.com/in/sirkku-tahvanainen-735588113/',
						text: '',
						talk: {
							title: 'Tekoälykasvatus suomalaisissa kouluissa',
							about:
								'Puheenvuorossa esitellään Generation AI -tutkimushanke, jossa tutkitaan, miten oppilaille voidaan opettaa tekoälyn mahdollisuuksia, riskejä ja yhteiskunnallisia vaikutuksia. Hanke tekee tutkimusta sekä kehittää maksuttomia opetussovelluksia ja oppimateriaaleja. Puheenvuoron aikana kokeilemme muutamia sovelluksia yhdessä.',
							spoken: 'en',
							slides: 'en',
						},
					},
					{ time: '18.50', text: 'Lyhyt tauko' },
					{
						time: '19.00',
						who: 'Janne Ikola',
						whoHref: 'https://www.linkedin.com/in/janneikola/',
						text: ', Verstos',
						talk: {
							title: 'Ohjelmoitava organisaatio',
							about:
								'Puheenvuorossa Janne avaa, miten ohjelmoitava organisaatio hyödyntää tekoälyä yrityksen yhteisen tietopohjan sekä tiimi- ja tehtäväkohtaisten taitotiedostojen avulla. Kun taitotiedostoja kehitetään yhdessä ja projektien opit tallentuvat tekoälyn käyttämään yhteiseen muistiin, organisaation oppiminen nopeutuu ja kertynyt osaaminen on heti seuraavien tekijöiden ja projektien käytettävissä.',
							spoken: 'fi',
							slides: 'en',
						},
					},
					{ time: '19.45', text: 'Lyhyt tauko' },
					{ time: '20.00', who: 'Vahvistetaan myöhemmin', text: '' },
					{ time: '20.30', text: 'Verkostoitumista' },
					{ time: '21.00', text: 'Ilta päättyy' },
				],
				talkTags: {
					spoken: { label: 'Puhe', tip: { fi: 'Puheenvuoro pidetään suomeksi', en: 'Puheenvuoro pidetään englanniksi' } },
					slides: { label: 'Kalvot', tip: { fi: 'Kalvot ovat suomeksi', en: 'Kalvot ovat englanniksi' } },
				},
				button: ticketFi,
				networking: 'Verkostoitumisen mahdollistaa',
			},
			{
				kind: 'block',
				heading: 'Tapahtumapaikka',
				body: ['Ilta järjestetään yhteisökumppanimme The56Loungen tiloissa.', 'Isokatu 56, Oulu', { logos: ['the56'] }],
			},
			{
				kind: 'block',
				heading: 'Mitä seuraavaksi',
				body: [
					"AI-Lounge kokoontuu joka kuukausi Hemingway's Oulussa. Seuraava Arctic AI Night julkaistaan Tapahtumat-sivulla.",
					{
						links: [
							{ label: 'AI-Lounge', to: 'events', hash: 'ai-lounge' },
							{ label: 'Kaikki tapahtumat', to: 'events' },
						],
					},
				],
			},
		],
	},
};

export const week2028: { en: Page; fi: Page } = {
	en: {
		route: 'week2028',
		title: 'Arctic AI Week 2028 – Arctic AI Association',
		description:
			'Our dream is to organise the largest AI event in the Nordic countries: a week of events in Oulu and around the Nordics in spring 2028. Tell us if you want to build it.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Week 2028'],
				status: 'blueprint',
				body: [
					{
						lead: 'Our dream is to organise the largest AI event in the Nordics: a week of events in Oulu and partner cities around the Nordics in spring 2028.',
					},
					'We are looking for the people and organisations who would wish to build it with us!',
				],
				actions: [interested],
			},
			{
				kind: 'figure',
				figure: 'week',
				heading: 'What the week looks like',
				alt: 'The week as a timeline. Partner events on the first days, the large event with the hackathon at the end.',
				/* The three words inside the figure. */
				labels: ['Partner events', 'Arctic AI Oulu Main Expo', 'Hackathon'],
				body: [
					'Partner events run through the week. The week ends in a large event over several days at a large venue in Oulu, with a hackathon.',
					'It is for companies, professionals and the general public; everyone interested to learn about AI or building with it.',
				],
			},
			{
				kind: 'block',
				heading: 'Ideas on the table',
				body: [
					{
						list: [
							'A big hackathon with a partner challenges and a public challenge: how do we bring AI closer to young people and older people?',
							'Program also for non-technical people, with every session marked by Aurora-score expressing the technical level (Glow -> Arc -> Corona -> Solar Storm)',
							'A company expo with an AI talent and recruiting theme',
							'Walk-in teaching sessions, panels and talks',
							'Workshops for children',
							'A lighter evening programme',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Where we are with the planning',
				body: [
					'We only have a blueprint. The final decision is made when enough organisers, funders and sponsors are on board. We aim at spring 2028; the exact dates and the venue are not set.',
				],
			},
			{
				kind: 'block',
				heading: 'Ways to take part',
				body: [
					'An organisation can bring:',
					{
						list: [
							'Its own event or programme to the week',
							'A stand at the large event',
							'Funding',
							'Work, services or a discount in kind',
							'An offer for the visitors',
							'A hackathon challenge with prize offering',
						],
					},
					'Our annual Core partners have the priority right to the event partner packages.',
					{ links: [{ label: 'Annual partner levels', to: 'partners', hash: 'levels' }] },
					'Making the week happen takes a big crew of volunteers. Roles related to Arctic AI Week 2028 are already opening now.',
					{ links: [{ label: 'Volunteer with us', to: 'volunteer' }] },
				],
			},
			{
				kind: 'navy',
				heading: 'Tell us you are interested',
				body: [
					{
						mail: [
							'Fill in our interest form or contact',
							'puheenjohtaja@arcai.fi',
							', and we will get back to you!',
						],
						big: true,
					},
				],
				actions: [interested],
			},
		],
	},
	fi: {
		route: 'week2028',
		title: 'Arctic AI Week 2028 – Arctic AI Association',
		description:
			'Unelmamme on järjestää Pohjoismaiden suurin tekoälytapahtuma: viikon mittainen tapahtumakokonaisuus Oulussa ja eri puolilla Pohjoismaita keväällä 2028. Kerro meille, jos haluat olla mukana rakentamassa sitä.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Week 2028'],
				titleLang: 'en',
				status: 'blueprint',
				body: [
					{
						lead: 'Unelmamme on järjestää Pohjoismaiden suurin tekoälytapahtuma: viikon mittainen tapahtumakokonaisuus Oulussa ja kumppanikaupungeissa eri puolilla Pohjoismaita keväällä 2028.',
					},
					'Etsimme ihmisiä ja organisaatioita, jotka haluaisivat rakentaa sitä kanssamme!',
				],
				actions: [interestedFi],
			},
			{
				kind: 'figure',
				figure: 'week',
				heading: 'Miltä viikko näyttää',
				alt: 'Viikko aikajanana. Kumppanitapahtumat ensimmäisinä päivinä, suurtapahtuma ja hackathon viikon lopussa.',
				/* The three words inside the figure. */
				labels: ['Kumppanitapahtumat', 'Arctic AI Oulu Main Expo', 'Hackathon'],
				body: [
					'Kumppanitapahtumat pyörivät läpi viikon. Viikko huipentuu useamman päivän mittaiseen suurtapahtumaan suuressa tapahtumapaikassa Oulussa, johon sisältyy myös hackathon.',
					'Tapahtuma on tarkoitettu yrityksille, ammattilaisille ja suurelle yleisölle – kaikille, jotka ovat kiinnostuneita oppimaan tekoälystä tai rakentamaan sen avulla.',
				],
			},
			{
				kind: 'block',
				heading: 'Esillä olevia ideoita',
				body: [
					{
						list: [
							'Suuri hackathon, jossa on kumppanihaasteita sekä julkinen haaste: miten tuomme tekoälyn lähemmäs nuoria ja ikäihmisiä?',
							'Ohjelmaa myös ei-teknisille osallistujille – jokainen puheenvuoro ja sessio on merkitty teknistä tasoa kuvaavalla Aurora-scorella (Glow -> Arc -> Corona -> Solar Storm)',
							'Yritysmessut tekoälyosaajien ja rekrytoinnin teemalla',
							'Matalan kynnyksen walk-in-opetustuokioita, paneeleja ja puheenvuoroja',
							'Työpajoja lapsille',
							'Kevyempää iltaohjelmaa',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Suunnittelun tilanne',
				body: [
					/* "Luonnos" is the status label of this page (Blueprint). */
					'Meillä on vasta luonnos. Lopullinen päätös tehdään, kun mukana on riittävästi järjestäjiä, rahoittajia ja sponsoreita. Tähtäämme kevääseen 2028; tarkkoja päivämääriä ja tapahtumapaikkaa ei ole vielä lyöty lukkoon.',
				],
			},
			{
				kind: 'block',
				heading: 'Tapoja osallistua',
				body: [
					'Organisaatio voi tuoda mukaan:',
					{
						list: [
							'Oman tapahtuman tai ohjelmanumeron viikolle',
							'Messuosaston suurtapahtumaan',
							'Rahoitusta',
							'Työpanosta, palveluita tai alennuksia ei-rahallisena tukena',
							'Tarjouksen kävijöille',
							'Hackathon-haasteen palkintoineen',
						],
					},
					'Vuotuisilla Core-kumppaneillamme on etuoikeus tapahtuman kumppanipaketteihin.',
					{ links: [{ label: 'Vuotuiset kumppanitasot', to: 'partners', hash: 'tasot' }] },
					'Viikon toteuttaminen vaatii suuren joukon vapaaehtoisia. Arctic AI Week 2028:aan liittyviä rooleja avataan jo nyt.',
					{ links: [{ label: 'Tule vapaaehtoiseksi', to: 'volunteer' }] },
				],
			},
			{
				kind: 'navy',
				heading: 'Kerro kiinnostuksestasi',
				body: [
					{
						mail: [
							'Täytä kiinnostuslomakkeemme tai ota yhteyttä osoitteeseen',
							'puheenjohtaja@arcai.fi',
							', niin palaamme asiaan!',
						],
						big: true,
					},
				],
				actions: [interestedFi],
			},
		],
	},
};
