import { facebookUrl, githubUrl, linkedinUrl, ui, whatsappInviteUrl } from '../ui';
import type { Link } from './types';

/**
 * Addresses outside the site, in one place. The forms differ by language.
 * An empty string is an address that does not exist yet: its button shows as switched off.
 */
export const forms = {
	en: {
		membership: ui.en.membershipFormUrl,
		volunteer: ui.en.volunteerFormUrl,
		/** Holvi ticket page for Arctic AI Night #1. */
		night1Tickets: '',
		/** Arctic AI Week 2028 interest form. */
		week2028: '',
		/** Arctic AI Pulse survey. */
		pulse: '',
	},
};

export const mail = (address: string) => `mailto:${address}`;

export const discord: Link = { label: 'Discord', href: ui.en.discordInviteUrl, icon: 'discord' };
export const whatsapp: Link = { label: 'WhatsApp community', href: whatsappInviteUrl, icon: 'whatsapp' };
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
