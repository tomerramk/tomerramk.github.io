/**
 * Copies the Sveltia CMS bundle out of node_modules and into public/admin/,
 * so the admin panel is served from this origin instead of a CDN.
 *
 * Runs from `postinstall`, `predev`, and `prebuild`, so the copy is always in
 * step with the version pinned in bun.lock.
 */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const source = join(
	root,
	"node_modules",
	"@sveltia",
	"cms",
	"dist",
	"sveltia-cms.js",
);
const destDir = join(root, "public", "admin");
const dest = join(destDir, "sveltia-cms.js");

if (!existsSync(source)) {
	console.warn(
		"[sync-cms] @sveltia/cms not installed — skipping. Run `npm install` to get the admin panel.",
	);
	process.exit(0);
}

mkdirSync(destDir, { recursive: true });
copyFileSync(source, dest);
console.log("[sync-cms] public/admin/sveltia-cms.js updated");
