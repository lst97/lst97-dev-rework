import {
	Textarea as HeadlessTextarea,
	type TextareaProps as HeadlessTextareaProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export type TextareaProps = HeadlessTextareaProps;

export function Textarea({ className, ...props }: TextareaProps) {
	return (
		<HeadlessTextarea
			{...props}
			className={cn(
				"block w-full rounded-none border-2 border-[var(--color-input)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)] shadow-[4px_4px_0_0_var(--text-primary)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
		/>
	);
}
