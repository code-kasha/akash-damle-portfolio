import type { Metadata } from "next"
import Link from "next/link"
import { Aurora } from "@/components/aurora"
import { CopyButton, CopyCommand } from "@/components/copy-command"
import { Button } from "@/components/ui/button"

const repo = "https://github.com/code-kasha/sk8r"
const docs = `${repo}/blob/main/docs`
const pypi = "https://pypi.org/project/sk8r/1.4.2/"
const citationFile = `${repo}/blob/f57c0f517655b7761e06b338fa4c9ccafaf2d0c0/CITATION.cff`
const plainCitation = `Damle, Akash (2026). sk8r (v1.4.2) [Software]. ${repo}`
const bibtex = `@misc{damle2026sk8r,
  author = {Damle, Akash},
  title = {sk8r},
  version = {1.4.2},
  year = {2026},
  url = {${repo}}
}`
const headline = "Your AI chats forget. Your project shouldn't."
const title = `sk8r — ${headline}`
const description =
	"Start a fresh AI chat and pick up where you left off. sk8r keeps the plan and the next step in your project folder. Free and open source."

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sk8r" },
	openGraph: {
		type: "website",
		url: "/sk8r",
		title,
		description,
		images: [{ url: "/sk8r-social.png", width: 1280, height: 640, alt: headline }],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: [{ url: "/sk8r-social.png", alt: headline }],
	},
}

const chats = [
	{
		label: "Without sk8r",
		question: "What's next for my trip?",
		answer: "I can't tell what's next for your trip yet. … I also found no saved notes about the trip.",
	},
	{
		label: "With sk8r",
		question: "What's next?",
		answer: "The next step is … the Sintra day for Monday 12 April 2027. … Flights (310) and the guesthouse (340) are paid, leaving 550 for everything else.",
	},
]

const workflow = [
	{ step: "Plan", who: "You and your main AI", action: 'Write the task and what "done" means', record: "TODO.md" },
	{ step: "Build", who: "The same AI, or another one", action: <>Reads the brief (<code>sk8r brief</code>), builds, tests</>, record: "Its own branch" },
	{ step: "Small jobs", who: "Optional AI on your computer", action: "Does a job from a short task card. sk8r checks its files.", record: "A task card" },
	{ step: "Review", who: "Your lead AI, then you", action: <>Checks the work (<code>sk8r step check</code>), then you accept it</>, record: "log.md" },
	{ step: "Next day", who: "Any chat, any AI", action: <>Ask “What&apos;s next?” and pick up the next task.</>, record: "All of the above" },
]

const platforms = [
	{ name: "T3 Code, Claude Code, Codex", icon: "✅", status: "Tested daily" },
	{ name: "Windows, Linux", icon: "✅", status: "Tested on every release" },
	{ name: "Gemini CLI, Cursor, Copilot, Kiro and other file-editing AIs", icon: "🟡", status: "Should work, not yet tested. Tell us how it goes." },
	{ name: "macOS", icon: "🟡", status: "Not tested on a real Mac. Automatic tests run on macOS, but nothing is promised until someone tries it on one." },
	{ name: "AIs that can't read or write your files", icon: "❌", status: "Not supported" },
]

const uses = [
	{
		title: "Side projects",
		body: "Most side projects die between evenings. sk8r remembers where you stopped.",
		url: `${docs}/general-projects.md#more-ideas`,
		label: "Everyday project guide",
	},
	{
		title: "Job search",
		body: "Keep your application spreadsheet. Your AI can read the work around it: each tailored CV, each interview’s prep and what’s next.",
		url: `${docs}/general-projects.md#job-search`,
		label: "Job search example",
	},
	{
		title: "Code projects",
		body: "Preview one setup plan. After approval, sk8r can install dependencies, add T3 Code run buttons and check that the app answers.",
		url: `${docs}/run.md`,
		label: "Set up a code project",
	},
]

const files = [
	{ name: "The briefing", path: "docs/context-pack.md", body: "What the project is, where things stand and what comes next." },
	{ name: "The plan", path: "TODO.md", body: "Tasks that are ticked off as you go." },
	{ name: "The log", path: "log.md", body: "Dated work and decisions. The everyday-project setup creates it." },
	{ name: "The instructions", path: "AGENTS.md", body: "Where a new chat starts and how it keeps the files current." },
]

const section = "border-t px-6 py-14 sm:py-20"
const heading = "font-display text-3xl font-bold tracking-tight md:text-4xl"
const textLink = "font-medium underline underline-offset-4 hover:text-primary"
const citationCopy = "border hover:bg-muted"

/**
 * Product page for sk8r.
 * @returns The product page.
 */
export default function Sk8rPage() {
	return (
		<main id="main">
			<section className="relative overflow-hidden px-6 pt-28 pb-14 sm:pt-36 sm:pb-20">
				<Aurora className="opacity-60" />
				<div className="relative mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
					<div>
						<p className="text-muted-foreground mb-5 font-mono text-xs tracking-widest uppercase">
							sk8r 1.4.2 beta · free and open source
						</p>
						<h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
							{headline}
						</h1>
						<p className="text-muted-foreground mt-5 max-w-lg text-lg leading-relaxed">
							Use any AI that can work in your folder. Switch whenever you like. The plan and the next step stay in your project.
							Hit a usage limit? Open another AI. It reads your project and carries on.
						</p>
						<div className="mt-7 flex flex-col gap-4">
							<CopyCommand command="uv tool install sk8r" />
							<div className="flex flex-wrap gap-3">
								<Button asChild className="h-11 rounded-full px-5">
									<a href={`${docs}/first-try.md`}>Try it in ten minutes</a>
								</Button>
								<Button asChild variant="outline" className="h-11 rounded-full px-5">
									<a href={`${docs}/start.md`}>Start here</a>
								</Button>
							</div>
							<p className="text-muted-foreground max-w-lg text-sm leading-relaxed">
								Requires uv, Git and an AI tool that can edit local files. Made for T3 Code. Works with Claude Code and Codex.
							</p>
						</div>
					</div>

					<figure className="grid gap-3">
						{chats.map(({ label, question, answer }) => (
							<div key={label} className={`bg-card overflow-hidden rounded-2xl border shadow-lg ${label === "With sk8r" ? "border-primary/60" : ""}`}>
								<div className="flex justify-between border-b px-4 py-2.5 font-mono text-xs">
									<span className="font-semibold">{label}</span>
									<span className="text-muted-foreground">New chat</span>
								</div>
								<div className="flex flex-col gap-3 p-4 text-sm leading-relaxed">
									<p className="bg-muted self-end rounded-2xl px-3 py-1.5">
										<span className="sr-only">You: </span>{question}
									</p>
									<p><span className="text-muted-foreground mr-1 font-mono text-xs">Chat:</span>{answer}</p>
								</div>
							</div>
						))}
						<figcaption className="text-muted-foreground text-xs leading-relaxed">
							A made-up trip. Both answers are real excerpts from fresh Claude Haiku 5.5 chats.{" "}
							<a className={textLink} href={`${docs}/general-projects.md#a-full-example-a-trip`}>Read the trip example</a>.
						</figcaption>
					</figure>
				</div>
			</section>

			<section className={section} aria-labelledby="workflow">
				<div className="mx-auto max-w-5xl">
					<h2 id="workflow" className={heading}>How a project moves with sk8r</h2>
					<div className="mt-6 overflow-x-auto rounded-2xl border focus-visible:outline-2 focus-visible:outline-primary" tabIndex={0} role="region" aria-labelledby="workflow">
						<table className="w-full min-w-[38rem] border-collapse text-left text-sm leading-relaxed">
							<thead className="bg-muted/60">
								<tr>{["Step", "Who", "What happens", "Where it’s kept"].map((label) => (
									<th key={label} scope="col" className="px-4 py-3">{label}</th>
								))}</tr>
							</thead>
							<tbody>
								{workflow.map(({ step, who, action, record }) => (
									<tr key={step} className="border-t align-top">
										<th scope="row" className="px-4 py-3 font-semibold">{step}</th>
										<td className="px-4 py-3">{who}</td>
										<td className="px-4 py-3">{action}</td>
										<td className="px-4 py-3">{record.endsWith(".md") ? <code>{record}</code> : record}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<div className="bg-muted/40 mt-7 rounded-2xl border p-5 sm:p-7">
						<h3 className="font-display text-2xl font-bold tracking-tight">Keep your momentum.</h3>
						<p className="text-muted-foreground mt-2 max-w-3xl leading-relaxed">
							Start a chat with “What&apos;s next?” At the end, ask your AI to wrap up by updating the briefing and plan, recording decisions in the log if you have one, then running <code>sk8r pack</code>. Review the changes before they’re committed.
						</p>
					</div>
				</div>
			</section>

			<section className={section}>
				<div className="mx-auto max-w-5xl">
					<h2 className={heading}>Your project, your tools, your way of working</h2>
					<p className="text-muted-foreground mt-4 max-w-3xl leading-relaxed">
						Use one AI or several, in the cloud, on your computer or both. You choose who looks after the plan and who helps with the work. Your AIs make the edits and you review them.
					</p>
					<p className="mt-4 max-w-3xl leading-relaxed">
						sk8r is built with sk8r. Claude leads, GPT builds, and a local AI tries small jobs.{" "}
						<a className={textLink} href={`${repo}#built-with-sk8r`}>See how sk8r is built</a>{" · "}
						<a className={textLink} href={`${docs}/agents.md`}>Set up your AI team</a>
					</p>
				</div>
			</section>

			<section className={section}>
				<div className="mx-auto max-w-5xl">
					<h2 className={heading}>What you can do with it</h2>
					<div className="mt-6 grid gap-4 md:grid-cols-3">
						{uses.map(({ title, body, url, label }) => (
							<div key={title} className="bg-card flex flex-col gap-3 rounded-2xl border p-5 sm:p-6">
								<h3 className="font-display text-xl font-bold">{title}</h3>
								<p className="text-muted-foreground leading-relaxed">{body}</p>
								<a href={url} className={`mt-auto text-sm ${textLink}`}>{label}</a>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className={section}>
				<div className="mx-auto max-w-5xl">
					<h2 className={heading}>What you get</h2>
					<p className="text-muted-foreground mt-4 leading-relaxed">Ordinary text files you can open and read in your project folder.</p>
					<dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{files.map(({ name, path, body }) => (
							<div key={path} className="bg-card rounded-2xl border p-5">
								<dt className="font-display text-lg font-bold">{name}</dt>
								<dd className="text-muted-foreground mt-1">
									<code className="text-foreground text-xs">{path}</code>
									<p className="mt-2 text-sm leading-relaxed">{body}</p>
								</dd>
							</div>
						))}
					</dl>
				</div>
			</section>

			<section className={section}>
				<div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
					<div>
						<h2 className="font-display text-xl font-bold">“My AI already resumes sessions.”</h2>
						<p className="text-muted-foreground mt-2 leading-relaxed">
							Resuming works inside one tool. sk8r works across AI tools and providers, and keeps working when a session is gone.
						</p>
					</div>
					<div>
						<h2 className="font-display text-xl font-bold">“I keep my own context files.”</h2>
						<p className="text-muted-foreground mt-2 leading-relaxed">
							sk8r helps keep them short and current for any AI, and adds assignments, reviews, checks and a guided setup.
						</p>
					</div>
				</div>
			</section>

			<section className={section}>
				<div className="mx-auto max-w-5xl">
					<h2 className={heading}>Safety and limits</h2>
					<ul className="text-muted-foreground mt-5 grid list-disc gap-x-10 gap-y-3 pl-5 leading-relaxed md:grid-cols-2">
						<li>Setup, installation and restores wait for your approval. Changed project commands ask again.</li>
						<li><code>sk8r undo</code> reverses recorded setup changes and leaves later edits alone.</li>
						<li>sk8r runs locally with no account or server. Your AI tool can read the files it opens, and tools like uv can go online.</li>
						<li>sk8r reports missing setting names and keeps their values out of its diagnostics and undo journal.</li>
						<li>You review the AI’s answers and choose what to record. The next chat reads the project files you save.</li>
						<li>For a work or client repository, check your team’s rules before sharing setup files.</li>
					</ul>
					<p className="mt-5 text-sm leading-relaxed">
						<a className={textLink} href={`${docs}/work-repos.md`}>Work and client repos</a>{" · "}
						<a className={textLink} href={`${docs}/checkpoint-reference.md`}>Verified checkpoints</a>{" · "}
						<a className={textLink} href={`${docs}/share-reference.md`}>Review before sharing</a>
					</p>
				</div>
			</section>

			<section className={section}>
				<div className="mx-auto max-w-5xl">
					<h2 id="platforms" className={heading}>Where sk8r runs today</h2>
					<div className="mt-6 overflow-hidden rounded-2xl border">
						<table aria-labelledby="platforms" className="w-full table-fixed border-collapse text-left text-sm leading-relaxed">
							<thead className="bg-muted/60">
								<tr>
									<th scope="col" className="w-2/5 px-3 py-3 sm:px-4">Tool or system</th>
									<th scope="col" className="px-3 py-3 sm:px-4">Status</th>
								</tr>
							</thead>
							<tbody>
								{platforms.map(({ name, icon, status }) => (
									<tr key={name} className="border-t align-top">
										<th scope="row" className="px-3 py-3 font-medium sm:px-4">{name}</th>
										<td className="px-3 py-3 sm:px-4"><span aria-hidden="true">{icon} </span>{status}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className="text-muted-foreground mt-5 leading-relaxed">
						<strong className="text-foreground">Help wanted.</strong> If you use sk8r with a tool or system marked 🟡,{" "}
						<a className={textLink} href={`${repo}/issues/new?template=platform_report.yml`}>open a platform report</a>{" "}
						with what worked and what didn&apos;t. Each report moves it toward ✅ and shapes where sk8r goes next.
					</p>
				</div>
			</section>

			<section className={section} aria-labelledby="cite-sk8r">
				<div className="mx-auto max-w-5xl">
					<h2 id="cite-sk8r" className={heading}>Cite sk8r</h2>
					<p className="mt-3 font-semibold">sk8r by Akash Damle</p>
					<div className="bg-card mt-5 max-w-3xl divide-y rounded-2xl border">
						<div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
							<p className="text-sm leading-relaxed [overflow-wrap:anywhere]">{plainCitation}</p>
							<CopyButton text={plainCitation} label="Copy plain citation" className={citationCopy} />
						</div>
						<div className="p-4 sm:px-5">
							<div className="mb-3 flex items-center justify-between gap-3">
								<h3 className="text-sm font-semibold">BibTeX</h3>
								<CopyButton text={bibtex} label="Copy BibTeX" className={citationCopy} />
							</div>
							<pre className="bg-muted/60 rounded-lg p-3 text-xs leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]"><code>{bibtex}</code></pre>
						</div>
					</div>
					<p className="mt-4 text-sm"><a className={textLink} href={citationFile}>CITATION.cff on GitHub</a></p>
					<h3 className="font-display mt-7 text-xl font-bold">Origins</h3>
					<p className="text-muted-foreground mt-2 max-w-3xl leading-relaxed">
						Akash described the workflow sk8r grew from on 3 November 2026 in{" "}
						<Link className={textLink} href="/blog/a-context-pack-for-ai-sessions-measured">the context-pack article</Link>{" "}
						(<a className={textLink} href="https://github.com/code-kasha/akash-damle-portfolio/blob/66fcadccc71af1716db65549f993774ccffd6d88/content/blog/a-context-pack-for-ai-sessions-measured.mdx">original revision on GitHub</a>).
						{" "}sk8r 1.0 was released on 16 November 2026, as documented in{" "}
						<Link className={textLink} href="/blog/sk8r-from-clone-to-running-app">the build article</Link>.
					</p>
				</div>
			</section>

			<nav aria-label="More about sk8r" className={section}>
				<div className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-3 text-sm">
					<a className={textLink} href={repo}>GitHub</a>
					<a className={textLink} href={pypi}>PyPI</a>
					<a className={textLink} href={`${docs}/README.md`}>Documentation</a>
					<a className={textLink} href={`${docs}/context-warning.md`}>Chat length warning</a>
					<Link className={textLink} href="/projects/sk8r">Project case study</Link>
					<Link className={textLink} href="/blog/sk8r-from-clone-to-running-app">Build story</Link>
				</div>
			</nav>
		</main>
	)
}
