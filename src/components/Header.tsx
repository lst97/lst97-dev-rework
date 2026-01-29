import ThemeToggle from "./ThemeToggle";

export default function Header() {
	return (
		<header className="flex items-center justify-between p-4 border-b border-(--border-color)">
			<h1 className="text-lg font-bold">lst97.dev</h1>
			<ThemeToggle />
		</header>
	);
}
