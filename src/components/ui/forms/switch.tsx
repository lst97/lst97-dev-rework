import {
	Switch as HeadlessSwitch,
	type SwitchProps as HeadlessSwitchProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export type SwitchProps = HeadlessSwitchProps;

export function Switch({ className, checked, ...props }: SwitchProps) {
	return (
		<HeadlessSwitch
			checked={checked}
			{...props}
			className={cn(
				"group relative flex h-6 w-12 cursor-pointer rounded-none border-2 border-(--text-primary) bg-(--bg-surface) p-0.5 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-(--color-ring) focus:ring-offset-2 data-checked:bg-(--color-primary)",
				className,
			)}
		>
			<span
				aria-hidden="true"
				className="pointer-events-none inline-block h-4 w-4 transform rounded-none border-2 border-(--text-primary) bg-(--text-primary) shadow-none ring-0 transition duration-200 ease-in-out group-data-checked:translate-x-6 group-data-checked:border-(--color-primary-foreground) group-data-checked:bg-(--color-primary-foreground)"
			/>
		</HeadlessSwitch>
	);
}
