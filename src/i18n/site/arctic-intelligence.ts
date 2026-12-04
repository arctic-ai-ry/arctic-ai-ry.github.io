import type { Page } from './types';

export const intelligence: { en: Page } = {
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
				alt: 'One trainer in the middle, the people they teach around them, and the people those teach in an outer ring.',
				body: [
					'The people who teach pass on what they learn to their own students and colleagues. That way AI skills reach schools and workplaces across the North, and more people than we could teach ourselves.',
				],
			},
			{
				kind: 'split',
				blocks: [
					{
						heading: 'For whom',
						body: ['The programme is open to everyone. Half of the seats are reserved for those who teach and guide others.'],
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
							'Become a trainer or material creator.',
							{ text: 'Sponsor the programme.', link: { label: 'Partners', to: 'partners' } },
						],
					},
					'Registration for the pilot workshops and for trainers starts later.',
				],
			},
		],
	},
};
