import { forms } from './links';
import type { Link, Page } from './types';

const signUp: Link = { label: 'Sign up as a volunteer', href: forms.en.volunteer };

export const volunteer: { en: Page } = {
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
				heading: 'Founding contributor',
				body: [
					'Join us to build the association now and earn the "Founding Contributor" title by your contribution. You help us grow and keep the title for good!',
					'A person or an organization contributing in a meaningful way by the end of 2027 will earn the title.',
				],
			},
			{
				kind: 'block',
				heading: 'Arctic AI Aurora Crew',
				body: [
					{ status: 'planned' },
					'We believe that working hard and making a difference needs to be recognized! At the end of every year, our hardworking volunteers will become part of the Arctic AI Aurora Crew, our elite group of volunteers. We wish to be able to organize a yearly thank-you evening to celebrate these volunteers as our association gets momentum!',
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
};
