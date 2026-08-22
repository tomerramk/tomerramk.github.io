import type { TransitionDirectionalAnimations } from "astro";

const OUT_MS = 90;
const IN_MS = 190;

const sequencedFade = {
	old: {
		name: "astroFadeOut",
		duration: `${OUT_MS}ms`,
		easing: "ease-in",
		fillMode: "both",
	},
	new: {
		name: "astroFadeIn",
		duration: `${IN_MS}ms`,
		delay: `${OUT_MS}ms`,
		easing: "cubic-bezier(0.16, 1, 0.3, 1)",
		fillMode: "both",
	},
};

export const pageFade: TransitionDirectionalAnimations = {
	forwards: sequencedFade,
	backwards: sequencedFade,
};
