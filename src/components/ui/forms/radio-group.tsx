import {
	Radio as HeadlessRadio,
	RadioGroup as HeadlessRadioGroup,
	type RadioProps as HeadlessRadioProps,
} from "@headlessui/react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";

export const RadioGroup = HeadlessRadioGroup;

export type RadioProps = HeadlessRadioProps;

export function Radio({ className, children, ...props }: RadioProps) {
	return (
		<HeadlessRadio
			{...props}
			className={cn(
				"group relative flex cursor-pointer rounded-lg border border-(--color-input) bg-(--bg-surface) px-5 py-4 text-(--text-primary) shadow-sm transition focus:outline-none data-checked:bg-(--bg-secondary) data-checked:border-(--color-primary) focus:ring-2 focus:ring-(--color-ring) focus:ring-offset-2",
				className,
			)}
		>
			{(bag) => (
				<div className="flex w-full items-center justify-between">
					<div className="text-sm/6 w-full">
						{typeof children === "function" ? children(bag) : children}
					</div>
					<CheckCircleIcon className="size-6 fill-(--color-primary) opacity-0 transition group-data-checked:opacity-100" />
				</div>
			)}
		</HeadlessRadio>
	);
}
