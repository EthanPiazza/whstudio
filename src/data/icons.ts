// Tracés SVG fonctionnels (viewBox 24 × 24), affichés par ui/Icon.astro.
export const icons = {
	arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
	arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
	arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
	check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
	plus: '<path d="M12 5v14M5 12h14"/>',
	chevronDown: '<path d="m6 9 6 6 6-6"/>',
	alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16h.01"/>',
	clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

export type IconName = keyof typeof icons;
