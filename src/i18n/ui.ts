export const locales = ['fi', 'en'] as const;

export type Locale = (typeof locales)[number];

export const whatsappInviteUrl = 'https://chat.whatsapp.com/FynC9sIxryT2vi4iuSSSca';

export const githubUrl = 'https://github.com/arctic-ai-ry';

export const linkedinUrl = 'https://www.linkedin.com/company/arctic-ai-association/';

export const facebookUrl = 'https://www.facebook.com/arcticaiassociation';

/** Short texts and form addresses that the pages' own text files read from here. */
export interface SiteCopy {
	skip: string;
	navLabel: string;
	menuLabel: string;
	languageLabel: string;
	homeLabel: string;
	membershipFormUrl: string;
	opensInNewTab: string;
	/** The same Discord invitation in both languages. */
	discordInviteUrl: string;
	blogLabel: string;
	publishedLabel: string;
	volunteerFormUrl: string;
}

export const ui: Record<Locale, SiteCopy> = {
	fi: {
		skip: 'Siirry sisältöön',
		navLabel: 'Päävalikko',
		menuLabel: 'Valikko',
		languageLabel: 'Kieli',
		homeLabel: 'Etusivu',
		membershipFormUrl: 'https://forms.gle/5Ns3Y9PgondNUw9v8',
		opensInNewTab: '(avautuu uuteen välilehteen)',
		discordInviteUrl: 'https://discord.gg/yBsyDP3S3H',
		blogLabel: 'Blogi',
		publishedLabel: 'Julkaistu',
		volunteerFormUrl: 'https://forms.gle/JU4RqHHPPaeEb6ay6',
	},
	en: {
		skip: 'Skip to content',
		navLabel: 'Main menu',
		menuLabel: 'Menu',
		languageLabel: 'Language',
		homeLabel: 'Home',
		membershipFormUrl: 'https://forms.gle/F3dEfpvxGnT6xL6h6',
		opensInNewTab: '(opens in a new tab)',
		discordInviteUrl: 'https://discord.gg/yBsyDP3S3H',
		blogLabel: 'Blog',
		publishedLabel: 'Published',
		volunteerFormUrl: 'https://forms.gle/kr27kcyjYyND9RxT6',
	},
};
