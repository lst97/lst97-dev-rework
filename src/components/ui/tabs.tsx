import {
	Tab as HeadlessTab,
	TabGroup as HeadlessTabGroup,
	type TabGroupProps as HeadlessTabGroupProps,
	TabList as HeadlessTabList,
	type TabListProps as HeadlessTabListProps,
	TabPanel as HeadlessTabPanel,
	type TabPanelProps as HeadlessTabPanelProps,
	TabPanels as HeadlessTabPanels,
	type TabPanelsProps as HeadlessTabPanelsProps,
	type TabProps as HeadlessTabProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export function Tabs(props: HeadlessTabGroupProps) {
	return <HeadlessTabGroup as="div" {...props} />;
}

export type TabListProps = HeadlessTabListProps;

export function TabList({ className, ...props }: TabListProps) {
	return (
		<HeadlessTabList
			className={cn(
				"flex items-end gap-4 border-b-2 border-(--text-primary)",
				className,
			)}
			{...props}
		/>
	);
}

export type TabProps = HeadlessTabProps;

export function Tab({ className, children, ...props }: TabProps) {
	return (
		<HeadlessTab
			className={cn(
				"relative z-0 -mb-[2px] rounded-none border-2 border-transparent px-3 py-1 text-sm/6 font-medium text-(--text-muted) focus:outline-none data-hover:text-(--text-primary) data-selected:z-10 data-selected:border-(--text-primary) data-selected:border-b-(--bg-surface)! data-selected:bg-(--bg-surface) data-selected:text-(--text-primary)",
				className,
			)}
			{...props}
		>
			{(bag) => (
				<>{typeof children === "function" ? children(bag) : children}</>
			)}
		</HeadlessTab>
	);
}

export type TabPanelsProps = HeadlessTabPanelsProps;

export function TabPanels({ className, ...props }: TabPanelsProps) {
	return <HeadlessTabPanels className={cn("mt-0", className)} {...props} />;
}

export type TabPanelProps = HeadlessTabPanelProps;

export function TabPanel({ className, ...props }: TabPanelProps) {
	return (
		<HeadlessTabPanel
			className={cn(
				"rounded-none border-x-2 border-b-2 border-(--text-primary) bg-(--bg-surface) p-4 shadow-[4px_4px_0_0_var(--text-primary)]",
				className,
			)}
			{...props}
		/>
	);
}
