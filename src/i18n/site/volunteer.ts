import { forms } from './links';
import type { Link, Page } from './types';

const signUp: Link = { label: 'Sign up as a volunteer', href: forms.en.volunteer };
/* The Finnish volunteer form. */
const signUpFi: Link = { label: 'Ilmoittaudu vapaaehtoiseksi', href: forms.fi.volunteer };

export const volunteer: { en: Page; fi: Page } = {
	en: {
		route: 'volunteer',
		title: 'Volunteer – Arctic AI Association',
		description:
			'Give one evening, take one task or look after a whole area. No AI skills needed. The form takes three minutes.',
		sections: [
			{
				kind: 'hero',
				title: ['Volunteer', 'with us'],
				body: [
					{
						lead: 'Real responsibility from day one. You can give one evening, take one task or look after a whole area. No AI skills needed, and English is fine.',
					},
				],
				actions: [signUp],
			},
			{
				kind: 'block',
				heading: 'Roles open now',
				body: [
					{
						cols: 2,
						list: [
							'AI-builders and professionals',
							'Membership secretary',
							'Event leads',
							'Communications Lead',
							'Partnership Lead',
							'Alliance Lead',
							'Volunteer coordinator',
							'Assistant roles',
							'And more',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'What you get',
				body: [
					{
						list: [
							'Work experience and a title for your CV',
							'A network',
							'AI-related projects',
							'Training',
							'A volunteer certificate, on request',
						],
					},
				],
			},
			{
				kind: 'green',
				until: '2027-12-31',
				heading: 'Founding Contributor',
				body: [
					{
						lead: 'Join us to build the association now and earn the "Founding Contributor" title by your contribution. You help us grow and keep the title for good!',
					},
					'A person or an organization contributing in a meaningful way by 31 December 2027 will earn the title.',
					{ links: [{ label: 'Become a Founding Contributor', href: forms.en.volunteer }] },
				],
			},
			{
				kind: 'block',
				heading: 'Arctic AI Aurora Crew',
				body: [
					{ status: 'planned' },
					'We believe that working hard and making a difference needs to be recognized! At the end of every year, our hardworking volunteers have a chance to become part of the Arctic AI Aurora Crew, our elite group of volunteers. We wish to be able to organize a yearly thank-you evening to celebrate these volunteers as our association gets momentum!',
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'How it works',
				body: [
					{
						steps: [
							'Fill in the volunteer form. It takes three minutes.',
							'We reply within two weeks.',
							'We agree an interview or a workshop',
							'Onboarding once you start',
							'The teams support you while you work with us.',
						],
					},
					"The minimum age is 15. If you are 15–17, we ask for a guardian's approval before your first task.",
					{ button: signUp },
				],
			},
		],
	},
	fi: {
		route: 'volunteer',
		title: 'Vapaaehtoiseksi – Arctic AI Association',
		description:
			'Anna yksi ilta, ota yksi tehtävä tai huolehdi kokonaisesta osa-alueesta. Tekoälyosaamista ei tarvita. Lomakkeen täyttäminen vie kolme minuuttia.',
		sections: [
			{
				kind: 'hero',
				title: ['Tule', 'vapaaehtoiseksi'],
				body: [
					{
						lead: 'Oikeaa vastuuta ensimmäisestä päivästä alkaen. Voit antaa yhden illan, ottaa yhden tehtävän tai huolehtia kokonaisesta osa-alueesta. Tekoälyosaamista ei tarvita, ja englannilla pärjää hyvin.',
					},
				],
				actions: [signUpFi],
			},
			{
				kind: 'block',
				heading: 'Nyt avoinna olevat roolit',
				body: [
					{
						cols: 2,
						list: [
							'Tekoälyrakentajat ja ammattilaiset',
							'Jäsensihteeri',
							'Tapahtumavastaavat',
							'Viestintävastaava',
							'Kumppanuusvastaava',
							'Allianssivastaava',
							'Vapaaehtoiskoordinaattori',
							'Avustavat roolit',
							'Ja paljon muuta',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Mitä saat',
				body: [
					{
						list: [
							'Työkokemusta ja tittelin CV:hen',
							'Verkoston',
							'Tekoälyyn liittyviä projekteja',
							'Koulutusta',
							'Vapaaehtoistodistuksen pyynnöstä',
						],
					},
				],
			},
			{
				/* The title "Founding Contributor" stays in English on the Finnish pages. */
				kind: 'green',
				until: '2027-12-31',
				heading: 'Founding Contributor',
				body: [
					{
						lead: 'Tule rakentamaan yhdistystä kanssamme nyt ja ansaitse "Founding Contributor" -titteli panoksellasi. Autat meitä kasvamaan ja saat pitää tittelin pysyvästi!',
					},
					'Henkilö tai organisaatio, joka antaa merkittävän panoksen 31.12.2027 mennessä, ansaitsee tittelin.',
					{ links: [{ label: 'Ansaitse Founding Contributor -titteli', href: forms.fi.volunteer }] },
				],
			},
			{
				kind: 'block',
				heading: 'Arctic AI Aurora Crew',
				body: [
					{ status: 'planned' },
					"Uskomme, että ahkerasta työstä ja vaikuttamisesta pitää antaa tunnustusta! Jokaisen vuoden lopussa ahkerilla vapaaehtoisillamme on mahdollisuus päästä osaksi Arctic AI Aurora Crew'ta, vapaaehtoistemme eliittiryhmää. Toivomme pystyvämme järjestämään vuosittaisen kiitosillan näiden vapaaehtoisten juhlistamiseksi, kun yhdistyksemme saa vauhtia!",
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Näin se toimii',
				body: [
					{
						steps: [
							'Täytä vapaaehtoislomake. Se vie kolme minuuttia.',
							'Vastaamme kahden viikon kuluessa.',
							'Sovimme haastattelun tai työpajan.',
							'Perehdytys aloitettuasi.',
							'Tiimit tukevat sinua työskennellessäsi kanssamme.',
						],
					},
					'Ikäraja on 15 vuotta. Jos olet 15–17-vuotias, pyydämme huoltajan suostumuksen ennen ensimmäistä tehtävääsi.',
					{ button: signUpFi },
				],
			},
		],
	},
};
