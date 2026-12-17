import { getCollection } from "astro:content";

/** Every article, newest first. */
export async function getArticles() {
	return (await getCollection("articles")).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
}

/**
 * Whether there is anything to show under /articles. While there isn't, the
 * section's page, nav link and RSS links are all left out of the site.
 */
export async function hasArticles() {
	return (await getCollection("articles")).length > 0;
}
