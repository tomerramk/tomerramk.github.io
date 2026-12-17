import { Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useState, type MouseEvent } from "react";

const REVEAL_MS = 500;

export default function ThemeToggle() {
	const [isDark, setIsDark] = useState<boolean | null>(null);

	useEffect(() => {
		setIsDark(document.documentElement.classList.contains("dark"));

		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = (e: MediaQueryListEvent) => {
			let stored: string | null = null;
			try {
				stored = localStorage.getItem("theme");
			} catch {}
			if (stored === "light" || stored === "dark") return;
			document.documentElement.classList.toggle("dark", e.matches);
			setIsDark(e.matches);
		};
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	const toggle = useCallback((event: MouseEvent<HTMLButtonElement>) => {
		const root = document.documentElement;
		const next = root.classList.contains("dark") ? "light" : "dark";

		const apply = () => {
			root.classList.toggle("dark", next === "dark");
			try {
				localStorage.setItem("theme", next);
			} catch {}
			setIsDark(next === "dark");
		};

		// No View Transitions API / prefers-reduced-motion.
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (!document.startViewTransition || reduceMotion) {
			apply();
			return;
		}

		// The circle starts at the button's centre and grows until it covers
		// the corner of the viewport furthest from it.
		const button = event.currentTarget.getBoundingClientRect();
		const x = button.left + button.width / 2;
		const y = button.top + button.height / 2;
		const radius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y),
		);

		// Add the theme-transition class to <html> to switch off default cross-fade
		root.classList.add("theme-transition");
		const transition = document.startViewTransition(apply);

		transition.ready
			.then(() => {
				root.animate(
					{
						clipPath: [
							`circle(0px at ${x}px ${y}px)`,
							`circle(${radius}px at ${x}px ${y}px)`,
						],
					},
					{
						duration: REVEAL_MS,
						easing: "cubic-bezier(0.4, 0, 0.2, 1)",
						pseudoElement: "::view-transition-new(root)",
					},
				);
			})
			.catch(() => {});

		transition.finished.finally(() => {
			root.classList.remove("theme-transition");
		});
	}, []);

	return (
		<button
			type="button"
			onClick={toggle}
			className="tap-target rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-fg"
			aria-label="Toggle dark mode"
			aria-pressed={isDark ?? undefined}
			title="Toggle dark mode"
		>
			<Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
			<Moon className="block h-5 w-5 dark:hidden" aria-hidden="true" />
		</button>
	);
}
