/**
 * Base-aware URL helper.
 *
 * @param path The path to append to the base URL.
 * @returns The full URL.
 */
export function url(path = "/"): string {
	const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
	const rest = path.startsWith("/") ? path : `/${path}`;
	return `${base}${rest}` || "/";
}

/**
 * Check if a URL is the current page or an ancestor section of it.
 *
 * @param href The URL to check.
 * @param pathname The current page's pathname.
 * @returns True if `href` is the current page or an ancestor section of it.
 */
export function isActive(href: string, pathname: string): boolean {
	const target = url(href).replace(/\/+$/, "") || "/";
	const current = pathname.replace(/\/+$/, "") || "/";
	if (target === "/") return current === "/";
	return current === target || current.startsWith(`${target}/`);
}
