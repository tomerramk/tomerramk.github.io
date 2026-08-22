import { getEntry } from "astro:content";

export async function getSiteSettings() {
	const entry = await getEntry("settings", "main");
	if (!entry) {
		throw new Error(
			"Missing site settings: src/content/settings.yaml must contain a top-level `main:` entry.",
		);
	}
	return entry.data;
}
