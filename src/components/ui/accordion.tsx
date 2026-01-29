import {
	Disclosure as HeadlessDisclosure,
	DisclosureButton as HeadlessDisclosureButton,
	type DisclosureButtonProps as HeadlessDisclosureButtonProps,
	DisclosurePanel as HeadlessDisclosurePanel,
	type DisclosurePanelProps as HeadlessDisclosurePanelProps,
	type DisclosureProps as HeadlessDisclosureProps,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";

export const Accordion = ({
	className,
	...props
}: React.ComponentProps<"div">) => (
	<div
		className={cn("w-full divide-y divide-(--border-color)", className)}
		{...props}
	/>
);

export type AccordionItemProps = HeadlessDisclosureProps & {
	className?: string;
};

export function AccordionItem({ className, ...props }: AccordionItemProps) {
	return (
		<HeadlessDisclosure
			as="div"
			className={cn(
				"mb-2 rounded-none border-2 border-(--text-primary) bg-(--bg-surface) shadow-[4px_4px_0_0_var(--text-primary)] data-open:shadow-none data-open:translate-x-[2px] data-open:translate-y-[2px] transition-all",
				className,
			)}
			{...props}
		/>
	);
}

export type AccordionTriggerProps = HeadlessDisclosureButtonProps & {
	index?: number | string;
};

export function AccordionTrigger({
	className,
	children,
	index,
	...props
}: AccordionTriggerProps) {
	return (
		<HeadlessDisclosureButton
			className={cn(
				"group flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-(--text-primary) focus:outline-none focus:bg-(--bg-secondary) hover:bg-(--bg-secondary) transition-colors",
				className,
			)}
			{...props}
		>
			{(bag) => (
				<>
					{index && (
						<span className="mr-4 text-sm text-(--text-muted) group-hover:text-(--text-primary) transition-colors">
							{index.toString().padStart(2, "0")}
						</span>
					)}
					{typeof children === "function" ? children(bag) : children}
					<ChevronDownIcon className="size-5 fill-(--text-muted) group-hover:fill-(--text-primary) group-data-open:rotate-180 transition-transform duration-200" />
				</>
			)}
		</HeadlessDisclosureButton>
	);
}

export type AccordionContentProps = HeadlessDisclosurePanelProps;

export function AccordionContent({
	className,
	...props
}: AccordionContentProps) {
	return (
		<HeadlessDisclosurePanel
			className={cn(
				"px-4 pb-4 pt-0 text-sm text-(--text-secondary)",
				className,
			)}
			{...props}
		/>
	);
}
