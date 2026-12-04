import type { Page } from './types';

export const about: { en: Page } = {
	en: {
		route: 'about',
		title: 'About – Arctic AI Association',
		description:
			'An independent, non-profit association founded in Oulu in October 2026. Why we exist, how we work, how we are funded and who is on the board.',
		sections: [
			{
				kind: 'hero',
				title: ['About', 'Arctic AI'],
				body: [
					{
						lead: 'Arctic AI Association ry is an independent, non-profit association, founded in Oulu in October 2026. We come from under the Northern Lights.',
					},
					'Starting from Northern Finland, we help the Nordics learn AI and use it responsibly, at work and in everyday life.',
				],
			},
			{
				kind: 'block',
				heading: 'Why we exist',
				body: [
					'We want basic AI skills to be a civic skill that everyone gets. We advance understanding, skills and research in AI, and its responsible, safe and ethical use.',
					'We are an association for people, not a cluster of large companies. When people gain, their companies gain. We are here for companies, older people, professionals, students, the public sector and even children: everyone who is interested in AI.',
					{ sub: 'Our vision' },
					{ quote: 'Under the Northern Lights, all AI people come together to learn, grow and enjoy.' },
				],
			},
			{
				kind: 'navy',
				heading: 'What AI literacy means',
				body: [{ lead: 'AI literacy is one of the main things we aim to teach. It has three parts.' }],
				ticks: [
					['Understand what AI is and is not.', 'Know roughly how it works, what it can do and what it cannot.'],
					['Use it well.', 'Choose the right tool for the task and know how to get a useful result.'],
					[
						'Stay critical of it.',
						'AI can be wrong and still sound sure. Check what it gives you, and make the decision yourself.',
					],
				],
			},
			{
				kind: 'block',
				heading: 'How we work',
				body: [
					{
						list: [
							['We help each other.', 'Come with a question, share what you have learned.'],
							['Open to everyone.', 'Beginners and professionals are equally welcome.'],
							['Neutral ground.', 'Partners get visibility, never our endorsement.'],
							['We do what we teach.', 'We use AI in our own work and share how.'],
							[
								'We work with others.',
								'We strive to build connections with the other AI networks and stakeholders in the region.',
							],
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'What we do not do',
				body: [
					{
						plain: true,
						list: [
							'We do not consult or recommend a commercial vendor.',
							'We never hand your contact details to a partner.',
							'We do not promise jobs, study credits or funding currently, these may change as the association grows.',
						],
					},
				],
			},
			{
				kind: 'block',
				heading: 'How we are funded',
				body: [
					{
						cols: 2,
						list: [
							'Membership fees',
							'Partnerships and sponsorships',
							'Grants and public funding',
							'Event tickets',
							'Paid trainings',
							'Store products',
						],
					},
					'We do not seek profit. The income pays for our events, training and content, which we keep as open as possible.',
				],
			},
			{
				kind: 'board',
				id: 'board',
				heading: 'The board',
				people: [
					{ name: 'Elina Heikkinen', role: 'chair' },
					{ name: 'Janne Ikola', role: 'vice chair' },
					{ name: 'Satu Nikula', role: 'secretary' },
					{ name: 'Teuvo Virsu', role: 'treasurer' },
					{ name: 'Kari Vierimaa' },
					{ name: 'Pekka Salo' },
					{ name: 'Petteri Heikkinen', role: 'deputy member' },
				],
			},
			{
				kind: 'block',
				quiet: true,
				heading: 'Association facts',
				body: [
					{
						plain: true,
						list: [
							'Arctic AI Association ry',
							'Business ID 3663885-8',
							'Founded in Oulu on 14 October 2026, registered on 20 October 2026',
						],
					},
					{ links: [{ label: 'Rules', to: 'rules' }] },
				],
			},
		],
	},
};
