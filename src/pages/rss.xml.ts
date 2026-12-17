import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../consts";
import { getArticles } from "../lib/articles";
import { getSiteSettings } from "../lib/settings";

export async function GET(context: APIContext) {
	const settings = await getSiteSettings();

	const articles = await getArticles();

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
