import {
	Checkbox as HeadlessCheckbox,
	type CheckboxProps as HeadlessCheckboxProps,
} from "@headlessui/react";
import { CheckIcon } from "@heroicons/react/16/solid";
import { cn } from "@/lib/utils";

export type CheckboxProps = HeadlessCheckboxProps;

export function Checkbox({ className, children, ...props }: CheckboxProps) {
	return (
		<HeadlessCheckbox
			{...props}
			className={cn(
				"peer group h-5 w-5 shrink-0 rounded-none border-2 border-(--text-primary) bg-(--bg-surface) shadow-[2px_2px_0_0_var(--text-primary)] ring-offset-(--bg-surface) focus-visible:outline-none focus:translate-x-px focus:translate-y-px focus:shadow-none transition-all disabled:cursor-not-allowed disabled:opacity-50 data-checked:bg-(--color-primary) data-checked:text-(--color-primary-foreground)",
				className,
			)}
		>
			{(bag) => (
				<>
					<CheckIcon className="hidden size-3.5 fill-current group-data-checked:block" />
					{typeof children === "function" ? children(bag) : children}
				</>
			)}
		</HeadlessCheckbox>
	);
}
