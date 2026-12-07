import type { Page } from './types';

/** A board member's portrait in `public/board/`. The pictures are made by `scripts/board-photos.py`, so that all are framed alike. */
const portrait = (file: string) => `/board/${file}.webp`;

export const about: { en: Page; fi: Page } = {
	en: {
		route: 'about',
		title: 'About – Arctic AI Association',
		description:
			'An independent, non-profit association founded in Oulu in October 2026. Why we exist, how we work, how we are funded and who is on the board.',
		sections: [
			{
				kind: 'hero',
				title: ['About', 'Arctic AI'],
				body: [
					{
						lead: 'Arctic AI Association ry is an independent, non-profit association, founded in Oulu in October 2026. We come from under the Northern Lights.',
					},
					'Starting from Northern Finland, we help the Nordics learn AI and use it responsibly, at work and in everyday life.',
				],
			},
			{
				kind: 'block',
				heading: 'Why we exist',
				body: [
					'We want basic AI skills to be a civic skill that everyone gets. We advance understanding, skills and research in AI, and its responsible, safe and ethical use.',
					'We are an association for people, not a cluster of large companies. When people gain, their companies gain. We are here for companies, older people, professionals, students, the public sector and even children: everyone who is interested in AI.',
					{ sub: 'Our vision' },
					{ quote: 'Under the Northern Lights, all AI people come together to learn, grow and enjoy.' },
				],
			},
			{
				kind: 'navy',
				heading: 'What AI literacy means',
				body: [{ lead: 'AI literacy is one of the main things we aim to teach. It has three parts.' }],
				ticks: [
					['Understand what AI is and is not.', 'Know roughly how it works, what it can do and what it cannot.'],
					['Use it well.', 'Choose the right tool for the task and know how to get a useful result.'],
					[
						'Stay critical of it.',
						'AI can be wrong and still sound sure. Check what it gives you, and make the decision yourself.',
					],
				],
			},
			{
				kind: 'block',
				heading: 'How we work',
				body: [
					{
						list: [
							['We help each other.', 'Come with a question, share what you have learned.'],
							['Open to everyone.', 'Beginners and professionals are equally welcome.'],
							['Neutral ground.', 'Partners get visibility, never our endorsement.'],
							['We do what we teach.', 'We use AI in our own work and share how.'],
							[
								'We work with others.',
								'We strive to build connections with the other AI networks and stakeholders in the region.',
							],
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'What we do not do',
				body: [
					{
						plain: true,
						list: [
							'We do not consult or recommend a commercial vendor.',
							'We never hand your contact details to a partner.',
							'We do not promise jobs, study credits or funding currently, these may change as the association grows.',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'How we are funded',
				body: [
					{
						cols: 2,
						list: [
							'Membership fees',
							'Partnerships and sponsorships',
							'Grants and public funding',
							'Event tickets',
							'Paid trainings',
							'Webstore products',
						],
					},
					'We do not seek profit. The income pays for our events, training and content, which we keep as open as possible.',
				],
			},
			{
				kind: 'board',
				id: 'board',
				heading: 'The board',
				people: [
					{ name: 'Elina Heikkinen', role: 'chair', photo: portrait('elina-heikkinen') },
					{ name: 'Janne Ikola', role: 'vice chair', photo: portrait('janne-ikola') },
					{ name: 'Satu Nikula', role: 'secretary', photo: portrait('satu-nikula') },
					{ name: 'Teuvo Virsu', role: 'treasurer', photo: portrait('teuvo-virsu') },
					{ name: 'Kari Vierimaa', photo: portrait('kari-vierimaa') },
					{ name: 'Pekka Salo', photo: portrait('pekka-salo') },
					{ name: 'Petteri Heikkinen', role: 'deputy member', photo: portrait('petteri-heikkinen') },
				],
			},
			{
				kind: 'block',
				quiet: true,
				heading: 'Association facts',
				body: [
					{
						plain: true,
						list: [
							'Arctic AI Association ry',
							'Business ID 3663885-8',
							'Founded in Oulu on 14 October 2026, registered on 20 October 2026',
						],
					},
					{ links: [{ label: 'Rules', to: 'rules' }] },
				],
			},
		],
	},
	fi: {
		route: 'about',
		title: 'Tietoa meistä – Arctic AI Association',
		description:
			'Riippumaton, voittoa tavoittelematon yhdistys, perustettu Oulussa lokakuussa 2026. Miksi olemme olemassa, miten toimimme, miten meidät rahoitetaan ja ketkä kuuluvat hallitukseen.',
		sections: [
			{
				kind: 'hero',
				title: ['Tietoa', 'Arctic AI:sta'],
				body: [
					{
						lead: 'Arctic AI Association ry on riippumaton, voittoa tavoittelematon yhdistys, joka on perustettu Oulussa lokakuussa 2026. Tulemme revontulten alta.',
					},
					'Alkaen Pohjois-Suomesta autamme Pohjoismaiden ihmisiä oppimaan tekoälyä ja käyttämään sitä vastuullisesti niin työssä kuin arjessa.',
				],
			},
			{
				kind: 'block',
				heading: 'Miksi olemme olemassa',
				body: [
					'Haluamme, että tekoälyn perustaidot ovat jokaisen kansalaistaito. Edistämme tekoälyyn liittyvää ymmärrystä, osaamista ja tutkimusta sekä sen vastuullista, turvallista ja eettistä käyttöä.',
					'Olemme yhdistys ihmisille, emme suuryritysten klusteri. Kun ihmiset hyötyvät, heidän yrityksensä hyötyvät. Olemme täällä yrityksille, ikäihmisille, ammattilaisille, opiskelijoille, julkiselle sektorille ja jopa lapsille: kaikille, jotka ovat kiinnostuneita tekoälystä.',
					{ sub: 'Visiomme' },
					{ quote: 'Revontulten alla kaikki tekoälyihmiset kokoontuvat oppimaan, kasvamaan ja viihtymään.' },
				],
			},
			{
				kind: 'navy',
				heading: 'Mitä tekoälylukutaito tarkoittaa',
				body: [{ lead: 'Tekoälylukutaito on yksi tärkeimmistä asioista, joita pyrimme opettamaan. Se koostuu kolmesta osasta.' }],
				ticks: [
					['Ymmärrä, mitä tekoäly on ja mitä se ei ole.', 'Tiedä pääpiirteissään, miten se toimii, mihin se pystyy ja mihin ei.'],
					['Käytä sitä hyvin.', 'Valitse oikea työkalu tehtävään ja osaa saada siitä hyödyllinen lopputulos.'],
					[
						'Säilytä kriittisyys sitä kohtaan.',
						'Tekoäly voi olla väärässä ja silti kuulostaa varmalta. Tarkista sen antamat tiedot ja tee päätös itse.',
					],
				],
			},
			{
				kind: 'block',
				heading: 'Miten toimimme',
				body: [
					{
						list: [
							['Autamme toisiamme.', 'Tule kysymyksen kanssa, jaa oppimasi.'],
							['Avoin kaikille.', 'Aloittelijat ja ammattilaiset ovat yhtä tervetulleita.'],
							['Puolueeton toimija.', 'Kumppanit saavat näkyvyyttä, eivät koskaan suositustamme.'],
							['Teemme, mitä opetamme.', 'Käytämme tekoälyä omassa työssämme ja kerromme, miten.'],
							[
								'Teemme yhteistyötä muiden kanssa.',
								'Pyrimme rakentamaan yhteyksiä alueen muihin tekoälyverkostoihin ja sidosryhmiin.',
							],
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Mitä emme tee',
				body: [
					{
						plain: true,
						list: [
							'Emme konsultoi emmekä suosittele kaupallisia toimittajia.',
							'Emme koskaan luovuta yhteystietojasi kumppaneille.',
							'Emme lupaa tällä hetkellä työpaikkoja, opintopisteitä tai rahoitusta – nämä voivat muuttua yhdistyksen kasvaessa.',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Miten meidät rahoitetaan',
				body: [
					{
						cols: 2,
						list: [
							'Jäsenmaksut',
							'Kumppanuudet ja sponsoroinnit',
							'Apurahat ja julkinen rahoitus',
							'Tapahtumaliput',
							'Maksulliset koulutukset',
							'Verkkokaupan tuotteet',
						],
					},
					'Emme tavoittele voittoa. Tuloilla katetaan tapahtumamme, koulutuksemme ja sisältömme, jotka pidämme mahdollisimman avoimina.',
				],
			},
			{
				kind: 'board',
				id: 'hallitus',
				heading: 'Hallitus',
				people: [
					{ name: 'Elina Heikkinen', role: 'puheenjohtaja', photo: portrait('elina-heikkinen') },
					{ name: 'Janne Ikola', role: 'varapuheenjohtaja', photo: portrait('janne-ikola') },
					{ name: 'Satu Nikula', role: 'sihteeri', photo: portrait('satu-nikula') },
					{ name: 'Teuvo Virsu', role: 'rahastonhoitaja', photo: portrait('teuvo-virsu') },
					{ name: 'Kari Vierimaa', photo: portrait('kari-vierimaa') },
					{ name: 'Pekka Salo', photo: portrait('pekka-salo') },
					{ name: 'Petteri Heikkinen', role: 'varajäsen', photo: portrait('petteri-heikkinen') },
				],
			},
			{
				kind: 'block',
				quiet: true,
				heading: 'Yhdistyksen tiedot',
				body: [
					{
						plain: true,
						list: ['Arctic AI Association ry', 'Y-tunnus 3663885-8', 'Perustettu Oulussa 14.10.2026, rekisteröity 20.10.2026'],
					},
					{ links: [{ label: 'Säännöt', to: 'rules' }] },
				],
			},
		],
	},
};
