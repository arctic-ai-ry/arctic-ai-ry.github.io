import { discord, discordFi, forms, whatsapp, whatsappFi } from './links';
import type { Link, Page } from './types';

const apply: Link = { label: 'Apply for membership', href: forms.en.membership };
/* The Finnish membership form. */
const applyFi: Link = { label: 'Hae jäsenyyttä', href: forms.fi.membership };

export const membership: { en: Page; fi: Page } = {
	en: {
		route: 'membership',
		title: 'Membership – Arctic AI Association',
		description:
			'Join Arctic AI as a person or an organisation. Fees from €10. Apply by 31 March 2027 to become a Founding Member.',
		sections: [
			{
				kind: 'hero',
				title: ['Become', 'a member'],
				body: [
					{
						lead: 'Anyone who accepts our purpose and rules can join, as a person or as an organisation. You do not need AI experience.',
					},
					"As a member you have a say in what we do. The application form asks what you wish for, and a full member has a vote. Every member also strengthens our funding applications, and funding is what will enable us to fulfil our members' wishes.",
				],
				actions: [apply],
			},
			{
				kind: 'green',
				until: '2027-03-31',
				heading: 'Join now, and become a Founding Member',
				body: [
					{ lead: 'Be one of the first. Join by 31 March and keep the "Founding Member" title for good.' },
					'Send your application by 31 March 2027 and you will become a Founding Member. This applies to people and organisations alike.',
					{ links: [{ label: 'Become a Founding Member', href: forms.en.membership }] },
				],
			},
			{
				kind: 'split',
				blocks: [
					{
						heading: 'For individuals',
						body: [
							{
								list: [
									'A vote and a say in what the association does',
									'Member prices at events',
									"Open materials made for members' needs first",
									'A network across the North',
									'Benefits from our partners',
								],
							},
							'Planned for 2027: events for members only, and matchmaking.',
						],
					},
					{
						heading: 'For companies, public sector and non-profit organisations',
						body: [
							{
								list: [
									'Same as individual members',
									'Member prices at events for three of your people (small company tier) or ten (larger companies and other organisations). Your contact person gets a code to share with them for Holvi purchases.',
									'Networking with other companies, professionals, Alliance associates, students and researchers',
									'A place to find know-how and to offer yours',
								],
							},
							"Planned for 2027: a listing in Members' AI services, tailored joint-trainings, and matchmaking.",
						],
					},
				],
				after: [
					'For visibility, talks and joint evenings, see Partners. To link your organisation with ours without a membership, see the Arctic AI Alliance.',
					{
						links: [
							{ label: 'Partners', to: 'partners' },
							{ label: 'Arctic AI Alliance', to: 'alliance' },
						],
					},
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Fees until 31 December 2027',
				body: [
					{
						table: {
							head: ['Member', 'Fee', 'Vote'],
							rows: [
								['Individual', '€20', 'Yes'],
								['Student or pensioner', '€10', 'Yes'],
								['Company, turnover up to €1 million', '€50', 'Yes'],
								['Company, turnover over €1 million', '€200', 'Yes'],
								['Other non-profit actor: schools, municipalities, research institutes, associations', '€200', 'Yes'],
								['Supporting member, individual', '€20', 'No'],
								['Supporting member, organisation', '€200', 'No'],
							],
						},
					},
					'A supporting member gets invitations and member prices at events, and may attend meetings and speak, but not vote.',
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'How joining works',
				body: [
					{
						steps: [
							'Fill in the membership form.',
							'The board handles applications about once a month.',
							'You get the decision and the payment instructions by email.',
							'Your membership starts when the fee is paid.',
						],
					},
					{ button: apply },
				],
			},
			{
				kind: 'block',
				heading: 'Showing your membership',
				body: [
					'You are very welcome to show your membership on LinkedIn, other social media and on your own website. An individual member shows it as a person; a company or organisation member shows its own membership.',
				],
			},
			{
				kind: 'block',
				heading: 'Not ready yet?',
				body: [
					'Come to an open event, or join our Discord or WhatsApp community first. Both are open to everyone.',
					{ links: [{ label: 'Events', to: 'events' }, discord, whatsapp] },
				],
			},
		],
	},
	fi: {
		route: 'membership',
		title: 'Jäsenyys – Arctic AI Association',
		description:
			'Liity Arctic AI:n jäseneksi henkilönä tai organisaationa. Jäsenmaksut alkaen 10 €. Hae 31.3.2027 mennessä ja saat Perustajajäsen-tittelin.',
		sections: [
			{
				kind: 'hero',
				title: ['Liity', 'jäseneksi'],
				body: [
					{
						lead: 'Jokainen, joka hyväksyy tarkoituksemme ja sääntömme, voi liittyä henkilönä tai organisaationa. Et tarvitse aiempaa kokemusta tekoälystä.',
					},
					'Jäsenenä pääset vaikuttamaan siihen, mitä teemme. Hakulomakkeessa kysytään toiveitasi, ja varsinaisella jäsenellä on äänioikeus. Jokainen jäsen vahvistaa myös rahoitushakemuksiamme – ja rahoituksen avulla pystymme toteuttamaan jäsentemme toiveet.',
				],
				actions: [applyFi],
			},
			{
				kind: 'green',
				until: '2027-03-31',
				heading: 'Liity nyt ja ryhdy perustajajäseneksi',
				body: [
					{ lead: 'Ole ensimmäisten joukossa. Liity 31. maaliskuuta mennessä ja saat "Perustajajäsen"-tittelin pysyvästi.' },
					'Lähetä hakemuksesi 31.3.2027 mennessä, niin sinusta tulee perustajajäsen. Tämä koskee niin henkilöitä kuin organisaatioitakin.',
					{ links: [{ label: 'Ryhdy perustajajäseneksi', href: forms.fi.membership }] },
				],
			},
			{
				kind: 'split',
				blocks: [
					{
						heading: 'Yksityishenkilöille',
						body: [
							{
								list: [
									'Äänioikeus ja mahdollisuus vaikuttaa yhdistyksen toimintaan',
									'Jäsenhinnat tapahtumiin',
									'Avoimet materiaalit, jotka tehdään ensisijaisesti jäsenten tarpeisiin',
									'Verkosto ympäri pohjoista',
									'Kumppaniemme tarjoamat edut',
								],
							},
							'Suunnitteilla vuodelle 2027: vain jäsenille suunnattuja tapahtumia ja matchmaking.',
						],
					},
					{
						heading: 'Yrityksille, julkiselle sektorille ja voittoa tavoittelemattomille organisaatioille',
						body: [
							{
								list: [
									'Samat edut kuin henkilöjäsenille',
									'Jäsenhinnat tapahtumiin kolmelle henkilöllenne (pienten yritysten taso) tai kymmenelle (suuremmat yritykset ja muut organisaatiot). Yhteyshenkilönne saa koodin jaettavaksi heille Holvi-ostoja varten.',
									'Verkostoituminen muiden yritysten, ammattilaisten, allianssijäsenten, opiskelijoiden ja tutkijoiden kanssa',
									'Paikka löytää osaamista ja tarjota omaanne',
								],
							},
							'Suunnitteilla vuodelle 2027: listaus Jäsenten tekoälypalveluissa, räätälöityjä yhteiskoulutuksia ja matchmaking.',
						],
					},
				],
				after: [
					'Jos etsitte näkyvyyttä, puheenvuoroja ja yhteisiä iltoja, tutustukaa Kumppanit-sivuun. Jos haluatte kytkeä organisaationne meihin ilman jäsenyyttä, tutustukaa Arctic AI Allianceen.',
					{
						links: [
							{ label: 'Kumppanit', to: 'partners' },
							{ label: 'Arctic AI Alliance', to: 'alliance' },
						],
					},
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Jäsenmaksut 31.12.2027 saakka',
				body: [
					{
						table: {
							head: ['Jäsen', 'Maksu', 'Äänioikeus'],
							/* "Kannattajajäsen" is the word the association's rules use for a supporting member. */
							rows: [
								['Henkilöjäsen', '20 €', 'Kyllä'],
								['Opiskelija tai eläkeläinen', '10 €', 'Kyllä'],
								['Yritys, liikevaihto enintään 1 milj. €', '50 €', 'Kyllä'],
								['Yritys, liikevaihto yli 1 milj. €', '200 €', 'Kyllä'],
								['Muu yleishyödyllinen toimija: koulut, kunnat, tutkimuslaitokset, yhdistykset', '200 €', 'Kyllä'],
								['Kannattajajäsen, yksityishenkilö', '20 €', 'Ei'],
								['Kannattajajäsen, organisaatio', '200 €', 'Ei'],
							],
						},
					},
					'Kannattajajäsen saa kutsut ja jäsenhinnat tapahtumiin, ja hänellä on läsnäolo- ja puheoikeus kokouksissa, mutta ei äänioikeutta.',
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Näin liittyminen toimii',
				body: [
					{
						steps: [
							'Täytä jäsenhakemus.',
							'Hallitus käsittelee hakemukset noin kerran kuukaudessa.',
							'Saat päätöksen ja maksuohjeet sähköpostitse.',
							'Jäsenyytesi alkaa, kun maksu on maksettu.',
						],
					},
					{ button: applyFi },
				],
			},
			{
				kind: 'block',
				heading: 'Jäsenyydestä kertominen',
				body: [
					'Olet lämpimästi tervetullut kertomaan jäsenyydestäsi LinkedInissä, muussa sosiaalisessa mediassa ja omilla verkkosivuillasi. Henkilöjäsen kertoo jäsenyydestä yksityishenkilönä; yritys- tai organisaatiojäsen kertoo omasta jäsenyydestään.',
				],
			},
			{
				kind: 'block',
				heading: 'Etkö ole vielä valmis liittymään?',
				body: [
					'Tule ensin avoimeen tapahtumaan tai liity Discordiimme tai WhatsApp-yhteisöömme. Molemmat ovat avoimia kaikille.',
					{ links: [{ label: 'Tapahtumat', to: 'events' }, discordFi, whatsappFi] },
				],
			},
		],
	},
};
