import { discord, whatsapp } from './links';
import type { Link, Page } from './types';

const join: Link = { label: 'Join as a member', to: 'membership' };
const partner: Link = { label: 'Become a partner', to: 'partners' };

export const home: { en: Page } = {
	en: {
		route: 'home',
		title: 'Arctic AI Association – learn AI and use it responsibly',
		description:
			'An independent, non-profit association from Northern Finland. We help people learn AI and use it responsibly. Open to everyone.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic', 'intelligence'],
				sub: 'Connecting people and ideas.',
				label: 'Arctic intelligence – Connecting people and ideas.',
				body: [
					{
						lead: 'Starting from Northern Finland, we help the Nordics learn AI and use it responsibly, at work and in everyday life.',
					},
					{ strong: 'Open to everyone. No AI skills needed.' },
				],
				actions: [join, partner],
			},
			{
				kind: 'green',
				until: '2027-03-31',
				heading: 'Arctic AI Association kicks off! Join us!',
				body: [
					{ lead: 'Be one of the first. Join by 31 March and keep the "Founding Member" title for good.' },
					'Apply for membership by 31 March 2027 and get the title, as a person or as an organisation.',
					{ links: [{ label: 'Become a Founding Member', to: 'membership' }] },
				],
			},
			{
				kind: 'navy',
				heading: 'Everyone should get basic AI skills',
				body: [
					{
						lead: 'Everyone should get basic AI skills as a civic skill. No one is taking care of that today. We aim to fill this gap.',
					},
					'We are an association for people. We meet, help each other and learn together.',
					{ links: [{ label: 'About us', to: 'about' }] },
				],
				ticks: ['Understand what AI is and is not', 'Use it well', 'Stay critical of it'],
			},
			{
				kind: 'cards',
				heading: 'Come and meet us',
				cards: [
					{
						title: 'Arctic AI Night #1 – First Light',
						date: { day: '27', month: 'Jan 2027', iso: '2027-01-27' },
						text: [
							'Wed 27 January 2027, 17:30–21:00, The56Lounge. Talks and networking. Free for members, €10 for others.',
						],
						link: { label: 'Programme and tickets', to: 'night1' },
					},
					{
						title: 'AI-Lounge',
						date: { day: '20', month: 'Jan 2027', iso: '2027-01-20' },
						text: ["An open evening once a month at Hemingway's Oulu. The first one is on Wed 20 January 2027 at 19:00."],
						link: { label: 'About the AI-Lounge', to: 'events', hash: 'ai-lounge' },
					},
					{
						title: 'AI lunch',
						text: ['We meet over lunch and talk about AI. The dates are agreed in our WhatsApp community.'],
						link: { label: 'About the AI lunch', to: 'events', hash: 'ai-lunch' },
					},
				],
				more: { label: 'All events', to: 'events' },
			},
			{
				kind: 'cols',
				heading: 'What we are building',
				items: [
					{
						title: 'Arctic Intelligence',
						status: 'prep',
						text: [
							'A training programme for the people who teach and guide others: teachers, trainers and workplace mentors. The pre-survey opens in January 2027.',
						],
						link: { label: 'Arctic Intelligence', to: 'intelligence' },
					},
					{
						title: 'Arctic AI Week 2028',
						status: 'blueprint',
						text: [
							'We are dreaming of organising the largest AI event in the Nordic countries: a week of events in Oulu and around the Nordics in spring 2028. We are looking for people and organisations to build it with us.',
						],
						link: { label: 'Arctic AI Week 2028', to: 'week2028' },
					},
				],
			},
			{
				kind: 'rows',
				heading: 'Find your place at Arctic AI',
				items: [
					{
						title: 'Curious about AI',
						text: ['Come to an event. You do not need to be a member.'],
						link: { label: 'Events', to: 'events' },
					},
					{
						title: 'Becoming a member',
						text: [
							'Join as a member: a vote, partner benefits, member prices at events and your wishes considered. Planned for 2027: matchmaking.',
						],
						link: { label: 'Membership', to: 'membership' },
					},
					{
						title: 'Partner',
						text: ['Support our work for a year. Four levels, from support in kind to €5,000.'],
						link: { label: 'Partners', to: 'partners' },
					},
					{
						title: 'Alliance associate',
						text: ['Link your organisation, community or network with ours. No fee.'],
						link: { label: 'Arctic AI Alliance', to: 'alliance' },
					},
					{
						title: 'Volunteer',
						text: ['Give one evening, take one task or look after a whole area.'],
						link: { label: 'Volunteer', to: 'volunteer' },
					},
				],
			},
			{
				kind: 'block',
				layout: 'stack',
				heading: 'Stay in touch between events!',
				body: [
					'Our Discord and WhatsApp community are open to everyone. Discord has Finnish and English channels; WhatsApp is mainly in Finnish.',
					{ links: [discord, whatsapp] },
				],
			},
			{
				kind: 'block',
				layout: 'stack',
				heading: 'Our first community partners',
				body: [{ logos: ['kohtaa', 'the56'] }, { links: [partner] }],
			},
			{
				kind: 'navy',
				heading: 'Join us',
				body: [{ lead: 'Anyone who accepts our purpose and rules can join, as a person or as an organisation.' }],
				actions: [join, partner],
			},
		],
	},
};
