// Brings the media kit from the design system into this site.
//
// The media kit is made in the design system (the arcai-ai-design-system repo, templates/media-kit/); how to update
// it is told there, in guidelines/14-media-kit.md. The site shows the same document as a page in both languages
// (/fi/mediapaketti/ and /en/media-kit/), drawn by src/components/site/MediaKitView.astro from the copies in
// src/media-kit/. The copies keep the design system's own folders, so the links between them work as they are.
// One thing is left out of the copy: the media contact's phone number, which is for the PDF only.
//
// After the kit has changed in the design system:
//   node scripts/sync-media-kit.mjs <path to the design system repo>
// then build the site and look at both pages. Never edit the copies here: the next run replaces them.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = 'templates/media-kit/media-kit.html';
const files = [kit, 'templates/media-kit/alliance-net.js', 'tokens/tokens.css', 'components/arcai.css', 'components/brochure.css'];

const from = process.argv[2] ? path.resolve(process.argv[2]) : '';
const to = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/media-kit');
if (!from || !fs.existsSync(path.join(from, kit))) {
	console.error(`Give the path to the design system repo: node scripts/sync-media-kit.mjs <path>\nNo ${kit} was found in "${from}".`);
	process.exit(1);
}

/* The pictures the copied files point to (logos, check-marks): every path that leads into assets/. */
const assets = new Set();
for (const file of files) {
	const text = fs.readFileSync(path.join(from, file), 'utf8');
	for (const [, link] of text.matchAll(/["'(]((?:\.\.\/)+assets\/[\w./-]+)/g)) {
		assets.add(path.posix.join(path.posix.dirname(file), link));
	}
}

fs.rmSync(to, { recursive: true, force: true });
for (const file of [...files, ...[...assets].sort()]) {
	const source = path.join(from, file);
	if (!fs.existsSync(source)) {
		console.error(`Missing in the design system: ${file}`);
		process.exit(1);
	}
	fs.mkdirSync(path.dirname(path.join(to, file)), { recursive: true });
	fs.copyFileSync(source, path.join(to, file));
	console.log('copied ' + file);
}

/* The media contact's phone number is for the press material only (the PDF): it is never on the website, and so
   not in this repo either. The list line that holds it is left out of the copy; the site's build stops if a phone
   number is still there (src/lib/mediaKit.ts). */
const copy = path.join(to, kit);
const text = fs.readFileSync(copy, 'utf8');
const withoutPhone = text
	.replace(/[ \t]*<li>\s*(?:<b>)?\s*\+\d[\d\s]{6,}\d\s*(?:<\/b>)?\s*<\/li>\r?\n?/g, '')
	.replace(/[ \t]*<ul class="closing__lines">\s*<\/ul>\r?\n?/g, '');
if (withoutPhone !== text) {
	fs.writeFileSync(copy, withoutPhone);
	console.log('left out of the copy: the phone number on the closing page');
}
console.log(`\n${files.length + assets.size} files in src/media-kit. Now build the site and look at /fi/mediapaketti/ and /en/media-kit/.`);
