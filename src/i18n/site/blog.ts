import { ui } from '../ui';

/** The text of the blog's front page and the labels on posts, in both languages. */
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
			association: 'Arctic AI',
			partner: 'Associate',
			visitor: 'Visiting writer',
			genai: 'GenAI',
		},
		labelsHeading: 'What the labels mean',
		/* Each label, drawn as the tag the posts carry, and what it means. */
		labelsText: [
			['association', 'Written by us.'],
			['partner', 'Written by a regular contributor.'],
			['visitor', 'Written by a guest from outside the association.'],
			['genai', 'Mostly AI-generated text.'],
		] as ['association' | 'partner' | 'visitor' | 'genai', string][],
		published: ui.en.publishedLabel,
		name: ui.en.blogLabel,
	},
	fi: {
		title: 'Blogi – Arctic AI Association',
		description: 'Kirjoituksia Arctic AI Associationilta, kumppaneiltamme ja vierailevilta kirjoittajilta.',
		heading: ['Blogi'],
		lead: 'Kirjoituksia yhdistykseltä, kumppaneiltamme ja vierailevilta kirjoittajilta.',
		groups: {
			association: 'Yhdistykseltä',
			partner: 'Kumppaneilta',
			visitor: 'Vierailevilta kirjoittajilta',
		},
		labels: {
			association: 'Arctic AI',
			partner: 'Avustaja',
			visitor: 'Vieraileva kirjoittaja',
			genai: 'GenAI',
		},
		labelsHeading: 'Mitä tunnisteet tarkoittavat',
		/* Each label, drawn as the tag the posts carry, and what it means. */
		labelsText: [
			['association', 'Meidän kirjoittamamme.'],
			['partner', 'Vakituisen avustajan kirjoittama.'],
			['visitor', 'Yhdistyksen ulkopuolisen vieraan kirjoittama.'],
			['genai', 'Pääosin tekoälyn tuottamaa tekstiä.'],
		] as ['association' | 'partner' | 'visitor' | 'genai', string][],
		published: ui.fi.publishedLabel,
		name: ui.fi.blogLabel,
	},
};

/** The blog's text for a language. Anything that is not English is Finnish. */
export function blogText(locale?: string): (typeof blog)['en'] {
	return locale === 'en' ? blog.en : blog.fi;
}
