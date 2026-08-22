import { Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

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

	const toggle = useCallback(() => {
		const root = document.documentElement;
		const next = root.classList.contains("dark") ? "light" : "dark";
		root.classList.toggle("dark", next === "dark");
		try {
			localStorage.setItem("theme", next);
		} catch {}
		setIsDark(next === "dark");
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
