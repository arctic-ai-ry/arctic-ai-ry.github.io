import type { RouteKey } from './routes';

/** How far along an activity is. The label text is in common.ts. */
export type Status = 'running' | 'starting' | 'prep' | 'planned' | 'blueprint';

export type IconKey = 'discord' | 'whatsapp' | 'linkedin' | 'facebook' | 'github';

export type LogoKey = 'kohtaa' | 'the56';

/** A link to a page of this site (`to`, with an optional anchor) or to an address (`href`). An empty `href` means the address is not known yet. */
export interface Link {
	label: string;
	to?: RouteKey;
	hash?: string;
	href?: string;
	icon?: IconKey;
}

/** A list line: plain, a bold opening with its text, or a line that ends in a link. */
export type Item = string | [string, string] | { text: string; link: Link };

/** The pieces a block of text is made of. A plain string is a paragraph. */
export type Bit =
	| string
	| { lead: string }
	| { strong: string }
	| { b: string; t: string }
	| { sub: string }
	| { list: Item[]; cols?: 2; plain?: boolean }
	| { links: Link[] }
	| { button: Link }
	| { steps: string[] }
	| { table: { head?: string[]; rows: string[][] } }
	| { note: string }
	| { status: Status }
	| { legend: [Status, string][] }
	| { logos: LogoKey[] }
	| { timeline: [string, string][] }
	| { quote: string }
	| { email: string }
	/* Text, an email address as a link, and optional text after it; big = the size of a lead. */
	| { mail: [string, string] | [string, string, string]; big?: boolean };

export interface DateBlock {
	day: string;
	month: string;
	iso: string;
}

/** One item in a group of cards, columns or rows. */
export interface Card {
	title: string;
	id?: string;
	date?: DateBlock;
	status?: Status;
	text?: string[];
	link?: Link;
	links?: Link[];
}

export type TalkLang = 'fi' | 'en';

/** What a speaker talks about in an event's programme: the title is always shown, the description opens from a plus.
    `spoken` is the language the talk is given in, `slides` the language of its material. */
export interface Talk {
	title: string;
	about: string;
	spoken: TalkLang;
	slides: TalkLang;
}

interface Base {
	id?: string;
	/** Left out of the page until switched on. */
	hidden?: boolean;
	/** Shown up to and including this day (YYYY-MM-DD). Checked when the site is built. */
	until?: string;
}

export type Section = Base &
	(
		| {
				kind: 'hero';
				title: string[];
				sub?: string;
				/** The whole title as one sentence, for screen readers, when it is split into title and sub. */
				label?: string;
				/** The language of the title and sub, when it is not the page's own: the tagline is English on the Finnish Home too. */
				titleLang?: string;
				status?: Status;
				body?: Bit[];
				date?: DateBlock;
				facts?: string[];
				after?: Bit[];
				actions?: Link[];
				links?: Link[];
				/** `logo`: the large logo beside the title, with the association's official name under it. */
				figure?: 'alliance' | 'logo';
				/** What the figure shows, for screen readers. */
				figureAlt?: string;
				/** The words drawn in the Alliance figure: one entry per group, each as its lines. */
				figureLabels?: string[][];
		  }
		| { kind: 'green'; heading: string; body: Bit[] }
		/* email: the address large beside the heading, with a button that copies it. after: text under the ticks.
		   smallTicks: tick titles a size down, for longer titles. */
		| {
				kind: 'navy';
				heading: string;
				body?: Bit[];
				ticks?: (string | [string, string])[];
				smallTicks?: boolean;
				after?: Bit[];
				actions?: Link[];
				email?: string;
		  }
		| { kind: 'cards'; heading?: string; status?: Status; cards: Card[]; more?: Link }
		| { kind: 'cols'; heading?: string; items: Card[] }
		| { kind: 'rows'; heading?: string; status?: Status; items: Card[] }
		| { kind: 'block'; heading: string; body: Bit[]; layout?: 'rail' | 'stack' | 'wide'; quiet?: boolean }
		| { kind: 'split'; heading?: string; blocks: { heading: string; id?: string; body: Bit[] }[]; after?: Bit[] }
		| { kind: 'figure'; figure: 'spread' | 'week'; heading: string; body: Bit[]; alt: string; labels?: string[] }
		| {
				kind: 'levels';
				heading: string;
				names: string[];
				rows: { label: string; values: string[] }[];
				after?: Bit[];
		  }
		| {
				kind: 'schedule';
				heading: string;
				/** `whoHref`: the speaker's LinkedIn profile; the name becomes a link to it. */
				rows: { time: string; who?: string; whoHref?: string; text: string; talk?: Talk }[];
				/** The language tags of a talk: the word on the tag ("Talk", "Slides"), which a flag follows,
				    and the sentence that explains it for each language ("The talk is given in Finnish"). */
				talkTags?: Record<'spoken' | 'slides', { label: string; tip: Record<TalkLang, string> }>;
				button?: Link;
				/** The words before Kohtaa's logo in the small label under the programme, such as "Networking by". */
				networking?: string;
		  }
		| {
				kind: 'board';
				heading: string;
				/** `photo` is a portrait in `public/board/` (480 × 600, made by `scripts/board-photos.py`). Without one the person is shown with initials. */
				people: { name: string; role?: string; photo?: string }[];
		  }
		| {
				kind: 'contacts';
				cards: { title: string; email: string }[];
				postal: { title: string; lines: string[] };
				links?: Link[];
		  }
		| {
				kind: 'downloads';
				heading: string;
				lead: string;
				items: { title: string; text: string; alt: string; svg: string; png: string; ground: 'white' | 'navy' | 'blue' }[];
		  }
	);

export interface Page {
	route: RouteKey;
	/** The browser title, in full. */
	title: string;
	description: string;
	sections: Section[];
}
