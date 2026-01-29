import {
	Dialog as HeadlessDialog,
	DialogPanel as HeadlessDialogPanel,
	type DialogPanelProps as HeadlessDialogPanelProps,
	type DialogProps as HeadlessDialogProps,
	DialogTitle as HeadlessDialogTitle,
	type DialogTitleProps as HeadlessDialogTitleProps,
} from "@headlessui/react";
import { cn } from "@/lib/utils";

export type DialogProps = HeadlessDialogProps;

export function Dialog({ className, ...props }: DialogProps) {
	return (
		<HeadlessDialog
			{...props}
			className={cn("relative z-50 focus:outline-none", className)}
		/>
	);
}

export type DialogPanelProps = HeadlessDialogPanelProps;

export function DialogPanel({
	className,
	children,
	...props
}: DialogPanelProps) {
	return (
		<div className="fixed inset-0 z-50 flex w-screen items-center justify-center p-4">
			<HeadlessDialogPanel
				transition
				className={cn(
					"w-full max-w-md rounded-none border-4 border-(--text-primary) bg-(--bg-surface) p-6 shadow-[8px_8px_0_0_var(--text-primary)] duration-200 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0",
					className,
				)}
				{...props}
			>
				{children}
			</HeadlessDialogPanel>
		</div>
	);
}

export type DialogTitleProps = HeadlessDialogTitleProps;

export function DialogTitle({ className, ...props }: DialogTitleProps) {
	return (
		<HeadlessDialogTitle
			as="h3"
			className={cn("text-base/7 font-medium text-(--text-primary)", className)}
			{...props}
		/>
	);
}

export function DialogDescription({
	className,
	...props
}: React.ComponentProps<"p">) {
	return (
		<p
			className={cn("mt-2 text-sm/6 text-(--text-secondary)", className)}
			{...props}
		/>
	);
}
