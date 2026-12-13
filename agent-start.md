# Agent start here

Context handoff for this repository. Read this first, then `AGENTS.md`.

Last updated: **2026-12-13**. The sk8r 1.6.0 website update is ready for local review and awaits publication approval.

---

## sk8r 1.6.0 website review — 10 December 2026

Prepared the Pulse release locally for review. The product page, project case study, homepage, covers, build story and long résumé reflect the release. The project image uses actual 1.6.0 terminal output from a disposable example. The marked macOS release note can be removed when the install check runs. The build story keeps its original publication date and shows a 10 December update. The context-pack article retains its earlier text and dates as the origin of the workflow.

The production build passed. Lint reported zero errors and the existing 50 warnings. Verified rendered sk8r GitHub links and section anchors. The homepage and case-study previews, profile README patch and release article outline are in the local website capability's sk8r 1.6.0 release review. The portfolio and profile changes have separate local review branches. Publication awaits approval.

---

## sk8r citation and origins — 8 December 2026

Added the sk8r 1.4.2 plain-text and BibTeX citations near the end of `/sk8r` on `sk8r-citation`, based on `main@ef9c267`. Both reuse the site's clipboard button. The section links to the pinned public `CITATION.cff`, the 3 November context-pack article and its original revision, and the article about the 16 November sk8r 1.0 release. Both articles describe the workflow connection and retain their existing publication and update dates.

`pnpm lint` passed with zero errors and the existing 50 warnings. `pnpm build` and `git diff --check` passed. `/sk8r` and both articles returned 200 from `next start` on port 52911. The GitHub repository, citation file and original article revision also returned 200. Both copy buttons showed confirmation and pasted the displayed text exactly. The citation section fits at 390 px. The shared header still clips “Experience” at that width. Screenshots are `light.png`, `dark.png` and `mobile-390.png` in `C:\Users\akash\AppData\Local\Temp\portfolio-sk8r-citation-8b91665f`. The preview tab is closed and the local server is stopped. Publication waits for Akash's approval.

---

## sk8r product page and articles — 8 December 2026

Prepared locally on `sk8r-page` after merging `v2@9b3702a` for the support page. The product page now shows two fresh chats, the first-try and start guides, the project workflow, platform coverage and sk8r 1.4.2. The homepage, case study and both social covers use the new message. The case study's terminal screenshot is historical.

Both articles keep their addresses and show an updated date. The build story keeps the November launch and the Lead Platform and Operations API field results, then adds a disposable home-lab example with a verified checkpoint. The context-pack article keeps its November measurements and describes the current master, team setup and optional hooks. The public README describes how sk8r is built. Its older count does not verify the proposed 300 handoffs, so the page links to the workflow without a count.

Validation. `pnpm lint` passed with zero errors and 50 existing warnings. `pnpm build` passed. The six requested routes and the sk8r images returned 200 from `next start` on port 3100. All 25 external links from the product page and both articles returned 200 after redirects, including sign-in for the issue form and social sharing. T3 preview confirmed light and dark, the copy confirmation and the page at 390 px. The shared header still clips “Experience” at that width. Screenshots and link results are in `C:\Users\akash\AppData\Local\Temp\portfolio-sk8r-14-f7297173`. The preview tab and server were closed.

`pnpm resume` generated one page for the short PDF and five for the full PDF. A clean regeneration with the pre-edit project data also produced one and five pages. Both new PDFs were rendered and inspected. Publication waits for Akash's review.

---

## Support page — 8 December 2026

At Akash's request, via the sk8r lead, added `/support` on `support-page` from `v2@03a5c89` for local review. The page explains how donations help fund the AI subscriptions used to build sk8r and other open-source tools. The UPI heading includes NRIs with an Indian bank account, as Akash requested. The panel has a scannable QR and a copy button for the UPI ID. GitHub Sponsors offers one-time and monthly support, and a JSX comment marks the future Ko-fi slot. The page has its own metadata and sitemap entry. Akash will decide where to link it from.

Image provenance. The Google Pay card came from `C:\Users\akash\.t3\userdata\attachments\mcp-e646e4c5-840f-4499-8219-e7e1287d7f22-1a9d682b-0d84-4788-83ad-f595a8674ad6.png`. A one-off Node script used Next's bundled sharp 0.34.5 to extract the box at left 214, top 387, width 724, height 724 (pixels from the top left), then added 88 white pixels on each side for the quiet zone. The resulting `public/support/upi-qr.png` is 900 × 900 and contains only the QR and its margin. ZXing-C++ decoded the original and cropped PNG to the same 68-byte UPI payload for `akashdamle07@oksbi`.

Validation. `pnpm lint` passed with 0 errors and 50 existing warnings. `pnpm build` generated `/support` as a static page. `next start` on loopback port 58578 returned 200 for the page, sitemap and QR, with the expected metadata and heading. Browser checks confirmed the copy button's confirmation, a white QR background in both themes and no content overflow at 390 px. The shared header still clips “Experience” at that width. Screenshots are `light.png`, `dark.png` and `mobile.png` in `C:\Users\akash\AppData\Local\Temp\portfolio-support-e92700d6`. ZXing-C++ decoded the same payload from all three. The GitHub Sponsors profile displayed monthly and one-time options. No payment was attempted. The browser tab and local server were closed.

---

## sk8r page, plan and draft (sk8r Step 14.1) — 5 December 2026

At Akash's request, from the sk8r lead's handoff (sk8r Phase 14). Branch `sk8r-page` from `v2@03a5c89`, local only. Before starting: the Workspace copy, `D:\Studio\projects\akash-damle-portfolio`, `origin/v2` and `origin/main` were all at `03a5c89`. Plan in `docs/sk8r-page-plan.md`, kept on branch `sk8r-page` and removed from `main` on 8 December 2026 at Akash's request (what is online, audience, message, sections, claims and what each rests on, questions for Akash). `app/sk8r/page.tsx` is redrafted for everyone: opens with "Your AI chats forget. Your project shouldn't.", the trip difference as two chat windows in the hero, three steps and "Keep your momentum.", the four files, the first try, what you can do (code runs are one of five), safety and limits. All text from sk8r's README on `main@ff3a9be` and `docs/first-try.md`. The master model, checkpoints and sharing are only in sk8r's "Unreleased", so the page waits for the next sk8r release; its doc links 404 until then. `pnpm install` (lockfile unchanged), ESLint on the page silent, `pnpm build` passes; `/sk8r` answered 200 from `next start` with the new title and preview tags. Not checked: how it looks (no browser tool here), the social image (still the old cover), `/projects/sk8r` and the home chip (14.2). Paused for Akash.

---

## sk8r landing page — 16 November 2026

At Akash's request: a landing page at `/sk8r` (`app/sk8r/page.tsx`), on branch `sk8r-landing` from `v2`, local only. Sections: hero ("Keep your momentum.", what sk8r does, `uv tool install sk8r` with a copy button, GitHub and PyPI buttons, one line of facts), the README's real one-approval exchange with its caveat (about 11 seconds, packages already installed) and a link to the field results, three benefits (one plan, one yes; a real start, not a guess; safe to try), the shipped presets, three start steps, and a closing call to action (GitHub, the build article, the case study). New `components/copy-command.tsx` (client; clipboard with a prompt fallback, like the share buttons). `/sk8r` added to the sitemap; projects gain an optional `product` link, shown as a "Product page" button on `/projects/sk8r`. Open Graph and Twitter use `/sk8r-social.png`. Checked in light, dark and at 390 px (long lines in the run example now wrap instead of clipping). Known, not changed: the site header cuts "Experience" at 390 px on every page.

Follow-up the same day (Akash: "There is no indicator on the page that takes us to the software page, also about those images, can they switch with light/dark mode? same with crono logo"): home cards now carry a separate "Product page →" link when a project has `product` (the card's title link is stretched over the card with `after:absolute after:inset-0`, the product link sits above it with `relative z-10`; checked with elementsFromPoint: link → cover image order, product link goes to `/sk8r`, tagline and write-up text to `/projects/sk8r`). `scripts/build-project-covers.mjs` now writes each cover in dark (unchanged, byte-identical, still the social preview) and light (`*-social-light.svg/png`: site light background, dark text, accent deepened to 55% for contrast); projects gain `coverLight`, and the card shows the light cover in light mode and the dark one in dark (`[[data-theme=dark]_&]` like the Crono wordmark, which already switched). Checked in light and dark captures of the grid.

**Planned, not started:** a landing page for Crono at `/crono` in the same pattern when Crono launches (Akash, 2026-11-16: "it's still in plan, no need to act on it yet").

---

## sk8r launch updated for 1.0 — 16 November 2026

On `sk8r-launch`, after merging `origin/main` (`a77e834`, the cover redesign), for local review only; nothing pushed. sk8r 1.0.1 is on PyPI. The article now says 1.0 on PyPI and installs with `uv tool install sk8r`; it adds "A fresh install: Rootstock" (the 88-second trial and its five findings, fixed in 1.0) and "Deciding what a cloned repository may run" (approval of a project's commands, the Windows/Python 3.11 program-substitution bug found while GitHub showed no clones and fixed before republishing, loopback-only start check, Git's fsmonitor off); buttons now appear in T3 without a reload; macOS: no Mac, platform reports invited; three field results. Published and updated dates 2026-11-16; reading time 10 minutes (2,283 words at about 220 a minute). Project entry: approach mentions approvals, outcome is 1.0 on PyPI (Beta), two new highlights, CI line mentions release install checks, screenshot alt says 1.0.1 prints the same.

Cover: `scripts/build-project-covers.mjs` gained sk8r (`DEVELOPER TOOLING`, "Keep your momentum.", accent `#f2a99b`, a new `terminal` illustration); `public/sk8r-social.svg` and `.png` generated. Running the script rewrites the other SVGs with LF line endings only (content and PNGs identical), so those were restored. Screenshot `public/sk8r.png` kept: sk8r 1.0.1, installed from PyPI into a throwaway uv tool folder, prints exactly the captured plan and states on the same disposable layout (`manage.py`, `uv.lock`, `pyproject.toml`).

Validation: `pnpm lint` 0 errors (existing warnings); `pnpm build` passes and generates `/projects/sk8r` and the article; light-mode Playwright captures of the home grid, project page and article checked. Not published: waits for Akash's go (push `sk8r-launch` into `v2` and `main`; `main` deploys).

---

## sk8r launch prepared — 15 November 2026

Added on `sk8r-launch` from `v2` (`66fcadc`), for local review only. New sk8r project entry, public source link, cover and real dry-run screenshot, plus an eight-minute article (`sk8r-from-clone-to-running-app`). The optional project `article` field links the write-up from the case-study route. Order: first in the projects grid (Akash, 15 November 2026: "First"), ahead of Rootstock, part “Developer tooling”; the existing relative order is otherwise unchanged. Post metadata follows `lib/posts.ts` (no MDX YAML front matter): 15 November 2026, newest post. Its published flag enables production-build review; nothing was pushed or deployed.

Sources: sk8r README, CHANGELOG, docs/reference, both public field reports and results index, public CI workflow and green run 43725645276, public macOS fix f5e1cc3 and its regression test, brand README provenance; AI role credits supplied in the approved L4 brief. No private records or settings values used. Read the installed Next MDX guide before changes.

Image provenance: copied assets/brand/social-preview.png byte-for-byte to public/sk8r-social.png (1280x640). For public/sk8r.png (1280x800), created a disposable Git repository under the requested external L4 scratchpad with empty manage.py, uv.lock and pyproject.toml markers and an empty initial commit. Ran `sk8r run --dry-run --t3 off`, captured its actual numbered plan and states verbatim as excerpts in terminal.html (configuration and diagnostics omitted), rendered with installed headless Chrome. All four states remain incomplete; no setup, real project, app launch or editor settings were touched. Raw output and HTML remain in the scratchpad.

Validation: `pnpm lint` exits 0 with 50 warnings and zero errors (existing JSDoc warnings plus an unused variable in untouched tmp/); `pnpm build` passes compilation, TypeScript and static generation. `git diff --check` passes. Production server on checked-free port 3417 returned 200 for /, /projects/sk8r, /blog, the article and both images. Headless Chrome via temporary Playwright CLI captured project.png and article-top.png in the requested external L4 scratchpad at 1280x1000, explicit light mode, waiting 3 seconds for animation. Inspected both and the CLI screenshot visually. Initial Chrome CLI captures were unsuitable (dark theme / animation timing) and replaced. A direct Chrome debugging attempt was blocked by automatic approval review; Playwright CLI succeeded. Server stopped after checks.

Limits: no fresh-clone timing claim; Operations API packages were already installed. Lead Platform launch unconfirmed; field evidence is two projects on one Windows machine; macOS CI only. No Linux/macOS manual site check. Résumé convention requires regeneration after project changes, but L4 explicitly says ask Claude instead: PDFs were not regenerated; Claude must decide the résumé refresh. No merge, push, deployment, remote/config changes or changes to output/ and tmp/. Awaiting Claude review and Akash approval.

---

## Pro Meet Desk live demo — 13 October 2026

Akash deployed promeet-desk to Render (free plan) with Neon and a public shared login: https://promeet-desk.onrender.com, `site-admin@promeet.desk` / `root1234!@#$` (public by design, from the promeet-desk README). Verified before publishing it: `/healthz` 200, the login reaches `/desk/` with the Switch user menu, and `/admin/` redirects it to the admin login (not staff). The repo stays private. Project entry: `demo` link to the login page, outcome rewritten (live since 13 October, 615 tests, VM and cPanel runbooks still unrun), a sixth highlight on the non-superuser demo login, and a new screenshot captured from the live demo in light mode. Article: a "Try it" section with the login, a new section "A public demo is its own security problem" (switcher behind `DEMO_USER_SWITCHER`, allowlist `DEMO_SWITCHER_EMAILS`, no switching into staff, the switcher can read dummy notes, local `seed-live.ps1` with key validation, fake email domain), 72 commits, 615 tests; seven minutes. The long résumé PDF was regenerated (adds the demo link and that highlight); the one-page PDF's text was unchanged, so it was left as is.


## Homepage stats — 13 October 2026

At Akash's request the four hero stats in `lib/profile.ts` were refreshed: "723 · Tests across my 4 open-source releases" (lead-platform 173, webhook-delivery 85, operations-api 346, bharat-post-dir 119, each at its v1.0.0 tag, all MIT), "27+ · Client systems built and self-hosted" (unchanged), "4 · Open-source v1.0.0 releases in 2026" (replaces "8+ years", which the hero headline already states) and "2 · Production stacks: Django and Node.js/TypeScript" (replaces "3 stacks"). Private projects are excluded because a reviewer cannot check them. The years figure is unchanged everywhere else. Note: operations-api `docs/deployment.md` says 345 tests ran against PostgreSQL, while 346 are collected; the site uses 346.


## Project order and ecosystem framing — 13 October 2026

Akash's direction: Rootstock first (it will become open source once finished), then Pro Meet Desk, with bharat-post-dir last. Projects are small on their own but form an ecosystem, so each card says only what is unique to it. Order: Rootstock, Pro Meet Desk, Lead Platform, Webhook Delivery, Operations API, bharat-post-dir; the CRM "Main product" banner stays above the grid. New required `part` field (Foundation, Bookings, Sales, Integrations, Operations, Reference data) shown as a label on each card. Taglines cut to one sentence each. The section intro now describes the ecosystem.

The one-page résumé now picks projects by slug (`ONE_PAGE_PROJECTS = ["lead-platform", "webhook-delivery"]` in `scripts/build-resumes.mjs`), so the site order no longer changes it. `pnpm resume --out <temp>` builds one and four pages; the committed PDFs were not regenerated, so they still carry the old taglines and do not list Rootstock or Pro Meet Desk.


## Pro Meet Desk update — 13 October 2026

Added at Akash's request "in the same way" as Rootstock. There was no listing doc, so facts come from `../promeet-desk/README.md`, `plan/SPEC.md` (decisions and change log), `plan/road_to_full_version.md`, its tests and git history (60 commits, 12–13 October 2026, tag `v0.6.0`, all co-authored by Claude). The GitHub repo `code-kasha/promeet-desk` is **private and stays private** (Akash's instruction): no `repo` or `demo` link. Sixth project, after Rootstock. Cover `public/promeet-desk-social.svg` / `.png` (1280x640); screenshot `public/promeet-desk.png` is a real 1280x800 headless-Chrome capture of the local app's booking page with seeded fictional demo data. 589 tests passed locally on 13 October.

Article `content/blog/promeet-desk-booking-and-private-notes.mdx` (six minutes), published 13 October 2026, so it heads the blog and the homepage's latest-post link. It covers the exclusion constraint and advisory lock, the pure slot generator, scoped queries and the canary privacy test, encryption, audit trigger, guest verification, consent and retention, assistants, AI collaboration, and the unverified parts (runbooks, legal review, payments, SMS).

Validation: production build passed; `/`, `/blog`, the article, the project page and both images return 200 from `next start`. The home grid now has seven cards (one upcoming plus six projects).


## Rootstock update — 12 October 2026

Added at Akash's request from `../rootstock/docs/website-listing.md` (the listing copy, checked against that repo by its own tests) plus facts from its `plan/SPEC.md` and `plan/log.md`. Rootstock is the fifth project, after bharat-post-dir, so the one-page résumé is unchanged; résumé PDFs were not regenerated. The GitHub repo `code-kasha/rootstock` is **private**, so the project has no `repo` or `demo` link; add `repo` once it is public. Cover `public/rootstock-social.svg` / `.png` (1280x640, same style as the others, rendered with sharp); screenshot `public/rootstock.png` is the real 1280x800 sign-in page capture from the Rootstock repo. Version 0.1.0; Fly.io, Railway, R2, Upstash and Passenger are stated as unverified, as the listing requires.

New seven-minute article `content/blog/rootstock-a-django-starter-you-prune.mdx`, published 12 October 2026 at Akash's request (newest post, so it heads the blog and is the homepage's latest-post link): why not a generator, the feature manifest and markers, verified one-way pruning, sync-rootstock, Django 6.1 and 5.2, the prune simulations and CI findings, working with AI agents, and what is not verified. Claude is credited as AI co-author.

Validation: TypeScript and production build passed; the new project page, the draft post (under `next dev`), the blog index and the home grid return 200.


## Project images — 28 September 2026

Akash requested clean cover graphics in the project list, with real screenshots after clicking through. All four cards now use their existing 2:1 `cover` without hover cropping. Project pages use `screenshot` (src, width, height and descriptive alt) at its original aspect ratio; OG/Twitter metadata retains the cover. The ambiguous `image` field was replaced. The Webhook Delivery screenshot is a genuine unauthenticated capture of the live v1.0.0 Swagger UI at 1905x854, saved as `public/webhook-delivery-screenshot.jpg`; the other three existing captures remain 1280x800.

Validation: production build and TypeScript passed; ESLint zero errors and the same 49 existing JSDoc warnings. Browser verified all four loaded card covers, click-through to Webhook Delivery and the Webhook/Operations screenshots. HTTP checks verified each project's optimized screenshot returns 200 and its social cover remains in metadata. `pnpm resume --out` regenerated both PDFs outside the repo: text and rendered pixels exactly match the existing one- and three-page PDFs, so there is no PDF content change to commit. Preview is at http://localhost:3003. New image work is local only; ask Akash before pushing or publishing.

## Webhook Delivery update — 28 September 2026

Prepared on `v2` at Akash's request after webhook-delivery v1.0.0 shipped. Webhook Delivery is now the second project, after Lead Management Platform; Operations API and bharat-post-dir remain on the site and full résumé. Akash accepted Lead Platform + Webhook Delivery for the one-page résumé. Both generated PDFs were visually inspected: one page and three pages respectively.

Added the project narrative, a 16:10 vector flow card and a 2:1 cover matching the existing project covers. The project page now labels covers as covers rather than interfaces. New six-minute article: `content/blog/webhook-delivery-retries-and-restarts.mdx`, with metadata in `lib/posts.ts`. Akash authorized publication on 28 September 2026 after reviewing the prepared update; the article is marked published with that date. It covers the actual lease race, transactions, retries, signatures, SSRF, tests and hosted limitations, with repository evidence and AI collaboration credited. No unverifiable scale claims.

Validation: Next production build and TypeScript passed; full ESLint has the same 49 pre-existing JSDoc warnings and zero errors. Draft article and project rendered locally in Brave; article body/code block and generated OG image inspected. Resume PDFs contain the selected projects and fit without clipping. Project images are 1280x800 and 1280x640. Publication completed: v2 and main were pushed to `a4004a2`; Vercel production deployment `6702106556` succeeded. The project and article return 200, and both live PDFs match the verified local files. This approval covered that publication, not the subsequent image update. Do not alter the career facts in lib/profile.ts.

## 1. What this is

Akash Damle's personal portfolio. Next.js **16.2.4**, App Router, TypeScript,
Tailwind v4, shadcn/ui. Deployed on Vercel at **akashdamle.in**.

It is not a hobby site. It is the primary artefact in a job search, and that
goal decides most arguments:

| | |
|---|---|
| **Target role** | Software / backend developer |
| **Location** | Remote preferred (Akash is in Badlapur, India) |
| **Compensation floor** | 15 LPA |
| **Positioning** | Backend engineer, 8+ years of total experience, Django + Node/TypeScript |

When a design or content question is genuinely balanced, pick the option a
hiring reviewer would respect.

---

## 2. Branch workflow

```
main   deployed to production on Vercel. Merge here only when satisfied.
v2     working branch. All new work starts here.
v1     archive of the pre-revamp site (ad9ccf0). Do not build on it.
```

`v2` contains local changes ahead of `main`. Work on `v2`; publication remains
a separate explicitly requested action. The history is linear; **no force-push has ever been needed and
none should be**.

Akash's standing preference: **commit locally, do not push or open PRs unless
he asks in that message.** The one time this was assumed, it was corrected.
The 2026-09-20 publish was explicitly authorised and does not generalise.

---

## 3. Where things live

```
app/layout.tsx              metadata, fonts, theme init script, providers
app/page.tsx                the single landing page (client component)
app/projects/[slug]/page.tsx  case-study route, SSG, params is a Promise
app/blog/page.tsx           blog index ("Blog" in the header)
app/blog/[slug]/*-image.tsx  per-post share card (lib/post-card.tsx)
app/api/blog/**            likes, comments, moderation route handlers
lib/engagement/*           comment rules, storage (Redis or local file), request helpers
components/post-engagement.tsx, share-buttons.tsx  like/comment UI, share row
app/blog/[slug]/page.tsx    post route: imports content/blog/<slug>.mdx, SSG
mdx-components.tsx          blog typography (required by @next/mdx)
next.config.ts              the only Next config; wires @next/mdx + remark-gfm
app/globals.css             Tailwind import, theme tokens, keyframes, utilities

lib/profile.ts              SINGLE SOURCE OF TRUTH for stated facts
lib/projects.ts             project write-ups: lead-platform, operations-api, bharat-post-dir
lib/posts.ts                blog post metadata; drafts (if any) show only under next dev
content/blog/<slug>.mdx     blog post bodies
lib/themes.ts               theme ids, storage key, pre-paint init script
lib/utils.ts                shadcn cn()

components/site-header.tsx  sticky header, nav, theme toggle
components/theme-provider.tsx  useSyncExternalStore over <html data-theme>
components/theme-toggle.tsx    light/dark button
components/motion-primitives.tsx  Reveal, Stagger, SplitText, Parallax, Magnetic
components/aurora.tsx       CSS-only animated background mesh
components/ui/*             shadcn, style "radix-mira"

scripts/build-resumes.mjs   `pnpm resume`: builds public/Resume.pdf and Resume(Long).pdf
scripts/resume-templates/    the résumés' print styles; terminal.css is published, --template picks another
docs/project-audit.xlsx     audit of all 34 GitHub repos, with expansion plans
```

**`lib/profile.ts` is the important one.** The site, the résumé and the CV had
drifted into stating different facts about the same career. Anything asserted
as fact — job title, years, client counts, contact details — belongs there and
nowhere else. Do not restate a fact inline in a component. The two résumé
PDFs are generated from it and `lib/projects.ts` by `pnpm resume`; there are
no hand-edited résumé drafts any more.

---

## 4. Decisions already made — do not re-litigate

Each of these was argued through and settled. Reopen only if Akash asks.

- **Tailwind + shadcn.** There was a phase that moved to plain CSS and CSS
  Modules; it was reverted when shadcn came back. `page.module.css` is gone.
- **Two themes, light and dark.** Light is the Nordic palette (paper/sage),
  dark is Acid (black/lime). The initial theme follows `prefers-color-scheme`;
  an explicit toggle overrides and persists to `localStorage`.
- **The favicon does NOT follow the theme.** This is deliberate and was
  requested. It is one fixed icon, `public/icon.svg`, an interlocked AD
  monogram on a sage tile. Any code that switches it by theme has been
  removed on purpose — do not reintroduce it.
- **Inter for display type in both themes.** Space Grotesk was tried and
  rejected; see the gotcha below before "fixing" its descenders again.
- **Unverifiable claims are banned.** "2000+ users" and "20-35% performance
  improvement" were removed from the site because nothing backs them. They
  still appear in the old PDFs. Do not reintroduce them anywhere. Replacements
  must be checkable by a reviewer in about 30 seconds.
- **The résumés mirror the site** (Akash, 27 September). Both PDFs are
  generated: projects come from `lib/projects.ts` (tagline, highlights,
  stack) and the CRM from `upcoming`; the one-page version picks each
  project's `resumeHighlights`. A project that isn't on the site isn't on
  the résumé either, so MaxRead and XO Anime are out until they have a
  write-up. After changing profile or project data, run `pnpm resume` and
  commit the PDFs. The one-page résumé must stay one page (the script fails
  otherwise); the long one is three pages today.
- **"Integration test suites that run against a real database in CI"** stays
  in the long summary. Akash has done this on other work; the public
  projects deliberately test on SQLite. Don't flag it again.
- **The CRM will be paid software.** The public projects are a prelude to
  it: solid, finished releases, not the product itself.

---

## 5. Gotchas that cost real time

**The dev server serves stale CSS after structural changes.** Hit three times.
Symptoms: the palette does not apply, CSS custom properties read as `""`, the
body background is transparent, or selectors you deleted are still being
served. Clearing `.next/static` and `.next/cache` is **not** enough:

```bash
# stop the server, then
rm -rf .next
pnpm dev
```

Confirm by fetching the served stylesheet and grepping for a selector you know
you deleted. The dev CSS URL does not change between rebuilds, so browsers
cache it too — hard-reload when checking visually.

**Source files are CRLF.** Python string surgery with `'\n'` in the pattern
will silently fail to match. Detect the line ending and build patterns with it:

```python
s = io.open(p, encoding='utf-8', newline='').read()
nl = '\r\n' if '\r\n' in s else '\n'
```

**The browser pane is often hidden, which freezes animation.**
`requestAnimationFrame` never fires, so motion/react animations and CSS
transitions stay pinned at their start values. A frozen `translateY(110%)` or a
background still reading as the old colour is usually this, not a bug. Neutralise
the animation before measuring geometry:

```js
document.querySelectorAll('.word-rise').forEach(e => {
  e.style.animation = 'none'; e.style.transform = 'none';
});
```

**Space Grotesk's `g` and `y` look clipped but are not.** Their descenders end
in a wide flat terminal — 44px of ink on the bottom row at 120px, against
Inter's 13px. Measured: both fonts' ink stops at the same depth. No amount of
`line-height` fixes it; only a different face does. This was misdiagnosed once.

**`@theme inline` cannot self-reference.** `--font-display: var(--font-display)`
is circular, computes to empty, and every `font-display` utility silently falls
back to inherited type. The Tailwind key must read a differently named variable
(`--display-family`), which the theme blocks own.

**Never put `:root` in a theme block.** `:root` matches `<html>` under *every*
theme at the same specificity as `[data-theme="..."]`, so source order decides
the winner and themes bleed into each other. `<html data-theme>` is always
server-rendered, so the attribute selector alone is sufficient.

**`params` is a `Promise` in Next 16.** `const { slug } = await params`.

**LibreOffice is not installed**, so the xlsx skill's `recalc.py` cannot run.
Workbook formulas ship without cached values; Excel computes them on open.
Verify formulas by computing expected values independently instead.

**`gh api` from Python on Windows** needs a command *string* with
`shell=True`, not an argument list — a list silently returns nothing.

---

## 6. Verified facts — do not re-derive

Established by reading the actual repositories on 2026-09-20.

- **`lead-platform-digital_heroes` is the strongest codebase**, not MaxRead.
  15 real Django test files with factories, type annotations and explicit
  RBAC permission tests. No CI. Demo URL 404s.
- **`maxread-api`** is the only repo with a CI gate. TypeScript, Zod driving
  both validation and generated OpenAPI docs, Supertest against in-memory
  MongoDB. Only 3 endpoints and 1 test file.
- **`dj-starter-skyset`'s four "test files" are empty `__init__.py`.**
  It has zero real tests.
- **`xoanime` does have a README** (7,988 chars). Its default branch is
  `master`, not `main` — an earlier check on `main` wrongly concluded it had
  none. It is still marked not-worth-expanding because it aggregates piracy
  sources.
- **13 of 34 repos are duplicates or superseded** — four ShoppyGlobe, three
  yt-clone, four XO variants, two school APIs.
- **Akash has 8+ years of total experience**, including trainee/intern work
  omitted from the listed employment timeline (confirmed 25 September 2026).
  The profile, metadata, manifest and Markdown drafts use this wording.
  Existing job dates are unchanged; the public PDFs were replaced at go-live on 27 September.

Full detail, with per-project expansion plans, is in
`docs/project-audit.xlsx`.

---

## 7. Outstanding work, in priority order

1. **Populate `lib/projects.ts`: started 26 September.** The section is now
   called "Projects" (renamed from "Case studies", which overstated personal
   work). The CRM, Akash's main product, leads the grid as a full-width
   "Coming soon" card from the separate `upcoming` list (no page, no sitemap
   entry; it is still in planning). bharat-post-dir (formerly Bharat) is
   the first write-up, with `public/bharat-post-dir.png` and its live demo,
   which ends 26 December 2026: drop the `demo` link then. Its write-up
   uses a 2:1 `cover` (`public/bharat-post-dir-social.png`) for its card
   and social preview; the project page shows its real screenshot. The shape is narrative —
   problem, constraint, approach, outcome — not a feature list.

   **Go-live gate (Akash, 26 September):** `v2` merges to `main` only after
   2–3 entries beyond bharat-post-dir exist, alongside the CRM card. Two
   exist as of 27 September (Lead Management Platform, Operations API), so
   the minimum is met. Merged and deployed on 27 September at Akash's request.
   - **Done: Lead Management Platform** (`code-kasha/lead-platform`, renamed
     from `lead-platform-digital_heroes`). Released as v1.0.0 on 26 September
     with 99 backend and 74 frontend tests, CI, a GHCR image and a Render +
     Neon demo until 26 December 2026 (drop the `demo` link then). The
     write-up leads the grid (Akash, 26 September), keeping the résumé's name and its
     "qualification task" line. `public/lead-platform.png` is the top of the
     repo's `screenshots/leads.png`; the 2:1 `cover` is
     `public/lead-platform-social.png`, styled like bharat-post-dir's. CI runs
     the tests on SQLite, not PostgreSQL, by decision (Akash, 26 September):
     running CI against Neon's free tier is a hassle and not needed, and
     SQLite shows the behaviour. The earlier "CI against real PostgreSQL"
     plan item is dropped; don't reopen it.
   - **Then two new projects (decided 26 September), replacing maxread-api:**
     - **Done: Operations API** (`code-kasha/operations-api`). Released as
       v1.0.0 on 27 September 2026 with the shared core and the office
       module (schools and clinics not built); 346 tests, CI, a GHCR image
       and a Render + Neon demo until 27 December 2026 (drop the `demo` link
       then). Demo accounts share the published password
       `Explore-Operations-2026`. `public/operations-api.png` is the repo's
       Swagger screenshot; the 2:1 `cover` is `public/operations-api-social.png`,
       styled like the other two. It sits second in the grid. The one-page
       résumé now lists only the first two projects (`ONE_PAGE_PROJECTS` in
       `scripts/build-resumes.mjs`, Akash, 27 September): a third did not fit
       even with fewer highlights, so bharat-post-dir is on the site and the
       long résumé only. The project's own handoff moved out of its public
       repo to `../operations-api-notes/agent-start.md`.
     - **Operations APIs** (original plan, now shipped as above) for schools, clinics and small businesses/offices:
       Django, one repository and one entry, not one per sector. A shared
       core (employees, attendance, payroll, reporting) with a module per
       sector. This is the public evidence for the résumé's headline claim
       (Django CRM systems for 27+ clients across schools, clinics and small
       businesses). Built from scratch with fictional data; say so, since the
       client code is private. Keep to staff operations, not patient
       records, and don't claim statutory payroll compliance unless built.
       **Next up (Akash, 27 September).** Choices so far: API only (Swagger,
       ReDoc and the Django admin are the demo), one company per install.
       Whether the three sectors ship together or one at a time is still
       open. Estimated 9–11 working days. MaxRead comes after it.
     - **A Node/TypeScript service that serves the CRM**, such as
       notification or webhook delivery (retries, signed payloads, a queue
       for failing deliveries). It carries the Node/TS side of the résumé;
       React/TS frontends need no separate highlight. Django backend stays
       the main positioning.
     Each project starts in its own thread, started by Akash. Nothing of
     these exists yet: no site card until each ships.
   - **Go-live: done, 27 September.** `v2` pushed, `main` fast-forwarded to it.
   - **After go-live:** bharat-post-dir's README links the write-up at
     `localhost:3000`; its task 17 swaps in the public URL.
2. **`robots.txt` and `sitemap.xml`: complete locally, 25 September.**
   Typed metadata routes use `contact.site`; the sitemap follows `projects`.
3. **OG image: complete locally, 25 September.** `app/opengraph-image.tsx`
   renders a 1200×630 PNG using profile content and the existing AD favicon.
   Open Graph and Twitter metadata reference it. Live since 27 September.
4. **Dead demos: none left.** `lead-platform`'s demo works since v1.0.0.
   NorthPeak was scrapped on 26 September: Akash deleted the repo and its
   deployment, and it was removed from the résumé. Don't bring it back.
5. **Private repos are not linked** (Akash, 26 September).
   `dj-starter-skyset` and `school_management_api` are private and backed
   up, so their résumé entries were removed; their skills stay listed under
   Skills. Only link public repos.
   **Résumé PDFs: done, 27 September.** `pnpm resume` generates both; the
   site offers "Résumé · 1 page" and "Résumé · full" in the contact section.
6. **Next config: done, 25 September.** `next.config.js` (which Next loads
   first) was merged into `next.config.ts` and deleted.
7. **Orphaned screenshots: removed, 27 September** (`xo.png`,
   `shoppy-globe.png`, `online-library.png`, `yt-clone.png`).
8. **Visual review deferred.** Current design is accepted; do not redesign.
9. **Blog: live since 25 September** (main `4c32be9`, Vercel deploy verified). The
   local AI article is live at `/blog/local-ai-on-a-12gb-gpu` with share
   buttons, BlogPosting JSON-LD
   and a per-post share card. **Likes and comments** need a store before they
   appear; without one the section is not rendered and the API answers 503.
   To enable on Vercel: add Upstash for Redis from the Marketplace (free tier;
   the code reads `KV_REST_API_URL`/`KV_REST_API_TOKEN` or the
   `UPSTASH_REDIS_REST_URL`/`_TOKEN` names), plus env vars
   `MODERATION_TOKEN` (long random string) and `ENGAGEMENT_SALT` (random),
   then redeploy. `next dev` uses `.data/engagement.json` (gitignored).
   Comment rules (`lib/engagement/comments.ts`): 12+ words, 6+ specific
   words, no all-caps or repeated runs, 2 links max, no exact duplicates,
   honeypot, 4 s minimum fill time, 3 per sender per 10 min. Comments with
   links or promotional terms wait for review; `COMMENTS_MODERATION=review`
   holds every comment. Moderate with:
   `curl -H "Authorization: Bearer $MODERATION_TOKEN" https://www.akashdamle.in/api/blog/moderation`
   and POST `{"id":"...","action":"publish"|"hide"}` to the same URL.
10. **Lockfile: done, 26 September.** pnpm only. `package-lock.json` is
    deleted; `pnpm-lock.yaml` is the only lockfile. `package.json` pins
    `packageManager: pnpm@12.3.4`, and `pnpm-workspace.yaml` allows the
    install scripts of `sharp`, `unrs-resolver` and `msw`. Use pnpm only;
    `npm install` would recreate `package-lock.json`. Vercel's install
    command is the default, not overridden (checked 26 September), so it
    always uses pnpm. Vercel only honours `packageManager` when the project
    has the env var `ENABLE_EXPERIMENTAL_COREPACK=1`, which Akash added on
    26 September, so Vercel uses pnpm 12.3.4 through Corepack. Keep it:
    without it Vercel may pick pnpm 9, which rejects both pnpm 12's
    multi-document lockfile and a `pnpm-workspace.yaml` without `packages`.

---

## 8. Checks before you commit

```bash
pnpm build              # must compile and type-check
pnpm exec eslint .      # must be silent
```

Both were clean at `60b693a`. `react-hooks/set-state-in-effect` is enforced —
use `useSyncExternalStore` to read DOM state rather than mirroring it into
state inside an effect.

Verify visual claims by measurement, not assumption: computed styles, element
geometry, canvas ink bounds. Several confident visual diagnoses in this
project's history turned out to be wrong, and measuring is what caught them.

## 9. Verification — 25 September 2026

Production build and TypeScript passed. Local production HTTP checks passed for
robots, sitemap, PNG dimensions/content type, OG/Twitter image metadata and
8+ total-experience text. The social image was visually inspected. New route
files pass ESLint with zero warnings; full-repo ESLint has 49 pre-existing
JSDoc warnings and zero errors. No push, merge to main or deployment.

## 10. Résumé refresh — 13 October 2026

Akash approved the résumé proposal in `Ideas/personal_cv_project/RESUME_REVIEW_20261013.md` (all recommended, with the one-page trims below). Stat `723` was already live from `16fb97c`.

- **Skills** (`lib/profile.ts`): added Fastify, HTMX, "Constraints & locking", "Field encryption" and "Audit trails". The site and long résumé show them all.
- **One-page résumé only** (`ONE_PAGE_SKILL_CUTS` in `scripts/build-resumes.mjs`): REST, MongoDB, Query tuning, Field encryption and Audit trails are left off, because their rows would wrap and push the résumé to two pages.
- **Summary** (`resumeSummary.short`, one-page only): now leads with the database and test rules and the pruned Django foundation. The long summary is unchanged.
- **Taglines** (`resumeTagline`, one-page and long résumé): Lead Platform, Webhook Delivery, Operations API and Pro Meet Desk gained a "what it is" prefix. Site taglines are unchanged.
- **PDFs:** `Resume.pdf` is one page; `Resume(Long).pdf` is now four pages (was three), with the last page mostly empty. Both rendered and were checked visually.

Checks: `pnpm build` passed; ESLint shows the same three pre-existing JSDoc warnings and no errors. Not pushed or deployed. Publication to `main` is still Akash's call.
