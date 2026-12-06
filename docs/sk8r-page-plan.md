# The sk8r page: plan and look (sk8r Step 14.1)

Draft for Akash, 2026-12-05, on the local branch `sk8r-page` from `v2@03a5c89`. Nothing is pushed or deployed.
The goal is sk8r's Phase 14 (`git -C ../sk8r show main:TODO.md`): a page at akashdamle.in/sk8r that makes many people want
to try sk8r. Its text follows sk8r's README on `main@ff3a9be` (Step 13.1, approved by Akash in sk8r log 260); the rest of the
documentation (13.2 to 13.4) is not written yet, so the wording is a draft until then.

## 1. What is online now

`origin/main`, `origin/v2`, the Workspace copy and `D:\Studio\projects\akash-damle-portfolio` are all at `03a5c89` (checked
2026-12-05), so this is what akashdamle.in shows.

| Where | What it says | What is out of date |
|---|---|---|
| `/sk8r` (`app/sk8r/page.tsx`, 2026-11-16) | "Keep your momentum." Only about getting a code project to run: one plan, one yes, presets, `sk8r run --dry-run` | Nothing about chats that forget, everyday projects, several models or the first try. "Open-source developer tool". The hero image is the code cover |
| `/projects/sk8r` (`lib/projects.ts`) | Case study: "Released as 1.0 on PyPI", field results, highlights | 1.3.0 is on PyPI; tagline and outcome describe the run kit only. Its "Product page" button already goes to `/sk8r` |
| Home hero chip (`app/page.tsx:98`) | "sk8r 1.0: set a project up so it runs, after one approval" | Version and message |
| `/blog/sk8r-from-clone-to-running-app` | The build story of 1.0, dated 2026-11-16 | Step 14.3: an update note with its date; the address stays |
| `/blog/a-context-pack-for-ai-sessions-measured` | The workflow sk8r grew from; last section shows `sk8r pack init` | "sk8r is early, at version 0.1" (line 121); Step 14.3 checks the rest |
| Social preview | `/sk8r-social.png`: "Keep your momentum." with a terminal | Fits code only; a new cover belongs to 14.2 |

## 2. Who the page is for

Anyone who works on something over several AI chats: a trip, a job search, a book, a course, paperwork, and software.
Most of them don't program. Developers are the second group: for them, the same files plus "software that runs".

One honest limit belongs on the page, near the top: sk8r needs **a chat that works in a folder on your computer**
(T3 Code, Claude Code, Codex), and a one-time install of uv and Git in a terminal. A chat on a website can't use it. Saying
this early saves a newcomer from a failed try; the start page then explains every step.

## 3. The message

1. **Your AI chats forget. Your project shouldn't.** (the opening, unchanged)
2. sk8r keeps what you are doing, what you decided and what comes next in a few short text files in your folder. The next
   chat reads them and carries on, even if it is a different model.
3. Free, on your own computer, and you talk to it through the chat you already use. You don't need to program.
4. **Keep your momentum.** Start a chat with "What's next?", end it with "Wrap up".

Tone: the README's. Short sentences, plain words, every claim checkable, limits stated next to the claims.

## 4. Sections

| # | Section | Content | Source |
|---|---|---|---|
| 1 | Hero | The opening line, the three sentences above, the install command, "Try it in ten minutes" and GitHub; facts line; the limit from section 2 | README intro, "Start in three steps" |
| 2 | The difference | The trip, without and with sk8r, side by side: two real answers, shortened, with the note on how they were made | README "The difference" |
| 3 | How it works | Three steps (install, one message, say yes), then the daily habit: "What's next?" and "Wrap up" with "Keep your momentum." | README "Start in three steps" |
| 4 | What's in your folder | The four files, ordinary text you can open, and `sk8r status` | README "What you get" |
| 5 | Your first try | Ten minutes, a made-up birthday: see the chat forget, set up, then a different model picks it up | `docs/first-try.md` |
| 6 | What you can do | Everyday projects; software that runs (the real one-approval exchange, 11 seconds with packages installed); several models with one master; backups; sharing a list | README "What you can do with it" |
| 7 | Is it safe? | The six points and "What it doesn't do" | README "Is it safe?" |
| 8 | Where it works | Windows, Linux, macOS; the request for Mac reports | README "Where it works" |
| 9 | Close | Install command, Start here, GitHub; the build story and the case study for those who want the background | |

Left out on purpose: the "Planned" list (nothing that isn't released), presets as a badge wall (one link is enough), any
measured saving (that is the report of Phase 12; the page links to it once it exists).

## 5. Look

The site's own style, in light and dark: the Aurora hero, rounded cards, the mono eyebrow, `CopyCommand`. Two
changes from the current page:

- The hero image becomes the **difference itself**: two small chat windows, "without" and "with", so the point is seen
  before it is read. On a phone they stack under the text.
- The code-run exchange moves down into "What you can do", as one of five things, instead of being the whole story.

The social preview needs a new image with the opening line (14.2), in the style of `scripts/build-project-covers.mjs`.

## 6. Claims and what they rest on

Every sentence on the draft comes from the README on `sk8r@main` (ff3a9be) or `docs/first-try.md`; none is new.
Before the page goes online (14.4), each one is tried again with the released version:

| Claim | Rests on | Still to check at the release |
|---|---|---|
| The trip answers, Claude Haiku 5.5, three times each way | README "The difference" | That the shortened quotes match the saved answers |
| First try in ten minutes; Haiku 5.5 planned, GPT-6.2 Sol continued | `docs/first-try.md` (11.7, run twice) | Run it once from a fresh `uv tool install sk8r`; time it |
| The one-approval run, about 11 seconds, packages installed | README, `results/README.md` | Unchanged since 1.0; the plan text matches the release's output |
| "Works with T3 Code, Claude Code, Codex" | README intro | Codex: `pack init` stops in its sandbox (11.11). Fix first or say so |
| Several models, one master | README, Step 8.9 | Not in 1.3.0 (CHANGELOG "Unreleased"): comes with the next release; check its `pack init` asks for the master |
| Backups, checkpoints, share | README, Phase 8 | Also "Unreleased" (1.2.0 shipped only the light setup): the page waits for the release, as planned |
| macOS: CI only | README "Where it works" | Unchanged unless a Mac report arrives |
| All doc links | README links to `blob/main/docs/...` | They 404 until the new docs are published (13.2 note) |

## 7. Questions for Akash

1. **The hero:** the difference as two chat windows (as drafted), or keep the cover image?
2. **The first button:** "Try it in ten minutes" (the first try) or "Start here" (install and first project)?
3. **The case study and the home chip** (`/projects/sk8r`, `app/page.tsx`): update their version and message in 14.2 with
   the page, as planned?
4. **Codex:** the page names it, but `pack init` fails in its sandbox today (11.11). Name it only once 11.11 is fixed?

## 8. Next

Paused for Akash. With the answers, and once Phase 13 is done and the sk8r lead's prompt arrives, Step 14.2 builds the page
from this draft, the new social image, `/projects/sk8r` and the home chip.

## Handoff to Sol (2026-12-06)

Written by Claude Opus 5.5 at the sk8r lead's request, for GPT-6.2 Sol, who takes over sk8r Phase 14. Step 14.1 is done
and paused for Akash; nothing from it is pushed, deployed or approved yet.

### Where everything stands

- **Repository:** `C:\Users\akash\Workspace\akash-damle-portfolio` (Next.js 16.2.4, `pnpm` 12.3.4, GitHub
  `code-kasha/akash-damle-portfolio`). Work only here. The parked copy `D:\Studio\projects\akash-damle-portfolio` and the
  T3 project of the same name (which still points at the D: copy) are not used.
- **Commits, checked 2026-12-06:** local `v2`, `origin/v2`, `origin/main`, GitHub's `v2` and `main` and the D: copy are all at
  `03a5c89`. `main` deploys to akashdamle.in through Vercel, so the live `/sk8r` is the 2026-11-16 page (code projects only).
- **This work:** branch `sk8r-page` from `v2@03a5c89`, local only. `12e9313` holds this plan, the redrafted
  `app/sk8r/page.tsx` and an entry at the top of `agent-start.md`; the commit after it adds this handoff. Old local branches
  `sk8r-landing`, `sk8r-launch` and `sk8r-home-link` are earlier work that is already in `v2`.
- **Untracked `output/` and `tmp/`** exist in both copies; they are not ours. Leave them alone.

### Akash's four open questions (asked 2026-12-05, not answered yet)

1. The hero: the difference as two chat windows (as drafted), or the old cover image?
2. The first button: "Try it in ten minutes" (`docs/first-try.md`) or "Start here" (`docs/start.md`)?
3. Update `/projects/sk8r` and the home banner together with the page in 14.2?
4. Name Codex only once sk8r Step 11.11 is fixed (`pack init` stops in Codex's sandbox, where `.git` is read-only)?

### Out of date on the live site

- **Home banner** `app/page.tsx:98`: "sk8r 1.0: set a project up so it runs, after one approval". Version and message (14.2).
- **`/projects/sk8r`** in `lib/projects.ts` (from line 63): tagline and approach describe the run kit only; outcome says
  "Released as 1.0 on PyPI" (1.3.0 is on PyPI; the next release may be later); screenshot alt names 1.0.1. Its "Product
  page" button already goes to `/sk8r`. Changing project data means `pnpm resume` and committing the PDFs (`agent-start.md`
  section 4); the one-page résumé must stay one page.
- **`/blog/sk8r-from-clone-to-running-app`**: the 1.0 build story dated 2026-11-16; Step 14.3 adds an update with its date and
  keeps the address. Post dates live in `lib/posts.ts` (no front matter).
- **`/blog/a-context-pack-for-ai-sessions-measured`**: line 121 says "sk8r is early, at version 0.1"; the section from line 111
  describes `sk8r pack init` as of 0.1. Step 14.3 checks it all.
- **Social preview** `/sk8r-social.png`: "Keep your momentum." with a terminal, code only. A new image with the opening line
  belongs to 14.2, made with `scripts/build-project-covers.mjs` (dark and light). That script rewrites the other covers' SVGs
  with LF line endings: restore those afterwards (the content and PNGs are identical).

### What waits for the sk8r release

- The whole page goes online with or after the next sk8r release, and only after Akash's OK to the preview (14.4).
- The master model, checkpoints and sharing are in sk8r's CHANGELOG under "Unreleased", not in 1.3.0 (1.2.0 shipped only the
  light setup). The page promises them, so it cannot go online before the release.
- Every docs link on the draft points to `github.com/code-kasha/sk8r/blob/main/docs/...`; several give 404 until the new
  documentation (sk8r Phase 13.2 to 13.4) is on `main`. Check every link at the release.
- The text follows sk8r's README on `main@ff3a9be` (13.1). When the rest of Phase 13 is written, compare the page with it and
  take its wording. The sk8r lead sends a detailed prompt when the documentation is done.
- Section 6 of this plan lists each claim and what to try again with the released version, including the first try from a
  fresh `uv tool install sk8r`, timed.

### How to preview the page

```text
git switch sk8r-page
pnpm install          # node_modules was installed on 2026-12-05; the lockfile did not change
pnpm build            # must pass
pnpm exec eslint .    # must be silent apart from known JSDoc warnings
pnpm exec next start -p 3100
```

Then open `http://localhost:3100/sk8r`. Port 3100 was free; **never use 8000, 8081 or 11434** (Akash's servers). The
preview from 2026-12-05 stopped when that session ended; no server is running now. `pnpm dev` works too, but the dev
server serves stale CSS after structural changes (`agent-start.md` section 5).

### Not checked yet

- How the draft looks: phone and desktop, light and dark. No browser tool was available (no Playwright in Node or Python).
  The site's rule is to verify visual claims by measurement (computed styles, element sizes). Known on every page: at 390 px
  the site header cuts "Experience".
- Link previews from the deployed site, and the README and PyPI links to `/sk8r` (14.4).

### Rules that are easy to miss

- This repository's `AGENTS.md` and `agent-start.md` come first: commit locally, never push, merge to `main` or deploy
  without Akash's go in that message. Before writing Next.js code, read the guide in `node_modules/next/dist/docs/`.
- Then `C:\Users\akash\Workspace\AGENTS.md`: before deleting or moving anything in the Workspace, run the drift check it names.
- Read sk8r's plan with `git -C C:\Users\akash\Workspace\sk8r show main:TODO.md`; never switch that checkout.
- Every claim and example on the page must be real and tried; no unverifiable numbers (a settled rule of this site).
- Each step pauses for Akash. Report what changed, what was checked and what was not. Akash prefers long findings one item
  at a time, waiting between them.
- The GitHub profile (`code-kasha/code-kasha`, Step 14.5) is updated with the website in its own chat; keep links and
  wording consistent with it.
