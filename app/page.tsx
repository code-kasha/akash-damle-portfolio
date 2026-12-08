"use client"

import Link from "next/link"
import Image from "next/image"
import { Aurora } from "@/components/aurora"
import {
	Magnetic,
	Parallax,
	Reveal,
	SplitText,
	Stagger,
	StaggerItem,
} from "@/components/motion-primitives"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getFeatured, upcoming } from "@/lib/projects"
import { getPublishedPosts } from "@/lib/posts"
import {
	contact,
	experience,
	identity,
	skillTicker,
	skills,
	stats,
	summary,
} from "@/lib/profile"
import { cn } from "@/lib/utils"

export default function HomePage() {
	const featured = getFeatured()
	const latestPost = getPublishedPosts()[0]

	return (
		<main id="main">
			{/* ---------------------------------------------------------
			    Hero
			    --------------------------------------------------------- */}
			<section className="relative flex min-h-svh items-center overflow-hidden px-6 pt-28 pb-20">
				<Aurora />

				<div className="relative mx-auto w-full max-w-5xl">
					<Reveal delay={0.1} y={12}>
						<div className="mb-8 flex items-center gap-3">
							<span className="relative flex size-2">
								<span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
								<span className="relative inline-flex size-2 rounded-full bg-primary" />
							</span>
							<span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
								{identity.availability}
							</span>
						</div>
					</Reveal>

					{/* The name sits in the navbar, so the hero leads with the
					    positioning line instead. */}
					<h1 className="font-display mb-8 max-w-4xl text-[clamp(2.25rem,6.5vw,4.75rem)] font-bold tracking-[-0.035em]">
						<SplitText text={identity.positioning} delay={0.1} />
					</h1>

					<Reveal delay={0.5}>
						<p className="text-muted-foreground mb-10 max-w-2xl text-lg leading-relaxed text-balance sm:text-xl">
							{summary}
						</p>
					</Reveal>

					<Reveal delay={0.68}>
						<div className="flex flex-wrap items-center gap-4">
							<Magnetic>
								<Button
									asChild
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<Link href="#work">See the work</Link>
								</Button>
							</Magnetic>
							<Magnetic>
								<Button
									asChild
									variant="outline"
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<Link href="#contact">Get in touch</Link>
								</Button>
							</Magnetic>
						</div>
					</Reveal>

					{/* Newest tool and newest blog post, surfaced in the hero because they are
					    the main routes in from search and social. The post chip hides when none exist. */}
					<Reveal delay={0.95} y={16}>
						<div className="mt-8 flex flex-wrap gap-3">
							<Link href="/sk8r" className="group surface-glass hover:border-primary inline-flex max-w-full items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5 text-sm shadow-lg shadow-black/5 transition-colors">
								<span className="bg-primary text-primary-foreground shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.65rem] tracking-widest uppercase">
									New tool
								</span>
								<span className="min-w-0">sk8r 1.4.2 · Switch AI tools and pick up where you left off</span>
								<span
									aria-hidden
									className="text-primary shrink-0 transition-transform group-hover:translate-x-0.5"
								>
									→
								</span>
							</Link>
							{latestPost && (
								<Link href={`/blog/${latestPost.slug}`} className="group surface-glass hover:border-primary inline-flex max-w-full items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5 text-sm shadow-lg shadow-black/5 transition-colors">
									<span className="bg-primary text-primary-foreground shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.65rem] tracking-widest uppercase">
										New post
									</span>
									<span className="truncate">{latestPost.title}</span>
									<span
										aria-hidden
										className="text-primary shrink-0 transition-transform group-hover:translate-x-0.5"
									>
										→
									</span>
								</Link>
							)}
						</div>
					</Reveal>

					<Reveal delay={0.8}>
						<dl className="mt-20 grid max-w-4xl grid-cols-2 gap-8 lg:grid-cols-4">
							{stats.map((stat) => (
								<div key={stat.label} className="border-t pt-4">
									<dt className="font-display text-4xl font-bold tracking-tight">
										{stat.value}
									</dt>
									<dd className="text-muted-foreground mt-1 text-sm leading-snug">
										{stat.label}
									</dd>
								</div>
							))}
						</dl>
					</Reveal>
				</div>
			</section>

			{/* ---------------------------------------------------------
			    Skills marquee
			    --------------------------------------------------------- */}
			<section
				id="skills"
				aria-label="Technologies"
				className="marquee-host border-y py-5"
			>
				<div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
					<div className="marquee-track flex shrink-0 items-center gap-10 pr-10">
						{[...skillTicker, ...skillTicker].map((item, i) => (
							<span
								key={`${item}-${i}`}
								className="text-muted-foreground font-mono text-sm whitespace-nowrap"
							>
								{item}
							</span>
						))}
					</div>
				</div>
			</section>

			{/* ---------------------------------------------------------
			    Work
			    --------------------------------------------------------- */}
			<section id="work" className="px-6 py-28">
				<div className="mx-auto max-w-6xl">
					<Reveal className="mb-16 flex flex-wrap items-end justify-between gap-6">
						<div>
							<p className="text-muted-foreground mb-3 font-mono text-xs tracking-widest uppercase">
								Selected work
							</p>
							<h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.15] font-bold tracking-tight">
								Projects
							</h2>
						</div>
						<p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
							Each project is small and solves one part well. Together they
							form an ecosystem: a shared foundation, bookings, sales,
							integrations, operations, reference data, live chat and fuel prices.
						</p>
					</Reveal>

					{upcoming.length + featured.length > 0 ? (
						<Stagger className="grid gap-6 md:grid-cols-2">
							{upcoming.map((project) => (
								<StaggerItem key={project.slug} className="md:col-span-2">
									<Card className="h-full rounded-3xl p-0">
										<CardContent className="flex flex-col gap-4 p-7 md:p-10">
											<div className="flex flex-wrap items-center justify-between gap-4">
												<span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
													Main product
												</span>
												<Badge className="rounded-full font-mono text-[0.7rem]">
													Coming soon
												</Badge>
											</div>
											<h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
												{project.logo ? (
													<>
														<Image
															src={project.logo.light}
															alt={project.title}
															width={1750}
															height={444}
															className="h-10 w-auto md:h-12 [[data-theme=dark]_&]:hidden"
														/>
														<Image
															src={project.logo.dark}
															alt=""
															width={1750}
															height={444}
															className="hidden h-10 w-auto md:h-12 [[data-theme=dark]_&]:block"
														/>
													</>
												) : (
													project.title
												)}
											</h3>
											<p className="text-muted-foreground max-w-2xl leading-relaxed">
												{project.tagline}
											</p>
											<p className="text-muted-foreground font-mono text-xs">
												{project.status}
											</p>
										</CardContent>
									</Card>
								</StaggerItem>
							))}
							{featured.map((project) => (
								<StaggerItem key={project.slug}>
									<div className="group relative h-full">
										<Card className="h-full overflow-hidden rounded-3xl p-0 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-2xl">
											{project.cover && (
												<div className="relative aspect-[2/1] overflow-hidden">
													<Image
														src={project.cover}
														alt=""
														fill
														sizes="(min-width: 768px) 50vw, 100vw"
														className={`object-contain ${project.coverLight ? "hidden [[data-theme=dark]_&]:block" : ""}`}
													/>
													{project.coverLight && (
														<Image
															src={project.coverLight}
															alt=""
															fill
															sizes="(min-width: 768px) 50vw, 100vw"
															className="object-contain [[data-theme=dark]_&]:hidden"
														/>
													)}
												</div>
											)}
											<CardContent className="flex flex-col gap-4 p-7">
												<span className="text-primary font-mono text-xs tracking-widest uppercase">
													{project.part}
												</span>
												<div className="-mt-2 flex items-baseline justify-between gap-4">
													<h3 className="font-display text-2xl font-bold tracking-tight">
														{/* The title's link covers the whole card; the product link sits above it. */}
														<Link
															href={`/projects/${project.slug}`}
															className="after:absolute after:inset-0 after:rounded-3xl after:content-['']"
														>
															{project.title}
														</Link>
													</h3>
													<span className="text-muted-foreground font-mono text-xs">
														{project.year}
													</span>
												</div>
												<p className="text-muted-foreground text-sm leading-relaxed">
													{project.tagline}
												</p>
												<div className="flex flex-wrap gap-1.5">
													{project.stack.slice(0, 4).map((tech) => (
														<Badge
															key={tech}
															variant="secondary"
															className="rounded-full font-mono text-[0.7rem]"
														>
															{tech}
														</Badge>
													))}
												</div>
												<div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
													<span className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold">
														Read the write-up
														<span className="transition-transform duration-300 group-hover:translate-x-1">
															→
														</span>
													</span>
													{project.product && (
														<Link
															href={project.product}
															className="text-primary relative z-10 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold underline-offset-4 hover:underline"
														>
															Product page <span aria-hidden>→</span>
														</Link>
													)}
												</div>
											</CardContent>
										</Card>
									</div>
								</StaggerItem>
							))}
						</Stagger>
					) : (
						<Reveal>
							<div className="rounded-3xl border border-dashed px-8 py-20 text-center">
								<p className="font-display mb-3 text-2xl font-bold tracking-tight">
									Projects in progress
								</p>
								<p className="text-muted-foreground mx-auto max-w-md text-sm leading-relaxed">
									Being rewritten as proper write-ups rather than repo links.
									In the meantime the source is all on GitHub.
								</p>
								<Button
									asChild
									variant="outline"
									className="mt-8 h-10 rounded-full px-5"
								>
									<a
										href={contact.github}
										target="_blank"
										rel="noopener noreferrer"
									>
										Browse the code
									</a>
								</Button>
							</div>
						</Reveal>
					)}
				</div>
			</section>

			{/* ---------------------------------------------------------
			    Skills detail
			    --------------------------------------------------------- */}
			<section className="relative overflow-hidden px-6 py-28">
				<Aurora className="opacity-50" />

				<div className="relative mx-auto max-w-6xl">
					<Reveal className="mb-16">
						<p className="text-muted-foreground mb-3 font-mono text-xs tracking-widest uppercase">
							Toolkit
						</p>
						<h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.15] font-bold tracking-tight">
							What I reach for
						</h2>
					</Reveal>

					<Stagger className="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
						{skills.map((skill, i) => (
							<StaggerItem
								key={skill.group}
								className={cn(
									"bg-background",
									// A card left alone on the last row spans it, so no empty cells show.
									i === skills.length - 1 && skills.length % 2 === 1 && "sm:col-span-2",
									i === skills.length - 1 &&
										(skills.length % 3 === 1 ? "lg:col-span-3" : "lg:col-span-1"),
								)}
							>
								<Parallax distance={10} className="h-full">
									<div className="hover:bg-surface h-full p-8 transition-colors duration-500">
										<h3 className="mb-5 font-mono text-xs tracking-widest uppercase">
											{skill.group}
										</h3>
										<ul className="flex flex-wrap gap-2">
											{skill.items.map((item) => (
												<li key={item}>
													<Badge
														variant="outline"
														className="rounded-full text-xs font-normal"
													>
														{item}
													</Badge>
												</li>
											))}
										</ul>
									</div>
								</Parallax>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			{/* ---------------------------------------------------------
			    Experience
			    --------------------------------------------------------- */}
			<section id="experience" className="px-6 py-28">
				<div className="mx-auto max-w-4xl">
					<Reveal className="mb-16">
						<p className="text-muted-foreground mb-3 font-mono text-xs tracking-widest uppercase">
							Track record
						</p>
						<h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.15] font-bold tracking-tight">
							Experience
						</h2>
					</Reveal>

					<ol className="space-y-px overflow-hidden rounded-3xl border bg-border">
						{experience.map((job) => (
							<li key={job.role} className="bg-background">
								<Reveal>
									<article className="hover:bg-surface p-8 transition-colors duration-500 sm:p-10">
										<div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
											<div>
												<h3 className="font-display text-2xl font-bold tracking-tight">
													{job.role}
												</h3>
												<p className="text-muted-foreground mt-1 text-sm">
													{job.company}
												</p>
											</div>
											<span className="text-primary font-mono text-xs whitespace-nowrap">
												{job.period}
											</span>
										</div>
										<p className="text-muted-foreground mb-5 leading-relaxed">
											{job.description}
										</p>
										<div className="flex flex-wrap gap-1.5">
											{job.tags.map((tag) => (
												<Badge
													key={tag}
													variant="secondary"
													className="rounded-full font-mono text-[0.7rem]"
												>
													{tag}
												</Badge>
											))}
										</div>
									</article>
								</Reveal>
							</li>
						))}
					</ol>
				</div>
			</section>

			{/* ---------------------------------------------------------
			    Contact
			    --------------------------------------------------------- */}
			<section
				id="contact"
				className="relative overflow-hidden border-t px-6 py-32"
			>
				<Aurora />

				<div className="relative mx-auto max-w-4xl text-center">
					<Reveal>
						<p className="text-muted-foreground mb-4 font-mono text-xs tracking-widest uppercase">
							Contact
						</p>
						<h2 className="font-display mb-6 text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.15] font-bold tracking-[-0.03em]">
							<span className="text-gradient">Let&apos;s build something</span>
						</h2>
						<p className="text-muted-foreground mx-auto mb-12 max-w-xl leading-relaxed">
							Open to remote backend and full-stack roles. If you have a
							problem that needs someone methodical, I&apos;d like to hear
							about it.
						</p>
					</Reveal>

					<Reveal delay={0.12}>
						<div className="flex flex-wrap justify-center gap-3">
							<Magnetic>
								<Button
									asChild
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<a href={`mailto:${contact.email}`}>Email me</a>
								</Button>
							</Magnetic>
							<Magnetic>
								<Button
									asChild
									variant="outline"
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<a
										href={contact.linkedin}
										target="_blank"
										rel="noopener noreferrer"
									>
										LinkedIn
									</a>
								</Button>
							</Magnetic>
							<Magnetic>
								<Button
									asChild
									variant="outline"
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<a
										href={contact.github}
										target="_blank"
										rel="noopener noreferrer"
									>
										GitHub
									</a>
								</Button>
							</Magnetic>
							<Magnetic>
								<Button
									asChild
									variant="ghost"
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<a
										href={contact.resumePdf}
										target="_blank"
										rel="noopener noreferrer"
									>
										Résumé · 1 page
									</a>
								</Button>
							</Magnetic>
							<Magnetic>
								<Button
									asChild
									variant="ghost"
									className="h-12 rounded-full px-7 text-sm font-semibold"
								>
									<a
										href={contact.resumeLongPdf}
										target="_blank"
										rel="noopener noreferrer"
									>
										Résumé · full
									</a>
								</Button>
							</Magnetic>
						</div>
					</Reveal>
				</div>
			</section>

			<footer className="px-6 py-10">
				<div className="mx-auto max-w-6xl">
					<Separator className="mb-8" />
					<div className="text-muted-foreground flex flex-col items-center justify-between gap-3 text-xs sm:flex-row">
						<p>© {new Date().getFullYear()} {identity.name}</p>
						<p className="font-mono">
							{identity.location} · {identity.workingStyle}
						</p>
					</div>
				</div>
			</footer>
		</main>
	)
}
