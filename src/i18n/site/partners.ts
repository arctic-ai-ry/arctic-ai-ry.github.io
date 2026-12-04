import { mail } from './links';
import type { Link, Page } from './types';

const become: Link = { label: 'Become a partner', href: mail('kumppanit@arcai.fi') };

export const partners: { en: Page } = {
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
				actions: [become],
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
					'Every partner gets a yearly one-page summary of our partnership income and how it was used. A yearly thank-you evening is planned to thank our partners and volunteers.',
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
					'The annual partnerships support our long-term work and our small events. Bigger events, such as Arctic AI Week 2028, have their own partners and sponsors. You can also sponsor a single event or a programme.',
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
							'We work for people, and our partners get to help us with this goal; thus, partners have an equal say in our direction as our other members.',
						],
					},
				],
			},
			{
				kind: 'navy',
				heading: 'Start here',
				body: [{ email: 'kumppanit@arcai.fi' }],
				actions: [become],
			},
		],
	},
};
