import { ui } from '../ui';

/** The text of the blog's front page and the labels on posts. */
export const blog = {
	en: {
		title: 'Blog – Arctic AI Association',
		description: 'Writing from Arctic AI Association, its partners and visiting writers.',
		heading: ['Blog'],
		lead: 'Writing from the association, our partners and visiting writers.',
		groups: {
			association: 'From the association',
			partner: 'From partners',
			visitor: 'From visiting writers',
		},
		labels: {
			association: 'Association',
			partner: 'Partner',
			visitor: 'Visiting writer',
			genai: 'GenAI',
		},
		labelsHeading: 'What the labels mean',
		labelsText: [
			['Association:', 'written by us.'],
			['Partner:', 'written by one of our partners.'],
			['Visiting writer:', 'written by a guest from outside the association.'],
			['GenAI:', 'mostly AI-generated text.'],
		] as [string, string][],
		published: ui.en.publishedLabel,
		name: ui.en.blogLabel,
	},
};
