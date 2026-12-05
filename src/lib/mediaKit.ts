/**
 * Turns the media kit file of the design system (src/media-kit/templates/media-kit/media-kit.html) into the
 * pieces of a web page. The file is one document with Finnish and English side by side, every text written
 * twice as <span lang="fi">…</span><span lang="en">…</span>, and with links to the design system's own files.
 */
import type { SiteLocale } from './site';

/** The document without the other language: every element marked with it is taken out, whatever is inside it. */
export function oneLanguage(html: string, keep: SiteLocale) {
	const drop = keep === 'fi' ? 'en' : 'fi';
	const opening = new RegExp(`<([a-z0-9]+)\\b[^>]*\\slang="${drop}"[^>]*>`, 'g');
	let out = '';
	let at = 0;
	for (let hit = opening.exec(html); hit; hit = opening.exec(html)) {
		/* Find the end of this element: count the elements of the same name that open and close inside it. */
		const tags = new RegExp(`<${hit[1]}\\b[^>]*>|</${hit[1]}>`, 'g');
		tags.lastIndex = opening.lastIndex;
		let depth = 1;
		let end = -1;
		for (let tag = tags.exec(html); tag; tag = tags.exec(html)) {
			depth += tag[0].startsWith('</') ? -1 : 1;
			if (depth === 0) {
				end = tags.lastIndex;
				break;
			}
		}
		if (end === -1) throw new Error(`Media kit: a <${hit[1]} lang="${drop}"> is never closed.`);
		out += html.slice(at, hit.index);
		at = end;
		opening.lastIndex = end;
	}
	return out + html.slice(at);
}

/**
 * The media kit for a web page in one language:
 * - `style`: the document's own style rules,
 * - `body`: its pages,
 * - `script`: the script that draws the Alliance figure into the page.
 * `assetUrl` gives the address of a design system picture on this site, from its path under assets/.
 */
export function mediaKitParts(file: string, locale: SiteLocale, assetUrl: (path: string) => string) {
	const local = (text: string) =>
		text
			/* Pictures: from the design system's folders to their addresses on this site. */
			.replace(/(?:\.\.\/)+assets\/([\w./-]+)/g, (_, path: string) => assetUrl(path))
			/* Links to arcai.fi lead to this site's own pages. */
			.replaceAll('href="https://arcai.fi/', 'href="/');
	const style = /<style>([\s\S]*?)<\/style>/.exec(file)?.[1];
	const whole = /<body[^>]*>([\s\S]*)<\/body>/.exec(file)?.[1];
	if (style === undefined || whole === undefined) throw new Error('Media kit: the file has no <style> or no <body>.');
	const scripts = [...whole.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((hit) => hit[1]);
	const body = withoutPhone(whole.replace(/<script[\s\S]*?<\/script>/g, ''));
	return { style: local(style), body: local(oneLanguage(body, locale)), script: local(scripts.join('\n')) };
}

/**
 * The media contact's phone number is for the press material only (the PDF): it is never on the website.
 * scripts/sync-media-kit.mjs leaves it out of the copy. This stops the build if a phone number is there all the same.
 */
function withoutPhone(html: string) {
	const found = /\+\d{2,3}[\s\d]{7,}/.exec(html.replace(/<[^>]*>/g, ' '));
	if (found) {
		throw new Error(`Media kit: the phone number "${found[0].trim()}" would be shown on the website. scripts/sync-media-kit.mjs should have left it out.`);
	}
	return html;
}
