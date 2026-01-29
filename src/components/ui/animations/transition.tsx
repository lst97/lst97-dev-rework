import { Transition as HeadlessTransition } from "@headlessui/react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type TransitionProps = ComponentPropsWithoutRef<
	typeof HeadlessTransition
>;

export function Transition({ className, ...props }: TransitionProps) {
	return <HeadlessTransition {...props} className={cn(className)} />;
}
