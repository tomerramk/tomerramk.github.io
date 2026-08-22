import { useCallback, useEffect, useState } from "react";

interface Props {
	tags: string[];
	target?: string;
}

const ALL = "__all__";

export default function TagFilter({
	tags,
	target = "[data-project-card]",
}: Props) {
	const [active, setActive] = useState<string>(ALL);
	const [visible, setVisible] = useState<number | null>(null);

	const apply = useCallback(
		(tag: string, updateHistory: boolean) => {
			const cards = document.querySelectorAll<HTMLElement>(target);
			let shown = 0;

			cards.forEach((card) => {
				const cardTags = (card.dataset.tags ?? "").split("|").filter(Boolean);
				const match = tag === ALL || cardTags.includes(tag);
				card.hidden = !match;
				if (match) shown += 1;
			});

			setActive(tag);
			setVisible(shown);

			if (updateHistory) {
				const url = new URL(window.location.href);
				if (tag === ALL) url.searchParams.delete("tag");
				else url.searchParams.set("tag", tag);
				window.history.replaceState({}, "", url);
			}
		},
		[target],
	);

	useEffect(() => {
		const param = new URLSearchParams(window.location.search).get("tag");
		apply(param && tags.includes(param) ? param : ALL, false);
	}, [apply, tags]);

	if (tags.length === 0) return null;

	const options = [{ value: ALL, label: "All" }].concat(
		tags.map((tag) => ({ value: tag, label: tag })),
	);

	return (
		<div className="mb-8">
			<div
				role="group"
				aria-label="Filter projects by tag"
				className="-mx-1 flex flex-wrap items-center gap-1"
			>
				{options.map((option) => {
					const isActive = active === option.value;
					return (
						<button
							key={option.value}
							type="button"
							onClick={() => apply(option.value, true)}
							aria-pressed={isActive}
							className={[
								"tap-target rounded-full border px-4 text-sm transition-colors",
								isActive
									? "border-accent bg-accent text-accent-contrast"
									: "border-border text-muted hover:border-fg/30 hover:text-fg",
							].join(" ")}
						>
							{option.label}
						</button>
					);
				})}
			</div>

			<p aria-live="polite" className="mt-3 mb-0 text-sm text-faint">
				{visible === null
					? ""
					: `${visible} project${visible === 1 ? "" : "s"}${
							active === ALL ? "" : ` tagged “${active}”`
						}`}
			</p>
		</div>
	);
}
