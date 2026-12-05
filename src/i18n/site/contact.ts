import { discord, discordFi, facebook, github, linkedin, whatsapp, whatsappFi } from './links';
import type { Page } from './types';

export const contact: { en: Page; fi: Page } = {
	en: {
		route: 'contact',
		title: 'Contact and media – Arctic AI Association',
		description:
			'Contact Arctic AI Association: info@arcai.fi. Addresses for partners, the Alliance and the media, and logo files for the press.',
		sections: [
			{ kind: 'hero', title: ['Contact us'] },
			{
				kind: 'contacts',
				cards: [
					{ title: 'General', email: 'info@arcai.fi' },
					{ title: 'Members', email: 'jasensihteeri@arcai.fi' },
					{ title: 'Partners', email: 'kumppanit@arcai.fi' },
					{ title: 'Arctic AI Alliance', email: 'alliance@arcai.fi' },
				],
				postal: {
					title: 'Postal address',
					lines: ['Arctic AI Association ry', 'c/o Elina Heikkinen', 'Lumilyhdyntie 11', '90630 Oulu, Finland'],
				},
				links: [
					{ label: 'Membership', to: 'membership' },
					{ label: 'Volunteer', to: 'volunteer' },
				],
			},
			{
				kind: 'block',
				heading: 'Find us online',
				body: [
					'Our Discord and WhatsApp community are open to everyone.',
					{ links: [discord, whatsapp, linkedin, facebook, github] },
				],
			},
			{
				kind: 'block',
				heading: 'For media',
				body: [
					{ mail: ['Media contact: Elina Heikkinen, chair of the board,', 'puheenjohtaja@arcai.fi'] },
					{ sub: 'In short' },
					'Arctic AI Association ry is an independent, non-profit association founded in Oulu in October 2026. Starting from Northern Finland, we help the Nordics learn AI and use it responsibly, at work and in everyday life. We are open to everyone.',
					{ sub: 'Facts' },
					{
						table: {
							rows: [
								['Name', 'Arctic AI Association ry, Arctic AI for short'],
								['Business ID', '3663885-8'],
								['Registered office', 'Oulu, Finland'],
								['Founded', '14 October 2026'],
								['Registered', 'Entered in the Register of Associations on 20 October 2026'],
								[
									'Membership',
									'Open to any person or organisation that accepts our purpose and rules.',
								],
								['Website', 'arcai.fi'],
							],
						},
					},
					{
						links: [
							{ label: 'Media kit', to: 'mediaKit' },
							{ label: 'The board', to: 'about', hash: 'board' },
						],
					},
				],
			},
			{
				kind: 'downloads',
				heading: 'Logos',
				lead: 'Use these files as they are. Pick the version for the background.',
				items: [
					{
						title: 'Default',
						text: 'For white backgrounds.',
						alt: 'Arctic AI, default logo',
						svg: '/brand/arctic-ai-logo.svg',
						png: '/brand/png/arctic-ai-logo.png',
						ground: 'white',
					},
					{
						title: 'Negative',
						text: 'For dark backgrounds.',
						alt: 'Arctic AI, negative logo',
						svg: '/brand/arctic-ai-logo-negative.svg',
						png: '/brand/png/arctic-ai-logo-negative.png',
						ground: 'navy',
					},
					{
						title: 'One colour, navy',
						text: 'For white backgrounds, stamps, the green band and very small sizes.',
						alt: 'Arctic AI, one-colour navy logo',
						svg: '/brand/arctic-ai-logo-navy.svg',
						png: '/brand/png/arctic-ai-logo-navy.png',
						ground: 'white',
					},
					{
						title: 'One colour, white',
						text: 'For photos and strong colour.',
						alt: 'Arctic AI, one-colour white logo',
						svg: '/brand/arctic-ai-logo-white.svg',
						png: '/brand/png/arctic-ai-logo-white.png',
						ground: 'blue',
					},
				],
			},
		],
	},
	fi: {
		route: 'contact',
		title: 'Yhteystiedot ja media – Arctic AI Association',
		description:
			'Ota yhteyttä Arctic AI Associationiin: info@arcai.fi. Osoitteet kumppaneille, Allianssille ja medialle sekä logotiedostot lehdistölle.',
		sections: [
			{ kind: 'hero', title: ['Ota yhteyttä'] },
			{
				kind: 'contacts',
				cards: [
					{ title: 'Yleiset asiat', email: 'info@arcai.fi' },
					{ title: 'Jäsenasiat', email: 'jasensihteeri@arcai.fi' },
					{ title: 'Kumppanit', email: 'kumppanit@arcai.fi' },
					{ title: 'Arctic AI Alliance', email: 'alliance@arcai.fi' },
				],
				postal: {
					title: 'Postiosoite',
					lines: ['Arctic AI Association ry', 'c/o Elina Heikkinen', 'Lumilyhdyntie 11', '90630 Oulu'],
				},
				links: [
					{ label: 'Jäsenyys', to: 'membership' },
					{ label: 'Vapaaehtoiseksi', to: 'volunteer' },
				],
			},
			{
				kind: 'block',
				heading: 'Löydät meidät verkosta',
				body: [
					'Discordimme ja WhatsApp-yhteisömme ovat avoimia kaikille.',
					{ links: [discordFi, whatsappFi, linkedin, facebook, github] },
				],
			},
			{
				kind: 'block',
				heading: 'Medialle',
				body: [
					{ mail: ['Mediayhteyshenkilö: Elina Heikkinen, hallituksen puheenjohtaja,', 'puheenjohtaja@arcai.fi'] },
					{ sub: 'Lyhyesti' },
					'Arctic AI Association ry on riippumaton, voittoa tavoittelematon yhdistys, joka on perustettu Oulussa lokakuussa 2026. Alkaen Pohjois-Suomesta autamme Pohjoismaiden ihmisiä oppimaan tekoälyä ja käyttämään sitä vastuullisesti niin työssä kuin arjessa. Olemme avoimia kaikille.',
					{ sub: 'Faktat' },
					{
						table: {
							rows: [
								['Nimi', 'Arctic AI Association ry, lyhyesti Arctic AI'],
								['Y-tunnus', '3663885-8'],
								['Kotipaikka', 'Oulu'],
								['Perustettu', '14. lokakuuta 2026'],
								['Rekisteröity', 'Merkitty yhdistysrekisteriin 20. lokakuuta 2026'],
								['Jäsenyys', 'Avoin kaikille henkilöille ja organisaatioille, jotka hyväksyvät tarkoituksemme ja sääntömme.'],
								['Verkkosivusto', 'arcai.fi'],
							],
						},
					},
					{
						links: [
							{ label: 'Mediapaketti', to: 'mediaKit' },
							{ label: 'Hallitus', to: 'about', hash: 'hallitus' },
						],
					},
				],
			},
			{
				kind: 'downloads',
				heading: 'Logot',
				lead: 'Käytä näitä tiedostoja sellaisenaan. Valitse versio taustan mukaan.',
				items: [
					{
						title: 'Oletus',
						text: 'Valkoisille taustoille.',
						alt: 'Arctic AI, oletuslogo',
						svg: '/brand/arctic-ai-logo.svg',
						png: '/brand/png/arctic-ai-logo.png',
						ground: 'white',
					},
					{
						title: 'Negatiivi',
						text: 'Tummille taustoille.',
						alt: 'Arctic AI, negatiivilogo',
						svg: '/brand/arctic-ai-logo-negative.svg',
						png: '/brand/png/arctic-ai-logo-negative.png',
						ground: 'navy',
					},
					{
						title: 'Yksivärinen, tummansininen',
						text: 'Valkoisille taustoille, leimoihin, vihreälle taustapalkille ja hyvin pieniin kokoihin.',
						alt: 'Arctic AI, yksivärinen tummansininen logo',
						svg: '/brand/arctic-ai-logo-navy.svg',
						png: '/brand/png/arctic-ai-logo-navy.png',
						ground: 'white',
					},
					{
						title: 'Yksivärinen, valkoinen',
						text: 'Valokuviin ja voimakkaille väreille.',
						alt: 'Arctic AI, yksivärinen valkoinen logo',
						svg: '/brand/arctic-ai-logo-white.svg',
						png: '/brand/png/arctic-ai-logo-white.png',
						ground: 'blue',
					},
				],
			},
		],
	},
};
