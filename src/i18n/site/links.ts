import { facebookUrl, githubUrl, linkedinUrl, ui, whatsappInviteUrl } from '../ui';
import type { Link } from './types';

/**
 * Addresses that are the same on the English and the Finnish pages: give each one here, once.
 * An empty string is an address that does not exist yet: its button shows as switched off.
 */
const shared = {
	/** Holvi ticket page for Arctic AI Night #1. */
	night1Tickets: 'https://holvi.com/shop/arcticai/product/26f5ae64a183cf4b47c4ee1eaa71f23a/',
};

/**
 * Addresses outside the site, in one place. The membership and volunteer forms, the
 * Arctic AI Pulse survey and the Arctic AI Week 2028 interest form differ by language.
 * If one of the shared addresses gets a Finnish version of its own, give it under `fi` after `...shared`.
 */
export const forms = {
	en: {
		membership: ui.en.membershipFormUrl,
		volunteer: ui.en.volunteerFormUrl,
		/** Arctic AI Pulse survey, English form. */
		pulse: 'https://forms.gle/DHx5REmsQDRxi1Zd9',
		/** Arctic AI Week 2028 interest form, English form. */
		week2028: 'https://forms.gle/8RezQDCtAkFaq4T39',
		...shared,
	},
	fi: {
		membership: ui.fi.membershipFormUrl,
		volunteer: ui.fi.volunteerFormUrl,
		/** Arctic AI Pulse survey, Finnish form. */
		pulse: 'https://forms.gle/kLPpPFHrMAyECZ5UA',
		/** Arctic AI Week 2028 interest form, Finnish form. */
		week2028: 'https://forms.gle/z5dRvxp2W1dfmNPW8',
		...shared,
	},
};

export const discord: Link = { label: 'Discord', href: ui.en.discordInviteUrl, icon: 'discord' };
export const whatsapp: Link = { label: 'WhatsApp community', href: whatsappInviteUrl, icon: 'whatsapp' };
/* The same two on the Finnish pages: the Finnish Discord invitation and the community's name in Finnish. */
export const discordFi: Link = { label: 'Discord', href: ui.fi.discordInviteUrl, icon: 'discord' };
export const whatsappFi: Link = { label: 'WhatsApp-yhteisö', href: whatsappInviteUrl, icon: 'whatsapp' };
export const linkedin: Link = { label: 'LinkedIn', href: linkedinUrl, icon: 'linkedin' };
export const facebook: Link = { label: 'Facebook', href: facebookUrl, icon: 'facebook' };
export const github: Link = { label: 'GitHub', href: githubUrl, icon: 'github' };

/**
 * Partner logos. `file` is a path under public/; with an empty `file` the name is shown as text.
 * Both files were taken from the partners' own sites on 4 December 2026, with their agreement:
 * - The56Lounge: the logo in the header of the56.fi, with the empty margin trimmed.
 * - Kohtaa: kohtaa.com has no logo file, so the mark and the name are cut from its social image (og.png).
 *   Replace it with an official logo file if Kohtaa sends one.
 */
export const partnerLogos = {
	kohtaa: { name: 'Kohtaa.com', url: 'https://kohtaa.com', file: '/partners/kohtaa.png', width: 400, height: 326 },
	the56: { name: 'The56Lounge', url: 'https://the56.fi', file: '/partners/the56lounge.webp', width: 682, height: 420 },
};
