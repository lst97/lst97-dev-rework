import {
	Popover as HeadlessPopover,
	PopoverButton as HeadlessPopoverButton,
	type PopoverButtonProps as HeadlessPopoverButtonProps,
	PopoverPanel as HeadlessPopoverPanel,
	type PopoverPanelProps as HeadlessPopoverPanelProps,
	type PopoverProps as HeadlessPopoverProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export function Popover(props: HeadlessPopoverProps) {
	return <HeadlessPopover as="div" {...props} />;
}

export type PopoverButtonProps = HeadlessPopoverButtonProps;

export function PopoverButton({
	className,
	children,
	...props
}: PopoverButtonProps) {
	return (
		<HeadlessPopoverButton
			className={cn(
				"inline-flex items-center gap-2 rounded-none border-2 border-(--text-primary) bg-(--bg-surface) px-3 py-1.5 text-sm/6 text-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none hover:bg-(--bg-secondary) data-open:bg-(--bg-secondary) data-open:translate-x-[2px] data-open:translate-y-[2px] data-open:shadow-none transition-all",
				className,
			)}
			{...props}
		>
			{(bag) => (
				<>{typeof children === "function" ? children(bag) : children}</>
			)}
		</HeadlessPopoverButton>
	);
}

export type PopoverPanelProps = HeadlessPopoverPanelProps;

export function PopoverPanel({ className, ...props }: PopoverPanelProps) {
	return (
		<HeadlessPopoverPanel
			transition
			className={cn(
				"rounded-none border-4 border-(--text-primary) bg-(--bg-surface) p-3 text-sm/6 shadow-[8px_8px_0_0_var(--text-primary)] transition duration-200 ease-in-out data-closed:-translate-y-1 data-closed:opacity-0",
				className,
			)}
			{...props}
		/>
	);
}
