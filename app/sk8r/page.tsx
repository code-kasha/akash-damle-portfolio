import type { Metadata } from "next"
import { Aurora } from "@/components/aurora"

export const metadata: Metadata = {
	title: "sk8r is being rebuilt",
	description: "sk8r lets a project move from one AI chat to the next. Version 2.0 is being built.",
	alternates: { canonical: "/sk8r" },
	robots: { index: false },
}

/**
 * Holds the address while sk8r 2.0 is being built. PyPI and GitHub still point here;
 * no other page on this site links to it.
 * @returns A short notice.
 */
export default function Sk8rPage() {
	return (
		<main id="main">
			<section className="relative flex min-h-svh items-center overflow-hidden px-6 pt-28 pb-20">
				<Aurora className="opacity-60" />
				<div className="relative mx-auto w-full max-w-4xl">
					<h1 className="font-display mb-6 text-[clamp(2.25rem,6.5vw,4.75rem)] leading-[1.15] font-bold tracking-[-0.03em]">
						sk8r is being rebuilt
					</h1>
					<p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
						sk8r lets a project move from one AI chat to the next without losing the thread. Version 2.0 is being built.
					</p>
				</div>
			</section>
		</main>
	)
}
