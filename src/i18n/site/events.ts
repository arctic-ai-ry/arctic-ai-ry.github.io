import { forms, whatsapp } from './links';
import type { DateBlock, Link, Page } from './types';

const night1Date: DateBlock = { day: '27', month: 'Jan 2027', iso: '2027-01-27' };
const ticket: Link = { label: 'Get your ticket', href: forms.en.night1Tickets };
const interested: Link = { label: 'Tell us you are interested', href: forms.en.week2028 };

export const events: { en: Page } = {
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
};

export const night1: { en: Page } = {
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
					{ time: '18:00', who: 'Karoliina Kemppainen', text: ', Traficom. Title and description coming shortly.' },
					{ time: '18:30', who: 'Sirkku Tahvanainen', text: '. Title and description coming shortly.' },
					{ time: '18:50', text: 'Short break' },
					{ time: '19:00', who: 'Janne Ikola', text: ', Verstos. Title and description coming shortly.' },
					{ time: '19:45', text: 'Short break' },
					{ time: '20:00', who: 'To be confirmed', text: '' },
					{ time: '20:30', text: 'Networking' },
					{ time: '21:00', text: 'The evening ends' },
				],
				button: ticket,
			},
			{
				kind: 'block',
				heading: 'Venue',
				body: ['The evening is held at The56Lounge, our community partner.', 'Isokatu 56, Oulu', { logos: ['the56'] }],
			},
			{
				kind: 'block',
				heading: 'Networking by Kohtaa',
				body: [
					'The first and the last half hour of the evening are for networking, face to face. Kohtaa is an app that helps you find the people you want to meet there.',
					'Kohtaa.com is our community partner.',
					{ logos: ['kohtaa'] },
				],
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
};

export const week2028: { en: Page } = {
	en: {
		route: 'week2028',
		title: 'Arctic AI Week 2028 – Arctic AI Association',
		description:
			'We are dreaming of organising the largest AI event in the Nordic countries: a week of events in Oulu and around the Nordics in spring 2028. Tell us if you want to build it.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Week 2028'],
				status: 'blueprint',
				body: [
					{
						lead: 'We are dreaming of organising the largest AI event in the Nordics: a week of events in Oulu and partner cities around the Nordics in spring 2028.',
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
				labels: ['Partner events', 'The large event', 'Hackathon'],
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
							'A programme for people who are not technical, with every session marked by Aurora-score expressing the technical level (Glow -> Arc -> Corona -> Solar Storm)',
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
							'A hackathon challenge with prize money',
						],
					},
					'An organisation that takes part may call itself an organiser, supporter or partner of the week in its own channels.',
					'Our annual Core partners have the priority right to the event partner packages.',
					{ links: [{ label: 'Annual partner levels', to: 'partners', hash: 'levels' }] },
				],
			},
			{
				kind: 'block',
				heading: 'Networking by Kohtaa',
				body: [
					'Networking at the week happens face to face. Kohtaa is an app that helps you find the people you want to meet there.',
					'Kohtaa.com is our community partner.',
					{ logos: ['kohtaa'] },
				],
			},
			{
				kind: 'navy',
				heading: 'Tell us you are interested',
				body: [{ lead: 'Fill in the form and we will be in touch as the plans move on.' }],
				actions: [interested],
			},
		],
	},
};
