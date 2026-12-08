# Design audit — 2026-12-08

Before = commit `fc48b63`, after = this change. Captured on the local dev server
with Chrome at 1440×900 (desktop) and 390×844 (mobile). The full-page shots are
in `before/` and `after/` (not committed); the side-by-sides here are.

| Comparison | File |
|---|---|
| Mobile hero: one-tap contact in the bar and the hero | `compare-mobile-hero.png` |
| Skills and GitHub: card grids become ruled lists | `compare-skills-github.png` |
| About and Contact: five boxes become one surface | `compare-about-contact.png` |
| Case study: decision and challenge cards become rules | `compare-case-study.png` |

## Fixed

| # | Finding | Where | Fix |
|---|---|---|---|
| 1 | Random glow: lime radial blobs behind the hero and the contact band; a cursor spotlight and glowing underline in the nav; a glowing dot in the contact meta | Hero, Contact, Header | Removed. The active-link bar stays, without its glow. |
| 2 | Identical card grids: 4 GitHub stat cards, 6 repo cards, 6 skill cards, plus a 12-cell hover grid that repeated the same tools | GitHub, Skills | Stats use the hero's ruled strip; repos, skills and case-study lists are rows separated by 1px rules. |
| 3 | Over-boxed: a box inside a box (promotion path in the job card); course cards; About as a 5-box bento; a lime box that repeated the contact lede | Experience, About, Contact | One surface per focus (the job card, the portrait, the form); everything else is grouped by space and rules. |
| 4 | Filler copy: "always interested in discussing…", "a working record of what I'm building and learning", "hover the grid…", a heading and meta that both said "Building in the open", and a form intro that repeated the footnote | Contact, GitHub, Skills | Rewritten shorter; no new claims. |
| 5 | Invented figure: "N viewing now" and "N total visits" were read from the visitor's own `localStorage`, so they counted that visitor's own tabs and visits | Footer | Removed. |
| 6 | 27 font sizes, 9 radii and off-grid spacing | Every component | One type scale (11–64px, 10 steps), one radius scale (6 steps) and the 4px grid, all in `app/tokens.css`. |
| 7 | Motion ran 300–900ms with mixed easing | Every component | Transitions use 150/200/250ms on one ease-out curve; entrance reveals are 250ms. |
| 8 | Under reduced motion, the marquee and pulse loops flickered at 1ms per cycle | `globals.css` | They now run once and stop. |
| 9 | Numbers in stats and dates were proportional, so columns didn't line up | Hero, GitHub, Experience, kickers | `tabular-nums` on `dd`, `time`, `td`, `.kicker` and `.tabular`. |
| 10 | Keyboard: project rows showed only an underline on focus; form errors didn't move focus | Projects, Contact | Focus ring around the whole row; on submit, focus moves to the first invalid field. |
| 11 | GitHub data blocked rendering, and there was no empty state | GitHub | Wrapped in Suspense with a skeleton that matches the loaded layout; designed error and empty states. |

## Checked, no change needed

- Colour is already 60/30/10: pearl surface, teal ink and bands, lime accent.
- Every link on the site returns 200 (LinkedIn returns 999 to bots, which is its bot block).
- Global `:focus-visible` outline, skip link, `aria-current` on the nav, `aria-invalid` and `aria-describedby` on the form.
- No emoji bullets.

## Left for later (not done)

- "At a glance" in Experience repeats the hero stat strip. Left alone because the timeline was marked done.
- SupportIQ and Hourweft still use placeholder mockups instead of screenshots (`lib/data.ts` TODOs).
- Four GitHub repos not shown on the site have dead homepage URLs: Chatbot, Medicine-app, pharmacyapp09 and Portfolio-react.
