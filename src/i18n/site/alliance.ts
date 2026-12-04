import { mail } from './links';
import type { Link, Page } from './types';

const write: Link = { label: 'Write to us', href: mail('alliance@arcai.fi') };

export const alliance: { en: Page } = {
	en: {
		route: 'alliance',
		title: 'Arctic AI Alliance – Arctic AI Association',
		description:
			'Organisations, communities and networks linked with Arctic AI and with each other. No fee and no contract. Get in touch at alliance@arcai.fi.',
		sections: [
			{
				kind: 'hero',
				title: ['Arctic AI', 'Alliance'],
				figure: 'alliance',
				figureAlt: 'Arctic AI in the middle, associates around it, with lines both to Arctic AI and between the associates.',
				body: [
					{
						lead: 'The Arctic AI Alliance links organisations, communities and networks with us and with each other.',
					},
					'The ones who gain are our members, the networks themselves and the general public.',
				],
				actions: [write],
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
					'An associate is not a member, so it has no vote and no member benefits.',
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
							'We briefly agree on the purpose of the alliance: what you bring and what you wish from us.',
							'The board approves.',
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
				heading: 'Get in touch',
				body: [{ email: 'alliance@arcai.fi' }],
				actions: [write],
			},
		],
	},
};
