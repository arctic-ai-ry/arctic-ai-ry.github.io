import { discord, forms, whatsapp } from './links';
import type { Link, Page } from './types';

const apply: Link = { label: 'Apply for membership', href: forms.en.membership };

export const membership: { en: Page } = {
	en: {
		route: 'membership',
		title: 'Membership – Arctic AI Association',
		description:
			'Join Arctic AI as a person or an organisation. Fees from €10. Apply by 31 March 2027 to become a founding member.',
		sections: [
			{
				kind: 'hero',
				title: ['Become', 'a member'],
				body: [
					{
						lead: 'Anyone who accepts our purpose and rules can join, as a person or as an organisation. You do not need AI experience.',
					},
					"As a member you have a say in what we do. The application form asks what you wish for, and a full member has a vote. Every member also strengthens our funding applications, and funding is what will enable us to fulfil our members' wishes.",
				],
				actions: [apply],
			},
			{
				kind: 'green',
				until: '2027-03-31',
				heading: 'Be one of the first. Join by 31 March and keep the title for good.',
				body: [
					'Send your application by 31 March 2027 and you will become a founding member. This applies to people and organisations alike.',
					{ links: [apply] },
				],
			},
			{
				kind: 'split',
				blocks: [
					{
						heading: 'For individuals',
						body: [
							{
								list: [
									'A vote and a say in what the association does',
									'Member prices at events',
									"Open materials made for members' needs first",
									'A network across the North',
									'Benefits from our partners',
								],
							},
							'Planned for 2027: events for members only, and matchmaking.',
						],
					},
					{
						heading: 'For companies, public sector and non-profit organisations',
						body: [
							{
								list: [
									'Same as individual members',
									'Member prices at events for three of your people (small company tier) or ten (larger companies and other organisations). Your contact person gets a code to share with them for Holvi purchases.',
									'Networking with other companies, professionals, Alliance associates, students and researchers',
									'A place to find know-how and to offer yours',
								],
							},
							"Planned for 2027: a listing in Members' AI services, tailored joint-trainings, and matchmaking.",
						],
					},
				],
				after: [
					'For visibility, talks and joint evenings, see Partners. To link your organisation with ours without a membership, see the Arctic AI Alliance.',
					{
						links: [
							{ label: 'Partners', to: 'partners' },
							{ label: 'Arctic AI Alliance', to: 'alliance' },
						],
					},
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'Fees until 31 December 2027',
				body: [
					{
						table: {
							head: ['Member', 'Fee', 'Vote'],
							rows: [
								['Individual', '€20', 'Yes'],
								['Student or pensioner', '€10', 'Yes'],
								['Company, turnover up to €1 million', '€50', 'Yes'],
								['Company, turnover over €1 million', '€200', 'Yes'],
								['Other non-profit actor: schools, municipalities, research institutes, associations', '€200', 'Yes'],
								['Supporting member, individual', '€20', 'No'],
								['Supporting member, organisation', '€200', 'No'],
							],
						},
					},
					'A supporting member gets invitations and member prices at events, and may attend meetings and speak, but not vote.',
				],
			},
			{
				kind: 'block',
				layout: 'wide',
				heading: 'How joining works',
				body: [
					{
						steps: [
							'Fill in the membership form.',
							'The board handles applications about once a month.',
							'You get the decision and the payment instructions by email.',
							'Your membership starts when the fee is paid.',
						],
					},
					{ button: apply },
				],
			},
			{
				kind: 'block',
				heading: 'Showing your membership',
				body: [
					'You are very welcome to show your membership on LinkedIn, other social media and on your own website. An individual member shows it as a person; a company or organisation member shows its own membership.',
				],
			},
			{
				kind: 'block',
				heading: 'Not ready yet?',
				body: [
					'Come to an open event, or join our Discord or WhatsApp community first. Both are open to everyone.',
					{ links: [{ label: 'Events', to: 'events' }, discord, whatsapp] },
				],
			},
		],
	},
};
