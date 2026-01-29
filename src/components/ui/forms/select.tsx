import {
	Select as HeadlessSelect,
	type SelectProps as HeadlessSelectProps,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";

export type SelectProps = HeadlessSelectProps;

export function Select({ className, children, ...props }: SelectProps) {
	return (
		<div className="relative">
			<HeadlessSelect
				{...props}
				className={cn(
					"block w-full appearance-none rounded-none border-2 border-(--color-input) bg-(--bg-surface) px-3 py-1.5 text-sm text-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all disabled:cursor-not-allowed disabled:opacity-50",
					className,
				)}
			>
				{children}
			</HeadlessSelect>
			<ChevronDownIcon
				className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-(--text-muted)"
				aria-hidden="true"
			/>
		</div>
	);
}
