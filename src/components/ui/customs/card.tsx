import * as React from "react";
import { cn } from "@/lib/utils";

// ----------------------------------------------------------------------------
// RetroCard Root
// ----------------------------------------------------------------------------

export interface RetroCardProps extends React.HTMLAttributes<HTMLDivElement> {
	as?: React.ElementType;
}

export const RetroCard = React.forwardRef<HTMLDivElement, RetroCardProps>(
	({ className, as: Component = "div", ...props }, ref) => {
		return (
			<Component
				ref={ref}
				className={cn(
					"relative overflow-hidden border-2 border-black bg-(--bg-surface) text-(--text-primary) shadow-[4px_4px_0_0_black]",
					"dark:border-white dark:shadow-[4px_4px_0_0_white]",
					className,
				)}
				{...props}
			/>
		);
	},
);
RetroCard.displayName = "RetroCard";

// ----------------------------------------------------------------------------
// RetroCard Header
// ----------------------------------------------------------------------------

export interface RetroCardHeaderProps
	extends React.HTMLAttributes<HTMLDivElement> {
	variant?: "default" | "solid";
	lineNumber?: string | number;
	showWindowControls?: boolean;
}

export const RetroCardHeader = React.forwardRef<
	HTMLDivElement,
	RetroCardHeaderProps
>(
	(
		{
			className,
			variant = "default",
			lineNumber,
			showWindowControls,
			children,
			...props
		},
		ref,
	) => {
		return (
			<div
				ref={ref}
				className={cn(
					"flex items-center justify-between border-b-2 border-black px-4 py-3",
					"dark:border-white",
					variant === "solid" &&
						"bg-black text-white dark:bg-white dark:text-black",
					className,
				)}
				{...props}
			>
				<div className="flex items-center gap-4">
					{/* Decorative 'Window Controls' */}
					{showWindowControls && (
						<div className="flex gap-2">
							<div className="h-3 w-3 bg-current border border-black/10" />
							<div className="h-3 w-3 bg-current opacity-60 border border-black/10" />
							<div className="h-3 w-3 bg-current opacity-30 border border-black/10" />
						</div>
					)}
					<div className="flex items-center gap-4">{children}</div>
				</div>
				{lineNumber && <span className="text-xs opacity-50">{lineNumber}</span>}
			</div>
		);
	},
);
RetroCardHeader.displayName = "RetroCardHeader";

// ----------------------------------------------------------------------------
// RetroCard Title
// ----------------------------------------------------------------------------

export const RetroCardTitle = React.forwardRef<
	HTMLHeadingElement,
	React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
	<h3
		ref={ref}
		className={cn("text-xs font-bold uppercase tracking-tight", className)}
		{...props}
	/>
));
RetroCardTitle.displayName = "RetroCardTitle";

// ----------------------------------------------------------------------------
// RetroCard Description
// ----------------------------------------------------------------------------

export const RetroCardDescription = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn("text-xs text-balance text-muted-foreground", className)}
		{...props}
	/>
));
RetroCardDescription.displayName = "RetroCardDescription";

// ----------------------------------------------------------------------------
// RetroCard Content
// ----------------------------------------------------------------------------

export const RetroCardContent = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div ref={ref} className={cn("p-4", className)} {...props} />
));
RetroCardContent.displayName = "RetroCardContent";

// ----------------------------------------------------------------------------
// RetroCard Footer
// ----------------------------------------------------------------------------

export const RetroCardFooter = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn("flex items-center p-4 pt-0", className)}
		{...props}
	/>
));
RetroCardFooter.displayName = "RetroCardFooter";

// ----------------------------------------------------------------------------
// CardFrame
// ----------------------------------------------------------------------------

export interface CardFrameProps extends React.HTMLAttributes<HTMLDivElement> {
	headerLeft?: React.ReactNode;
	headerRight?: React.ReactNode;
	footerLeft?: React.ReactNode;
	footerRight?: React.ReactNode;
	lineNumber?: string | number | (string | number)[];
	headerVariant?: "default" | "solid";
	showWindowControls?: boolean;
}

export const CardFrame = React.forwardRef<HTMLDivElement, CardFrameProps>(
	(
		{
			className,
			headerLeft,
			headerRight,
			footerLeft,
			footerRight,
			lineNumber,
			headerVariant = "default",
			showWindowControls,
			children,
			...props
		},
		ref,
	) => {
		const hasHeader = headerLeft || headerRight || showWindowControls;
		const hasFooter = footerLeft || footerRight;

		const lineNumbers = Array.isArray(lineNumber)
			? lineNumber
			: typeof lineNumber === "number"
				? Array.from({ length: lineNumber }, (_, i) => i + 1)
				: lineNumber
					? [lineNumber]
					: [];

		return (
			<RetroCard ref={ref} className={className} {...props}>
				{hasHeader && (
					<RetroCardHeader
						variant={headerVariant}
						showWindowControls={showWindowControls}
					>
						<div className="flex items-center justify-between w-full">
							<div className="flex items-center gap-2 text-xs">
								{headerLeft}
							</div>
							<div className="flex items-center gap-2 text-xs">
								{headerRight}
							</div>
						</div>
					</RetroCardHeader>
				)}

				<RetroCardContent className="p-0 relative flex min-h-[40px]">
					{lineNumbers.length > 0 && (
						<div className="flex flex-col items-center py-4 px-3 border-r border-(--border-color) bg-(--bg-secondary) select-none">
							{lineNumbers.map((num, i) => (
								<div
									key={`${i}-${num}`}
									className="text-[10px] leading-6 opacity-30 h-6 flex items-center justify-center min-w-[20px]"
								>
									{num}
								</div>
							))}
						</div>
					)}
					<div className="flex-1 p-4 overflow-hidden">{children}</div>
				</RetroCardContent>

				{hasFooter && (
					<RetroCardFooter className="justify-between border-t border-(--border-color) py-3 px-4 text-xs">
						<div className="flex items-center gap-2">{footerLeft}</div>
						<div className="flex items-center gap-2 text-xs">{footerRight}</div>
					</RetroCardFooter>
				)}
			</RetroCard>
		);
	},
);
CardFrame.displayName = "CardFrame";
