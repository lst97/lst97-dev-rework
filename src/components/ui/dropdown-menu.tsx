import {
	Menu as HeadlessMenu,
	MenuButton as HeadlessMenuButton,
	type MenuButtonProps as HeadlessMenuButtonProps,
	MenuItem as HeadlessMenuItem,
	type MenuItemProps as HeadlessMenuItemProps,
	MenuItems as HeadlessMenuItems,
	type MenuItemsProps as HeadlessMenuItemsProps,
	type MenuProps as HeadlessMenuProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export function DropdownMenu(props: HeadlessMenuProps) {
	return <HeadlessMenu as="div" {...props} />;
}

export type DropdownMenuTriggerProps = HeadlessMenuButtonProps;

export function DropdownMenuTrigger({
	className,
	...props
}: DropdownMenuTriggerProps) {
	return (
		<HeadlessMenuButton
			className={cn(
				"inline-flex items-center gap-2 rounded-none border-2 border-(--text-primary) bg-(--bg-surface) p-2 text-sm/6 text-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none hover:bg-(--bg-secondary) data-open:bg-(--bg-secondary) data-open:translate-x-[2px] data-open:translate-y-[2px] data-open:shadow-none transition-all",
				className,
			)}
			{...props}
		/>
	);
}

export type DropdownMenuContentProps = HeadlessMenuItemsProps;

export function DropdownMenuContent({
	className,
	...props
}: DropdownMenuContentProps) {
	return (
		<HeadlessMenuItems
			transition
			className={cn(
				"w-52 origin-top-right rounded-none border-4 border-(--text-primary) bg-(--bg-surface) p-1 text-sm/6 text-(--text-primary) shadow-[8px_8px_0_0_var(--text-primary)] transition duration-100 ease-out focus:outline-none data-closed:scale-95 data-closed:opacity-0",
				className,
			)}
			{...props}
		/>
	);
}

export type DropdownMenuItemProps = HeadlessMenuItemProps & {
	className?: string;
	children?: HeadlessMenuItemProps["children"];
};

export function DropdownMenuItem({
	className,
	children,
	...props
}: DropdownMenuItemProps) {
	return (
		<HeadlessMenuItem {...props}>
			{(bag) => (
				<button
					type="button"
					className={cn(
						"group flex w-full items-center gap-2 rounded-none px-3 py-1.5 data-focus:bg-(--bg-secondary) text-(--text-primary)",
						className,
					)}
				>
					{typeof children === "function" ? children(bag) : children}
				</button>
			)}
		</HeadlessMenuItem>
	);
}
