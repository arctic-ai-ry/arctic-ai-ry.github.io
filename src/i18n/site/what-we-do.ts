import { discord, forms, whatsapp } from './links';
import type { Page } from './types';

export const whatWeDo: { en: Page } = {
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
							['planned', 'we intend to do it in 2027.'],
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
};
