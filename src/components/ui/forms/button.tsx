import {
	Button as HeadlessButton,
	type ButtonProps as HeadlessButtonProps,
} from "@headlessui/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex items-center justify-center whitespace-nowrap rounded-none border-2 border-[var(--text-primary)] text-sm font-medium ring-offset-(--bg-surface) transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-ring) focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:shadow-none",
	{
		variants: {
			variant: {
				default:
					"bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-[4px_4px_0_0_var(--text-primary)]",
				destructive:
					"bg-[var(--color-error)] text-[var(--color-error-foreground)] shadow-[4px_4px_0_0_var(--text-primary)]",
				outline:
					"bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[4px_4px_0_0_var(--text-primary)] hover:bg-[var(--bg-secondary)]",
				secondary:
					"bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] shadow-[4px_4px_0_0_var(--text-primary)]",
				ghost:
					"hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] border-transparent hover:border-[var(--text-primary)]",
				link: "text-[var(--color-primary)] underline-offset-4 hover:underline border-none shadow-none active:translate-none",
			},
			size: {
				default: "h-10 px-4 py-2",
				sm: "h-9 px-3",
				lg: "h-11 px-8",
				icon: "h-10 w-10",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends HeadlessButtonProps,
		VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
	return (
		<HeadlessButton
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	);
}

export { buttonVariants };
