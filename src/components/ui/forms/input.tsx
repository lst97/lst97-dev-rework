import {
	Input as HeadlessInput,
	type InputProps as HeadlessInputProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export type InputProps = HeadlessInputProps;

export function Input({ className, ...props }: InputProps) {
	return (
		<HeadlessInput
			{...props}
			className={cn(
				"flex h-10 w-full rounded-none border-2 border-(--color-input) bg-(--bg-surface) px-3 py-2 text-sm text-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] ring-offset-(--bg-surface) file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-(--text-muted) focus-visible:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
		/>
	);
}
