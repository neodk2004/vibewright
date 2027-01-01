# Changelog

All notable changes to Vibewright are listed here. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [Semantic Versioning](https://semver.org/).

## [0.9.1] – 2027-01-01

### Changed
- **Claude Code sessions carry the project name** (#60, idea by @revil-O): in Remote Control and in `/resume` you can now tell your projects apart. Needs Claude Code 2.1.76 or later; older versions start as before.

### Security
- **Build tools:** patched `minimatch` and `js-yaml` versions. The app itself was not affected.

## [0.9.0] – 2026-12-29

### Added
- **Continue after an update (macOS)** (#53, idea by @revil-O): after the restart, Vibewright offers to continue the projects in which Claude was running. Nothing starts until you click.

### Changed
- **More exact handoff** (#53, idea by @revil-O): the handoff now has fixed sections (done, half done, next steps, open questions), and the next session is pointed directly to the file.

### Fixed
- **Git account: no silent loss of the stored token** (#59, found by @revil-O): if you change the service or the server address, Vibewright now tells you before saving that the stored token belongs to the old server and will be removed.
- **Handoff no longer marked as read when Claude Code fails to start** (#53, found by @revil-O): it stays unread for the next start.

## [0.8.0] – 2026-12-29

### Added
- **Update inside the app (macOS)** (#53, idea by @revil-O): click "New version available" and Vibewright downloads the update, checks its checksum, Apple signature and notarization, and restarts. If Claude is still running in projects, each session first writes a handoff file with its current state; the next session in that project reads it first. Sessions that are waiting for you are only asked after you click "Save state". On Windows the link still opens the release page.

### Changed
- **Electron 45** (#54, PR #55 by @revil-O): Electron 42 no longer gets updates. **Vibewright now needs macOS 13 Ventura or later** (before: macOS 11).
- **Stored Git token:** saving the Git account with an empty token field now always keeps the stored token.

### Security
- **Build tools:** patched `semver` versions (#56, PR #57 by @revil-O). The app itself was not affected.

## [0.7.0] – 2026-12-26

### Added
- **Import earlier notes:** if your storage already has a folder with the project's name that is not a Vibewright project (e.g. old Obsidian notes), Vibewright now offers to import it instead of rejecting the name. The files move to the subfolder "Earlier notes", nothing is overwritten, and Claude continues planning from the current state. With more than 20 notes, the remaining ones are listed and read afterwards.

## [0.6.3] – 2026-12-19

### Fixed
- **Neutral issue wording in maintenance mode** (#51, PR #52 by @revil-O): steps now say "Issue #N" instead of "GitHub-Issue #N", so the text also fits Gitea accounts. The project rule that adds "Fixes #N" to the commit recognizes both forms.

## [0.6.2] – 2026-12-16

### Changed
- **More reliable automated tests** (#49, PR #50 by @revil-O): the test for two parallel Claude sessions no longer fails on a slow start and now runs with every `npm test`; hidden test windows are no longer slowed down. The app itself is unchanged.

## [0.6.1] – 2026-12-16

### Fixed
- **Clearer message when Claude's output is too large** (PR #48 by @revil-O, follow-up to #42): the reason "output too large" now comes first in the error message, so it is no longer cut off behind a long error text. The message is now also translated in the English interface.
- **Tool check with an incomplete MCP list:** if `claude mcp list` is aborted, the tool check now says "not determined" instead of working with half a list.

## [0.6.0] – 2026-12-12

### Added
- **Phase bar above the terminal**: all phases of the roadmap with their progress, the current one wider. Click it to fold the bar down to numbers and bars.
- **More room for the terminal**: a small handle slides the right column out and back in. Bar and column fold separately; Vibewright remembers both per project. Small windows start with the column folded.
- **Your documents one click away**: Roadmap, Tools and Dashboard as small buttons under "Next step".

### Changed
- The progress bar in the right column moved into the phase bar.

## [0.5.3] – 2026-12-12

### Added
- **See which Claude is waiting for you** (#46, PR #47 by @revil-O): with several sessions running, each project in the list on the left now shows "● waiting for you" when Claude there has gone quiet and waits for your answer. Your first key in that terminal clears it.

### Changed
- **One click back to the terminal** (#45, PR #47 by @revil-O): clicking a project with a running session in the list on the left now opens its terminal right away instead of the cockpit. Without a running session nothing changes.

### Fixed
- **Much less memory for *Usage*** (#42, PR #43 by @revil-O): opening the usage dialog could briefly take about 2 GB of memory, because Claude Code's session files (often several hundred MB) were read in full each time. They are now read in small blocks, and only what was added since the last look. Measured with real data: 2.97 GB → 348 MB, same numbers.
- **Importing documents** reads only the beginning of each file it needs instead of the whole file (#42).
- **Deleted or archived projects free their terminal** (#44, PR #47 by @revil-O): its terminal and history (up to 5,000 lines) used to stay in memory until Vibewright was restarted.

## [0.5.2] – 2026-11-29

### Fixed
- **Links open in your default browser:** links Claude shows in the terminal used to open in a separate Vibewright browser window. They now open in your default browser, like all other links in Vibewright. Vibewright never opens its own browser window any more.

### Changed
- Links to a local test server (`http://localhost` or `http://127.0.0.1`, any port) now open too. Other links still have to be `https`; files and programs are never opened.

## [0.5.1] – 2026-11-29

### Added
- **Agents next to the rules** (#40, PR #41 by @revil-O): *Rules* now has a second tab *Agents* (also in *Settings → Global rules*). For all projects (`~/.claude/agents/`) or only this project (`.claude/agents/` in the code folder) you can list, create, edit and delete Claude Code subagents with a form instead of writing frontmatter by hand: name, when Claude should use it, model, tools in three safe tiers (*Read only*, *Read and write*, *Everything*) and the instructions. Four templates in your language: Tester, Code reviewer, Doc writer, Security checker. A project agent with the same name as a global one shows that it overrides it.

### Security
- Agent files are never read, written or deleted through links pointing outside the folder (same protection as GHSA-pr7r-642c-886q). Name, model and tools are checked before saving, so no extra fields (e.g. `hooks:`) can be slipped into the file. Fields the form does not know are kept untouched; files Vibewright cannot read safely are shown read-only.

## [0.5.0] – 2026-11-28

### Added
- **Rules for a single project** (idea by @revil-O): the cockpit has a new *Rules* button. Besides the global rules (*All projects*) you can now edit the rules in the project's own `CLAUDE.md` (*Only this project*), with the same building blocks. Vibewright keeps its own section of the file untouched; your rules apply from the next Claude session.
- **Prompt tips next to the terminal** (idea by @revil-O): while Claude is working, *Prompt tips* shows ready-made sentences such as "Show me your plan first" or "Describe a problem". A click puts the sentence into the terminal, in the project's language, so you can add to it and press Enter.

### Changed
- **Buttons look like buttons:** the secondary buttons in the bottom bar (e.g. *Open dashboard*, *Folder*, *To the cockpit*), *Archive* at the top and the *Ideas* button now have a visible frame, so they no longer look like plain text. *Delete* is red.

### Fixed
- Placing waiting ideas at the end of a session no longer leaves an unhandled error if saving fails (follow-up to #39).

## [0.4.7] – 2026-11-27

### Fixed
- **Maintenance view: reports no longer wait forever** (#38, PR #39 by @revil-O): with a terminal session open, a bug or wish for a finished project was only queued and waited for the next ticked step, which never comes in maintenance. Vibewright now places it right away, and anything still waiting is placed when the session ends.

## [0.4.6] – 2026-11-27

### Fixed
- **Maintenance view finds the repo more reliably** (#37): Vibewright now checks all Git remotes of the code folder (`origin` first) instead of only `origin`, and accepts an `http://` remote if your Gitea account itself is set up with `http://` on the same host and port. GitHub and `https` accounts still never match `http`. The hint no longer says "GitHub" for Gitea accounts: "No repo found for the Git account (Settings → Git) – reports go straight into the plan."

## [0.4.5] – 2026-11-27

### Security
- **Importing a project no longer follows symlinks out of the folder** ([GHSA-pr7r-642c-886q](https://github.com/neodk2004/vibewright/security/advisories/GHSA-pr7r-642c-886q), reported by @revil-O): a crafted folder or repository could link `README.md`, `CLAUDE.md` or a manifest such as `package.json` to a private file (e.g. an SSH key), whose content then went into the first prompt to Claude. Writing `CLAUDE.md` and `.gitignore` into the code folder followed such links too. Vibewright now reads only files that stay inside the project folder after resolving links, refuses to write `CLAUDE.md` through a link pointing outside, and never overwrites an existing `.gitignore`. Links inside the folder (e.g. `CLAUDE.md` → `AGENTS.md`) keep working.

## [0.4.4] – 2026-11-26

### Added
- **Import: Word, RTF and OpenOffice files on macOS** (part D of #26): when you start from an existing project, Vibewright now also reads `.doc`, `.docx`, `.rtf` and `.odt` files, using the `textutil` tool that comes with macOS. On Windows it keeps reading only `.md` and `.txt`.
- **Ideas list in the maintenance view** (#36): the "Ideas (n)" button now sits in the header of the maintenance tile, so reported issues and adopted ideas are one click away.

### Changed
- **Plan uses what Vibewright read** (part C of #26): for an imported project, the plan step gets the one-sentence summaries of the files that were read, with their dates. Newer files count as the current state, so the plan starts where the project really is.

### Fixed
- **macOS / Linux: works with the fish shell** (#33): when started from the Finder, Vibewright now reads the PATH with `printenv`, which works in every shell.
- **Primary button: hover shadow no longer cut off** (#35).
- **Developer guide:** names Electron 42 instead of 33 (#32).

## [0.4.3] – 2026-11-25

### Changed
- **Importing reads more documents** (part A of #26): when you start from an existing project, Vibewright now reads up to 20 doc files with up to 4,000 characters each, 40,000 in total (was 8 × 1,500). Progress files (changelog, todo, plan …) come first, then the newest. A file that no longer fits completely is shortened and marked as such in the "Documents" note. The first import prompt gets larger (up to ~10,000 tokens), so Claude knows the project better and asks fewer questions.

## [0.4.2] – 2026-11-24

### Added
- **"Documents" note for imported projects** (part B of #26): when you start from an existing project, Vibewright now writes `<Project> – Documents.md` listing every file it read – path, date, read fully or shortened, and one sentence from Claude about what it contains (from the same first interview round, no extra Claude call). No copies; the files stay in the folder. Linked from the needs analysis, the plan and the dashboard. Projects imported earlier don't get the note.

### Fixed
- **Windows: model dropdown readable in dark mode:** the open list showed light text on a white background.

## [0.4.1] – 2026-11-24

### Changed
- **Fewer tokens for ideas and the tool check:** the tool check now runs in its own side session, so the plugin catalog no longer travels along with every later „I just had another idea“ call (one idea: ~30,000 → ~11,000 input tokens in our test). The follow-up check for dead download links and ready-made skills runs without a session and only gets the entries it needs (~27,000 → ~2,200 tokens). Measure it yourself: `node test/tokens.js` in `app/`.

### Fixed
- **Ideas no longer get lost or placed twice** (#27): an idea entered while Claude was placing another one could disappear, or one idea was sent to Claude twice. Vibewright now reloads the project after each Claude answer and runs only one placement per project at a time.

## [0.4.0] – 2026-11-22

### Added
- **Reorder phases** (#24): in the cockpit, a phase that has not started yet can be moved with ▲ / ▼ – for example to put the versions of a release plan in the right order. Finished and running phases keep their place, so the progress stays correct. The phase notes („Phase N – …“), `… – Plan.md`, the dashboard and the ideas list follow; checkmarks and steps are kept. To add a phase at a certain position, add it via „I just had another idea“ and move it up.
- **Move a step to the next phase** (#24): hover over an open step and click → to move it to the start of the next phase. A phase always keeps at least one step.

### Fixed
- **macOS: ejecting the installer** (#25): Vibewright now uses `diskutil eject` instead of `hdiutil detach`, which macOS 27 marks as deprecated. If ejecting fails, it is written to the log instead of failing silently.

## [0.3.5] – 2026-11-20

### Added
- **Usage statistics like `/stats`** (#19): the usage view now starts with an overview of all Claude Code sessions on this computer – an activity grid for the last 12 months, favorite model, total tokens, sessions, active days, most active day, longest session and streaks – and a models tab with tokens per day per model and each model's share. Switch between all time, last 7 and last 30 days. The numbers come from Claude Code's own statistics file (`~/.claude/stats-cache.json`), as of yesterday; if Claude Code changes its format, Vibewright shows a note instead of wrong numbers.
- **Ideas list** (#22): **Ideas (n)** in the „I just had another idea“ tile opens all ideas of the project – waiting ones and those already added to the plan, with date and phase. You can correct the text or delete an entry (only after a confirmation). The plan stays untouched: only the list and `… – Ideas.md` change, the steps in the phases remain.

## [0.3.4] – 2026-11-19

### Added
- **Model choice in the sidebar** (#16): pick Haiku, Sonnet, Opus or Fable right below the project list. Fable is not included in any subscription and runs on usage credits only; without credits Vibewright says so and keeps your progress. The same choice is in the settings.
- **Usage per model** (#16): „Usage“ in the sidebar shows the tokens per model (input, output, cache read/write) – for planning runs as reported by Claude Code, including its cost estimate at list price (not billed separately on a Pro/Max subscription), and for all Claude Code sessions in the project folders (tokens only; Claude Code reports no cost there).

### Changed
- **The model choice now also applies to new terminal sessions** (#16): the build in the terminal starts with the chosen model (`claude --model …`) instead of your normal Claude Code setting. If you never chose a model in Vibewright, that is Sonnet – check the sidebar before your next build session. Sessions that are already running keep their model.

### Fixed
- **„New version available“ did not show up** (#17) when GitHub could not be reached at startup (connection refused or API limit used up): the failed check was remembered until the app was closed. Now only a successful check is remembered, a failed one is retried, and the app checks again every hour while it stays open.
- **The layout test failed at random** (#18): it measured while the shine on progress bars or a card lifted by the mouse pointer was still moving. It now measures the finished layout (animations, transitions and hover off) and starts the app once per language instead of once per view – 2 windows instead of 24, about 50 s instead of several minutes.

## [0.3.3] – 2026-11-19

### Changed
- **Settings look like a normal settings page**: sections (Claude, Storage, Git) are listed on the left with a status dot, the chosen section is shown on the right – instead of three cards side by side.

### Fixed
- **Long words or URLs in the needs-analysis scope card were cut off** (#14): they now wrap inside the card instead of disappearing at its edge, and the labels next to them keep their width.
- **Long words or URLs from Claude were cut off in other cards too** – interview, needs analysis, plan, phase details, tool check, cockpit, maintenance and the work view now wrap them as well, without splitting normal words. A very long label in the scope card no longer squeezes its value to one letter per line.
- **Model choice in the settings was too narrow at small window sizes** („Sonn-et“): the three models are now listed as rows.
- The layout test now checks all views with long words and URLs, and also catches split words, squeezed columns and sideways scrolling.
- **A long „next step“ in the work view pushed the idea card out of the window**: it now shows at most 3 lines; hover for the full text.

## [0.3.2] – 2026-11-18

### Added
- **Imported projects start where they really are**: when importing from GitHub / Gitea, Claude Code or your own folder (e.g. an Obsidian project), Vibewright now also reads the documentation (docs/, wiki, notes, CHANGELOG, status files – up to 3 levels deep, newest and progress files first) besides README and CLAUDE.md. The plan then ticks off the steps that are already done, so progress, dashboard and the next step match the actual state. Claude also decides whether the needs analysis and plan still need your approval: if the docs already state goal and scope (or contain a roadmap), Vibewright creates them on its own and goes straight to the tool check, with a short note on how far the project is.

### Fixed
- **Header status wrapped onto two lines in small windows** (#12): "wartet auf dich" / "Claude arbeitet …" next to the steps now stays on one line; the connectors between the steps get shorter instead.

## [0.3.1] – 2026-11-17

### Added
- **Import a project from your own folder:** *New project → From a folder* takes any existing code folder – on this computer, an external drive, a USB stick, a NAS or a network drive. Vibewright reads it before the interview and plans from there; nothing is copied, and deleting the project in Vibewright never touches the folder.

### Changed
- **Larger window at startup:** Vibewright now opens 15 % larger (up to 1380×897), but never larger than the screen.

### Fixed
- **Content was cut off in small windows** (#3): cards in the needs analysis and in Settings now scroll when the window is too small, so every entry and button stays reachable (e.g. the "Scope" card, the 7th must-have, *GitHub / Gitea*).
- **Model buttons overflowed their card in German** (#4): the three model buttons now always fit; long words such as "gründlichsten" are hyphenated.
- **Startup could stop with "Uncaught Exception: write EPIPE"** on macOS/Linux (#6): reading the PATH from the login shell no longer opens an input pipe.
- **File list of imported code folders depended on the operating system** (#8): the overview Claude reads before the interview now lists files alphabetically (case-insensitive) on every OS, so the same first 40 files are chosen everywhere; `npm test` is green on macOS again.
- **Settings footer links wrapped onto two lines in small windows** (#5): the buttons in the bottom bar now always stay on one line; only the info text wraps.
- **macOS: subscription usage (5 h / week) was not shown** (#10): if the keychain held an old Claude Code entry besides the current one, Vibewright read the old, expired token. It now reads the entry of the current user first.

## [0.3.0] – 2026-11-13

### Added
- **Maintenance mode for finished code projects:** once all phases are done, the cockpit shows a *Maintenance* tile. If the code folder belongs to a GitHub or Gitea repository (Settings → Git), Vibewright checks it for new issues when you open the project and every 30 minutes. Each new issue appears with *Apply* (Claude adds it to the plan) or ✕ (ignore) – nothing from other people goes into the plan without your click.
- **Report bugs and wishes separately:** the tile has its own field with *🐞 Bug* and *✨ Feature*. With a token, Vibewright creates a matching issue (label `bug` or `enhancement`) and Claude plans it right away; without a repository it goes straight into the plan. Claude mentions the issue number in its commits, so the issue closes itself after the push.
- **macOS: tidy installer window:** the .dmg opens with a Vibewright background that shows where to drag the app ("Drag Vibewright to Applications").
- **Imported projects skip unnecessary interviews:** for projects from GitHub, Gitea or Claude Code, Vibewright first reads the code folder (README, CLAUDE.md, project files, recent commits). If that already says enough, it goes straight to the needs analysis; otherwise Claude asks only what is missing, in a single round.
- **Drag images into the Claude terminal:** drop a screenshot (or any file) onto the terminal, e.g. while hunting a bug – its path is inserted and Claude Code attaches the image. Files dropped elsewhere no longer replace the app window.
- **Multiple-choice questions are easier to spot:** when several answers are allowed, every answer shows a checkbox and a highlighted badge "Multiple answers allowed" appears below the question.
- **macOS: clean up after installing:** on the first start of a new version, Vibewright offers to eject the .dmg and move it to the Trash (asks once; nothing happens if you click *Keep*).

### Fixed
- The sidebar showed "100 % · Phase 0" for finished projects; it now says "Done · Maintenance".
- English interface: the phase details showed the effort in German ("Effort mittel"), and Claude sometimes named the area of a phase in German.
- Fresh screenshots in the README.

## [0.2.9] – 2026-11-08

### Added
- **Several projects at the same time:** starting Claude in another project no longer ends the running session. Each project keeps its own terminal; the sidebar shows every project in which Claude is working. *End session* only stops the project you are looking at.

## [0.2.8] – 2026-11-06

### Fixed
- **Update notice did not appear in some networks:** if the GitHub API does not answer (for example because its limit of 60 requests per hour is used up on a shared network), Vibewright now checks the normal release page instead.

## [0.2.7] – 2026-11-06

### Security
- **GitHub / Gitea token stays with its server:** after switching between GitHub and Gitea or to another Gitea server, a saved token is no longer reused – you have to enter a new one. Before, a GitHub token could be sent to the newly entered server.
- **Token no longer visible in the process list:** when downloading a repository, the token is passed to Git through its environment instead of the command line.

## [0.2.6] – 2026-11-06

### Added
- **Import from GitHub or Gitea:** *Settings → Git → GitHub / Gitea* connects your account (GitHub or your own Gitea server, optional access token for private repositories – stored encrypted on this computer). *New project → From GitHub / Gitea* lists your repositories; one click downloads the code into a folder of your choice and starts planning from there.
- **Global rules:** *Settings → Claude → Global rules* shows and edits the central `CLAUDE.md` that Claude Code follows in every project. Building blocks add recurring steps with one click (commit, push, /graphify, /ponytail, security review, vulnerability check, secrets, tests). The previous file is kept as `CLAUDE.md.bak`.

## [0.2.5] – 2026-11-06

### Added
- **Import from Claude Code:** *New project → Import from Claude Code* lists the folders you already worked on with Claude Code. One click fills in name and idea and uses that folder as the code folder; the interview then also asks about the current state.
- **Claude limits at a glance:** bottom left, two small rings show how much of your 5-hour and weekly Claude limit is used. Hover for the time it resets. Stays empty when signed in with an API key or offline.

### Fixed
- **Tool check on small windows:** with many entries the list was cut off and could not be scrolled. Each column now scrolls on its own and the *Apply* button stays visible.

## [0.2.4] – 2026-10-26

### Security
- **Electron 42:** updated from Electron 33 to 42.11.18. This closes more than 40 known security issues in Electron (sandbox and context-isolation bypasses, use-after-free bugs, compromised eMudhra certificates and more).
- **Installer tools updated:** electron-builder 26.18 with fixed versions of `tar`, `app-builder-lib` and `builder-util-runtime`.

## [0.2.3] – 2026-10-26

### Fixed
- **Stuck at step 2 (needs analysis):** with a long project idea, the main area grew wider than the window, so the right column and the *Looks good* button were cut off. The idea in the header is now shortened with "…" and everything fits in the window again.

## [0.2.2] – 2026-10-26

### Added
- **Tool check – more sources:** besides the official catalog, Vibewright now uses every plugin marketplace you have added to Claude Code and the [claude-skills](https://github.com/alirezarezvani/claude-skills) catalog (even if you have not added it yet).
- **Tool check – ready-made skills from [SkillsMP](https://skillsmp.com):** if no catalog fits, Vibewright searches SkillsMP. Only Claude-compatible skills from GitHub repositories with at least 50,000 stars are considered, and Claude picks one only if it really fits. SkillsMP only receives 1–3 English keywords, never your idea or plan.
- **Tool check – link check:** suggested download pages are opened once; dead links are replaced with the maker's current page or marked with ⚠.
- **Report a bug from the app:** *Settings → Report a bug* opens the GitHub form with version, system and storage already filled in. New reports get a friendly reply and are sorted automatically; outdated versions get a hint to update first.
- **Windows installer in the Vibewright look:** welcome page with the Vibewright sidebar, logo header on every page, German or English depending on your Windows language.

### Changed
- *Settings → User guide* now opens the manual in the wiki.
- The tool check now also counts skills inside installed plugins and skills in the project's code folder as available, and notices switched-off plugins.

### Fixed
- The settings page showed version 0.2.0 regardless of the installed version.

## [0.2.1] – 2026-10-26

### Added
- **Update notice:** once per start, Vibewright checks GitHub for a newer release and shows a green notice at the bottom left that opens the download page. No project data is sent.
- **Warning for storage inside a program folder:** if your vault or storage folder lies inside an app's installation folder (for example a vault inside the Obsidian program folder), Vibewright warns you – an update or reinstall of that app deletes the folder with everything in it. Such vaults are also marked when you choose your storage.

### Fixed
- **Missing storage folder:** if the storage folder was moved, deleted or its drive is not connected, Vibewright now says so clearly (with "Choose another storage" and "Check again") instead of silently showing an empty project list.
- One damaged project file no longer hides all other projects from the list.

## [0.2.0] – 2026-10-12

### Added
- **Archive projects:** packs a project into a ZIP file in the `Archiv` folder of your storage and removes it from the list. File names with umlauts stay intact on Windows and macOS.
- **Delete projects:** shows a clear warning first; the next confirmation removes the project for good. Your own code folder is never touched.
- Both actions are in the header of every project. Archiving or deleting also removes the project's line from the Obsidian kanban board and ends a running Claude session for that project.
- Windows and macOS (Apple Silicon + Intel) now ship together in one release.

## [0.1.0-mac] – 2026-10-11

### Added
- macOS version for Apple Silicon (arm64) and Intel (x64), signed with an Apple Developer ID and notarized by Apple.
- Public build workflow for macOS on GitHub Actions.

### Fixed
- Splash screen: logo now shows immediately with "Reduce motion" enabled, and the animation keeps running on macOS.

## [0.1.0] – 2026-10-11

First public release (Windows).

### Added
- Guided interview, needs analysis, plan and tool check – you only approve.
- Cockpit with live checklist, progress and an "I just had another idea" tile.
- Claude Code in an embedded terminal; finished steps are ticked automatically.
- Obsidian (Dataview/Kanban) or local Markdown + HTML dashboard.
- Optional Git safety net (commit per step), English and German interface.
- VirusTotal scan of every Windows installer, published in the release notes.

[0.2.2]: https://github.com/neodk2004/vibewright/releases/tag/v0.2.2
[0.2.1]: https://github.com/neodk2004/vibewright/releases/tag/v0.2.1
[0.2.0]: https://github.com/neodk2004/vibewright/releases/tag/v0.2.0
[0.1.0-mac]: https://github.com/neodk2004/vibewright/releases/tag/v0.1.0-mac
[0.1.0]: https://github.com/neodk2004/vibewright/releases/tag/v0.1.0
