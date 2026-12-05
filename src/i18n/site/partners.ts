import type { Page } from './types';

export const partners: { en: Page; fi: Page } = {
	en: {
		route: 'partners',
		title: 'Partners – Arctic AI Association',
		description:
			'Support Arctic AI for a year. Four partner levels in 2027, from support in kind to €5,000. Write to kumppanit@arcai.fi.',
		sections: [
			{
				kind: 'hero',
				title: ['Become', 'a partner'],
				body: [
					{ lead: 'A partner supports our work for a year and gets visibility in return.' },
					'We are looking for companies, venues and caterers, schools and universities, public sector bodies and regional developers, foundations and public funders, Nordic networks, media, and providers of tools and AI credits.',
				],
			},
			{
				kind: 'levels',
				id: 'levels',
				heading: 'Partner levels and prices 2027',
				names: ['Community partner', 'Node partner', 'Hub partner', 'Core partner'],
				rows: [
					{
						label: 'Price for 2027',
						values: ['Support in kind: a venue, catering, tools or work', '€500', '€2,000', '€5,000'],
					},
					{
						label: 'Logo',
						values: [
							'On the Partners page',
							'On the Partners page',
							'Also in the materials of our regular events',
							'The most visible place',
						],
					},
					{ label: 'Organisation membership', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
					/* The same title and last day as the green band on the Volunteer page. */
					{
						label: 'Founding Contributor title when you support us by 31 December 2027',
						values: ['Yes', 'Yes', 'Yes', 'Yes'],
					},
					{ label: 'Member prices at events', values: ['3 people', '10 people', '20 people', 'All staff'] },
					{ label: 'Give talk or demo a product', values: ['–', '–', 'One a year', 'One a year'] },
					{
						label: 'Partner story on our blog and an introduction on LinkedIn',
						values: ['–', '–', 'Yes', 'Yes'],
					},
					{ label: 'Early word on events and open partner slots', values: ['–', '–', 'Yes', 'Yes'] },
					{ label: 'Featured place in matchmaking, planned for 2027', values: ['–', '–', 'Yes', 'Yes'] },
					{
						label: "An Arctic AI Night event planned around the partner's AI theme",
						values: ['–', '–', '–', 'Once a year'],
					},
					{
						label: 'First right to partner packages for Arctic AI Week 2028 and other large events',
						values: ['–', '–', '–', 'Yes'],
					},
				],
				after: [
					'There are at most three Core partners.',
					'Every partner gets a yearly one-page summary of our partnership income and how it was used.',
				],
			},
			{
				kind: 'block',
				heading: 'What the benefits mean',
				body: [
					{ b: 'Talk or demo.', t: 'Given by your own person at one of our events. We approve the topic.' },
					{
						b: 'Arctic AI Night around your AI theme.',
						t: 'Open to everyone. You propose the theme, we build the programme together, and you can bring a speaker.',
					},
					{ b: 'Member prices.', t: 'Your contact person gets one code to share with your people.' },
				],
			},
			{
				kind: 'block',
				heading: 'Events have their own partners',
				body: [
					'The annual partnerships support our long-term work and our small events. Bigger events, such as Arctic AI Week 2028, have their own partners and sponsors. You can also sponsor a single event or a programme by contacting us at kumppanit@arcai.fi.',
					{
						links: [
							{ label: 'Arctic AI Week 2028', to: 'week2028' },
							{ label: 'Arctic Intelligence', to: 'intelligence' },
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Community partners',
				body: ['Our first community partners are Kohtaa.com and The56Lounge.', { logos: ['kohtaa', 'the56'] }],
			},
			{
				kind: 'block',
				heading: 'Not a partner, but connected?',
				body: [
					'An organisation, community or network with a public-benefit AI-related offering can link with us as an Alliance associate.',
					{ links: [{ label: 'Arctic AI Alliance', to: 'alliance' }] },
				],
			},
			{
				kind: 'block',
				heading: 'How we work with partners',
				body: [
					{
						list: [
							'A partner gets visibility, but not our endorsement.',
							'Talks at our events are content, not sales pitches.',
							'The contact details of our members are not open to partners.',
							'We work for people, and our partners get to help us with this goal; thus, partners have an equal say in our direction as our other members, no more.',
						],
					},
				],
			},
			{
				kind: 'navy',
				heading: 'Interested? Email us:',
				email: 'kumppanit@arcai.fi',
			},
		],
	},
	fi: {
		route: 'partners',
		title: 'Kumppanit – Arctic AI Association',
		description:
			'Tukekaa Arctic AI:ta vuoden ajan. Neljä kumppanitasoa vuonna 2027, ei-rahallisesta tuesta 5 000 euroon. Kirjoittakaa osoitteeseen kumppanit@arcai.fi.',
		sections: [
			{
				kind: 'hero',
				title: ['Ryhdy', 'kumppaniksi'],
				body: [
					{ lead: 'Kumppani tukee toimintaamme vuoden ajan ja saa vastineeksi näkyvyyttä.' },
					'Etsimme yrityksiä, tapahtumatiloja ja pitopalveluita, kouluja ja korkeakouluja, julkisen sektorin toimijoita ja aluekehittäjiä, säätiöitä ja julkisia rahoittajia, pohjoismaisia verkostoja, medioita sekä työkalujen ja tekoälykrediittien tarjoajia.',
				],
			},
			{
				kind: 'levels',
				id: 'tasot',
				heading: 'Kumppanitasot ja hinnat 2027',
				names: ['Yhteisökumppani', 'Node-kumppani', 'Hub-kumppani', 'Core-kumppani'],
				rows: [
					{
						label: 'Hinta vuodelle 2027',
						/* "Support in kind": given as something other than money. */
						values: ['Ei-rahallinen tuki: tila, tarjoilut, työkalut tai työpanos', '500 €', '2 000 €', '5 000 €'],
					},
					{
						label: 'Logo',
						values: [
							'Kumppanit-sivulla',
							'Kumppanit-sivulla',
							'Myös säännöllisten tapahtumiemme materiaaleissa',
							'Näkyvin paikka',
						],
					},
					{ label: 'Organisaatiojäsenyys', values: ['Kyllä', 'Kyllä', 'Kyllä', 'Kyllä'] },
					/* The title "Founding Contributor" stays in English on the Finnish pages.
					   \u2060 (word joiner) keeps the hyphen on the same line as "titteli". */
					{
						label: 'Founding Contributor -\u2060titteli, kun tuette yhdistystä 31.12.2027 mennessä',
						values: ['Kyllä', 'Kyllä', 'Kyllä', 'Kyllä'],
					},
					{ label: 'Jäsenhinnat tapahtumiin', values: ['3 henkilöä', '10 henkilöä', '20 henkilöä', 'Koko henkilöstö'] },
					{ label: 'Puheenvuoro tai tuotedemo', values: ['–', '–', 'Yksi vuodessa', 'Yksi vuodessa'] },
					{
						label: 'Kumppanitarina blogissamme ja esittely LinkedInissä',
						values: ['–', '–', 'Kyllä', 'Kyllä'],
					},
					{ label: 'Ennakkotieto tapahtumista ja avoimista kumppanipaikoista', values: ['–', '–', 'Kyllä', 'Kyllä'] },
					{ label: 'Korostettu näkyvyys matchmakingissä, suunnitteilla vuodelle 2027', values: ['–', '–', 'Kyllä', 'Kyllä'] },
					{
						label: 'Arctic AI Night -tapahtuma suunniteltuna kumppanin tekoälyteeman ympärille',
						values: ['–', '–', '–', 'Kerran vuodessa'],
					},
					{
						label: 'Etuoikeus Arctic AI Week 2028:n ja muiden suurten tapahtumien kumppanipaketteihin',
						values: ['–', '–', '–', 'Kyllä'],
					},
				],
				after: [
					'Core-kumppaneita voi olla enintään kolme.',
					'Jokainen kumppani saa vuosittaisen yksisivuisen yhteenvedon kumppanuustuloistamme ja niiden käytöstä.',
				],
			},
			{
				kind: 'block',
				heading: 'Mitä edut tarkoittavat',
				body: [
					{ b: 'Puheenvuoro tai demo.', t: 'Oman henkilönne pitämä esitys yhdessä tapahtumistamme. Hyväksymme aiheen etukäteen.' },
					{
						b: 'Arctic AI Night tekoälyteemanne ympärillä.',
						t: 'Avoin kaikille. Te ehdotatte teeman, rakennamme ohjelman yhdessä, ja voitte tuoda oman puhujan.',
					},
					{ b: 'Jäsenhinnat.', t: 'Yhteyshenkilönne saa yhden koodin jaettavaksi henkilöstöllenne.' },
				],
			},
			{
				kind: 'block',
				heading: 'Tapahtumilla on omat kumppaninsa',
				body: [
					'Vuosikumppanuudet tukevat pitkäjänteistä työtämme ja pienempiä tapahtumiamme. Suuremmilla tapahtumilla, kuten Arctic AI Week 2028:lla, on omat kumppaninsa ja sponsorinsa. Voitte sponsoroida myös yksittäistä tapahtumaa tai ohjelmaa ottamalla yhteyttä osoitteeseen kumppanit@arcai.fi.',
					{
						links: [
							{ label: 'Arctic AI Week 2028', to: 'week2028' },
							{ label: 'Arktista Älyä', to: 'intelligence' },
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Yhteisökumppanit',
				body: ['Ensimmäiset yhteisökumppanimme ovat Kohtaa.com ja The56Lounge.', { logos: ['kohtaa', 'the56'] }],
			},
			{
				kind: 'block',
				heading: 'Ei kumppani, mutta mukana verkostossa?',
				body: [
					'Organisaatio, yhteisö tai verkosto, jolla on yleishyödyllistä tekoälyyn liittyvää tarjontaa, voi liittyä mukaamme allianssijäsenenä.',
					{ links: [{ label: 'Arctic AI Alliance', to: 'alliance' }] },
				],
			},
			{
				kind: 'block',
				heading: 'Miten toimimme kumppaneiden kanssa',
				body: [
					{
						list: [
							'Kumppani saa näkyvyyttä, mutta ei suositustamme.',
							'Puheenvuorot tapahtumissamme ovat asiaa, eivät myyntipuheita.',
							'Jäsentemme yhteystiedot eivät ole avoimia kumppaneille.',
							'Työskentelemme ihmisten hyväksi, ja kumppanimme pääsevät auttamaan meitä tässä tavoitteessa; kumppaneilla on siis yhtäläinen sananvalta toimintaamme kuin muillakin jäsenillämme, ei enempää.',
						],
					},
				],
			},
			{
				kind: 'navy',
				heading: 'Kiinnostuitteko? Lähettäkää meille sähköpostia:',
				email: 'kumppanit@arcai.fi',
			},
		],
	},
};
