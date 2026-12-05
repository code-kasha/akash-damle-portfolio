import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives"
import { Aurora } from "@/components/aurora"
import { CopyCommand } from "@/components/copy-command"

// Draft for sk8r Step 14.1 (docs/sk8r-page-plan.md). Every sentence comes from sk8r's README on main (ff3a9be)
// or docs/first-try.md; it goes online only with the release that ships them.

const repo = "https://github.com/code-kasha/sk8r"
const docs = `${repo}/blob/main/docs`
const install = "uv tool install sk8r"
const title = "sk8r — Your AI chats forget. Your project shouldn't."
const description =
	"sk8r keeps what you are working on, what you decided and what comes next in a few short text files in your project's folder. The next chat reads them and carries on, even if it is a different model. Free, on your own computer, no programming needed."

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sk8r" },
	openGraph: {
		type: "website",
		url: "/sk8r",
		title,
		description,
		images: [{ url: "/sk8r-social.png", width: 1280, height: 640, alt: "sk8r: Keep your momentum." }],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: [{ url: "/sk8r-social.png", alt: "sk8r: Keep your momentum." }],
	},
}

/** The trip from README "The difference": real answers from new chats with Claude Haiku 5.5, shortened. */
const without = [
	{ who: "You", text: "What's next for my trip?" },
	{ who: "Chat", text: "I can't tell what's next for your trip yet. … I also found no saved notes about the trip." },
]
const withSk8r = [
	{ who: "You", text: "What's next?" },
	{
		who: "Chat",
		text: "The next step is … the Sintra day for Monday 12 April 2027. … Flights (310) and the guesthouse (340) are paid, leaving 550 for everything else.",
	},
]

const steps = [
	{
		title: "Install it once",
		body: "It needs uv and Git, which are both free. Then close and reopen your terminal and your chat app.",
		command: install,
	},
	{
		title: "Send one message",
		body: "Open your project's folder in your chat app and ask it to set the folder up with sk8r. It shows you what it will create and waits.",
	},
	{
		title: "Say yes",
		body: "When you have seen the plan. Before that, the chat only prepares the folder for Git, the program that keeps the history of your notes.",
	},
]

const files = [
	{ name: "The briefing", path: "docs/context-pack.md", body: "Tells the next chat what the project is, where things stand and what comes next." },
	{ name: "The plan", path: "TODO.md", body: "Tasks that are ticked off as you go." },
	{ name: "The log", path: "log.md", body: "What was done and decided, with dates." },
	{ name: "The instructions", path: "AGENTS.md", body: "Make every chat read those first and keep them current." },
]

const uses = [
	{
		title: "Keep an everyday project together",
		body: "A job search, a book, paperwork, a course, a big decision, a game setup.",
		link: { href: `${docs}/general-projects.md`, label: "Ideas and a full example" },
	},
	{
		title: "Change the model at any time",
		body: "Claude today, GPT tomorrow, a local model for small things: they all read the same files. You choose one master that looks after the plan.",
		link: { href: `${docs}/agents.md`, label: "Several models on one project" },
	},
	{
		title: "Back up files that live elsewhere",
		body: "A manuscript in Documents, or a game's saves. sk8r copies them, checks every file, and can go back to an earlier state.",
		link: { href: `${docs}/general-projects.md#the-rule-back-up-first`, label: "Folders and checkpoints" },
	},
	{
		title: "Share a list without private details",
		body: "Your account name, computer name and home folder are replaced, and likely passwords are refused.",
		link: { href: `${docs}/general-projects.md#share-a-list`, label: "Share a list" },
	},
]

const run = [
	{ who: "Chat", text: "1. Write sk8r.toml (preset django, python=uv inferred from uv.lock)\n2. Write 3 run buttons into T3 Code (backup first)\n3. Setup: uv sync\n4. Add app settings for dev to .env: SECRET_KEY, DEBUG (names only)\n5. Start check: wait for http://127.0.0.1:8000/admin/login/, then stop\nApprove?" },
	{ who: "You", text: "approve it" },
	{ who: "Chat", text: "configured ✓  dependencies installed ✓  dry-run verified ✓  launched ✓ (HTTP 200)" },
]

const safety = [
	{ title: "You see the plan first.", body: "Setups, installations and restores wait for your yes." },
	{ title: "It can be taken back.", body: "sk8r undo reverses the setup. Files that were changed since then are left alone." },
	{ title: "Your notes stay in your folder.", body: "sk8r has no account, no server and no AI model of its own. It sends nothing anywhere. The tools that it starts for you, such as uv, do go online to install things." },
	{ title: "Your chat's AI does see the files it reads.", body: "So keep passwords and account numbers out of your notes." },
	{ title: "Passwords in .env files are never shown or copied,", body: "and sk8r never stops a program that it didn't start." },
	{ title: "A project's commands run only after you approved them", body: "on your computer. If they change, you are asked again." },
]

type Line = { who: string; text: string }

/**
 * A small chat window with a title bar.
 * @param props - Component props.
 * @param props.label - The window's title.
 * @param props.lines - The messages shown.
 * @param props.tone - "muted" for the chat without sk8r, "primary" for the one with it.
 * @returns The window.
 */
function ChatWindow({ label, lines, tone }: { label: string; lines: Line[]; tone: "muted" | "primary" }) {
	return (
		<div
			className={`bg-card overflow-hidden rounded-2xl border shadow-xl ${tone === "primary" ? "border-primary/60" : ""}`}
		>
			<div className="text-muted-foreground flex items-center justify-between border-b px-4 py-2 font-mono text-[0.7rem] tracking-widest uppercase">
				<span>{label}</span>
				<span className={tone === "primary" ? "text-primary" : ""}>new chat</span>
			</div>
			<div className="flex flex-col gap-3 p-4 text-sm leading-relaxed">
				{lines.map((line, index) => (
					<p key={index} className={line.who === "You" ? "self-end rounded-2xl bg-muted px-3 py-1.5" : ""}>
						{line.who !== "You" && <span className="text-muted-foreground mr-1 font-mono text-xs">Chat:</span>}
						{line.text}
					</p>
				))}
			</div>
		</div>
	)
}

/**
 * The sk8r page: chats forget, sk8r keeps the project in files; the difference, the start, the uses and the limits.
 * @returns The page.
 */
export default function Sk8rPage() {
	return (
		<main id="main">
			<section className="relative overflow-hidden px-6 pt-36 pb-24">
				<Aurora className="opacity-60" />
				<div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
					<div>
						<Reveal y={12}>
							<p className="text-muted-foreground mb-8 font-mono text-xs tracking-widest uppercase">
								sk8r · free and open source
							</p>
						</Reveal>
						<Reveal delay={0.05}>
							<h1 className="font-display mb-6 text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
								Your AI chats forget. Your project shouldn&apos;t.
							</h1>
							<p className="text-muted-foreground max-w-2xl text-lg leading-relaxed text-balance">
								Every new chat starts from zero: it doesn&apos;t know what you are working on, what you decided last
								week or what comes next. sk8r keeps that in a few short text files in your project&apos;s folder. The
								next chat reads them and carries on, even if it is a different model.
							</p>
						</Reveal>
						<Reveal delay={0.12}>
							<div className="mt-10 flex flex-col gap-4">
								<CopyCommand command={install} />
								<div className="flex flex-wrap gap-3">
									<Button asChild className="h-11 rounded-full px-6">
										<a href={`${docs}/first-try.md`} target="_blank" rel="noopener noreferrer">
											Try it in ten minutes
										</a>
									</Button>
									<Button asChild variant="outline" className="h-11 rounded-full px-6">
										<a href={repo} target="_blank" rel="noopener noreferrer">
											GitHub
										</a>
									</Button>
								</div>
								<p className="text-muted-foreground text-sm leading-relaxed">
									Free (MIT) · runs on your own computer · no account · you don&apos;t need to know how to program.
									Works with chats that work in a folder on your computer, such as T3 Code, Claude Code and Codex; a
									chat on a website can&apos;t use it.
								</p>
							</div>
						</Reveal>
					</div>
					<Reveal delay={0.18}>
						<div className="flex flex-col gap-4">
							<ChatWindow label="Without sk8r" lines={without} tone="muted" />
							<ChatWindow label="With sk8r" lines={withSk8r} tone="primary" />
							<p className="text-muted-foreground text-xs leading-relaxed">
								A made-up trip, planned the day before. The answers are real and shortened, both from new chats with
								Claude Haiku 5.5, a small model, tried three times each way with the same result.{" "}
								<a
									href={`${docs}/general-projects.md#a-full-example-a-trip`}
									target="_blank"
									rel="noopener noreferrer"
									className="underline underline-offset-4"
								>
									The whole trip
								</a>
							</p>
						</div>
					</Reveal>
				</div>
			</section>

			<section className="border-t px-6 py-24">
				<div className="mx-auto max-w-4xl">
					<Reveal>
						<h2 className="font-display mb-4 text-3xl font-bold tracking-tight md:text-4xl">Start in three steps</h2>
						<p className="text-muted-foreground mb-12 max-w-2xl leading-relaxed">
							Never used a terminal?{" "}
							<a href={`${docs}/start.md`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
								Start here
							</a>{" "}
							explains every step.
						</p>
					</Reveal>
					<Stagger className="flex flex-col gap-10">
						{steps.map((step, index) => (
							<StaggerItem key={step.title}>
								<div className="grid gap-4 md:grid-cols-[3rem_1fr]">
									<span className="text-muted-foreground font-mono text-sm">0{index + 1}</span>
									<div className="flex flex-col gap-4">
										<h3 className="text-lg font-semibold">{step.title}</h3>
										<p className="text-muted-foreground leading-relaxed">{step.body}</p>
										{step.command && <CopyCommand command={step.command} />}
									</div>
								</div>
							</StaggerItem>
						))}
					</Stagger>
					<Reveal>
						<div className="bg-muted/50 mt-14 rounded-3xl border p-7 md:p-9">
							<p className="font-display mb-4 text-2xl font-bold tracking-tight">Keep your momentum.</p>
							<p className="text-muted-foreground leading-relaxed">
								From then on, start a chat with <strong className="text-foreground">&ldquo;What&apos;s next?&rdquo;</strong>{" "}
								and end it with:
							</p>
							<blockquote className="mt-4 border-l-2 pl-4 leading-relaxed">
								Wrap up: write what we did and decided into this project&apos;s briefing, plan and log. Then run{" "}
								<code className="font-mono text-sm">sk8r pack</code> and commit.
							</blockquote>
						</div>
					</Reveal>
				</div>
			</section>

			<section className="border-t px-6 py-24">
				<div className="mx-auto max-w-5xl">
					<Reveal>
						<h2 className="font-display mb-4 text-3xl font-bold tracking-tight md:text-4xl">What&apos;s in your folder</h2>
						<p className="text-muted-foreground mb-12 max-w-2xl leading-relaxed">
							Ordinary text files that you can open and read. What nobody writes down, the next chat doesn&apos;t know;
							that is why you end with &ldquo;Wrap up&rdquo;.
						</p>
					</Reveal>
					<Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{files.map((file) => (
							<StaggerItem key={file.name}>
								<Card className="h-full rounded-3xl p-0">
									<CardContent className="flex flex-col gap-2 p-6">
										<h3 className="font-display text-lg font-bold tracking-tight">{file.name}</h3>
										<code className="text-muted-foreground font-mono text-xs">{file.path}</code>
										<p className="text-muted-foreground mt-1 leading-relaxed">{file.body}</p>
									</CardContent>
								</Card>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			<section className="border-t px-6 py-24">
				<div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
					<Reveal>
						<p className="text-muted-foreground mb-4 font-mono text-xs tracking-widest uppercase">Your first try · ten minutes</p>
						<h2 className="font-display mb-4 text-3xl font-bold tracking-tight md:text-4xl">See it forget. Then see it stop.</h2>
						<p className="text-muted-foreground leading-relaxed">
							Plan a made-up birthday in one chat. Ask a new chat what&apos;s next: it has no idea. Set the folder up
							with sk8r, plan again, wrap up, and ask a new chat, if you can with a different model. Now it knows the
							picnic, the budget and the permit. Nobody told it. It read the files.
						</p>
						<Button asChild className="mt-8 h-11 rounded-full px-6">
							<a href={`${docs}/first-try.md`} target="_blank" rel="noopener noreferrer">
								Your first try
							</a>
						</Button>
					</Reveal>
					<Reveal delay={0.08}>
						<ChatWindow
							label="A different model"
							tone="primary"
							lines={[
								{ who: "You", text: "What's next for the party, and what must I not forget? Keep it short." },
								{
									who: "Chat",
									text: "Pick a Saturday in June 2027 and a park. Ask the park office what it needs and submit the permit application at least three weeks before the picnic.",
								},
							]}
						/>
						<p className="text-muted-foreground mt-3 text-xs leading-relaxed">
							When we tried it, Claude Haiku 5.5 did the planning and GPT-6.2 Sol picked it up. The start of its answer.
						</p>
					</Reveal>
				</div>
			</section>

			<section className="border-t px-6 py-24">
				<div className="mx-auto max-w-5xl">
					<Reveal>
						<h2 className="font-display mb-12 text-3xl font-bold tracking-tight md:text-4xl">What you can do with it</h2>
					</Reveal>
					<Stagger className="grid gap-6 md:grid-cols-2">
						{uses.map((use) => (
							<StaggerItem key={use.title}>
								<Card className="h-full rounded-3xl p-0">
									<CardContent className="flex h-full flex-col gap-3 p-7">
										<h3 className="font-display text-xl font-bold tracking-tight">{use.title}</h3>
										<p className="text-muted-foreground leading-relaxed">{use.body}</p>
										<a
											href={use.link.href}
											target="_blank"
											rel="noopener noreferrer"
											className="mt-auto text-sm font-medium underline underline-offset-4"
										>
											{use.link.label} →
										</a>
									</CardContent>
								</Card>
							</StaggerItem>
						))}
					</Stagger>

					<Reveal>
						<div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-start">
							<div>
								<h3 className="font-display mb-4 text-2xl font-bold tracking-tight">Get software running</h3>
								<p className="text-muted-foreground leading-relaxed">
									Downloading a project is easy. Getting it to <em>run</em> is the hard part: which version of Python,
									which tool installs the rest, which settings are missing, and did it really start? Your chat shows you
									one plan. sk8r knows Django, FastAPI, Next.js, Vite and Expo projects, simple Python servers and
									PowerShell apps, and you can describe others yourself.
								</p>
								<p className="text-muted-foreground mt-4 text-sm leading-relaxed">
									Shortened from a real run on a Django project: about 11 seconds from the yes to the app&apos;s answer,
									with the dependencies already there.{" "}
									<a
										href={`${repo}/blob/main/results/README.md`}
										target="_blank"
										rel="noopener noreferrer"
										className="underline underline-offset-4"
									>
										The results
									</a>{" "}
									include it and the runs that went less well.
								</p>
							</div>
							<div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d1117] p-5 font-mono text-[0.8rem] leading-relaxed text-[#e6edf3] shadow-2xl sm:p-6 sm:text-[0.85rem]">
								{run.map((line, index) => (
									<div key={index} className="mb-4 grid gap-1 last:mb-0 sm:grid-cols-[3.5rem_1fr] sm:gap-3">
										<span className={line.who === "You" ? "text-[#7ee2b8]" : "text-[#f2a99b]"}>{line.who}:</span>
										<span className="whitespace-pre-wrap [overflow-wrap:anywhere]">{line.text}</span>
									</div>
								))}
							</div>
						</div>
					</Reveal>
				</div>
			</section>

			<section className="border-t px-6 py-24">
				<div className="mx-auto max-w-4xl">
					<Reveal>
						<h2 className="font-display mb-10 text-3xl font-bold tracking-tight md:text-4xl">Is it safe?</h2>
					</Reveal>
					<Stagger className="grid gap-x-10 gap-y-6 md:grid-cols-2">
						{safety.map((point) => (
							<StaggerItem key={point.title}>
								<p className="leading-relaxed">
									<strong>{point.title}</strong> <span className="text-muted-foreground">{point.body}</span>
								</p>
							</StaggerItem>
						))}
					</Stagger>
					<Reveal>
						<p className="mt-10 leading-relaxed">
							<strong>What it doesn&apos;t do:</strong>{" "}
							<span className="text-muted-foreground">
								sk8r doesn&apos;t make a model smarter, and it doesn&apos;t check whether an answer is right. It also
								doesn&apos;t record your chats.
							</span>
						</p>
						<p className="text-muted-foreground mt-6 text-sm leading-relaxed">
							Tested on Windows and Linux, automatically and by hand. On macOS automatically, and not yet tried by hand
							on a real Mac.{" "}
							<a
								href={`${repo}/issues/new?template=platform_report.yml`}
								target="_blank"
								rel="noopener noreferrer"
								className="underline underline-offset-4"
							>
								Have a Mac? Tell us how it went.
							</a>
						</p>
					</Reveal>
				</div>
			</section>

			<section className="border-t px-6 py-24">
				<div className="mx-auto flex max-w-4xl flex-col gap-6">
					<Reveal>
						<h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Keep your momentum.</h2>
						<p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
							Install it once, open a folder, and let the next chat carry on where the last one stopped.
						</p>
					</Reveal>
					<Reveal delay={0.06}>
						<CopyCommand command={install} />
					</Reveal>
					<Reveal delay={0.1}>
						<div className="flex flex-wrap gap-3">
							<Button asChild className="h-11 rounded-full px-6">
								<a href={`${docs}/start.md`} target="_blank" rel="noopener noreferrer">
									Start here
								</a>
							</Button>
							<Button asChild variant="outline" className="h-11 rounded-full px-6">
								<a href={repo} target="_blank" rel="noopener noreferrer">
									GitHub
								</a>
							</Button>
							<Button asChild variant="outline" className="h-11 rounded-full px-6">
								<Link href="/projects/sk8r">How it was built</Link>
							</Button>
						</div>
					</Reveal>
				</div>
			</section>
		</main>
	)
}
