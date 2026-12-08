import type { Metadata } from "next"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { contact } from "@/lib/profile"
import { CopyUpiId } from "./copy-upi-id"

const title = "Support my work"
const description = "Donations help pay for the AI subscriptions I use to build sk8r and my other open-source tools."

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/support" },
	openGraph: { type: "website", url: "/support", title, description },
	twitter: { card: "summary", title, description },
}

/**
 * Show the ways supporters can donate to the open-source work.
 * @returns The support page.
 */
export default function SupportPage() {
	return (
		<main id="main" className="mx-auto max-w-3xl px-6 pt-32 pb-20 sm:pt-36">
			<h1 className="font-display text-4xl leading-tight font-bold tracking-tight sm:text-6xl">{title}</h1>
			<p className="text-muted-foreground mt-4 max-w-xl text-lg leading-relaxed">{description}</p>

			<div className="mt-10 space-y-4">
				<section aria-labelledby="support-upi" className="bg-card text-card-foreground rounded-2xl border p-5 sm:p-6">
					<h2 id="support-upi" className="font-display text-xl font-semibold">
						For supporters in India and NRIs with an Indian bank account (UPI)
					</h2>
					<div className="mt-4 grid items-center gap-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
						<Image
							src="/support/upi-qr.png"
							alt="UPI payment QR code"
							width={900}
							height={900}
							unoptimized
							className="h-auto w-48 max-w-full rounded-lg bg-white"
						/>
						<div className="space-y-4">
							<p className="text-muted-foreground text-sm leading-relaxed">
								Scan with any UPI app (Google Pay, PhonePe, Paytm, BHIM).
							</p>
							<CopyUpiId upiId={contact.upi} />
						</div>
					</div>
				</section>

				<section
					aria-labelledby="support-sponsors"
					className="bg-card text-card-foreground flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 sm:p-6"
				>
					<div>
						<h2 id="support-sponsors" className="font-display text-xl font-semibold">On GitHub</h2>
						<p className="text-muted-foreground mt-1 text-sm">Sponsor once or monthly with GitHub Sponsors.</p>
					</div>
					<Button asChild className="h-10 rounded-full px-5">
						<a href={contact.githubSponsors}>GitHub Sponsors</a>
					</Button>
				</section>

				{/* Ko-fi slot: add a support option here once the Ko-fi URL is ready. */}
			</div>

			<p className="text-muted-foreground mt-6 text-sm leading-relaxed">
				Donations are voluntary gifts. They don’t pay for a service or come with perks. Thank you.
			</p>
		</main>
	)
}
