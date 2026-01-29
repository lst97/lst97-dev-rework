import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "@/lib/theme";

export default function ThemeToggle() {
	return (
		<button
			type="button"
			onClick={() => toggleTheme()}
			className="p-2 rounded-lg hover:bg-(--hover-bg) transition-colors"
			aria-label="Toggle theme"
		>
			<Sun className="hidden dark:block w-5 h-5" />
			<Moon className="block dark:hidden w-5 h-5" />
		</button>
	);
}
