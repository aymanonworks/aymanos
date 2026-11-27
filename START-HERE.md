# Starting AymanOS in Claude Code

## 1. Set up the folder
```bash
mkdir aymanos && cd aymanos
git init
```
Unzip this kit into the folder. You should have:
```
aymanos/
  CLAUDE.md                        # project brief, Claude Code reads it automatically
  content.ts                       # your content, from your CV
  reference/retro-prototype.html   # the approved look
```

## 2. Open Claude Code with a browser connected
Claude Code checks its own work in a browser after every task, so give it one:

- **Claude desktop app (easiest):** open the `aymanos` folder in Claude Code there. It has a built-in
  Browser pane (Cmd/Ctrl+Shift+B) that it can use to open localhost:3000.
- **Terminal:** install the Claude in Chrome extension from the Chrome Web Store, sign in to Claude Code
  with `/login`, then start it with:
  ```bash
  claude --chrome
  ```
  (or type `/chrome` inside a running session).

## 3. Build in this order, one prompt at a time
After each step Claude Code runs the site, tests it in the browser and reports back. Read the report, have a
quick look yourself, then tell it to commit before moving on.

**Prompt 1: scaffold**
> Read CLAUDE.md and open reference/retro-prototype.html. Scaffold the Next.js + TypeScript project in this
> folder as described, move content.ts to src/content/, and set up globals.css with the colour tokens, fonts
> and bevel utilities from the prototype. Make a plan first and show it to me before writing code.

**Prompt 2: the OS shell**
> Build the desktop, taskbar with clock, and boot screen. Then build the window manager: the Zustand store and
> a Window component with drag, focus, minimize, maximize and close. Use the Welcome app to test it.

**Prompt 3: the apps**
> Build the apps from the registry: About, Projects (folder view plus a project detail window), Skills
> (grouped lists from content.ts), Experience and Education, and Recycle Bin. All content comes from content.ts.

**Prompt 4: Start menu, Find and Terminal**
> Add the Start menu, the Ctrl/Cmd+K Find dialog and the Terminal with the commands listed in CLAUDE.md.

**Prompt 5: mobile**
> Make it work on phones as described in CLAUDE.md. Test at 375px wide.

**Prompt 6: Mail**
> Make the Mail app send real email through a Next.js route handler using Resend. Add basic spam protection
> (a honeypot field and rate limiting). The API key goes in an env var.

**Prompt 7: launch polish**
> Add shareable URLs per app, SEO metadata, an Open Graph image and a crawlable server-rendered summary.
> Run lint and build, then fix anything that fails.

## 4. Deploy
Push to GitHub, import the repo on Vercel, add the env vars, then point aymanaqeel.dev at the project.

## Three rules Claude Code follows (set in CLAUDE.md)
- After every task it builds the site, runs it, clicks through it in the browser at desktop and phone width,
  checks the console, and reports what works and what's broken.
- It asks you instead of guessing about your content or a design choice, and marks anything missing with `TODO(ayman)`.
- When it finishes a task it updates CLAUDE.md: the progress log, decisions and what's next. If it ever forgets,
  just say "update CLAUDE.md".

## Tips
- Use plan mode (Shift+Tab) for big steps, so Claude Code shows the plan before writing code.
- If something looks off, send a screenshot and say what's wrong. That works better than describing it.
- Keep CLAUDE.md up to date when you make design decisions, so later sessions follow them.
