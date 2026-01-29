import {
	Listbox as HeadlessListbox,
	ListboxButton as HeadlessListboxButton,
	type ListboxButtonProps as HeadlessListboxButtonProps,
	ListboxOption as HeadlessListboxOption,
	type ListboxOptionProps as HeadlessListboxOptionProps,
	ListboxOptions as HeadlessListboxOptions,
	type ListboxOptionsProps as HeadlessListboxOptionsProps,
	type ListboxProps as HeadlessListboxProps,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";

export type ListboxProps<TValue = unknown> = HeadlessListboxProps<
	"div",
	TValue
>;

export function Listbox<TValue>(props: ListboxProps<TValue>) {
	return <HeadlessListbox as="div" {...props} />;
}

export type ListboxButtonProps = HeadlessListboxButtonProps<"button">;

export function ListboxButton(props: ListboxButtonProps) {
	const { className, children, ...rest } = props;
	return (
		<HeadlessListboxButton
			{...rest}
			className={cn(
				"relative block w-full rounded-none border-2 border-(--text-primary) bg-(--bg-surface) px-3 py-2 pr-8 pl-3 text-left text-sm text-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none hover:bg-(--bg-secondary) data-open:bg-(--bg-secondary) data-open:translate-x-[2px] data-open:translate-y-[2px] data-open:shadow-none transition-all",
				className,
			)}
		>
			{(bag) => (
				<>
					{typeof children === "function" ? children(bag) : children}
					<ChevronDownIcon
						className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-(--text-muted)"
						aria-hidden="true"
					/>
				</>
			)}
		</HeadlessListboxButton>
	);
}

export type ListboxOptionsProps = HeadlessListboxOptionsProps<"div">;

export function ListboxOptions({ className, ...props }: ListboxOptionsProps) {
	return (
		<HeadlessListboxOptions
			{...props}
			className={cn(
				"absolute z-10 mt-1 max-h-60 w-(--button-width) overflow-auto rounded-none border-4 border-(--text-primary) bg-(--bg-surface) p-1 text-base shadow-[8px_8px_0_0_var(--text-primary)] ring-0 focus:outline-none sm:text-sm transition duration-100 ease-in data-leave:data-closed:opacity-0",
				className,
			)}
		/>
	);
}

export type ListboxOptionProps<TValue = unknown> = HeadlessListboxOptionProps<
	"div",
	TValue
>;

export function ListboxOption<TValue>(props: ListboxOptionProps<TValue>) {
	const { className, children, ...rest } = props;
	return (
		<HeadlessListboxOption
			{...rest}
			className={cn(
				"group flex cursor-default items-center gap-2 rounded-none px-3 py-1.5 select-none data-focus:bg-(--bg-secondary) text-(--text-primary)",
				className,
			)}
		>
			{(bag) => (
				<>
					<CheckIcon
						className={cn(
							"invisible size-4 fill-(--color-primary)",
							bag.selected && "visible",
						)}
					/>
					<div className="text-sm/6">
						{typeof children === "function" ? children(bag) : children}
					</div>
				</>
			)}
		</HeadlessListboxOption>
	);
}
