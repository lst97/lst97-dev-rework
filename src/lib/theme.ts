const THEME_KEY = "theme";

type Theme = "light" | "dark";

export function getTheme(): Theme {
	if (typeof window === "undefined") return "light";
	const saved = localStorage.getItem(THEME_KEY);
	if (saved === "light" || saved === "dark") return saved;
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

export function setTheme(theme: Theme) {
	if (typeof window === "undefined") return;
	localStorage.setItem(THEME_KEY, theme);
	document.documentElement.setAttribute("data-theme", theme);
}

export function toggleTheme() {
	const current = getTheme();
	const next = current === "light" ? "dark" : "light";
	setTheme(next);
	return next;
}

export function initializeTheme() {
	const theme = getTheme();
	document.documentElement.setAttribute("data-theme", theme);
}
