# Changelog

## 2026-12-26 — Front end first in the wording

| What | Where | File |
|---|---|---|
| Hero, About and Contact text lead with front-end work; the rotating hero lines stay on one line | Home | `components/sections/Hero.tsx`, `lib/data.ts` |
| "One of two core frontend developers" removed; Experience intro says most of the work was front end. Job titles and project descriptions unchanged | Experience | `lib/data.ts`, `components/sections/Experience.tsx` |

## 2026-12-26 — One Software Engineer résumé

| What | Where | File |
|---|---|---|
| Résumé replaced with the Software Engineer version (web, mobile, desktop); the old PDF link redirects to it | `/resume`, all résumé buttons | `public/Rahul_Mishra_Software_Engineer.pdf` (replaces `Rahul_Mishra_Full_Stack_Developer.pdf`), `next.config.ts` |
| Title is "Software Engineer" everywhere (it said Full-Stack Software Engineer or Full Stack Developer); past job titles and project descriptions unchanged | Browser tab, hero intro, footer | `lib/data.ts`, `app/layout.tsx`, `components/layout/Footer.tsx` |

## 2026-12-08 — Review fixes

| What | Where | File |
|---|---|---|
| Project badges say "Live" when a demo is deployed and "Code" otherwise (they said Live, Shipped or Production) | Home, /projects, case studies | `lib/data.ts`, `lib/caseStudies.ts`, `components/sections/Projects.tsx`, `app/(site)/projects/[slug]/page.tsx` |
| Same project count everywhere: "4 projects" on home, "4 projects · 1 earlier" on /projects | Home, /projects | `components/sections/Projects.tsx`, `app/(site)/projects/page.tsx` |
| The All/Shipped filter is hidden until a project is in design (both tabs listed the same projects) | /projects | `app/(site)/projects/page.tsx` |
| Section numbers run 01–06 (they jumped from 04 to 06) | About, Contact | `components/sections/About.tsx`, `components/sections/Contact.tsx` |
| Removed "Hover a row for a look" (it showed on phones too) | Home projects | `components/sections/Projects.tsx` |
| Removed the "At a glance" panel, which repeated the hero stats; the timeline now uses the full width | Experience | `components/sections/Experience.tsx` |
| AI is no longer marked "Exploring": it comes second in Skills and lists real AI work | Skills | `lib/data.ts`, `components/sections/Skills.tsx` |
| SupportIQ shows "35 tests · CI runs lint, typecheck, tests and build on every push", the count from its latest CI run. No other repo has CI, so no other project shows the line | Home, /projects, SupportIQ case study | `lib/data.ts`, `components/sections/Projects.tsx` |
| SupportIQ image shows the product working: the team inbox with an AI answer, its cited source, confidence and triage (it showed the landing page) | Home, /projects, SupportIQ case study | `public/projects/supportiq-inbox.webp` (replaces `supportiq.webp`), `lib/data.ts` |
| Demo Dashboard button (opens the login with the public demo account filled in) | SupportIQ case study | `lib/caseStudies.ts` |

## 2026-12-08 — Real project screenshots

| What | Where | File |
|---|---|---|
| SupportIQ: placeholder mockup replaced with a real screenshot of the live landing page (1600×1000) | Home projects, /projects, SupportIQ case study | `public/projects/supportiq.webp`, `lib/data.ts` |
| Hourweft: placeholder mockup replaced with a real dashboard screenshot, from the repo running locally with a sample week of entries (Dec 2–8) | Home projects, /projects, Hourweft case study | `public/projects/hourweft.webp`, `lib/data.ts` |
| Pharvia: old MediCart screenshot replaced with the live storefront at pharvia-med.vercel.app | Home projects, /projects, Pharvia case study | `public/projects/pharvia.webp` (replaces `medicart.webp`), `lib/data.ts` |
| CinePulse: recaptured from the live site (its design had changed) | Home projects, /projects, CinePulse case study | `public/projects/cinepulse-2026-12.webp` (new filename so cached copies of the old image are not served) |
| Lumina: checked against the live site, still correct | — | none |
| Real screenshots fill their container edge to edge (no padded frame); drawn mockups keep the frame | Home projects, /projects, case studies | `components/sections/Projects.tsx` |
| Featured project on /projects: screenshot spans the full card width above the text (it left a blank gap beside the text column) | /projects | `app/(site)/projects/page.tsx` |

## 2026-12-08 — Week 1 quick fixes and design pass

### Quick fixes

| What | Where | File |
|---|---|---|
| SupportIQ live demo on its GitHub repo: already set to `support-chat-iq.vercel.app`, nothing to change | GitHub repo settings | none |
| Checked every demo, repo, case-study and résumé link (all return 200); no 404s on the site | Whole site | none |
| Résumé, Email, LinkedIn and GitHub are one tap from the nav bar on phones (they were hidden below 640px) | Header | `components/layout/Header.tsx` |
| Email, LinkedIn and GitHub row with 44px tap targets under the hero buttons | Hero | `components/sections/Hero.tsx` |
| Junior Software Engineer ends Jun 2026 (it overlapped Full Stack Engineer by a month) | Experience | `lib/data.ts` |
| Education dates match the résumé: Dec 2021 — May 2025 | About | `lib/data.ts` |
| Résumé headline matches the site ("Software Engineer · Full Stack Developer"); Aptus listed as 3 roles with the site's dates; rebuilt with pdflatex (MiKTeX) | Résumé PDF | `public/Rahul_Mishra_Full_Stack_Developer.pdf`, source `D:\CV_Jobs\Fresh\latex\Rahul_Mishra_Full_Stack_Developer.tex` |

### Design tokens

| What | Where | File |
|---|---|---|
| All tokens moved to one file: colour, type scale, spacing, radius scale, motion durations and easing | Global | `app/tokens.css` (imported by `app/globals.css`) |
| 27 arbitrary font sizes mapped to the 10-step scale (`text-2xs` … `text-5xl`) | All components | `components/**`, `app/**` |
| Arbitrary radii mapped to the scale (`rounded-sm` … `rounded-3xl`); off-grid spacing snapped to 4px | All components | `components/**`, `app/**` |
| Default transition 200ms on one ease-out curve; 300/500/700ms transitions become 250ms | All components | `app/tokens.css`, `components/**` |
| Entrance motion shortened to 250ms (reveals, hero, name stagger, rotating word) | Hero, Reveal | `components/ui/Reveal.tsx`, `components/sections/Hero.tsx`, `components/vengeance/StaggerText.tsx`, `components/vengeance/FlipFadeText.tsx` |
| Tabular numbers for stats, dates and kickers | Global | `app/globals.css` |
| Body text 16.5px → 16px, so it sits on the scale | Global | `app/globals.css` |

### Removed slop

| What | Where | File |
|---|---|---|
| Lime radial glow blob | Hero | `components/sections/Hero.tsx` |
| Cursor spotlight glow and glowing active-link bar | Header nav | `components/layout/Header.tsx` |
| Glow blob, glowing dot, the lime "What I'm looking for" box (it repeated the lede), and the duplicated form intro | Contact | `components/sections/Contact.tsx` |
| Filler contact lede rewritten | Contact | `lib/data.ts` |
| Hover grid that repeated the tools below it (component deleted), and 6 identical skill cards replaced with one ruled list | Skills | `components/sections/Skills.tsx`, `components/vengeance/HighlightGrid.tsx` (deleted) |
| 4 boxed stat cards replaced with a ruled strip; 6 repo cards replaced with a ruled list; filler lede and duplicate meta rewritten | GitHub | `components/sections/Github.tsx` |
| Box around the promotion path (a box inside the job card), hover lift on the job card, and boxed course cards (now ruled rows) | Experience | `components/sections/ExperienceTimeline.tsx` |
| 5-box bento replaced with unboxed story, pull quote and education row; the portrait is the only surface. "Focus" chips removed (they repeated Skills) | About | `components/sections/About.tsx`, `lib/data.ts` |
| Decision and challenge cards replaced with ruled rows | Case study pages | `app/(site)/projects/[slug]/page.tsx` |
| "N viewing now" and "N total visits": they counted the visitor's own browser storage, not real traffic | Footer | `components/layout/Footer.tsx` |
| Unused and duplicate keyframes (`sheet-in`, `pulse-node`, `pulse-dot`, the second `blink`) | Global | `app/globals.css` |

### States, keyboard and motion

| What | Where | File |
|---|---|---|
| GitHub data streams behind Suspense with a skeleton that matches the loaded layout | GitHub | `components/sections/Github.tsx` |
| Designed error and empty states | GitHub | `components/sections/Github.tsx` |
| On submit, focus moves to the first invalid field | Contact form | `components/sections/Contact.tsx` |
| Focus ring around the whole project row (it was only an underline) | Projects | `components/sections/Projects.tsx` |
| Under reduced motion, infinite animations run once and stop (they used to flicker at 1ms per loop) | Global | `app/globals.css` |

Audit and before/after screenshots: `docs/audit/README.md`.
