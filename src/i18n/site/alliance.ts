import type { Page } from './types';

export const alliance: { en: Page; fi: Page } = {
	en: {
		route: 'alliance',
		title: 'Arctic AI Alliance – Arctic AI Association',
		description:
			'Organisations, communities and networks linked with Arctic AI and with each other. No fee and no contract. Get in touch at alliance@arcai.fi.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Alliance'],
				status: 'starting',
				figure: 'alliance',
				figureAlt:
					'The Arctic AI logo in the middle, linked to the seven kinds of organisation we are looking for: other AI networks and communities, student organisations, schools and universities, libraries, public bodies, Nordic networks, and companies giving back to the public. The groups are also linked with each other.',
				/* The same groups as in "Who we are looking for", in the same order, each split into its lines. */
				figureLabels: [
					['Other AI networks', 'and communities'],
					['Student', 'organisations'],
					['Schools and', 'universities'],
					['Libraries'],
					['Public bodies'],
					['Nordic', 'networks'],
					['Companies giving back', 'to the public'],
				],
				body: [
					{
						lead: 'The Arctic AI Alliance links organisations, communities and networks with us and with each other.',
					},
					'The ones who gain are our members, the networks themselves and the general public.',
				],
			},
			{
				kind: 'navy',
				heading: 'Why the Alliance',
				body: [
					'Many parties offer AI knowledge, education and free services, but the people who need them struggle to find it all. No single place brings everything within their reach. We have only one requirement: the offered resources are free. We can, however, link material which is available only for limited user groups.',
					{ status: 'planned' },
					{ lead: 'So we will build a service where people can find what they need.' },
				],
				ticks: [
					[
						'An AI-assisted maintenance and semantic search',
						'As large a selection of links and material as we can collect with good meta-data.',
					],
					[
						'For non-commercial materials',
						'We build the service to help people find the openly available resources first.',
					],
					[
						'A co-designed user experience',
						"We will design the service together with the potential users, so it's usable for everyone!",
					],
				],
				smallTicks: true,
				after: [
					'We also strive to save impactful AI software, skills, agents and data, which are subject to deletion under unfortunate conditions (such as a big public project running out of maintenance funding). How much we can do depends on our resources.',
				],
			},
			{
				kind: 'block',
				heading: 'Who we are looking for',
				body: [
					{
						cols: 2,
						list: [
							'Other AI networks and communities',
							'Student organisations',
							'Schools and universities',
							'Libraries',
							'Public bodies',
							'Nordic networks',
							'Companies giving back to the public',
						],
					},
					'An Alliance associate is always an organisation, a community or a network, not an individual person.',
				],
			},
			{
				kind: 'block',
				heading: 'What being an Alliance associate means',
				body: [
					{
						list: [
							"We show each other's name and link.",
							"We promote each other's non-profit services.",
							'We may run something together.',
						],
					},
					'An associate is not directly a member at Arctic AI Association, but is welcome to join as one.',
					'Planned for 2027: matchmaking for members, partners and Alliance associates.',
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Associate, partner or member?',
				body: [
					{
						table: {
							head: ['', 'Alliance associate', 'Member', 'Partner'],
							rows: [
								[
									'What it costs',
									'Nothing, in money or in kind',
									'A membership fee',
									'A venue, catering, tools or work, or an annual fee',
								],
								[
									'What you get',
									'Your name and link on our site, shared services',
									'The member benefits, and a vote as a full member',
									'Visibility and the benefits of your partner level',
								],
							],
						},
					},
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
				layout: 'wide',
				heading: 'How to join',
				body: [
					{
						steps: [
							'Write to alliance@arcai.fi.',
							'We agree on the purpose of the alliance and how we can combine our forces.',
							'The board approves and we can combine our forces.',
							'We adapt our processes to join our resource pools, minimizing the manual maintenance load.',
						],
					},
					'No official contract is required, mutual understanding is enough.',
				],
			},
			{
				kind: 'block',
				heading: 'Who is in the Alliance',
				body: ['The Alliance is starting now. Your organisation can be among the first.'],
			},
			{
				kind: 'navy',
				heading: 'Get in touch and join the Alliance',
				email: 'alliance@arcai.fi',
			},
		],
	},
	fi: {
		route: 'alliance',
		title: 'Arctic AI Alliance – Arctic AI Association',
		description:
			'Organisaatiot, yhteisöt ja verkostot, jotka ovat kytkeytyneet Arctic AI:hin ja toisiinsa. Ei maksua eikä sopimusta. Ottakaa yhteyttä osoitteeseen alliance@arcai.fi.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Alliance'],
				titleLang: 'en',
				status: 'starting',
				figure: 'alliance',
				figureAlt:
					'Arctic AI:n logo keskellä, yhdistettynä seitsemään etsimäämme organisaatiotyyppiin: muut tekoälyverkostot ja -yhteisöt, opiskelijajärjestöt, koulut ja korkeakoulut, kirjastot, julkiset toimijat, pohjoismaiset verkostot sekä yhteiskunnalle takaisin antavat yritykset. Ryhmät on yhdistetty myös toisiinsa.',
				/* The same groups as in "Keitä etsimme", in the same order, each split into its lines. */
				figureLabels: [
					['Muut tekoälyverkostot', 'ja -yhteisöt'],
					['Opiskelija-', 'järjestöt'],
					['Koulut ja', 'korkeakoulut'],
					['Kirjastot'],
					['Julkiset toimijat'],
					['Pohjoismaiset', 'verkostot'],
					['Yhteiskunnalle takaisin', 'antavat yritykset'],
				],
				body: [
					{
						lead: 'Arctic AI Alliance yhdistää organisaatiot, yhteisöt ja verkostot meihin ja toisiinsa.',
					},
					'Hyötyjinä ovat jäsenemme, verkostot itse sekä suuri yleisö.',
				],
			},
			{
				kind: 'navy',
				heading: 'Miksi Allianssi',
				body: [
					'Monet tahot tarjoavat tekoälytietoa, koulutusta ja maksuttomia palveluita, mutta niitä tarvitsevien on vaikea löytää kaikkea. Mikään yksittäinen paikka ei tuo kaikkea saataville. Meillä on vain yksi vaatimus: tarjottujen resurssien tulee olla maksuttomia. Voimme kuitenkin linkittää materiaalia, joka on saatavilla vain rajatuille käyttäjäryhmille.',
					{ status: 'planned' },
					{ lead: 'Rakennamme siis palvelun, josta ihmiset löytävät tarvitsemansa.' },
				],
				ticks: [
					[
						'Tekoälyavusteinen ylläpito ja semanttinen haku',
						'Mahdollisimman laaja valikoima linkkejä ja materiaaleja, jotka keräämme hyvän metatiedon kera.',
					],
					[
						'Ei-kaupallisille materiaaleille',
						'Rakennamme palvelun auttamaan ihmisiä löytämään ensisijaisesti avoimesti saatavilla olevat resurssit.',
					],
					[
						'Yhdessä suunniteltu käyttäjäkokemus',
						'Suunnittelemme palvelun yhdessä tulevien käyttäjien kanssa, jotta se on kaikkien käytettävissä!',
					],
				],
				smallTicks: true,
				after: [
					'Pyrimme myös pelastamaan vaikuttavia tekoälyohjelmistoja, tekoäly-skillejä, agentteja ja dataa, jotka ovat vaarassa kadota epäonnisten olosuhteiden vuoksi (esimerkiksi kun suuren julkisen hankkeen ylläpitorahoitus päättyy). Se, kuinka paljon pystymme tekemään, riippuu resursseistamme.',
				],
			},
			{
				kind: 'block',
				heading: 'Keitä etsimme',
				body: [
					{
						cols: 2,
						list: [
							'Muut tekoälyverkostot ja -yhteisöt',
							'Opiskelijajärjestöt',
							'Koulut ja korkeakoulut',
							'Kirjastot',
							'Julkiset toimijat',
							'Pohjoismaiset verkostot',
							'Yhteiskunnalle takaisin antavat yritykset',
						],
					},
					'Allianssijäsen on aina organisaatio, yhteisö tai verkosto, ei yksityishenkilö.',
				],
			},
			{
				kind: 'block',
				heading: 'Mitä allianssijäsenyys tarkoittaa',
				body: [
					{
						list: [
							'Näytämme toistemme nimen ja linkin.',
							'Edistämme toistemme voittoa tavoittelemattomia palveluita.',
							'Voimme toteuttaa jotain yhdessä.',
						],
					},
					'Allianssijäsen ei ole automaattisesti Arctic AI Associationin jäsen, mutta on lämpimästi tervetullut liittymään jäseneksi.',
					'Suunnitteilla vuodelle 2027: matchmaking jäsenille, kumppaneille ja allianssijäsenille.',
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Allianssijäsen, kumppani vai jäsen?',
				body: [
					{
						table: {
							head: ['', 'Allianssijäsen', 'Jäsen', 'Kumppani'],
							rows: [
								[
									'Mitä se maksaa',
									'Ei mitään: ei rahaa eikä muuta vastiketta',
									'Jäsenmaksu',
									'Tila, tarjoilut, työkalut tai työpanos, tai vuosimaksu',
								],
								[
									'Mitä saatte',
									'Nimenne ja linkkinne sivustollemme, yhteiset palvelut',
									'Jäsenedut sekä äänioikeus varsinaisena jäsenenä',
									'Näkyvyys ja kumppanitasonne edut',
								],
							],
						},
					},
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
				layout: 'wide',
				heading: 'Näin liitytte mukaan',
				body: [
					{
						steps: [
							'Kirjoittakaa osoitteeseen alliance@arcai.fi.',
							'Sovimme allianssin tarkoituksesta ja siitä, miten voimme yhdistää voimamme.',
							'Hallitus hyväksyy liittymisen ja voimme yhdistää voimamme.',
							'Sovitamme prosessimme yhteen resurssipooliemme yhdistämiseksi ja manuaalisen ylläpitotyön minimoimiseksi.',
						],
					},
					'Virallista sopimusta ei tarvita – keskinäinen yhteisymmärrys riittää.',
				],
			},
			{
				kind: 'block',
				heading: 'Keitä Allianssissa on mukana',
				body: ['Allianssi käynnistyy nyt. Organisaationne voi olla ensimmäisten joukossa.'],
			},
			{
				kind: 'navy',
				heading: 'Ottakaa yhteyttä ja liittykää Allianssiin',
				email: 'alliance@arcai.fi',
			},
		],
	},
};
