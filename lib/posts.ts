export type PostStatus = 'draft' | 'published'

export type Post = {
	/** URL segment, and the file name of the post body in `content/blog/<slug>.mdx`. */
	slug: string
	title: string
	/** One or two sentences for the blog index, meta description and social preview. */
	description: string
	/** First publication date as `YYYY-MM-DD`; `null` while the post is a draft. */
	published: string | null
	/** Date of the last substantive revision as `YYYY-MM-DD`. */
	updated: string
	/** Drafts appear only under `next dev`, for review; production never lists or routes them. */
	status: PostStatus
	tags: string[]
	/** Approximate reading time, from the word count at about 230 words per minute. */
	readingMinutes: number
}

/**
 * Blog posts, newest first.
 *
 * Metadata lives here; each body lives in `content/blog/<slug>.mdx`. The
 * article text is drafted and fact-checked in the owner's local notes
 * (Ideas/local_ai_usage/data/blog_article_plan/ARTICLE.md) and copied here
 * without its title and standfirst, which come from this entry instead.
 *
 * To publish: set `status: 'published'` and `published` to the date.
 */
export const posts: Post[] = [
	{
		slug: 'what-is-vibe-coding-to-me',
		title: 'What is vibe coding to me?',
		description: 'I asked one AI to check another’s work. Over a thousand tests were passing. One last review found a way to delete a file we never wrote.',
		published: '2026-12-21',
		updated: '2026-12-21',
		status: 'published',
		tags: ['Vibe coding', 'AI agents', 'sk8r'],
		readingMinutes: 6,
	},
	{
		slug: 'ai-as-teammates',
		title: 'I asked three AI models about their names and ended up brokering a truce',
		description: 'I offered to take Neon’s name up with Google. A few messages later, Opus was accusing it of taking credit for its coworkers’ glow.',
		published: '2026-12-21',
		updated: '2026-12-21',
		status: 'published',
		tags: ['AI agents', 'T3 Code'],
		readingMinutes: 4,
	},
	{
		slug: 'sk8r-from-clone-to-running-app',
		title: 'sk8r: from a fresh clone to a project the next AI can pick up',
		description: 'What one approval established in the original setup runs, how the Pulse helps the next AI chat, and what the optional guard does in sk8r 1.7.1.',
		published: '2026-11-16',
		updated: '2026-12-14',
		status: 'draft',
		tags: ['Python', 'Developer tools', 'AI agents', 'T3 Code'],
		readingMinutes: 3,
	},
	{
		slug: 'a-context-pack-for-ai-sessions-measured',
		title: 'One task, one commit, one pack update: running a long project across fresh AI threads',
		description:
			'What I measured when fresh AI threads started work with a short project briefing in November 2026, and how to set up the workflow in sk8r 1.7.1.',
		published: '2026-11-03',
		updated: '2026-12-14',
		status: 'draft',
		tags: ['AI agents', 'Claude Code', 'Workflow'],
		readingMinutes: 6,
	},
	{
		slug: 'roomwave-rooms-where-removal-reaches-open-tabs',
		title: 'Roomwave: rooms where a removal reaches every open tab',
		description:
			'Access decided in one module, live removal that closes open sockets, and peer-to-peer calls that the server never relays media for. How a Django chat app keeps its rules in step with connected tabs, and what is still open.',
		published: '2026-10-18',
		updated: '2026-10-18',
		status: 'draft',
		tags: ['Django', 'Channels', 'WebRTC', 'WebSockets'],
		readingMinutes: 6,
	},
	{
		slug: 'promeet-desk-booking-and-private-notes',
		title: 'Pro Meet Desk: a booking app where the database refuses double bookings',
		description:
			'An exclusion constraint, advisory locks, scoped queries and a canary test for private notes, plus a public demo you can sign in to. How a Django booking workspace keeps bookings correct and client data private.',
		published: '2026-10-13',
		updated: '2026-10-13',
		status: 'draft',
		tags: ['Django', 'PostgreSQL', 'Privacy', 'Python'],
		readingMinutes: 7,
	},
	{
		slug: 'rootstock-a-django-starter-you-prune',
		title: 'Rootstock: a Django starter you prune instead of generate',
		description:
			'A feature manifest, marker comments and a prune that verifies itself before it commits. How I made removing code from a Django starter reliable, and what testing every pruned shape found.',
		published: '2026-10-12',
		updated: '2026-10-12',
		status: 'draft',
		tags: ['Django', 'Python', 'Developer tools', 'CI'],
		readingMinutes: 7,
	},
	{
		slug: 'webhook-delivery-retries-and-restarts',
		title: 'Building webhook delivery that survives retries and restarts',
		description: 'A PostgreSQL queue, signed requests, a live-lease race and the checks that caught it. The design and limits of my Node.js and TypeScript webhook service.',
		published: '2026-09-28',
		updated: '2026-09-28',
		status: 'draft',
		tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Webhooks'],
		readingMinutes: 6,
	},
	{
		slug: 'local-ai-on-a-12gb-gpu',
		title: 'Local AI on a 12 GB GPU: what survived testing, and how to set it up',
		description:
			'Three local models, four apps, and the failures that decided the setup. Tested on one Windows PC with an RTX 3060 (12 GB) and 32 GB of RAM.',
		published: '2026-09-25',
		updated: '2026-09-25',
		status: 'draft',
		tags: ['Local AI', 'Ollama', 'Developer tools'],
		readingMinutes: 15,
	},
]

const showDrafts = process.env.NODE_ENV !== 'production'

/**
 * Lists the posts that may appear on the public site.
 * @returns Published posts only, newest first by publication date.
 */
export function getPublishedPosts(): Post[] {
	return posts
		.filter((post) => post.status === 'published' && post.published !== null)
		.sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))
}

/**
 * Lists the posts to render in this environment.
 * @returns Published posts in production; under `next dev`, drafts follow them for review.
 */
export function getVisiblePosts(): Post[] {
	const drafts = showDrafts ? posts.filter((post) => post.status === 'draft') : []
	return [...getPublishedPosts(), ...drafts]
}

/**
 * Finds a post that may be rendered in this environment.
 * @param slug - The post's URL segment.
 * @returns The post, or `undefined` if it does not exist or is a draft in production.
 */
export function getVisiblePost(slug: string): Post | undefined {
	return getVisiblePosts().find((post) => post.slug === slug)
}

/**
 * Formats a post's date for display, e.g. "25 September 2026".
 * @param post - The post to date.
 * @param date - Which date to display.
 * @returns The formatted date, using the last update for drafts.
 */
export function formatPostDate(post: Post, date: 'published' | 'updated' = 'published'): string {
	const iso = date === 'updated' ? post.updated : post.published ?? post.updated
	return new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(new Date(`${iso}T00:00:00Z`))
}
