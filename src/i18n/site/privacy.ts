/** A list line of a document: plain, or with a bold opening, and with sub-lines under it. */
export type DocItem = string | { lead?: string; text: string; lines?: string[]; tail?: string };

export type DocBlock = { type: 'p'; text: string; email?: string } | { type: 'list'; items: DocItem[] };

export interface DocSection {
	title: string;
	blocks: DocBlock[];
}

/** The privacy notice, as rewritten for the new site. */
export const privacy = {
	en: {
		browserTitle: 'Privacy – Arctic AI Association',
		description:
			'How Arctic AI Association ry handles personal data: membership, events, volunteering, forms, payments and website analytics.',
		title: 'Privacy',
		/* The date of the latest update, shown under the heading. */
		eyebrow: 'Drawn up on 2 November 2026, updated on 8 December 2026',
		intro:
			'Privacy and register notice of Arctic AI Association ry, drawn up under the EU General Data Protection Regulation (GDPR) and the Finnish Associations Act (503/1989).',
		contentsLabel: 'Contents',
		sections: [
			{
				title: '1. Controller',
				blocks: [
					{ type: 'p', text: 'Arctic AI Association ry. Business ID 3663885-8. Domicile Oulu.' },
					{
						type: 'p',
						text: 'The contact person for data protection is Elina Heikkinen, chair of the board:',
						email: 'info@arcai.fi',
					},
				],
			},
			{
				title: '2. Name of the register',
				blocks: [
					{ type: 'p', text: 'The member, event, stakeholder and volunteer register of Arctic AI Association ry.' },
				],
			},
			{
				title: '3. Why we process personal data, and on what legal basis',
				blocks: [
					{
						type: 'list',
						items: [
							{
								lead: 'Legal obligation',
								text: '(GDPR Article 6(1)(c)): the Finnish Associations Act, section 11, requires us to keep a list of our members. The Accounting Act requires us to keep the vouchers relating to membership fees.',
							},
							{
								lead: 'Membership relationship and legitimate interest',
								text: '(GDPR Article 6(1)(b) and (f)): handling membership applications, invoicing membership fees, communicating with members, and organising training, workshops and events.',
							},
							{
								lead: 'Consent',
								text: '(GDPR Article 6(1)(a)): sending newsletters to people other than members, measuring the use of this website with Google Analytics, and any publication of photographs or lists of participants in connection with events.',
							},
							{
								lead: 'Volunteering',
								text: "(consent, GDPR Article 6(1)(a)): if you sign up as a volunteer, we use your data to tell you about volunteer tasks and event shifts, to agree on tasks, to keep the volunteer pool up to date and, if you ask, to write you a volunteer certificate. You can withdraw your consent at any time. The minimum age for volunteering is 15. If you are 15–17, we ask for a guardian's approval before your first task.",
							},
						],
					},
				],
			},
			{
				title: '4. What data we hold',
				blocks: [
					{
						type: 'list',
						items: [
							{ lead: 'Individual members:', text: 'full name and domicile, which the Associations Act requires.' },
							{
								lead: 'Company and other organisation members:',
								text: "the organisation's official name, domicile and business ID, which the Associations Act requires, and the name and title of the contact person.",
							},
							{ lead: 'Contact details:', text: 'email address, telephone number and invoicing or postal address.' },
							{
								lead: 'Membership and activities:',
								text: 'member class, the start and end dates of membership, records of fee payments, and attendance at our events.',
							},
							{ lead: 'Event tickets:', text: 'what you give when you get a ticket.' },
							{
								lead: 'Volunteers:',
								text: '',
								lines: [
									'name and email address',
									'how you would like to take part: start now, join the volunteer pool, or both',
									'the kind of task you prefer and your areas of interest',
									'language skills',
									'a free description of your skills',
									'where you heard about us',
									'if you are under 18, your age and whether a guardian has approved',
									'newsletter subscription',
									'notes on your volunteering, such as agreed tasks and shifts and the dates of contacts',
								],
							},
						],
					},
				],
			},
			{
				title: '5. Where the data comes from',
				blocks: [
					{
						type: 'p',
						text: 'From you, or from the representative of your organisation: through the membership form, by email, or when you get a ticket or register for an event or a workshop.',
					},
					{
						type: 'p',
						text: "Volunteers' data comes from the volunteers themselves: through the volunteer form, by email or at events. For volunteers under 18, the guardian's approval comes from the guardian.",
					},
				],
			},
			{
				title: '6. The services we use, and transfers outside the EU or the EEA',
				blocks: [
					{ type: 'p', text: 'We do not sell your data or disclose it to outside parties for commercial purposes.' },
					{
						type: 'p',
						text: 'We use cloud services in our administration, such as Google Workspace, and tools for financial administration. Our membership form, our volunteer form and the Arctic AI Week 2028 interest form are Google Forms. These service providers may also process data outside the EU or the EEA, for example in the United States. Such transfers rely on the standard contractual clauses approved by the European Commission or on the EU–US Data Privacy Framework.',
					},
					{
						type: 'p',
						text: 'Volunteer form responses are stored in Google Workspace (Google Forms and Google Sheets).',
					},
					{
						type: 'p',
						text: 'Event tickets are sold and membership fees are paid through Holvi, which handles the payment.',
					},
					{
						type: 'p',
						text: 'Joining our WhatsApp community and our Discord server is voluntary, and you join on your own initiative through a link we share. In the WhatsApp community your phone number is visible to the other members. In these services your data is processed by the service providers (WhatsApp / Meta and Discord) under their own terms. We do not transfer data from these services into the volunteer register.',
					},
				],
			},
			{
				title: '7. Cookies, analytics and server logs on this website',
				blocks: [
					{
						type: 'list',
						items: [
							{
								lead: 'Google Analytics, only with your consent.',
								text: 'Google Analytics runs only if you accept it in the cookie banner. Then it sets cookies and measures how the site is used. If you have not accepted, it sets no cookies and nothing is measured. You can change your choice at any time from "Cookie settings" at the bottom of every page.',
							},
							{
								lead: 'No marketing cookies.',
								text: 'Apart from Google Analytics, the site uses no tracking or marketing cookies.',
							},
							{
								lead: 'Server logs.',
								text: 'The site is published on GitHub Pages. The provider may collect technical server logs, such as the IP address, browser type and time of the visit, for the operation and security of the service. These logs are not combined with our member register. The provider decides how long the logs are kept.',
							},
						],
					},
				],
			},
			{
				title: '8. How long we keep the data',
				blocks: [
					{
						type: 'list',
						items: [
							'Member data is kept for as long as the membership lasts. After it ends, the data is removed from the member register within one year at the latest.',
							"If the board does not accept a membership application, the applicant's data is deleted immediately after the decision.",
							'Invoicing data relating to membership fees is kept for six years from the end of the calendar year in which the financial year ended, as the Accounting Act requires.',
							"Volunteers' data: we check every year whether you still want to be in the volunteer pool. The data is deleted when you ask for it or withdraw your consent, and at the latest 24 months after the last contact. If you ask, the data needed for a volunteer certificate (name, tasks and period) may be kept longer.",
						],
					},
				],
			},
			{
				title: '9. How the data is protected',
				blocks: [
					{
						type: 'p',
						text: 'The register is handled confidentially. The electronic systems are protected by personal user accounts, strong passwords and two-factor authentication. Access is limited to the board members and officers whose duties require it, such as handling membership applications and invoicing. Only the board and a designated volunteer coordinator have access to the volunteer register.',
					},
				],
			},
			{
				title: '10. Artificial intelligence and automated decisions',
				blocks: [
					{
						type: 'p',
						text: 'We use AI tools in our administrative routines and communications. Personal data from the member register is never entered as training data for public AI models. Personal data is not used for automated decision-making or profiling that would have legal effects on you. Membership applications are always considered and accepted by the board.',
					},
				],
			},
			{
				title: '11. Your rights',
				blocks: [
					{ type: 'p', text: 'Under the GDPR you have the right to:' },
					{
						type: 'list',
						items: [
							'See the personal data we hold about you.',
							'Ask us to correct or erase data that is inaccurate, incomplete or outdated.',
							'Restrict or object to the processing of your data.',
							'Withdraw a consent at any time, for example a newsletter subscription, your place in the volunteer pool or Google Analytics.',
							'Lodge a complaint with the supervisory authority, the Office of the Data Protection Ombudsman (tietosuoja.fi), if you consider that the processing of your personal data infringes data protection law.',
						],
					},
					{
						type: 'p',
						text: 'Send requests about your personal data in writing to the contact person named in section 1.',
					},
				],
			},
		] as DocSection[],
	},
};
