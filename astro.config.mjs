// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

// GitHub Pages: USER SITE (repo `tomerramk.github.io`).
// Served from the domain root, so `base` is '/'.
//
//   User site    -> site: 'https://tomerramk.github.io', base: '/'          <-- this project
//   Project site -> site: 'https://tomerramk.github.io', base: '/<repo>'
//   Custom domain-> site: 'https://example.com',         base: '/'  + public/CNAME
export default defineConfig({
	site: "https://tomerramk.github.io",
	base: "/",

	// Static output only. No SSR adapter, so `astro build` emits a plain dist/
	// that GitHub Pages can serve directly.
	output: "static",

	integrations: [react(), sitemap(), icon()],

	vite: {
		plugins: [tailwindcss()],
	},

	image: {
		// Sharp does the WebP conversion for images imported from src/assets.
		// No global `layout` here on purpose: every <Image /> passes its own
		// `widths` + `sizes`, and the surrounding aspect-ratio box owns the
		// geometry, so we do not want Astro injecting competing layout styles.
		responsiveStyles: false,
	},

	markdown: {
		shikiConfig: {
			themes: { light: "github-light", dark: "github-dark" },
			wrap: false, // we scroll code blocks horizontally instead of wrapping
		},
	},

	// Enabled by <ClientRouter /> anyway, but set explicitly: prefetch a
	// linked page's HTML as its link scrolls into view, so by the time it's
	// tapped the view transition is swapping in already-downloaded content
	// instead of waiting on a fresh request.
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "viewport",
	},
});
