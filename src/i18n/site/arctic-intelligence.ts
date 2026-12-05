import type { Page } from './types';

/* When the pre-survey opens in January 2027, the opening of this page gets its main button:
   "Answer the pre-survey" in English, "Vastaa esikyselyyn" in Finnish. Give the survey's address in links.ts. */
export const intelligence: { en: Page; fi: Page } = {
	en: {
		route: 'intelligence',
		title: 'Arctic Intelligence – training for those who teach others',
		description:
			'A training programme for teachers, trainers and workplace mentors. In preparation: pre-survey in January 2027, pilot workshops planned for spring.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic', 'Intelligence'],
				status: 'prep',
				body: [
					{
						lead: 'Arctic Intelligence is our training programme for the people who teach and guide others: teachers, trainers and workplace mentors.',
					},
					'We aim to run the programme for as long as we can, or as long as people need to learn more of AI.',
				],
			},
			{
				kind: 'figure',
				figure: 'spread',
				heading: 'Skills spread through the people who teach',
				alt: 'The Arctic AI logo in the middle, with arrows out to the people who teach, and from each of them arrows on to the people they teach in an outer ring.',
				body: [
					'The people who teach pass on what they learn to their own students and colleagues. That way AI skills reach schools and workplaces across the North, and more people than we could teach ourselves.',
				],
			},
			{
				kind: 'split',
				blocks: [
					{
						heading: 'For whom',
						body: ['The programme is open to everyone. 70% of the seats are reserved for those who teach and guide others.'],
					},
					{
						heading: 'How it works',
						body: [
							{
								list: ['Training on site and online', 'Openly accessible AI material online for anyone to use'],
							},
						],
					},
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Timeline',
				body: [
					{
						timeline: [
							['January 2027', 'the pre-survey opens'],
							['Spring 2027', 'the first pilot workshops, if we are able to secure enough funding to organise them'],
							['Autumn 2027', 'the pilot workshops continue'],
							['Onwards', 'we keep building the programme'],
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Take part',
				body: [
					{
						list: [
							'Answer the pre-survey. The link appears on this page when the survey opens in January 2027.',
							'Join a pilot workshop.',
							{ text: 'Become a trainer or material creator.', link: { label: 'Volunteer', to: 'volunteer' } },
							{ text: 'Sponsor the programme.', link: { label: 'Partners', to: 'partners' } },
						],
					},
					'Registration for the pilot workshops starts later.',
				],
			},
		],
	},
	/* The programme's Finnish name is Arktista Älyä. */
	fi: {
		route: 'intelligence',
		title: 'Arktista Älyä – koulutusta muita opettaville',
		description:
			'Koulutusohjelma opettajille, kouluttajille ja työpaikkaohjaajille. Valmisteilla: esikysely tammikuussa 2027, pilottityöpajat suunnitteilla keväälle.',
		sections: [
			{
				kind: 'hero',
				title: ['Arktista', 'Älyä'],
				status: 'prep',
				body: [
					{
						lead: 'Arktista Älyä on koulutusohjelmamme heille, jotka opettavat ja ohjaavat muita: opettajille, kouluttajille ja työpaikkaohjaajille.',
					},
					'Tavoitteenamme on pyörittää ohjelmaa niin kauan kuin pystymme tai niin kauan kuin ihmiset tarvitsevat lisää tekoälyosaamista.',
				],
			},
			{
				kind: 'figure',
				figure: 'spread',
				heading: 'Osaaminen leviää opettajien kautta',
				alt: 'Arctic AI:n logo keskellä, josta nuolet osoittavat ulospäin muita opettaviin ihmisiin, ja jokaisesta heistä nuolet jatkuvat edelleen ulommalla kehällä oleviin heidän opettamiinsa ihmisiin.',
				body: [
					'Opettajat ja ohjaajat vievät oppimansa eteenpäin omille opiskelijoilleen ja kollegoilleen. Näin tekoälytaidot leviävät kouluihin ja työpaikoille ympäri pohjoista – ja tavoittavat paljon enemmän ihmisiä kuin pystyisimme itse kouluttamaan.',
				],
			},
			{
				kind: 'split',
				blocks: [
					{
						heading: 'Kenelle',
						body: ['Ohjelma on avoin kaikille. 70 % paikoista on varattu heille, jotka opettavat ja ohjaavat muita.'],
					},
					{
						heading: 'Miten se toimii',
						body: [
							{
								list: [
									'Koulutusta paikan päällä ja verkossa',
									'Avoimesti saatavilla olevaa tekoälymateriaalia verkossa kaikkien käyttöön',
								],
							},
						],
					},
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Aikataulu',
				body: [
					{
						timeline: [
							['Tammikuu 2027', 'esikysely avautuu'],
							['Kevät 2027', 'ensimmäiset pilottityöpajat, jos saamme kerättyä riittävästi rahoitusta niiden järjestämiseen'],
							['Syksy 2027', 'pilottityöpajat jatkuvat'],
							['Jatkossa', 'jatkamme ohjelman kehittämistä'],
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'Osallistu',
				body: [
					{
						list: [
							'Vastaa esikyselyyn. Linkki ilmestyy tälle sivulle, kun kysely avautuu tammikuussa 2027.',
							'Osallistu pilottityöpajaan.',
							{ text: 'Ryhdy kouluttajaksi tai materiaalin tekijäksi.', link: { label: 'Vapaaehtoiseksi', to: 'volunteer' } },
							{ text: 'Tukekaa ohjelmaa.', link: { label: 'Kumppanit', to: 'partners' } },
						],
					},
					'Ilmoittautuminen pilottityöpajoihin alkaa myöhemmin.',
				],
			},
		],
	},
};
