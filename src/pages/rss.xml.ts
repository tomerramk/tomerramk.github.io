import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../consts";
import { getSiteSettings } from "../lib/settings";

export async function GET(context: APIContext) {
	const settings = await getSiteSettings();

	const articles = (await getCollection("articles")).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);

	return rss({
		title: `${settings.title} — Articles`,
		description: settings.description,
		site: context.site ?? SITE.url,
		trailingSlash: false,
		items: articles.map((article) => ({
			title: article.data.title,
			description: article.data.description,
			pubDate: article.data.date,
			categories: article.data.tags ? [...article.data.tags] : undefined,
			link: `/articles/${article.id}/`,
		})),
		customData: `<language>${SITE.locale}</language>`,
	});
}
