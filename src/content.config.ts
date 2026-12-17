import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const blankToUndefined = <T extends z.ZodType>(schema: T) =>
	z.preprocess(
		(value) =>
			typeof value === "string" && value.trim() === "" ? undefined : value,
		schema,
	);

const optionalUrl = blankToUndefined(z.url().optional());
const optionalString = blankToUndefined(z.string().optional());

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		date: z.coerce.date(),
		tags: z.array(z.string()).optional(),
		link: optionalUrl,
		repo: optionalUrl,
		coverImage: optionalString,
		coverVideo: optionalString,
		featured: z.boolean().default(false),
	}),
});

const articles = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		date: z.coerce.date(),
		tags: z.array(z.string()).optional(),
		coverImage: optionalString,
	}),
});

const settings = defineCollection({
	loader: file("src/content/settings.yaml"),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		firstName: z.string().min(1),
		fullName: z.string().min(1),
		socialLinks: z
			.array(
				z.object({
					label: z.string().min(1),
					href: z.url(),
					icon: z.string().min(1),
				}),
			)
			.default([]),
	}),
});

const home = defineCollection({
	loader: glob({ pattern: "home.md", base: "./src/content" }),
	schema: z.object({}),
});

const about = defineCollection({
	loader: glob({ pattern: "about.md", base: "./src/content" }),
	schema: z.object({
		skills: z
			.array(
				z.object({
					group: z.string().min(1),
					items: z.array(z.string().min(1)).min(1),
				}),
			)
			.default([]),
	}),
});

export const collections = { projects, articles, settings, home, about };
