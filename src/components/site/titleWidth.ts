/**
 * How wide a page title is, measured in type sizes: 10 means ten times the font size.
 * The title typeface is Archivo 900 at width 125%, uppercase, with the title's letter-spacing,
 * and the last line ends in the check-mark.
 */

/* Letter widths in thousandths of the type size. */
const widths: Record<string, number> = {
	A: 954, B: 930, C: 939, D: 933, E: 860, F: 807, G: 1012, H: 1009, I: 395, J: 764, K: 988, L: 786, M: 1178,
	N: 1007, O: 1008, P: 865, Q: 1008, R: 943, S: 882, T: 877, U: 989, V: 938, W: 1230, X: 961, Y: 966, Z: 877,
	Å: 954, Ä: 954, Ö: 1008, ' ': 290, '-': 416, '–': 625, '&': 1065, '#': 773, '!': 391, '?': 743, '.': 381,
	',': 381, ':': 371, "'": 324, '+': 750, '/': 309, '1': 731, '7': 755,
};

const letterSpacing = -0.012;
const checkMark = 0.9;

function lineWidth(line: string, last: boolean): number {
	const letters = [...line.toUpperCase()];
	const sum = letters.reduce((total, letter) => total + (widths[letter] ?? (/\d/.test(letter) ? 820 : 1000)) / 1000, 0);
	return sum + letters.length * letterSpacing + (last ? checkMark : 0);
}

/** The width of the longest line. */
export function titleWidth(lines: string[]): number {
	return Math.max(...lines.map((line, index) => lineWidth(line, index === lines.length - 1)));
}
