# AymanOS — portfolio website

Personal portfolio for **Ayman Aqeel Valakundil**, designed as a late-90s desktop operating system.
Visitors click around the "OS" (desktop icons, windows, Start menu, taskbar) to learn about Ayman.
Domain: aymanaqeel.dev. Deploy target: Vercel.
Repo: github.com/aymanonworks/aymanos (public). Vercel project `aymanos` (account aymanonworks) auto-deploys
every push to `main` to https://aymanaqeel.dev (www.aymanaqeel.dev 308-redirects to it; aymanos.vercel.app
also still works). Other *.vercel.app aliases and preview URLs sit behind Vercel login (deployment protection).

## Visual reference
`reference/retro-prototype.html` is the approved look and behaviour. Open it in a browser before building UI.
Match its feel (bevelled grey chrome, green title bars, coral accent, deep-green desktop, Silkscreen wordmark,
VT323 terminal) but build it properly as components. It is a reference, not code to copy wholesale.

## Stack
- Next.js 16 (App Router, Turbopack, Cache Components on) + TypeScript (strict). Next 16 differs from older
  docs: read `AGENTS.md` and the bundled guides in `node_modules/next/dist/docs/` before writing Next code.
- Plain CSS (CSS Modules + one `globals.css` with design tokens and bevel utilities). No Tailwind for the chrome:
  the bevel borders and inset shadows are easier and cleaner in plain CSS.
- Zustand for the window manager state
- No UI kit. Pointer events for dragging (no drag library needed)
- Fonts via `next/font/google`: Silkscreen, VT323. UI font: Tahoma/Verdana system stack

## Content
All personal content lives in `src/content/content.ts`. Components must read from it, never hard-code text.
Adding a project = adding an object to that file. Nothing in the UI should need to change.

## Structure
```
src/
  app/            layout.tsx, page.tsx, globals.css, SiteSummary.tsx, opengraph-image, icon.svg, sitemap,
                  robots, api/contact (Mail route handler)
  content/        content.ts (single source of truth)
  os/             Desktop, Taskbar, StartMenu, Window, BootScreen, ShutdownScreen, FindDialog
  apps/           Welcome, About, Projects, ProjectDetail, Skills, Experience, Education, Terminal, Mail, RecycleBin
  store/          windows.ts (Zustand: open, focus, minimize, maximize, close, z-order, positions)
  lib/            terminal commands, search index
```

Each app is a component registered in one `apps/registry.ts` map:
`{ id, title, label, icon, defaultSize, component }`. The Desktop, Start menu, Find dialog and Terminal
`open <app>` command all read from this registry.

## Behaviour to keep
- Boot screen (~1.5s, skippable on click, skipped under prefers-reduced-motion), then Welcome opens
- Windows: drag by title bar, focus on click, minimize to taskbar, maximize (button or double-click), close
- Taskbar buttons toggle minimize/restore; live clock in the tray
- Start menu: apps, social links, Find (Ctrl/Cmd+K), Shut down (with a "safe to close" screen, click to reboot)
- Terminal: help, whoami, ls, open <app>, projects, skills, contact, clear, `sudo hire-me` easter egg, history with ↑/↓
- Mail: real sending through a Next.js route handler (Resend or similar). Keys go in env vars, never in code
- Each app has its own URL (`/?app=projects`, `/?app=projects&p=aires`) so links can be shared

## Mobile (below 700px)
No dragging. Desktop becomes an icon grid and apps open full-screen with a close button. This must feel
intentional, not broken.

## Accessibility and SEO
- Every icon and window control is a real `<button>` with a label; Esc closes dialogs; visible focus states
- Respect prefers-reduced-motion
- Render a crawlable, server-side summary (name, role, projects, contact) for search engines and link previews,
  plus proper metadata and an Open Graph image

## Working rules (always follow)
- **Never guess. Ask first.** If anything is unclear (content about Ayman, a design decision, a library choice,
  how a feature should behave), stop and ask Ayman before writing code. Never make up personal details,
  dates, numbers, links, clients or project facts. If content is missing, leave a clear `TODO(ayman)` and ask.
- **Check your own work before saying it's done.** After every task:
  1. Run `npm run lint` and `npm run build` and fix any errors.
  2. Start `npm run dev` and open http://localhost:3000 in the connected browser.
  3. Click through what you just built (open, drag, minimize, maximize and close windows; use the
     taskbar and Start menu) and check the console for errors.
  4. Check it at desktop width and at phone width (375px).
  5. Report to Ayman: what you tested, what works, any problems you found and fixed, and anything still
     broken or that needs his decision. If no browser is connected, say so instead of claiming it looks right.
- **Update this file when you finish.** At the end of every task, update CLAUDE.md before you stop:
  tick off items in the Progress log, record any decisions made (and why) under Decisions, and note what
  should come next. Keep it short and accurate. This file is the memory between sessions.

## Conventions
- Small components, typed props, no `any`
- Run `npm run lint` and `npm run build` before calling a task done
- Commit after each working feature, then push to `origin main` straight away without asking (Ayman's standing
  instruction). Each push auto-deploys to https://aymanaqeel.dev, so only push once lint and build pass

## Decisions
- Retro late-90s OS look chosen over a modern macOS-style look (Nov 2026)
- Skills shown as grouped lists, not percentage bars: the CV does not rate skill levels
- Maqell Tech: Ayman is Co-founder (since Nov 2026). Keep the other partner unnamed ("a two-person studio").
  The gym pitch is mentioned without naming the client. Maqell Tech has no website yet, so don't link to one
- Links: GitHub, LinkedIn and Instagram (@ayymaaaann). The prototype's other sample content is not used
- Education is its own app (diploma/school icon), not a section in Experience
- About text and Recycle Bin jokes: at step 3, draft them from content.ts and the CV summary for Ayman to
  approve. No invented personal facts
- Contrast: meet WCAG AA, staying as close to the prototype as possible. Changed tokens: `--muted #505050`
  (was #555/#6a6a6a), title-bar gradient ends at `--title2-text #248068` (was #2a9479),
  inactive title bar `#5e5e5e→#767676` with white text (was #7d7d7d→#b0b0b0, #e4e4e4 text).
  `--title2 #2a9479` stays for decoration that has no text on it
- Visible dotted focus outline on all bevelled buttons, including title-bar buttons
- Tahoma fallback (Verdana / system sans on Mac and phones) is accepted
- Silkscreen: fixed sizes in multiples of 8px only (`--pixel-16/24/32/48/64`), never clamp(). Only weight 700
  is loaded. VT323 is not preloaded (only needed once the terminal opens)
- GitHub repo lives under the aymanonworks account (where gh and Vercel are signed in), not Aymanvk. Public.
- Git branch is `main`. `AGENTS.md` (Next.js agent notes, maintained by `next dev`) is kept and committed
- Window manager (`src/store/windows.ts`): new windows keep clear of a 100px icon column on the left
  (fixes the prototype's Welcome window covering icons) and cascade 28/26px. Taskbar button: restore if
  minimized, minimize if it is the front window, else bring to front. Opening a window moves keyboard focus into it
- Apps get `openApp(id)` / `hasApp(id)` props from their window (avoids registry import cycles). Welcome's
  shortcut buttons (projects, mail, terminal) only appear once those apps are registered
- Personal content comes from content.ts; generic OS chrome strings (button labels, tips) live in components
- Welcome heading is "Hi, I'm Ayman." + `profile.tagline` (the prototype's sample line is not used)
- Boot screen is skippable by click or any key; under reduced motion it closes immediately
- Shell state (`src/store/shell.ts`): phase booting/on/off, Start menu open, Find open (only one of the two at
  a time). Shut down closes every window; clicking the "safe to close" screen boots again and reopens Welcome
- Start menu: About, Projects, Experience, Education, Skills, Terminal; then GitHub / LinkedIn / Instagram;
  then Find (shows ⌘K on Apple devices, Ctrl+K elsewhere, hidden on phones) and Shut down. ARIA menu with
  arrow/Home/End keys, Esc returns focus to Start, click outside closes
- Find: apps, projects (matched on name, stack, kind, year) and individual skills (open Skills). Combobox +
  listbox, arrows/Enter/Esc, click outside closes, focus returns to where it was. Taskbar Find button hidden
  on phones (Start menu has it)
- Terminal: commands in `src/lib/terminal.ts` (pure, returns output + effect). Extra prototype commands kept:
  `date`, `shutdown`. `open` also accepts project ids/names. `sudo hire-me` opens Mail once it exists, until
  then prints the email. Apps get the desktop app list via an `apps` prop (no registry import cycles)
- Project detail windows are generated from `projects` in content.ts (`src/apps/projectApps.tsx`, ids
  `project-<id>`, hidden from the desktop). Buttons: "Visit live site" (if `live`), "View code" (if `repo`),
  "Back to Projects"; links open in a new tab
- Education app shows the education entries plus certifications, awards and clubs from `extras`.
  Experience and Education share `LogList`
- Skills: one tab per group (ARIA tabs, arrow/Home/End keys), skills shown as plain bevelled chips
- About text is Ayman's own wording, stored as one array item per line in content.ts so paragraphs reflow.
- Maqell Tech one-liner ("simply the best end-to-end tech solutions") sits in the Experience entry's detail
- Recycle Bin jokes only joke about the site itself, never claim anything about Ayman's life
- Mobile (≤700px): desktop icons become a 4-column grid at the top (44px icons); every app is full-screen
  with no drag and no maximize; title bar 38px with 36×30 buttons for touch; Skills tabs wrap onto a second
  row instead of scrolling; phone taskbar buttons share the width equally (max 120px). `viewport-fit=cover`
  plus `--safe-bottom` keeps the taskbar above the iPhone home indicator (`--taskbar-total` = 40px + inset)
- Mail (`src/apps/Mail.tsx` → `POST /api/contact`, `src/app/api/contact/route.ts`): sends with the `resend`
  package to `profile.email`, reply-to = visitor, from `AymanOS <hello@aymanaqeel.dev>` (built from
  `profile.domain`; Ayman's choice, Dec 1 2026). Nobody reads hello@: replies go to the visitor. aymanaqeel.dev
  is verified in Resend (DKIM `resend._domainkey`, `send` subdomain, DMARC `p=none` at Porkbun). Success is
  shown only when Resend returns an email id
- Mail spam protection: honeypot field `website` (refused with a generic error, never a fake "sent"),
  same-origin check, server validation shared with the client (`src/lib/contact.ts`: email format, 10–5000
  chars), rate limit of 3 attempts per IP per 10 min counted before validation. The limit is in memory, so it
  is per server instance: fine for casual abuse; use Vercel Firewall rate limiting if real spam shows up
- `RESEND_API_KEY` lives in `.env` locally (gitignored, never committed) and in the Vercel project env. The key
  is send-only, so it can't read delivery status: check the Resend dashboard or Gmail instead
- Shareable URLs (`src/lib/url.ts`, wired in `OS.tsx`): the address bar follows the front window via
  `history.replaceState` (no extra history entries). `/` = Welcome, `?app=<id>`, `?app=projects&p=<project id>`
  opens the Projects folder with that project on top. Unknown app → Welcome, unknown project → Projects. The
  link is read from `window.location` after boot (no `useSearchParams`, so no Suspense needed); the boot
  screen still plays first. Shut down resets the URL to `/`
- SEO: title "Ayman Aqeel Valakundil · Full Stack Developer (MERN-TS) | AymanOS", description, canonical `/`,
  Open Graph + Twitter large card. `metadataBase` / sitemap / robots use `src/lib/site.ts`, which reads Vercel's
  `VERCEL_PROJECT_PRODUCTION_URL` (so it follows the production domain automatically; localhost in dev)
- Crawlable summary: `SiteSummary.tsx` renders the whole portfolio as plain HTML (h1 name, role, summary,
  projects, experience, education, skills, contact) plus schema.org `Person` JSON-LD, visually hidden with
  `.visually-hidden` but read by search engines and screen readers. All of it comes from content.ts
- OG image (`opengraph-image.tsx`, 1200×630, built at build time): the desktop with the Welcome window and
  taskbar. Fonts are fetched from Google Fonts as TTF (Silkscreen for pixel text, Noto Sans for the rest,
  since Tahoma isn't available there) and cached; if the fetch fails the image still renders
- Favicon `icon.svg`: the four-colour Start logo on the desktop green. `/styleguide` deleted
- Domain (Dec 1 2026): aymanaqeel.dev is registered at Porkbun; DNS (A 216.198.79.1, www CNAME to Vercel) was
  already pointing at Vercel. It used to serve an older portfolio ("Ayman Aqeel — Full-Stack Developer") from a
  different Vercel account; Ayman chose to replace it. Moved by adding both names to the `aymanos` project and
  verifying with two `_vercel` TXT records at Porkbun (they can stay). Apex is canonical, www redirects to it.
  The old project still exists in the other account, just without the domain
- Vercel Web Analytics (Dec 1 2026): `<Analytics />` from `@vercel/analytics/next` in the root layout. It
  reports `usePathname()`, which is always `/` here, so it sends ONE page view per page load. The view does
  carry the full URL (so a shared `?app=…` link's query is in the payload), but opening/switching windows
  after load (`replaceState` to `?app=…`) sends nothing. Shows: visits, unique visitors, referrers, countries,
  devices, browsers, OS. Doesn't show: which apps/projects people open. Custom events (`track()`) would, but
  they need a Pro plan (project is on Hobby). On Vercel the script is served from a random path
  (`/e0dca8d030cce675/…`, set by Vercel), not `/_vercel/insights/`, so ad blockers miss it more often.
  In dev it loads a debug script that only logs to the console
- Bevel utilities in globals.css: `.bevel-raised`, `.bevel-sunken` (+ `.is-chrome` for grey wells),
  `.bevel-pressed` / `.is-pressed`, `.is-on` (checker, active taskbar button), `.btn` + `.is-primary`,
  `.pixel`, `.desktop-bg`, `.selectable`

## Progress log
- [x] 1. Scaffold project, tokens, fonts (Nov 27 2026; /styleguide matches the prototype's bevels exactly)
- [x] 2. Desktop, taskbar, boot screen, window manager (Nov 27 2026; only the Welcome app is registered so far)
- [x] 3. Apps: About, Projects, Skills, Experience, Education, Recycle Bin (Nov 27 2026). About text (Ayman's own
  wording) and Recycle Bin jokes approved
- [x] 4. Start menu, Find (Ctrl/Cmd+K), Terminal (Nov 27 2026)
- [x] 5. Mobile layout (Nov 29 2026)
- [x] 6. Mail sending (Resend) (Nov 30 2026; real tests from localhost and the live site both arrived in
  Ayman's Gmail, confirmed by Ayman)
- [x] 7. Shareable URLs, SEO, Open Graph image (Nov 30 2026)
- [x] 8. Deploy to Vercel at aymanaqeel.dev (Dec 1 2026: domain live; Mail sends from hello@aymanaqeel.dev, live
  test arrived in Ayman's Gmail, confirmed by Ayman)

## Next up
All 8 steps are done. Possible follow-ups, only if Ayman asks:
- Remove aymanaqeel.dev from the old portfolio project in his other Vercel account (or delete that project)
- If spam reaches Mail, add a Vercel Firewall rate-limit rule for `/api/contact`
- New projects: add an object to `projects` in content.ts (nothing else changes)
