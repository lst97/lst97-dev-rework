import { ArrowUp, CornerDownLeft, Search } from "lucide-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import {
	RetroCardTitle,
	RetroCardDescription,
	CardFrame,
} from "@/components/ui/customs/card";
import { Transition } from "@/components/ui/animations/transition";
import {
	Dialog,
	DialogDescription,
	DialogPanel,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Combobox,
	ComboboxButton,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
} from "@/components/ui/forms/combobox";
import {
	Listbox,
	ListboxButton,
	ListboxOption,
	ListboxOptions,
} from "@/components/ui/forms/listbox";
import { Button } from "@/components/ui/forms/button";
import { Checkbox } from "@/components/ui/forms/checkbox";
import { Input } from "@/components/ui/forms/input";
import { Switch } from "@/components/ui/forms/switch";
import { Textarea } from "@/components/ui/forms/textarea";
import { Popover, PopoverButton, PopoverPanel } from "@/components/ui/popover";
import { Tab, TabList, TabPanel, TabPanels, Tabs } from "@/components/ui/tabs";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/demo/ui")({
	component: UIDemoPage,
});

type Person = {
	id: number;
	name: string;
};

const ColorSwatch = ({ name, variable, color }: { name: string; variable: string; color?: string }) => (
	<div className="group space-y-2">
		<div
			className="h-16 w-full border-2 border-(--text-primary) shadow-[4px_4px_0_0_var(--text-primary)] transition-transform group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none"
			style={{ backgroundColor: color || `var(${variable})` }}
		/>
		<div className="space-y-1">
			<p className="text-[10px] font-bold uppercase tracking-wider">{name}</p>
			<p className="text-[9px] text-(--text-muted) font-mono">{variable}</p>
		</div>
	</div>
);

const ColorGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
	<div className="space-y-4">
		<h3 className="text-lg font-bold border-l-4 border-(--color-primary) pl-3">{title}</h3>
		<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
			{children}
		</div>
	</div>
);

function UIDemoPage() {
	const [isOpen, setIsOpen] = useState(false);
	const [isSwitchOn, setIsSwitchOn] = useState(false);
	const [isTransitionActive, setIsTransitionActive] = useState(false);

	const people: Person[] = [
		{ id: 1, name: "Wade Cooper" },
		{ id: 2, name: "Arlene Mccoy" },
		{ id: 3, name: "Devon Webb" },
		{ id: 4, name: "Tom Cook" },
		{ id: 5, name: "Tanya Fox" },
		{ id: 6, name: "Hellen Schmidt" },
	];
	const [selectedPerson, setSelectedPerson] = useState<Person>(people[0]);
	const [query, setQuery] = useState("");

	const filteredPeople =
		query === ""
			? people
			: people.filter((person) => {
					return person.name.toLowerCase().includes(query.toLowerCase());
				});

	return (
		<div className="container mx-auto max-w-5xl py-12 px-4 space-y-16">
			<header className="space-y-4">
				<h1 className="text-4xl font-bold tracking-tight">UI Component Showcase</h1>
				<p className="text-(--text-secondary) text-lg max-w-2xl">
					A comprehensive guide to the project's UI design system. Built with Headless UI, Tailwind CSS, and a custom avant-garde aesthetic.
				</p>
			</header>

			{/* Color Palette Section */}
			<section className="space-y-12">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-bold">Color Palette</h2>
					<p className="text-sm text-(--text-muted)">Project theme tokens and base 8-bit color scales.</p>
				</div>

				<div className="space-y-10">
					<ColorGroup title="Semantic Colors">
						<ColorSwatch name="Primary" variable="--color-primary" />
						<ColorSwatch name="Secondary" variable="--color-secondary" />
						<ColorSwatch name="Accent" variable="--color-accent" />
						<ColorSwatch name="Success" variable="--color-success" />
						<ColorSwatch name="Warning" variable="--color-warning" />
						<ColorSwatch name="Error" variable="--color-error" />
						<ColorSwatch name="Info" variable="--color-info" />
					</ColorGroup>

					<ColorGroup title="Active Theme Tokens">
						<ColorSwatch name="Background" variable="--bg-primary" />
						<ColorSwatch name="Secondary Bg" variable="--bg-secondary" />
						<ColorSwatch name="Surface" variable="--bg-surface" />
						<ColorSwatch name="Text Primary" variable="--text-primary" />
						<ColorSwatch name="Text Secondary" variable="--text-secondary" />
						<ColorSwatch name="Border" variable="--border-color" />
					</ColorGroup>

					<ColorGroup title="Jet Black (Base)">
						<ColorSwatch name="50" variable="--color-jet-black-50" />
						<ColorSwatch name="200" variable="--color-jet-black-200" />
						<ColorSwatch name="500" variable="--color-jet-black-500" />
						<ColorSwatch name="700" variable="--color-jet-black-700" />
						<ColorSwatch name="900" variable="--color-jet-black-900" />
					</ColorGroup>

					<ColorGroup title="Tangerine Dream">
						<ColorSwatch name="50" variable="--color-tangerine-dream-50" />
						<ColorSwatch name="200" variable="--color-tangerine-dream-200" />
						<ColorSwatch name="500" variable="--color-tangerine-dream-500" />
						<ColorSwatch name="700" variable="--color-tangerine-dream-700" />
						<ColorSwatch name="900" variable="--color-tangerine-dream-900" />
					</ColorGroup>

					<ColorGroup title="Soft Peach (Primary)">
						<ColorSwatch name="50" variable="--color-soft-peach-50" />
						<ColorSwatch name="200" variable="--color-soft-peach-200" />
						<ColorSwatch name="500" variable="--color-soft-peach-500" />
						<ColorSwatch name="700" variable="--color-soft-peach-700" />
						<ColorSwatch name="900" variable="--color-soft-peach-900" />
					</ColorGroup>

					<ColorGroup title="Slate Blue (Info)">
						<ColorSwatch name="50" variable="--color-slate-blue-50" />
						<ColorSwatch name="200" variable="--color-slate-blue-200" />
						<ColorSwatch name="500" variable="--color-slate-blue-500" />
						<ColorSwatch name="700" variable="--color-slate-blue-700" />
						<ColorSwatch name="900" variable="--color-slate-blue-900" />
					</ColorGroup>

					<ColorGroup title="Forest Moss (Success)">
						<ColorSwatch name="50" variable="--color-forest-moss-50" />
						<ColorSwatch name="200" variable="--color-forest-moss-200" />
						<ColorSwatch name="500" variable="--color-forest-moss-500" />
						<ColorSwatch name="700" variable="--color-forest-moss-700" />
						<ColorSwatch name="900" variable="--color-forest-moss-900" />
					</ColorGroup>
				</div>
			</section>

			{/* Buttons Section */}
			<section className="space-y-8">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-semibold">Buttons</h2>
					<p className="text-sm text-(--text-muted)">Versatile button styles and sizes.</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Variants</h3>
						<div className="flex flex-wrap gap-4">
							<Button variant="default">Default</Button>
							<Button variant="secondary">Secondary</Button>
							<Button variant="outline">Outline</Button>
							<Button variant="destructive">Destructive</Button>
							<Button variant="ghost">Ghost</Button>
							<Button variant="link">Link</Button>
						</div>
					</div>
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Sizes</h3>
						<div className="flex flex-wrap items-center gap-4">
							<Button size="sm">Small</Button>
							<Button size="default">Default</Button>
							<Button size="lg">Large</Button>
							<Button size="icon">
								<span className="sr-only">Icon</span>
								⚡
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* Form Controls Section */}
			<section className="space-y-8">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-semibold">Form Controls</h2>
					<p className="text-sm text-(--text-muted)">Input elements and choice selectors.</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
					{/* Text Inputs */}
					<div className="space-y-6">
						<div className="space-y-2">
							<label className="text-sm font-medium">Standard Input</label>
							<Input placeholder="Enter something..." />
						</div>
						<div className="space-y-2">
							<label className="text-sm font-medium">Textarea</label>
							<Textarea placeholder="Describe your thoughts..." rows={4} />
						</div>
					</div>

					{/* Toggles and Selection */}
					<div className="space-y-6">
						<div className="flex items-center space-x-8">
							<div className="flex items-center space-x-2">
								<Checkbox id="terms" />
								<label htmlFor="terms" className="text-sm font-medium">
									Accept terms
								</label>
							</div>
							<div className="flex items-center space-x-2">
								<Switch checked={isSwitchOn} onChange={setIsSwitchOn} />
								<span className="text-sm font-medium">Notifications</span>
							</div>
						</div>


						<div className="space-y-2">
							<label className="text-sm font-medium">Custom Listbox</label>
							<div className="relative">
								<Listbox value={selectedPerson} onChange={setSelectedPerson} as="div">
									<ListboxButton>
										{selectedPerson.name}
									</ListboxButton>
									<ListboxOptions>
										{people.map((person) => (
											<ListboxOption<Person> key={person.id} value={person}>
												{person.name}
											</ListboxOption>
										))}
									</ListboxOptions>
								</Listbox>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium">Combobox (Autocomplete)</label>
							<div className="relative">
								<Combobox<Person> 
									value={selectedPerson} 
									onChange={(value) => value && setSelectedPerson(value)}
									onClose={() => setQuery("")}
									as="div"
								>
									<div className="relative">
										<ComboboxInput
											displayValue={(person) => (person as Person)?.name}
											onChange={(event) => setQuery(event.target.value)}
										/>
										<ComboboxButton />
									</div>
									<ComboboxOptions transition>
										{filteredPeople.map((person) => (person &&
											<ComboboxOption<Person> key={person.id} value={person}>
												{person.name}
											</ComboboxOption>
										))}
									</ComboboxOptions>
								</Combobox>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Navigation & Structure */}
			<section className="space-y-8">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-semibold">Navigation & Structure</h2>
					<p className="text-sm text-(--text-muted)">Ways to organize content.</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Tabs</h3>
						<Tabs>
							<TabList>
								<Tab>Profile</Tab>
								<Tab>Security</Tab>
								<Tab>Billing</Tab>
							</TabList>
							<TabPanels>
								<TabPanel>This is the profile settings panel.</TabPanel>
								<TabPanel>Manage your passwords and security keys.</TabPanel>
								<TabPanel>View your invoices and payment history.</TabPanel>
							</TabPanels>
						</Tabs>
					</div>
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Accordion</h3>
						<Accordion>
							<AccordionItem>
								<AccordionTrigger index={1}>What is Headless UI?</AccordionTrigger>
								<AccordionContent>
									A set of completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.
								</AccordionContent>
							</AccordionItem>
							<AccordionItem>
								<AccordionTrigger index={2}>Why unstyled components?</AccordionTrigger>
								<AccordionContent>
									It gives you full control over the styling while handling complex accessibility patterns out of the box.
								</AccordionContent>
							</AccordionItem>
						</Accordion>
					</div>
				</div>
			</section>

			{/* Cards Section */}
			<section className="space-y-8">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-semibold">Cards</h2>
					<p className="text-sm text-(--text-muted)">Retro-styled containers for content.</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<CardFrame
						showWindowControls={true}
						headerLeft={
							<div className="flex flex-col">
								<RetroCardTitle>System Stats</RetroCardTitle>
								<RetroCardDescription>Real-time server metrics</RetroCardDescription>
							</div>
						}
						footerLeft={<span className="text-[10px] uppercase">Last updated: Just now</span>}
					>
						<div className="space-y-2 text-sm">
							<div className="flex justify-between">
								<span>CPU Usage</span>
								<span className="font-bold">12%</span>
							</div>
							<div className="flex justify-between">
								<span>Memory</span>
								<span className="font-bold">1.2GB</span>
							</div>
							<div className="w-full bg-gray-200 h-2 mt-2 border border-black dark:border-white">
								<div className="bg-black dark:bg-white h-full w-[12%]" />
							</div>
						</div>
					</CardFrame>

					<CardFrame
						headerVariant="solid"
						headerLeft={<RetroCardTitle>Notifications</RetroCardTitle>}
						className="dark:bg-transparent"
					>
						<div className="space-y-4">
							<div className="flex items-start gap-3">
								<div className="h-2 w-2 mt-1.5 bg-(--color-primary)" />
								<div>
									<p className="font-bold text-sm">New Message</p>
									<p className="text-xs text-(--text-muted)">You have received a new packet from the main server.</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<div className="h-2 w-2 mt-1.5 bg-(--color-success)" />
								<div>
									<p className="font-bold text-sm">Update Complete</p>
									<p className="text-xs text-(--text-muted)">System kernel updated to v2.4.0 successfully.</p>
								</div>
							</div>
						</div>
					</CardFrame>

					<CardFrame 
						className="col-span-1 md:col-span-2 shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff]"
						showWindowControls={true}
						headerLeft={<span className="text-muted-foreground">search --ai</span>}
						headerRight={
							<div className="hidden md:flex items-center gap-2 text-[10px] text-muted-foreground">
								<span>Type to filter, or press</span>
								<div className="flex items-center justify-center h-5 w-5 rounded border border-current bg-transparent">
									<CornerDownLeft className="h-3 w-3" />
								</div>
								<span>for AI search.</span>
								<div className="flex items-center justify-center h-5 w-5 rounded border border-current bg-transparent">
									<ArrowUp className="h-3 w-3" />
								</div>
								<span>+</span>
								<div className="flex items-center justify-center h-5 w-5 rounded border border-current bg-transparent">
									<CornerDownLeft className="h-3 w-3" />
								</div>
								<span>for new line</span>
							</div>
						}
						lineNumber={1}
					>
						<div className="flex items-center gap-3 bg-(--bg-surface) text-sm">
							<span className="text-(--color-success) font-bold">$</span>
							<span className="text-(--text-primary) font-bold">find</span>
							<input 
								type="text" 
								className="flex-1 bg-transparent border-none outline-none text-muted-foreground placeholder:text-muted-foreground/50" 
								placeholder="Search 107805 skills with AI: try 'skills about trading'..." 
							/>
							<Button 
								variant="secondary"
								size="sm"
								className="hidden md:inline-flex bg-(--color-action-orange) text-(--color-action-orange-foreground) border-(--color-action-orange-dark) shadow-[2px_2px_0_0_black] dark:shadow-[2px_2px_0_0_white] rounded-none px-4 py-1.5 h-auto text-[10px]"
							>
								<Search className="h-3 w-3 mr-2" />
								execute
							</Button>
						</div>
					</CardFrame>

					<CardFrame 
						className="col-span-1 md:col-span-2 shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff]"
						showWindowControls={true}
						headerLeft={<span className="text-muted-foreground">flow.md</span>}
						lineNumber={4}
						footerLeft={<span className="text-muted-foreground opacity-50">2026-01-28</span>}
						footerRight={<span className="text-muted-foreground opacity-50">UTF-8</span>}
					>
						<div className="space-y-4 text-xs">
							<div className="text-purple-500">export <span className="text-black dark:text-white">function</span></div>
							<div className="flex items-center gap-2">
								<div className="h-6 w-6 rounded-full border border-orange-200 flex items-center justify-center text-[10px] text-blue-500">∞</div>
								<span className="text-blue-500">from</span> <span className="text-green-500">"factory"</span>
							</div>
							<div className="text-gray-400">Use when you need to...</div>
							<div className="text-gray-400">or when seeing...</div>
						</div>
					</CardFrame>
				</div>
			</section>

			{/* Overlays Section */}
			<section className="space-y-8">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-semibold">Overlays & Feedback</h2>
					<p className="text-sm text-(--text-muted)">Contextual menus and modal dialogs.</p>
				</div>
				<div className="flex flex-wrap gap-8 items-start">
					{/* Dropdown Menu */}
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Dropdown Menu</h3>
						<DropdownMenu>
							<DropdownMenuTrigger>Actions ↓</DropdownMenuTrigger>
							<DropdownMenuContent>
								<DropdownMenuItem>Edit Profile</DropdownMenuItem>
								<DropdownMenuItem>Settings</DropdownMenuItem>
								<div className="my-1 h-px bg-(--border-color)" />
								<DropdownMenuItem className="text-(--color-error)">Delete Account</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>

					{/* Popover */}
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Popover</h3>
						<Popover className="relative">
							<PopoverButton>
								Info Popover
							</PopoverButton>
							<PopoverPanel className="absolute z-10 mt-2 w-64">
								<p>This is a popover that can contain any kind of content, informational or interactive.</p>
							</PopoverPanel>
						</Popover>
					</div>

					{/* Modal Dialog */}
					<div className="space-y-4">
						<h3 className="text-lg font-medium">Modal Dialog</h3>
						<Button onClick={() => setIsOpen(true)}>Open Modal</Button>
						<Dialog open={isOpen} onClose={() => setIsOpen(false)}>
							<DialogPanel>
								<DialogTitle>Confirm Action</DialogTitle>
								<DialogDescription>
									Are you sure you want to proceed? This action cannot be undone.
								</DialogDescription>
								<div className="mt-6 flex justify-end gap-3">
									<Button variant="ghost" onClick={() => setIsOpen(false)}>
										Cancel
									</Button>
									<Button onClick={() => setIsOpen(false)}>Confirm</Button>
								</div>
							</DialogPanel>
						</Dialog>
					</div>
				</div>
			</section>

			{/* Animations Section */}
			<section className="space-y-8">
				<div className="border-b border-(--border-color) pb-4">
					<h2 className="text-2xl font-semibold">Animations</h2>
					<p className="text-sm text-(--text-muted)">Smooth transitions and state changes.</p>
				</div>
				<div className="space-y-6">
					<Button onClick={() => setIsTransitionActive(!isTransitionActive)}>
						Toggle Transition
					</Button>
					<Transition
						show={isTransitionActive}
						enter="transition-all duration-500 ease-out"
						enterFrom="opacity-0 -translate-x-4"
						enterTo="opacity-100 translate-x-0"
						leave="transition-all duration-300 ease-in"
						leaveFrom="opacity-100 scale-100"
						leaveTo="opacity-0 scale-95"
					>
						<div className="p-8 bg-(--bg-secondary) rounded-2xl border border-(--border-color) max-w-sm">
							<p className="font-medium">Animated Box</p>
							<p className="text-sm text-(--text-secondary)">Experience fluid movement and scaling effects.</p>
						</div>
					</Transition>
				</div>
			</section>

			<footer className="pt-16 text-center text-(--text-muted) text-xs">
				<p>© 2026 lst97.dev UI Components</p>
			</footer>
		</div>
	);
}
