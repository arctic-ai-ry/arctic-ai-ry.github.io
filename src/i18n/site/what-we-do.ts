import { discord, discordFi, forms, whatsapp, whatsappFi } from './links';
import type { Page } from './types';

export const whatWeDo: { en: Page; fi: Page } = {
	en: {
		route: 'whatWeDo',
		title: 'What we do – Arctic AI Association',
		description:
			'Meetups, open evenings, an online community and a training programme in preparation. See what is running, starting and planned.',
		sections: [
			{
				kind: 'hero',
				title: ['What we do'],
				body: [
					{
						lead: 'We bring people together to learn about AI: at meetups and open evenings, in our online community, and in a training programme we are preparing. AI literacy is one of the main things we aim to teach.',
					},
					'Every activity has a label:',
					{
						legend: [
							['running', 'you can take part now.'],
							['starting', 'about to begin.'],
							['prep', 'we are working on it.'],
							['planned', 'we intend to do it in 2027.'],
							['blueprint', 'an idea on paper, not decided yet.'],
						],
					},
				],
			},
			{
				kind: 'cards',
				status: 'running',
				cards: [
					{
						title: 'AI lunch',
						text: ['We meet over lunch and talk about AI. Open to everyone.'],
						link: { label: 'About the AI lunch', to: 'events', hash: 'ai-lunch' },
					},
					{
						title: 'Discord and WhatsApp community',
						text: [
							'Ask, share what you are trying and hear what others are doing. Anyone can join straight away, without membership. Discord has Finnish and English channels. The WhatsApp community is one group, mainly in Finnish.',
						],
						links: [discord, whatsapp],
					},
					{
						title: 'Blog',
						text: ['Our blog about AI, written cooperatively.'],
						link: { label: 'Blog', to: 'blog' },
					},
				],
			},
			{
				kind: 'rows',
				status: 'starting',
				items: [
					{
						title: 'AI-Lounge',
						text: ["An open evening once a month at Hemingway's Oulu, from Wed 20 January 2027."],
						link: { label: 'About the AI-Lounge', to: 'events', hash: 'ai-lounge' },
					},
					{
						title: 'Arctic AI Night',
						text: ['A series of open events with talks and networking. The first one is on Wed 27 January 2027.'],
						link: { label: 'Arctic AI Night #1 – First Light', to: 'night1' },
					},
					{
						title: 'Arctic Intelligence pre-survey',
						text: ['The pre-survey for our training programme opens in January 2027.'],
						link: { label: 'Arctic Intelligence', to: 'intelligence' },
					},
					{
						title: 'AI tips and resources',
						text: ['A collection of AI tips and good resources, opening on our GitHub.'],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Planned for 2027',
				body: [
					{ status: 'planned' },
					{
						list: [
							'Hands-on workshops and expert talks',
							'A hackathon',
							'Public evenings',
							'Arctic Intelligence pilot workshops',
							'Local groups in other towns',
							'Events for members only',
							'Tailored joint trainings for member organisations',
							'Matchmaking for members, partners and Alliance associates',
							"Members' AI services: a listing of the AI services that our company and organisation members and partners sell",
							'AI resources and free online material',
						],
					},
				],
			},
			{
				kind: 'cols',
				heading: 'What we are building',
				items: [
					{
						title: 'Arctic Intelligence',
						status: 'prep',
						text: ['A training programme for the people who teach and guide others.'],
						link: { label: 'Arctic Intelligence', to: 'intelligence' },
					},
					{
						title: 'Arctic AI Week 2028',
						status: 'blueprint',
						text: ['A week of events in Oulu and around the Nordics in spring 2028.'],
						link: { label: 'Arctic AI Week 2028', to: 'week2028' },
					},
					{
						title: 'Arctic AI Alliance',
						status: 'starting',
						text: ['Organisations, communities and networks linked with us and with each other.'],
						link: { label: 'Arctic AI Alliance', to: 'alliance' },
					},
				],
			},
			{
				/* Shown only while the survey is open: take `hidden` away and give the survey's address in links.ts. */
				kind: 'green',
				hidden: true,
				heading: 'Arctic AI Pulse',
				body: [
					'Our anonymous survey for everyone: tell us what you need and where AI gets difficult. We will do our best to collect data, help where we can, and convey the message to our Alliance and the decision-makers to make things better!',
					{ links: [{ label: 'Answer the survey', href: forms.en.pulse }] },
				],
			},
		],
	},
	fi: {
		route: 'whatWeDo',
		title: 'Mitä teemme – Arctic AI Association',
		description:
			'Tapaamisia, avoimia iltoja, verkkoyhteisö ja valmisteilla oleva koulutusohjelma. Katso, mikä on käynnissä, alkamassa ja suunnitteilla.',
		sections: [
			{
				kind: 'hero',
				title: ['Mitä teemme'],
				body: [
					{
						lead: 'Tuomme ihmisiä yhteen oppimaan tekoälystä: tapaamisissa ja avoimissa illoissa, verkkoyhteisössämme sekä valmisteilla olevassa koulutusohjelmassa. Tekoälylukutaito on yksi tärkeimmistä asioista, joita pyrimme opettamaan.',
					},
					'Jokaisella toimintamuodolla on tilamerkintä:',
					{
						legend: [
							['running', 'voit osallistua nyt.'],
							['starting', 'alkaa pian.'],
							['prep', 'työstämme tätä parhaillaan.'],
							['planned', 'aiomme toteuttaa tämän vuonna 2027.'],
							['blueprint', 'idea paperilla, ei vielä päätetty.'],
						],
					},
				],
			},
			{
				kind: 'cards',
				status: 'running',
				cards: [
					{
						title: 'AI-lounas',
						text: ['Tapaamme lounaan merkeissä ja keskustelemme tekoälystä. Avoin kaikille.'],
						link: { label: 'Lue lisää AI-lounaasta', to: 'events', hash: 'ai-lounas' },
					},
					{
						title: 'Discord ja WhatsApp-yhteisö',
						text: [
							'Kysy, jaa mitä kokeilet ja kuule, mitä muut tekevät. Kuka tahansa voi liittyä heti ilman jäsenyyttä. Discordissa on suomen- ja englanninkielisiä kanavia. WhatsApp-yhteisö on yksi ryhmä, pääosin suomeksi.',
						],
						links: [discordFi, whatsappFi],
					},
					{
						title: 'Blogi',
						text: ['Yhdessä kirjoitettu blogimme tekoälystä.'],
						link: { label: 'Blogi', to: 'blog' },
					},
				],
			},
			{
				kind: 'rows',
				status: 'starting',
				items: [
					{
						title: 'AI-Lounge',
						text: ["Avoin ilta kerran kuukaudessa Hemingway's Oulussa, alkaen ke 20. tammikuuta 2027."],
						link: { label: 'Lue lisää AI-Loungesta', to: 'events', hash: 'ai-lounge' },
					},
					{
						title: 'Arctic AI Night',
						text: [
							'Sarja avoimia tapahtumia, joissa on puheenvuoroja ja verkostoitumista. Ensimmäinen järjestetään ke 27. tammikuuta 2027.',
						],
						link: { label: 'Arctic AI Night #1 – First Light', to: 'night1' },
					},
					{
						title: 'Arktista Älyä -esikysely',
						text: ['Koulutusohjelmamme esikysely avautuu tammikuussa 2027.'],
						link: { label: 'Arktista Älyä', to: 'intelligence' },
					},
					{
						title: 'Tekoälyvinkit ja -resurssit',
						text: ['Kokoelma tekoälyvinkkejä ja hyviä resursseja, avautuu GitHubissamme.'],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Suunnitteilla vuodelle 2027',
				body: [
					{ status: 'planned' },
					{
						list: [
							'Käytännön työpajoja ja asiantuntijapuheenvuoroja',
							'Hackathon',
							'Yleisöiltoja',
							'Arktista Älyä -pilottityöpajoja',
							'Paikallisryhmiä muille paikkakunnille',
							'Vain jäsenille suunnattuja tapahtumia',
							'Räätälöityjä yhteiskoulutuksia jäsenorganisaatioille',
							'Matchmaking jäsenille, kumppaneille ja allianssijäsenille',
							'Jäsenten tekoälypalvelut: listaus tekoälypalveluista, joita yritys- ja organisaatiojäsenemme sekä kumppanimme myyvät',
							'Tekoälyresursseja ja maksutonta verkkomateriaalia',
						],
					},
				],
			},
			{
				kind: 'cols',
				heading: 'Mitä rakennamme',
				items: [
					{
						title: 'Arktista Älyä',
						status: 'prep',
						text: ['Koulutusohjelma heille, jotka opettavat ja ohjaavat muita.'],
						link: { label: 'Arktista Älyä', to: 'intelligence' },
					},
					{
						title: 'Arctic AI Week 2028',
						status: 'blueprint',
						text: ['Viikon mittainen tapahtumakokonaisuus Oulussa ja eri puolilla Pohjoismaita keväällä 2028.'],
						link: { label: 'Arctic AI Week 2028', to: 'week2028' },
					},
					{
						title: 'Arctic AI Alliance',
						status: 'starting',
						text: ['Organisaatiot, yhteisöt ja verkostot, jotka ovat kytkeytyneet meihin ja toisiinsa.'],
						link: { label: 'Arctic AI Alliance', to: 'alliance' },
					},
				],
			},
			{
				/* Shown only while the survey is open: take `hidden` away and give the survey's address in links.ts. */
				kind: 'green',
				hidden: true,
				heading: 'Arctic AI Pulse',
				body: [
					'Nimetön kyselymme kaikille: kerro meille, mitä tarvitset ja missä tekoäly tuntuu vaikealta. Teemme parhaamme kerätäksemme tietoa, auttaaksemme siellä missä voimme ja viedäksemme viestin eteenpäin allianssillemme ja päättäjille, jotta asiat saadaan paremmiksi!',
					{ links: [{ label: 'Vastaa kyselyyn', href: forms.fi.pulse }] },
				],
			},
		],
	},
};
