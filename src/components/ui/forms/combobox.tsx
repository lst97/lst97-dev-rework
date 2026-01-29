import {
	Combobox as HeadlessCombobox,
	ComboboxButton as HeadlessComboboxButton,
	type ComboboxButtonProps as HeadlessComboboxButtonProps,
	ComboboxInput as HeadlessComboboxInput,
	type ComboboxInputProps as HeadlessComboboxInputProps,
	ComboboxOption as HeadlessComboboxOption,
	type ComboboxOptionProps as HeadlessComboboxOptionProps,
	ComboboxOptions as HeadlessComboboxOptions,
	type ComboboxOptionsProps as HeadlessComboboxOptionsProps,
	type ComboboxProps as HeadlessComboboxProps,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";

export type ComboboxProps<
	TValue = unknown,
	TNullable extends boolean = false,
> = HeadlessComboboxProps<TValue, TNullable, "div">;

export function Combobox<TValue, TNullable extends boolean = false>(
	props: ComboboxProps<TValue, TNullable>,
) {
	return <HeadlessCombobox as="div" {...props} />;
}

export type ComboboxInputProps<TValue = unknown> = HeadlessComboboxInputProps<
	"input",
	TValue
>;

export function ComboboxInput<TValue>(props: ComboboxInputProps<TValue>) {
	const { className, ...rest } = props;
	return (
		<HeadlessComboboxInput
			{...rest}
			className={cn(
				"w-full rounded-none border-2 border-(--text-primary) bg-(--bg-surface) py-1.5 pr-8 pl-3 text-sm text-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none hover:bg-(--bg-secondary) data-open:bg-(--bg-secondary) data-open:translate-x-[2px] data-open:translate-y-[2px] data-open:shadow-none transition-all",
				className,
			)}
		/>
	);
}

export type ComboboxButtonProps = HeadlessComboboxButtonProps<"button">;

export function ComboboxButton(props: ComboboxButtonProps) {
	const { className, children, ...rest } = props;
	return (
		<HeadlessComboboxButton
			{...rest}
			className={cn("group absolute inset-y-0 right-0 px-2.5", className)}
		>
			{children || (
				<ChevronDownIcon className="size-4 fill-(--text-muted) group-hover:fill-(--text-primary)" />
			)}
		</HeadlessComboboxButton>
	);
}

export type ComboboxOptionsProps = HeadlessComboboxOptionsProps<"div">;

export function ComboboxOptions({ className, ...props }: ComboboxOptionsProps) {
	return (
		<HeadlessComboboxOptions
			{...props}
			className={cn(
				"absolute z-10 mt-1 max-h-60 w-(--input-width) overflow-auto rounded-none border-4 border-(--text-primary) bg-(--bg-surface) p-1 py-1 text-base shadow-[8px_8px_0_0_var(--text-primary)] ring-0 focus:outline-none sm:text-sm empty:invisible transition duration-100 ease-in data-leave:data-closed:opacity-0",
				className,
			)}
		/>
	);
}

export type ComboboxOptionProps<TValue = unknown> = HeadlessComboboxOptionProps<
	"div",
	TValue
>;

export function ComboboxOption<TValue>(props: ComboboxOptionProps<TValue>) {
	const { className, children, ...rest } = props;
	return (
		<HeadlessComboboxOption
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
		</HeadlessComboboxOption>
	);
}
