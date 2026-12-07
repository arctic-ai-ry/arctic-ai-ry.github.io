import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts are the association's own writing, a partner's, or a visiting writer's.
// `genai: true` adds the GenAI label: mostly AI-generated text.
const blogi = defineCollection({
	loader: glob({
		pattern: '**/*.{md,mdx}',
		base: './src/content/blogi',
	}),
	schema: z.discriminatedUnion('kind', [
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			locale: z.enum(['fi', 'en']),
			kind: z.literal('association'),
			genai: z.boolean().optional(),
		}),
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			locale: z.enum(['fi', 'en']),
			kind: z.literal('partner'),
			partner: z.string(),
			partnerUrl: z.string().url().optional(),
			genai: z.boolean().optional(),
		}),
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			locale: z.enum(['fi', 'en']),
			kind: z.literal('visitor'),
			writer: z.string(),
			genai: z.boolean().optional(),
		}),
	]),
});

// One file per member organisation. The guide in this folder is not an entry.
const palvelut = defineCollection({
	loader: glob({
		pattern: ['*.md', '!OHJE.md'],
		base: './src/content/palvelut',
	}),
	schema: z.object({
		name: z.string().min(1),
		url: z.string().url(),
		kind: z.enum(['yritys', 'julkinen', 'kumppani']),
		summary: z.object({
			fi: z.string().min(1).max(280),
			en: z.string().min(1).max(280).optional(),
		}),
	}),
});

export const collections = { blogi, palvelut };
